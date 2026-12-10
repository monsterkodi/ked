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
    the main editor of ked as json. without parameters an overview: file, dirty, line count, view, size, main cursor, counts of cursors, selections and highlights, undo and redo depth, wrap, scaling, features. lines and columns are 1-based
    lines           bool: the lines in the view as text
    from            int: the text of the lines from this line on, to the line given by to or the end
    to              int: the last line of the text
    cursors         bool: the list of cursors as [line col]
    selections      bool: the list of selections as [line col line col]
    highlights      bool: the list of highlights as [line col endCol]
    syntax          bool: the syntax class and color of the character under the main cursor, the one before it at the end of a line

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
        var lines, path, state, upto, y, _98_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_98_41_=args.line) != null ? _98_41_ : 1)) - 1,0),lines.length - 1)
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
        var _117_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_117_113_=args.timeout) != null ? _117_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _123_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_123_29_=args.filePath) != null ? _123_29_ : ked.editor.state.currentFile())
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
        var found, key, keys, missing, rest, value, _164_28_

        keys = (((_164_28_=args.values) != null ? _164_28_ : [])).slice()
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
        var found, inst, name, state, unknown, _189_40_, _189_64_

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
            inst = ((_189_40_=mode.get(state,name)) != null ? _189_40_ : ((_189_64_=mode.states.get(state)) != null ? _189_64_[name] : undefined))
            found[name] = Object.assign({active:mode.isActive(state,name)},cocoTools.modeData(inst))
        }
        return JSON.stringify(found)
    }

    cocoTools["queryKedEditor"] = function (args, cwd)
    {
        var data, editor, file, from, state, syntax, to, total, x, y, _202_39_, _223_30_, _224_28_, _229_47_

        editor = ked.editor
        state = editor.state
        ;[x,y] = state.mainCursor()
        file = state.currentFile()
        data = {file:(!_k_.empty((file)) ? cocoTools.relPath(file,cwd) : null),name:editor.name,dirty:state.isDirty(),readOnly:((_202_39_=state.readOnly) != null ? _202_39_ : false),focus:editor.hasFocus(),lines:state.s.lines.length,view:{x:state.s.view[0],line:state.s.view[1] + 1},rows:editor.cells.rows,cols:editor.cells.cols,totalRows:state.totalRows(),cursor:{line:y + 1,col:x + 1},cursors:state.s.cursors.length,selections:state.s.selections.length,highlights:state.s.highlights.length,undo:state.h.length - 1,redo:state.r.length,wrap:{wrappable:state.wrappable,word:state.wrap.word,ranges:state.wrap.ranges.length},scaling:state.scaling,features:Object.keys(editor.feats).filter(function (f)
        {
            return editor.feats[f]
        })}
        if (args.cursors)
        {
            data.cursors = state.s.cursors.map(function (c)
            {
                return [c[1] + 1,c[0] + 1]
            })
        }
        if (args.selections)
        {
            data.selections = state.s.selections.map(function (r)
            {
                return [r[1] + 1,r[0] + 1,r[3] + 1,r[2] + 1]
            })
        }
        if (args.highlights)
        {
            data.highlights = state.s.highlights.map(function (s)
            {
                return [s[1] + 1,s[0] + 1,s[2] + 1]
            })
        }
        if (args.lines || (args.from != null) || (args.to != null))
        {
            total = state.s.lines.length
            from = ((_223_30_=args.from) != null ? _223_30_ : ((args.lines ? data.view.line : 1)))
            to = ((_224_28_=args.to) != null ? _224_28_ : (((args.from != null) ? total : data.view.line + data.rows - 1)))
            from = Math.max(1,from)
            to = Math.min(total,to)
            data.text = {from:from,to:to,lines:state.s.lines.slice(from - 1,to).map(function (l)
            {
                return kseg.str(l)
            })}
        }
        if (args.syntax)
        {
            syntax = ((_229_47_=editor.syntaxAtPos([x,y])) != null ? _229_47_ : editor.syntaxAtPos([x - 1,y]))
            data.syntax = (syntax ? {line:y + 1,col:syntax.x + 1,class:syntax.class,color:syntax.color} : null)
        }
        return JSON.stringify(data)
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
        var lines, _247_47_

        lines = ked.logfile.query((((_247_47_=args.amount) != null ? _247_47_ : 10)),args.match)
        if (_k_.empty(lines))
        {
            return 'no log lines'
        }
        return lines.join('\n')
    }

    cocoTools["queryKedIndex"] = function (args, cwd)
    {
        var blocks, detail, entries, entry, exclude, file, files, head, indexer, info, infos, keep, name, names, place, prj, rows, site, sites, text, _261_33_, _262_45_, _270_31_, _271_41_, _280_31_, _285_71_, _304_38_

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
        var list = ((_261_33_=args.classes) != null ? _261_33_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            entries = (((_262_45_=indexer.classes[name]) != null ? _262_45_ : [])).filter(function (c)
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
        var list2 = ((_270_31_=args.funcs) != null ? _270_31_ : [])
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            name = list2[_c_]
            infos = (((_271_41_=indexer.funcs[name]) != null ? _271_41_ : [])).filter(function (f)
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
        var list4 = ((_280_31_=args.posts) != null ? _280_31_ : [])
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
                detail = (site.kind === 'on' ? site.handler : (((_285_71_=site.args) != null ? _285_71_ : [])).join(' '))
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
                names = (((_304_38_=info.classes) != null ? _304_38_ : [])).filter(function (c)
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
        var file, info, site, sites, _314_35_

        sites = []
        for (file in indexer.files)
        {
            info = indexer.files[file]
            if (!keep(file))
            {
                continue
            }
            var list = ((_314_35_=info.posts) != null ? _314_35_ : [])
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
        var found, name, shown, unknown, _331_69_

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
            found[name] = cocoTools.overlayData(ked[name],(((_331_69_=args.rows) != null ? _331_69_ : 10)))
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
            var _356_55_

            return ((_356_55_=file.newPath) != null ? _356_55_ : file.oldPath)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCO09BQXlCLFdBQXpCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ0osWUFBUjs7T0FDTSxXQUFaOztPQUNZLGFBQVo7O09BQ0gsb0JBQUE7T0FBYyxTQUFBOzs7QUFFakIsYUFBRDs7Ozs7SUFFSSxXQUFDLFVBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQWdGUixXQUFDLCtCQUFZOzs7O1FBRVQsT0FBTyxLQUFLO2FBQzJCLEdBQUcsV0FBVzs7b0JBQW5ELHVCQUF1Qjs7Y0FDdkIsSUFBSSxTQUFTO1FBQ2YsUUFBUSxJQUFJLE9BQU87UUFDbkIsUUFBUSxNQUFNLEVBQUU7UUFDaEIsSUFBSSxLQUFLLElBQUksS0FBSyxlQUFLLEtBQUssMEJBQU8sTUFBSyxFQUFFLEdBQUcsTUFBTSxTQUFTO1FBQzVELE1BQU0sYUFBYSxFQUFFLEtBQUksT0FBTzthQUM3QixLQUFLOztZQUNKLE9BQU8sS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLFVBQVUsRUFBRSxHQUFHLE1BQU0sU0FBUztZQUM1RCxNQUFNLGdCQUFnQixFQUFFLEVBQUUsS0FBSyxXQUFXLE1BQU0sT0FBTzs7OztZQUV2RCxNQUFNOzsyQkFDRSxRQUFRLElBQUk7OztJQUU1QixXQUFDLDZCQUFVOzs7O1FBRVAsY0FBUyxJQUFJLGFBQVksSUFBSSxLQUFLLElBQUksTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxLQUFLO1lBQ3hELE1BQU07O29CQUEzQixNQUFNLE1BQU07O3NCQUNVLE1BQU07O21CQUE1Qjs7NEJBQ1csTUFBTSxNQUFNLG9CQUFvQixNQUFNLE1BQU0sY0FBSzs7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
