var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var cocoTools

import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"
import ansi from "../../kxk/ansi.js"

import belt from "../edit/tool/belt.js"

import fishy from "./fishy.js"
import config from "./config.js"

import vterm from "../view/screen/vterm.js"

import mode from "../edit/mode.js"

import prjcts from "../index/prjcts.js"

import child_process from "child_process"
import fs from "fs"


cocoTools = (function ()
{
    function cocoTools ()
    {}

    cocoTools["tools"] = `revealFile
    open a file in ked
    filePath      string: absolute path of the file (required)
    line          int: 1-based line, the cursor goes there
    endLine       int: 1-based last line, the lines from line to endLine are selected

showDiff
    show a git diff side by side in a new ked tab. answers with the files it shows.
    rev           string: a commit (HEAD, a hash) or a range base..head, HEAD~3..HEAD is the last 3 commits as one diff. without rev the uncommitted changes of the working tree, new files included
    paths         strings: git pathspecs that limit the diff: files, directories, patterns like *.kode. without paths the generated *.js files are left out
    repo          string: a path in the git repo, claude's working directory when missing
    tab           string: the name of the tab. a named tab stays until the user closes it, showing a diff with the same tab name updates that tab in place. without tab the name is derived from the diff

showMessage
    show a message in the title of ked. it stays until the user clicks it, with a body the click opens the body in a new tab. use it to tell the user something without interrupting
    title         string: the message, one line (required)
    body          string: optional longer text, shown in a new tab when the user clicks the message
    timeout       int: optional milliseconds after which the message clears itself. without it the message stays until the user clicks it

diagnostics
    the fishy smells of a kode file: the style problems ked marks in the code, one per line as line:column rule message. reads the unsaved text when the file is open in ked. use it after editing kode files
    filePath      string: absolute path of a .kode file, the file open in ked when missing

restartKed
    restart ked in place with the same session, so a rebuild takes effect. refused while a buffer has unsaved changes. the connection drops for a moment and comes back by itself

queryKedFiles
    what the user has open in ked: the current file with the cursor line, the selected lines and their text, and whether it has unsaved changes. use it to see what the user looks at or refers to, like "this function" or "the selection"
    unsavedChanges  bool: include a unified diff of each buffer with unsaved changes against its file on disk
    tabs            bool: include the tabs: parked files, diff tabs and message tabs

queryKedConfig
    current ked config as json. without keys the whole config except the long sourceFileExtensions list, ask for that one by name
    value           string: key of a single value to return
    values          strings: keys of multiple values to return

queryKedModes
    information about modes
    modes           strings: the names of the modes to query
    
queryKedOverlays
    the popups of ked: menu quicky browse saveas droop macro clippo context finder searcher replacer differ. without parameters the names of the shown ones as a json list. with overlays the state of each: its input text, the number of choices, the current choice and the first rows. the differ has a view, list or diff, and in the diff view the files and the visible rows of the new and old pane
    overlays        strings: the names of the overlays to inspect
    rows            int: how many rows to list per overlay and per diff pane, default 10

queryKedEditor
    ked's editor state
    lines           bool: lines
    cursors         bool: include cursors
    selections      bool: include selections
    highlights      bool: include highlights

queryKedScreen
    ked's screen as text
    fg              bool: include text colors
    bg              bool: include background colors
    img             bool: include images

queryKedLog
    logged lines
    amount          int: maximal number of lines
    match           string: only include lines that match

queryKedIndex
    the live index of the indexed projects: classes with their methods, functions, post sites and the files of a project. without parameters the classes grouped by file. paths are relative to the working directory when inside it. hits in generated files of the extensions in searcher.exclude, like js, are left out unless all is set
    classes         strings: class names, exact: file:line, base class and methods with line numbers (◯ async, @ static)
    funcs           strings: function and method names, exact: file:line, class and flags
    posts           strings: post names or name prefixes: every post.emit and post.on site with file:line, the payload or the handler
    files           string: a path in a project, answers the files of that project relative to its directory, generated files left out unless all is set
    match           string: only the files whose path includes this text
    dir             string: a path in a project, answers the directory of that project
    all             bool: include the generated files, needed in a project that is only js`
    cocoTools["revealFile"] = async function (args)
    {
        var lines, path, state, upto, y, _95_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_95_41_=args.line) != null ? _95_41_ : 1)) - 1,0),lines.length - 1)
        state.setCursors([[0,y]],{adjust:'jump'})
        if ((args.endLine != null))
        {
            upto = Math.min(Math.max(args.endLine - 1,y),lines.length - 1)
            state.setSelections([[0,y,belt.lineLength(lines[upto]),upto]])
        }
        else
        {
            state.setSelections([])
        }
        return `Revealed ${path}:${y + 1}`
    }

    cocoTools["showDiff"] = async function (args)
    {
        var shown

        shown = await ked.showDiffTab({rev:args.rev,paths:args.paths,repo:args.repo,tab:args.tab})
        if (shown.error)
        {
            return {error:shown.error}
        }
        if (_k_.empty(shown.files))
        {
            return 'no changes'
        }
        return `ked shows ${shown.files.length} files:\n` + shown.files.map(function (f)
        {
            return `${f.status} ${f.path}`
        }).join('\n')
    }

    cocoTools["showMessage"] = function (args)
    {
        var _114_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_114_113_=args.timeout) != null ? _114_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _120_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_120_29_=args.filePath) != null ? _120_29_ : ked.editor.state.currentFile())
        if (_k_.empty(path))
        {
            return {error:'no file'}
        }
        if (slash.ext(path) !== 'kode')
        {
            return {error:`not a kode file: ${path}`}
        }
        text = await cocoTools.diagnosedText(path)
        if (!(text != null))
        {
            return {error:`no such file: ${path}`}
        }
        hits = fishy.smell(text,{file:path}).hits
        if (_k_.empty(hits))
        {
            return `no smells in ${path}`
        }
        return hits.map(function (hit)
        {
            return `${hit.y + 1}:${hit.x + 1} ${hit.rule} ${hit.msg}`
        }).join('\n')
    }

    cocoTools["queryKedFiles"] = async function (args, cwd)
    {
        var blocks, diff, file, head, state, tab, tabs

        state = ked.editor.state
        tabs = ked.title.titletabs
        head = [cocoTools.currentLine(tabs.active,cwd)]
        if (args.tabs)
        {
            var list = _k_.list(tabs.tabs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                tab = list[_a_]
                head.push(`tab      ${cocoTools.tabLine(tab,tabs.isDirty(tab),cwd)}`)
            }
        }
        blocks = [head.join('\n')]
        if (!tabs.active && !_k_.empty(state.s.selections))
        {
            blocks.push(`selected text:\n${state.textOfSelection()}`)
        }
        if (args.unsavedChanges)
        {
            file = state.currentFile()
            if (!tabs.active && !_k_.empty((file)) && state.isDirty())
            {
                diff = await cocoTools.unsavedDiff(file,state.getText(),cwd)
                blocks.push(diff)
            }
            var list1 = _k_.list(tabs.tabs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                tab = list1[_b_]
                if (!tab.file || !tabs.isDirty(tab))
                {
                    continue
                }
                diff = await cocoTools.unsavedDiff(tab.file,kseg.str(tab.state.s.lines),cwd)
                blocks.push(diff)
            }
        }
        return blocks.filter(function (block)
        {
            return !_k_.empty(block)
        }).join('\n\n')
    }

    cocoTools["restartKed"] = function (args)
    {
        if (ked.editor.state.isDirty() || ked.title.titletabs.anyDirty())
        {
            post.emit('message',{error:'restart refused'})
            return {error:'unsaved changes'}
        }
        setTimeout((function ()
        {
            return ked.restart()
        }),100)
        return 'ked restarts'
    }

    cocoTools["queryKedConfig"] = function (args)
    {
        var found, key, keys, missing, rest, value, _161_28_

        keys = (((_161_28_=args.values) != null ? _161_28_ : [])).slice()
        if ((args.value != null))
        {
            keys.unshift(args.value)
        }
        if (_k_.empty(keys))
        {
            rest = Object.assign({},config.data)
            delete rest.sourceFileExtensions
            return JSON.stringify(rest)
        }
        found = {}
        missing = []
        var list = _k_.list(keys)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            value = config.get(key)
            ;(value != null) ? found[key] = value : missing.push(key)
        }
        if (!_k_.empty(missing))
        {
            return {error:`no such key: ${missing.join(', ')}`}
        }
        if ((args.value != null) && !(args.values != null))
        {
            return JSON.stringify(found[args.value])
        }
        return JSON.stringify(found)
    }

    cocoTools["queryKedModes"] = function (args)
    {
        var found, inst, name, state, unknown, _186_40_, _186_64_

        state = ked.editor.state
        found = {}
        if (_k_.empty(args.modes))
        {
            var list = _k_.list(mode.names())
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                found[name] = mode.isActive(state,name)
            }
            return JSON.stringify(found)
        }
        unknown = args.modes.filter(function (name)
        {
            return !(_k_.in(name,mode.names()))
        })
        if (!_k_.empty(unknown))
        {
            return {error:`no such mode: ${unknown.join(', ')}`}
        }
        var list1 = _k_.list(args.modes)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            name = list1[_b_]
            inst = ((_186_40_=mode.get(state,name)) != null ? _186_40_ : ((_186_64_=mode.states.get(state)) != null ? _186_64_[name] : undefined))
            found[name] = Object.assign({active:mode.isActive(state,name)},cocoTools.modeData(inst))
        }
        return JSON.stringify(found)
    }

    cocoTools["queryKedEditor"] = function (args)
    {
        return {error:'queryKedEditor is not implemented yet'}
    }

    cocoTools["queryKedScreen"] = function (args)
    {
        var frame, term, text

        frame = ked.screen.lastFrame
        if (!frame)
        {
            return {error:'no frame drawn yet'}
        }
        term = new vterm(frame.cols,frame.rows)
        term.feed(frame.bytes)
        if (!args.fg && !args.bg)
        {
            return term.text().join('\n')
        }
        text = term.colored().join('\n')
        if (!args.fg)
        {
            text = ansi.stripFG(text)
        }
        if (!args.bg)
        {
            text = ansi.stripBG(text)
        }
        return text
    }

    cocoTools["queryKedLog"] = function (args)
    {
        var lines, _205_47_

        lines = ked.logfile.query((((_205_47_=args.amount) != null ? _205_47_ : 10)),args.match)
        if (_k_.empty(lines))
        {
            return 'no log lines'
        }
        return lines.join('\n')
    }

    cocoTools["queryKedIndex"] = function (args, cwd)
    {
        var blocks, detail, entries, entry, exclude, file, files, head, indexer, info, infos, keep, name, names, place, prj, rows, site, sites, text, _219_33_, _220_45_, _228_31_, _229_41_, _238_31_, _243_71_, _262_38_

        indexer = ked.indexer
        exclude = (args.all ? [] : config.get('searcher.exclude',[]))
        keep = function (file)
        {
            return !(_k_.in(slash.ext(file),exclude))
        }
        place = function (file, line)
        {
            return `${cocoTools.relPath(file,cwd)}:${line}`
        }
        blocks = []
        var list = ((_219_33_=args.classes) != null ? _219_33_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            entries = (((_220_45_=indexer.classes[name]) != null ? _220_45_ : [])).filter(function (c)
            {
                return keep(c.file)
            })
            if (_k_.empty(entries))
            {
                blocks.push(`no class: ${name}`)
            }
            var list1 = _k_.list(entries)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                entry = list1[_b_]
                head = `class ${name} ${place(entry.file,entry.line)}`
                if (entry.base)
                {
                    head += ` □${entry.base}`
                }
                rows = Object.values(entry.methods).sort(function (a, b)
                {
                    return a.line - b.line
                })
                blocks.push([head].concat(rows.map(function (m)
                {
                    return `  ${m.line} ${(m.static ? '@' : '')}${(m.async ? '◯' : '')}${m.name}`
                })).join('\n'))
            }
        }
        var list2 = ((_228_31_=args.funcs) != null ? _228_31_ : [])
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            name = list2[_c_]
            infos = (((_229_41_=indexer.funcs[name]) != null ? _229_41_ : [])).filter(function (f)
            {
                return keep(f.file)
            })
            if (_k_.empty(infos))
            {
                blocks.push(`no func: ${name}`)
            }
            var list3 = _k_.list(infos)
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                info = list3[_d_]
                text = `${name} ${place(info.file,info.line)}`
                if (info.class)
                {
                    text += ` ${info.class}`
                }
                if (info.async)
                {
                    text += ' ◯'
                }
                if (info.static)
                {
                    text += ' @'
                }
                blocks.push(text)
            }
        }
        var list4 = ((_238_31_=args.posts) != null ? _238_31_ : [])
        for (var _e_ = 0; _e_ < list4.length; _e_++)
        {
            name = list4[_e_]
            sites = cocoTools.postSites(indexer,name,keep)
            if (_k_.empty(sites))
            {
                blocks.push(`no post: ${name}`)
            }
            var list5 = _k_.list(sites)
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                site = list5[_f_]
                text = `${site.kind} ${site.name} ${place(site.file,site.line + 1)}`
                detail = (site.kind === 'on' ? site.handler : (((_243_71_=site.args) != null ? _243_71_ : [])).join(' '))
                if (!_k_.empty(detail))
                {
                    text += ` ${detail}`
                }
                blocks.push(text)
            }
        }
        if (!_k_.empty(args.files))
        {
            prj = prjcts.dir(args.files)
            if (!prj)
            {
                return {error:`no project for ${args.files}`}
            }
            files = prjcts.files(args.files).filter(keep).map(function (f)
            {
                return slash.relative(f,prj)
            })
            if (!_k_.empty(args.match))
            {
                files = files.filter(function (f)
                {
                    return f.includes(args.match)
                })
            }
            blocks.push(files.join('\n'))
        }
        if (!_k_.empty(args.dir))
        {
            prj = prjcts.dir(args.dir)
            if (!prj)
            {
                return {error:`no project for ${args.dir}`}
            }
            blocks.push(prj)
        }
        if (_k_.empty(blocks))
        {
            for (file in indexer.files)
            {
                info = indexer.files[file]
                if (!keep(file))
                {
                    continue
                }
                names = (((_262_38_=info.classes) != null ? _262_38_ : [])).filter(function (c)
                {
                    return c.clss
                }).map(function (c)
                {
                    return c.name
                })
                if (!_k_.empty(names))
                {
                    blocks.push(`${cocoTools.relPath(file,cwd)}: ${names.join(' ')}`)
                }
            }
        }
        return blocks.join('\n')
    }

    cocoTools["postSites"] = function (indexer, prefix, keep)
    {
        var file, info, site, sites, _272_35_

        sites = []
        for (file in indexer.files)
        {
            info = indexer.files[file]
            if (!keep(file))
            {
                continue
            }
            var list = ((_272_35_=info.posts) != null ? _272_35_ : [])
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                site = list[_a_]
                if (site.name.startsWith(prefix))
                {
                    sites.push(Object.assign({file:file},site))
                }
            }
        }
        sites.sort(function (a, b)
        {
            return a.name.localeCompare(b.name) || a.file.localeCompare(b.file) || a.line - b.line
        })
        return sites
    }

    cocoTools["OVERLAYS"] = ['menu','quicky','browse','saveas','droop','macro','clippo','context','finder','searcher','replacer','differ']
    cocoTools["queryKedOverlays"] = function (args)
    {
        var found, name, shown, unknown, _289_69_

        shown = cocoTools.OVERLAYS.filter(function (name)
        {
            return ked[name].visible()
        })
        if (_k_.empty(args.overlays))
        {
            return JSON.stringify(shown)
        }
        unknown = args.overlays.filter(function (name)
        {
            return !(_k_.in(name,cocoTools.OVERLAYS))
        })
        if (!_k_.empty(unknown))
        {
            return {error:`no such overlay: ${unknown.join(', ')}`}
        }
        found = {}
        var list = _k_.list(args.overlays)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            found[name] = cocoTools.overlayData(ked[name],(((_289_69_=args.rows) != null ? _289_69_ : 10)))
        }
        return JSON.stringify(found)
    }

    cocoTools["overlayData"] = function (overlay, rows)
    {
        var choices, data, lines, row

        data = {visible:overlay.visible()}
        if (!data.visible)
        {
            return data
        }
        if (!_k_.empty(overlay.input.current()))
        {
            data.input = overlay.input.current()
        }
        if (!_k_.empty((overlay.input2 != null ? overlay.input2.current() : undefined)))
        {
            data.input2 = overlay.input2.current()
        }
        choices = overlay.choices
        lines = choices.state.s.lines.map(function (line)
        {
            return kseg.str(line)
        })
        data.total = choices.numChoices()
        data.filtered = choices.numFiltered()
        if (!_k_.empty(lines))
        {
            row = choices.currentIndex()
            data.current = {row:row,text:lines[row]}
            if (rows > 0)
            {
                data.rows = lines.slice(0,rows)
            }
        }
        if ((overlay.diffed != null))
        {
            data.view = (overlay.diffed.visible() ? 'diff' : 'list')
            if (overlay.diffed.visible())
            {
                data.diff = cocoTools.diffData(overlay,rows)
            }
        }
        return data
    }

    cocoTools["diffData"] = function (overlay, rows)
    {
        var delta, diff, files

        delta = mode.get(overlay.diffed.state,'delta')
        files = delta.patch.map(function (file)
        {
            var _314_55_

            return ((_314_55_=file.newPath) != null ? _314_55_ : file.oldPath)
        })
        diff = {variant:(overlay.diffOnly ? 'file' : 'commit'),solo:delta.solo,side:(!delta.solo && delta.gammaEditor.hasFocus() ? 'old' : 'new'),files:files}
        diff.cursor = overlay.diffed.state.mainCursor()[1]
        diff.top = overlay.diffed.state.s.view[1]
        if (rows > 0)
        {
            diff.new = cocoTools.paneRows(overlay.diffed,rows)
            if (!delta.solo)
            {
                diff.old = cocoTools.paneRows(delta.gammaEditor,rows)
            }
        }
        return diff
    }

    cocoTools["paneRows"] = function (editor, rows)
    {
        var top

        top = editor.state.s.view[1]
        return editor.state.s.lines.slice(top,top + rows).map(function (line)
        {
            return kseg.str(line)
        })
    }

    cocoTools["modeData"] = function (inst)
    {
        var data, json, key, plain, value

        data = {}
        for (key in ((inst != null ? inst : {})))
        {
            value = ((inst != null ? inst : {}))[key]
            plain = cocoTools.plainValue(value,2)
            if (!(plain != null))
            {
                continue
            }
            json = JSON.stringify(plain)
            data[key] = (json.length > 200 ? `…${json.length} chars` : plain)
        }
        return data
    }

    cocoTools["plainValue"] = function (value, depth)
    {
        var inner, item, items, key, kind, plain

        kind = typeof(value)
        if (_k_.in(kind,['string','number','boolean']))
        {
            return value
        }
        if (kind !== 'object' || !(value != null) || depth <= 0)
        {
            return
        }
        if (value instanceof Array)
        {
            items = value.map(function (item)
            {
                return cocoTools.plainValue(item,depth - 1)
            })
            if (items.some(function (item)
                {
                    return !(item != null)
                }))
            {
                return
            }
            return items
        }
        if (Object.getPrototypeOf(value) !== Object.prototype)
        {
            return
        }
        plain = {}
        for (key in value)
        {
            item = value[key]
            inner = cocoTools.plainValue(item,depth - 1)
            if (!(inner != null))
            {
                return
            }
            plain[key] = inner
        }
        return plain
    }

    cocoTools["promptText"] = function ()
    {
        return ked.editor.state.textOfSelectionOrCursorLines().replace(/\n+$/,'')
    }

    cocoTools["currentLine"] = function (active, cwd)
    {
        var file, parts, spans, state

        if (active)
        {
            return `current  ${cocoTools.tabLine(active,false,cwd)}`
        }
        state = ked.editor.state
        file = state.currentFile()
        parts = [`current  ${(!_k_.empty((file)) ? cocoTools.relPath(file,cwd) : 'untitled')}`]
        if (!_k_.empty(file))
        {
            parts.push(`line ${state.mainCursor()[1] + 1}`)
        }
        spans = state.s.selections.map(function (rng)
        {
            return cocoTools.lineLabel(rng)
        })
        if (!_k_.empty(spans))
        {
            parts.push(`selected ${spans.join(' ')}`)
        }
        if (state.isDirty())
        {
            parts.push('unsaved')
        }
        return parts.join('  ')
    }

    cocoTools["tabLine"] = function (tab, dirty, cwd)
    {
        var line

        if (tab.kind === 'diff')
        {
            line = `diff ${tab.label}  ${slash.tilde(tab.dir)}`
        }
        else if (tab.file)
        {
            line = cocoTools.relPath(tab.file,cwd)
        }
        else if (tab.label)
        {
            line = `message ${tab.label}`
        }
        else
        {
            line = 'untitled'
        }
        return (dirty ? `${line}  unsaved` : line)
    }

    cocoTools["unsavedDiff"] = async function (file, text, cwd)
    {
        var old, rel

        rel = cocoTools.relPath(file,cwd)
        old = (fs.existsSync(file) ? file : '/dev/null')
        return await new Promise(function (resolve)
        {
            var child

            child = child_process.execFile('diff',['-u','--label',rel,'--label',`${rel} (unsaved)`,old,'-'],function (err, stdout)
            {
                return resolve(((stdout != null ? stdout : '')).replace(/\n$/,''))
            })
            return child.stdin.end(text)
        })
    }

    cocoTools["diagnosedText"] = async function (path)
    {
        var state

        state = ked.editor.state
        if (path === state.currentFile() && state.isDirty())
        {
            return state.getText()
        }
        try
        {
            return await fs.promises.readFile(path,'utf8')
        }
        catch (err)
        {
            return null
        }
    }

    cocoTools["relPath"] = function (file, cwd)
    {
        if (cwd && file.startsWith(cwd + '/'))
        {
            return file.slice(cwd.length + 1)
        }
        return file
    }

    cocoTools["lineSpan"] = function (rng)
    {
        var lineEnd

        lineEnd = rng[3]
        if (rng[2] === 0 && rng[3] > rng[1])
        {
            lineEnd -= 1
        }
        return [rng[1],lineEnd]
    }

    cocoTools["lineLabel"] = function (rng)
    {
        var lineEnd, lineStart

        ;[lineStart,lineEnd] = cocoTools.lineSpan(rng)
        return (lineStart === lineEnd ? `${lineStart + 1}` : `${lineStart + 1}-${lineEnd + 1}`)
    }

    return cocoTools
})()

export default cocoTools;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCO09BQXlCLFdBQXpCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ0osWUFBUjs7T0FDTSxXQUFaOztPQUNZLGFBQVo7O09BQ0gsb0JBQUE7T0FBYyxTQUFBOzs7QUFFakIsYUFBRDs7Ozs7SUFFSSxXQUFDLFVBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQTZFUixXQUFDLCtCQUFZOzs7O1FBRVQsT0FBTyxLQUFLO2FBQzJCLEdBQUcsV0FBVzs7b0JBQW5ELHVCQUF1Qjs7Y0FDdkIsSUFBSSxTQUFTO1FBQ2YsUUFBUSxJQUFJLE9BQU87UUFDbkIsUUFBUSxNQUFNLEVBQUU7UUFDaEIsSUFBSSxLQUFLLElBQUksS0FBSyxlQUFLLEtBQUssMEJBQU8sTUFBSyxFQUFFLEdBQUcsTUFBTSxTQUFTO1FBQzVELE1BQU0sYUFBYSxFQUFFLEtBQUksT0FBTzthQUM3QixLQUFLOztZQUNKLE9BQU8sS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLFVBQVUsRUFBRSxHQUFHLE1BQU0sU0FBUztZQUM1RCxNQUFNLGdCQUFnQixFQUFFLEVBQUUsS0FBSyxXQUFXLE1BQU0sT0FBTzs7OztZQUV2RCxNQUFNOzsyQkFDRSxRQUFRLElBQUk7OztJQUU1QixXQUFDLDZCQUFVOzs7O1FBRVAsY0FBUyxJQUFJLGFBQVksSUFBSSxLQUFLLElBQUksTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxLQUFLO1lBQ3hELE1BQU07O29CQUEzQixNQUFNLE1BQU07O3NCQUNVLE1BQU07O21CQUE1Qjs7NEJBQ1csTUFBTSxNQUFNLG9CQUFvQixNQUFNLE1BQU0sY0FBSzs7c0JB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
