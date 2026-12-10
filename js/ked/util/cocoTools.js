var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var cocoTools

import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"
import ansi from "../../kxk/ansi.js"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

import belt from "../edit/tool/belt.js"

import fishy from "./fishy.js"
import config from "./config.js"

import vterm from "../view/screen/vterm.js"

import mode from "../edit/mode.js"
import editor from "../edit/editor.js"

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

sendKeys
    send keys to ked as if the user pressed them, to open popups, move around, toggle modes or type text. refused while a buffer has unsaved changes. quit and save combos are not allowed. the keys run in order, a few milliseconds apart, and ked redraws afterwards
    keys            strings: key combos like cmd+f, down, return, esc, shift+alt+f, or type:text to type the text character by character
    delay           int: milliseconds to wait after each key and each typed character, default 20, at most 2000. use a larger one when the user wants to follow along
    screen          bool: answer with the screen text after the keys instead of only the number of keys

queryKedFiles
    what the user has open in ked: the current file with the cursor line, the selected lines and their text, and whether it has unsaved changes. use it to see what the user looks at or refers to, like "this function" or "the selection"
    unsavedChanges  bool: include a unified diff of each buffer with unsaved changes against its file on disk
    tabs            bool: include the tabs: parked files, diff tabs and message tabs

queryKedConfig
    current ked config as json. without keys the whole config except the long sourceFileExtensions list, ask for that one by name
    value           string: key of a single value to return
    values          strings: keys of multiple values to return

queryKedModes
    which modes are active in an editor as json, and with modes the plain data of those mode instances
    modes           strings: the names of the modes to query
    editor          string: the name of the editor, default editor, the main one. an unknown name answers with the known names
    
queryKedOverlays
    the popups of ked: menu quicky browse saveas droop macro clippo context finder searcher replacer differ. without parameters the names of the shown ones as a json list. with overlays the state of each: its input text, the number of choices, the current choice and the first rows, and the names of its editors, to use with the editor parameter of queryKedEditor and queryKedModes. the differ has a view, list or diff, and in the diff view the files and the visible rows of the new and old pane
    overlays        strings: the names of the overlays to inspect
    rows            int: how many rows to list per overlay and per diff pane, default 10

queryKedEditor
    an editor of ked as json, the main one by default. without parameters an overview: file, visible, dirty, line count, view, size, main cursor, counts of cursors, selections and highlights, undo and redo depth, wrap, scaling, features. lines and columns are 1-based. the editors inside the popups and the diff panes are reached by name, see queryKedOverlays
    editor          string: the name of the editor, default editor. an unknown name answers with the known names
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
    img             bool: list the image placements after the text: name, id.placement, row, col, size in px, offset in the cell, z

queryKedLog
    logged lines
    amount          int: maximal number of lines
    match           string: only include lines that match

queryKedPosts
    the last posts on ked's event bus, one per line: #counter time name and a short summary of the payload, strings and plain values as they are, objects as {key:value}, arrays as [length], class instances as <Name>. the newest last. redraw is not recorded. use sendKeys and then this to see what a key press set in motion
    match           string: only the posts whose name starts with this text
    amount          int: how many of the newest posts, default 20
    since           int: only the posts after this counter, to see what happened since the last call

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
        var lines, path, state, upto, y, _113_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_113_41_=args.line) != null ? _113_41_ : 1)) - 1,0),lines.length - 1)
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
        var _132_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_132_113_=args.timeout) != null ? _132_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _138_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_138_29_=args.filePath) != null ? _138_29_ : ked.editor.state.currentFile())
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

    cocoTools["BLOCKED_KEYS"] = ['cmd+q','alt+q','ctrl+q','cmd+s','ctrl+s','shift+cmd+s','shift+ctrl+s']
    cocoTools["sendKeys"] = async function (args)
    {
        var char, delay, event, key, keys, _181_25_, _192_62_

        keys = ((_181_25_=args.keys) != null ? _181_25_ : [])
        if (_k_.empty(keys))
        {
            return {error:'no keys'}
        }
        var list = _k_.list(keys)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            if (_k_.in(key,cocoTools.BLOCKED_KEYS))
            {
                return {error:`not allowed: ${key}`}
            }
        }
        if (ked.editor.state.isDirty() || ked.title.titletabs.anyDirty())
        {
            post.emit('message',{error:'keys refused'})
            return {error:'unsaved changes'}
        }
        delay = (Number.isFinite(args.delay) ? Math.min(Math.max(args.delay,0),2000) : 20)
        var list1 = _k_.list(keys)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            key = list1[_b_]
            if (key.startsWith('type:'))
            {
                var list2 = _k_.list(Array.from(key.slice(5)))
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    char = list2[_c_]
                    event = ((_192_62_=ked.t.parseRaw(Buffer.from(char))) != null ? _192_62_ : ked.t.keyEventForChar(char))
                    if (event)
                    {
                        ked.t.emit('key',event.combo,event)
                    }
                    await sleep(delay)
                }
            }
            else
            {
                event = (key.length === 1 ? ked.t.keyEventForChar(key) : ked.t.keyEventForCombo(key,((key === 'return' ? '\n' : ''))))
                ked.t.emit('key',event.combo,event)
                await sleep(delay)
            }
        }
        await sleep(50)
        ked.draw()
        if (args.screen)
        {
            return cocoTools.queryKedScreen({})
        }
        return `sent ${keys.length} keys`
    }

    cocoTools["queryKedConfig"] = function (args)
    {
        var found, key, keys, missing, rest, value, _206_28_

        keys = (((_206_28_=args.values) != null ? _206_28_ : [])).slice()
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

    cocoTools["editorNamed"] = function (name)
    {
        var found

        name = (name != null ? name : 'editor')
        found = editor.instances[name]
        if (found)
        {
            return {editor:found}
        }
        return {error:`no such editor: ${name}, known: ${Object.keys(editor.instances).join(', ')}`}
    }

    cocoTools["queryKedModes"] = function (args)
    {
        var found, inst, name, named, state, unknown, _240_40_, _240_64_

        named = cocoTools.editorNamed(args.editor)
        if (named.error)
        {
            return named
        }
        state = named.editor.state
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
            inst = ((_240_40_=mode.get(state,name)) != null ? _240_40_ : ((_240_64_=mode.states.get(state)) != null ? _240_64_[name] : undefined))
            found[name] = Object.assign({active:mode.isActive(state,name)},cocoTools.modeData(inst))
        }
        return JSON.stringify(found)
    }

    cocoTools["queryKedEditor"] = function (args, cwd)
    {
        var data, ed, file, from, named, state, syntax, to, total, x, y, _256_39_, _277_30_, _278_28_, _283_43_

        named = cocoTools.editorNamed(args.editor)
        if (named.error)
        {
            return named
        }
        ed = named.editor
        state = ed.state
        ;[x,y] = state.mainCursor()
        file = state.currentFile()
        data = {file:(ed === ked.editor && !_k_.empty((file)) ? cocoTools.relPath(file,cwd) : null),name:ed.name,visible:ed.visible(),dirty:state.isDirty(),readOnly:((_256_39_=state.readOnly) != null ? _256_39_ : false),focus:ed.hasFocus(),lines:state.s.lines.length,view:{x:state.s.view[0],line:state.s.view[1] + 1},rows:ed.cells.rows,cols:ed.cells.cols,totalRows:state.totalRows(),cursor:{line:y + 1,col:x + 1},cursors:state.s.cursors.length,selections:state.s.selections.length,highlights:state.s.highlights.length,undo:state.h.length - 1,redo:state.r.length,wrap:{wrappable:state.wrappable,word:state.wrap.word,ranges:state.wrap.ranges.length},scaling:state.scaling,features:Object.keys(ed.feats).filter(function (f)
        {
            return ed.feats[f]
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
            from = ((_277_30_=args.from) != null ? _277_30_ : ((args.lines ? data.view.line : 1)))
            to = ((_278_28_=args.to) != null ? _278_28_ : (((args.from != null) ? total : data.view.line + data.rows - 1)))
            from = Math.max(1,from)
            to = Math.min(total,to)
            data.text = {from:from,to:to,lines:state.s.lines.slice(from - 1,to).map(function (l)
            {
                return kseg.str(l)
            })}
        }
        if (args.syntax)
        {
            syntax = ((_283_43_=ed.syntaxAtPos([x,y])) != null ? _283_43_ : ed.syntaxAtPos([x - 1,y]))
            data.syntax = (syntax ? {line:y + 1,col:syntax.x + 1,class:syntax.class,color:syntax.color} : null)
        }
        return JSON.stringify(data)
    }

    cocoTools["queryKedScreen"] = function (args)
    {
        var frame, lines, term, text

        frame = ked.screen.lastFrame
        if (!frame)
        {
            return {error:'no frame drawn yet'}
        }
        term = new vterm(frame.cols,frame.rows)
        term.feed(frame.bytes)
        text = term.text().join('\n')
        if (args.fg || args.bg)
        {
            text = term.colored().join('\n')
            if (!args.fg)
            {
                text = ansi.stripFG(text)
            }
            if (!args.bg)
            {
                text = ansi.stripBG(text)
            }
        }
        if (!args.img)
        {
            return text
        }
        lines = ked.t.placedImages().map(function (img)
        {
            var name, _300_41_

            name = ((_300_41_=ked.t.imgNames[img.i]) != null ? _300_41_ : 'image')
            return `${name} #${img.i}.${img.p} row ${img.y + 1} col ${img.x + 1} ${img.pw}x${img.ph}px +${img.px},${img.py} z${img.z}`
        })
        return `${text}\n\nimages\n${(!_k_.empty((lines)) ? lines.join('\n') : 'none')}`
    }

    cocoTools["queryKedLog"] = function (args)
    {
        var lines, _306_47_

        lines = ked.logfile.query((((_306_47_=args.amount) != null ? _306_47_ : 10)),args.match)
        if (_k_.empty(lines))
        {
            return 'no log lines'
        }
        return lines.join('\n')
    }

    cocoTools["queryKedPosts"] = function (args)
    {
        var entries, _312_84_

        entries = post.recent({match:args.match,since:args.since,amount:(((_312_84_=args.amount) != null ? _312_84_ : 20))})
        if (_k_.empty(entries))
        {
            return (!_k_.empty((args.since)) ? `no posts after #${args.since}` : 'no posts')
        }
        return entries.map(function (e)
        {
            return cocoTools.postLine(e)
        }).join('\n')
    }

    cocoTools["postLine"] = function (entry)
    {
        var date, line, stamp

        date = new Date(entry.time)
        stamp = date.toTimeString().slice(0,8) + '.' + String(date.getMilliseconds()).padStart(3,'0')
        line = `#${entry.n} ${stamp} ${entry.name}`
        if (!_k_.empty(entry.args))
        {
            line += ` ${entry.args}`
        }
        return line
    }

    cocoTools["queryKedIndex"] = function (args, cwd)
    {
        var blocks, detail, entries, entry, exclude, file, files, head, indexer, info, infos, keep, name, names, place, prj, rows, site, sites, text, _335_33_, _336_45_, _344_31_, _345_41_, _354_31_, _359_71_, _378_38_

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
        var list = ((_335_33_=args.classes) != null ? _335_33_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            entries = (((_336_45_=indexer.classes[name]) != null ? _336_45_ : [])).filter(function (c)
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
        var list2 = ((_344_31_=args.funcs) != null ? _344_31_ : [])
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            name = list2[_c_]
            infos = (((_345_41_=indexer.funcs[name]) != null ? _345_41_ : [])).filter(function (f)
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
        var list4 = ((_354_31_=args.posts) != null ? _354_31_ : [])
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
                detail = (site.kind === 'on' ? site.handler : (((_359_71_=site.args) != null ? _359_71_ : [])).join(' '))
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
                names = (((_378_38_=info.classes) != null ? _378_38_ : [])).filter(function (c)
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
        var file, info, site, sites, _388_35_

        sites = []
        for (file in indexer.files)
        {
            info = indexer.files[file]
            if (!keep(file))
            {
                continue
            }
            var list = ((_388_35_=info.posts) != null ? _388_35_ : [])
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
        var found, name, shown, unknown, _405_69_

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
            found[name] = cocoTools.overlayData(ked[name],(((_405_69_=args.rows) != null ? _405_69_ : 10)))
        }
        return JSON.stringify(found)
    }

    cocoTools["overlayData"] = function (overlay, rows)
    {
        var choices, data, gamma, lines, names, row

        data = {visible:overlay.visible()}
        if (!data.visible)
        {
            return data
        }
        names = [(overlay.input != null ? overlay.input.name : undefined),(overlay.input2 != null ? overlay.input2.name : undefined),(overlay.choices != null ? overlay.choices.name : undefined),(overlay.diffed != null ? overlay.diffed.name : undefined)]
        gamma = `${(overlay.diffed != null ? overlay.diffed.name : undefined)}_gamma`
        if (editor.instances[gamma])
        {
            names.push(gamma)
        }
        data.editors = names.filter(function (n)
        {
            return (n != null)
        })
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
            var _434_55_

            return ((_434_55_=file.newPath) != null ? _434_55_ : file.oldPath)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCO09BQXlCLFdBQXpCOztPQUNBLFVBQUE7SUFBUzs7T0FDQSxXQUFQOztPQUNPLFlBQUE7T0FBTSxhQUFBOztPQUNKLFlBQVI7O09BQ00sV0FBWjtPQUFpQixhQUFqQjs7T0FDWSxhQUFaOztPQUNILG9CQUFBO09BQWMsU0FBQTs7O0FBRWpCLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQThGUixXQUFDLCtCQUFZOzs7O1FBRVQsT0FBTyxLQUFLO2FBQzJCLEdBQUcsV0FBVzs7b0JBQW5ELHVCQUF1Qjs7Y0FDdkIsSUFBSSxTQUFTO1FBQ2YsUUFBUSxJQUFJLE9BQU87UUFDbkIsUUFBUSxNQUFNLEVBQUU7UUFDaEIsSUFBSSxLQUFLLElBQUksS0FBSyxnQkFBSyxLQUFLLDJCQUFPLE1BQUssRUFBRSxHQUFHLE1BQU0sU0FBUztRQUM1RCxNQUFNLGFBQWEsRUFBRSxLQUFJLE9BQU87YUFDN0IsS0FBSzs7WUFDSixPQUFPLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEVBQUUsR0FBRyxNQUFNLFNBQVM7WUFDNUQsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEtBQUssV0FBVyxNQUFNLE9BQU87Ozs7WUFFdkQsTUFBTTs7MkJBQ0UsUUFBUSxJQUFJOzs7SUFFNUIsV0FBQyw2QkFBVTs7OztRQUVQLGNBQVMsSUFBSSxhQUFZLElBQUksS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLElBQUksS0FBSztZQUN4RCxNQUFNOztvQkFBM0IsTUFBTSxNQUFNOztzQkFDVSxNQUFNOzttQkFBNUI7OzRCQUNXLE1BQU0sTUFBTSxvQkFBb0IsTUFBTSxNQUFNLGNBQUs7O3NCQUFTLEVBQUUsVUFBVSxFQUFFO1dBQVEsS0FBSzs7O0lBRXRHLFdBQUMsMEJBQWE7Ozs7c0JBRWtCLEtBQUs7O29CQUEvQixNQUFNOztRQUNSLEtBQUssS0FBSyxVQUFVLEtBQUssT0FBTSxxQkFBYyxLQUFLLFNBQVEsS0FBSyxNQUFLLEtBQUssS0FBSyxLQUFLLHFCQUFTLEtBQUssK0JBQVU7ZUFDM0c7OztJQUVKLFdBQUMsZ0NBQWE7Ozs7YUFFd0IsT0FBTyxJQUFJOztvQkFBM0MsTUFBTTs7UUFDUixrQkFBTyxLQUFLLCtCQUFXLElBQUksT0FBTyxNQUFNO3NCQUNiOztvQkFBekIsTUFBTTs7WUFDOEIsTUFBTSxJQUFJLFVBQVM7O29CQUF2RCwwQkFBMEI7O1FBQzVCLGFBQVEsVUFBVSxjQUFjO2NBQ087O29CQUFyQyx1QkFBdUI7O1FBQ3pCLE9BQU8sTUFBTSxNQUFNLE1BQUssS0FBSyxPQUFNO3NCQUNEOzttQ0FBaEI7O2VBQ2xCLEtBQUssY0FBSzs7c0JBQVcsSUFBSSxJQUFFLEtBQUssSUFBSSxJQUFFLEtBQUssSUFBSSxRQUFRLElBQUk7V0FBTyxLQUFLOzs7SUFFM0UsV0FBQyxrQ0FBZSxNQUFLOzs7O1FBRWpCLFFBQVEsSUFBSSxPQUFPO1FBQ25CLE9BQVEsSUFBSSxNQUFNO1FBQ2xCLFFBQVMsVUFBVSxZQUFZLEtBQUssT0FBTztZQUN4QyxLQUFLOztnQ0FDTyxLQUFLOzs7Z0JBQVo7Z0JBQ0EsS0FBSyxpQkFBaUIsVUFBVSxRQUFRLElBQUksS0FBSyxRQUFRLEtBQUs7OztRQUN0RSxVQUFVLEtBQUssS0FBSzthQUNiLEtBQUsscUJBQWlCLE1BQU0sRUFBRTs7WUFDakMsT0FBTyx3QkFBd0IsTUFBTTs7WUFDdEMsS0FBSzs7WUFDSixPQUFPLE1BQU07aUJBQ04sS0FBSyxzQkFBaUIsVUFBVSxNQUFNOztnQkFDekMsYUFBUSxVQUFVLFlBQVksS0FBSyxNQUFNLFVBQVU7Z0JBQ25ELE9BQU8sS0FBSzs7aUNBQ0wsS0FBSzs7O2dCQUFaO3FCQUNnQixJQUFJLFNBQVksS0FBSyxRQUFROztvQkFBN0M7O2dCQUNBLGFBQVEsVUFBVSxZQUFZLElBQUksS0FBSyxLQUFLLElBQUksSUFBSSxNQUFNLEVBQUUsT0FBTztnQkFDbkUsT0FBTyxLQUFLOzs7ZUFDcEIsT0FBTyxpQkFBUTs7OEJBQWdCO1dBQU8sS0FBSzs7O0lBRS9DLFdBQUMseUJBQVk7O1lBRU4sSUFBSSxPQUFPLE1BQU0sYUFBYSxJQUFJLE1BQU0sVUFBVTs7WUFDakQsS0FBSyxLQUFLLFdBQVUsTUFBTTtvQkFDeEIsTUFBTTs7UUFDWjs7bUJBQWUsSUFBSTtXQUFXO2VBQzlCOzs7SUFFSixXQUFDLGtCQUFlLFFBQVEsUUFBUSxTQUFTLFFBQVEsU0FBUyxjQUFjO0lBRXhFLFdBQUMsNkJBQVU7Ozs7UUFFUCxrQkFBTyxLQUFLO3NCQUNlOztvQkFBekIsTUFBTTs7NEJBQ0c7OztZQUFQO3VCQUNpQyxJQUFPLFVBQVU7O3dCQUFoRCxzQkFBc0I7OztZQUN6QixJQUFJLE9BQU8sTUFBTSxhQUFhLElBQUksTUFBTSxVQUFVOztZQUNqRCxLQUFLLEtBQUssV0FBVSxNQUFNO29CQUN4QixNQUFNOztRQUNaLFNBQVEsT0FBTyxTQUFTLEtBQUssU0FBUyxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssTUFBTSxHQUFHLFFBQVE7NkJBQ25FOzs7WUFBUDtnQkFDRyxJQUFJLFdBQVc7O3FDQUNGLE1BQU0sS0FBSyxJQUFJLE1BQU07OztvQkFBN0I7b0JBQ0EsbUJBQVEsSUFBSSxFQUFFLFNBQVMsT0FBTyxLQUFLLDZCQUFTLElBQUksRUFBRSxnQkFBZ0I7d0JBQzVCOzt3QkFBdEMsSUFBSSxFQUFFLEtBQUssTUFBTSxNQUFNLE1BQU07OzBCQUMzQixNQUFNOzs7OztnQkFFWixTQUFRLElBQUksV0FBVSxJQUFJLElBQUksRUFBRSxnQkFBZ0IsT0FBTyxJQUFJLEVBQUUsaUJBQWlCLE1BQUssUUFBTyxXQUFXLE9BQU87Z0JBQzVHLElBQUksRUFBRSxLQUFLLE1BQU0sTUFBTSxNQUFNO3NCQUMzQixNQUFNOzs7Y0FDZCxNQUFNO1FBQ1IsSUFBSTtZQUM2QixLQUFLOzttQkFBcEMsVUFBVTs7dUJBQ0osS0FBSzs7O0lBRWpCLFdBQUMsNkJBQWdCOzs7O1FBRWIsbUJBQVEsS0FBSyxrQ0FBYTthQUNDLEtBQUs7O1lBQWhDLEtBQUssUUFBUSxLQUFLOztzQkFDVDs7WUFDTCxPQUFPLE9BQU8sVUFBVSxPQUFPO21CQUN4QixLQUFLO21CQUNWLEtBQUssVUFBVTs7UUFDckI7UUFDQTs0QkFDVzs7O1lBQVA7WUFDQSxRQUFRLE9BQU8sSUFBSTtjQUNoQixpQkFBUyxNQUFNLE9BQU8sUUFBVyxRQUFRLEtBQUs7O3VCQUNBOztvQkFBbkQsc0JBQXNCLFFBQVEsS0FBSzs7YUFDRSxLQUFLLG9CQUFlLEtBQUs7O21CQUE5RCxLQUFLLFVBQVUsTUFBTSxLQUFLOztlQUM1QixLQUFLLFVBQVU7OztJQUNuQixXQUFDLDBCQUFhOzs7O1FBRVYsUUFBQSxlQUFBLE9BQVE7UUFDUixRQUFRLE9BQU8sVUFBVTtZQUNQOztvQkFBaEIsT0FBTzs7Z0JBQ1QseUJBQXlCLGdCQUFnQixPQUFPLEtBQUssT0FBTyxXQUFXLEtBQUs7OztJQUVoRixXQUFDLDRCQUFlOzs7O1FBRVosUUFBUSxVQUFVLFlBQVksS0FBSztZQUN4QixNQUFNOzttQkFBZjs7UUFDRixRQUFRLE1BQU0sT0FBTztRQUNyQjtzQkFDUyxLQUFLOztnQ0FDRSxLQUFLOzs7Z0JBQWI7Z0JBQ0EsTUFBTSxRQUFRLEtBQUssU0FBUyxNQUFNOzttQkFDcEMsS0FBSyxVQUFVOztRQUNyQixVQUFVLEtBQUssTUFBTSxpQkFBUTs7NEJBQVMsS0FBWSxLQUFLOzt1QkFDRDs7b0JBQXBELHVCQUF1QixRQUFRLEtBQUs7OzZCQUMxQixLQUFLOzs7WUFBYjtZQUNBLGtCQUFPLEtBQUssSUFBSSxNQUFNLHVDQUFRLEtBQUssT0FBTyxJQUFJLDJCQUFRO1lBQ3RELE1BQU0sUUFBUSxPQUFPLFFBQVEsT0FBTyxLQUFLLFNBQVMsTUFBTSxPQUFPLFVBQVUsU0FBUzs7ZUFDdEYsS0FBSyxVQUFVOzs7SUFDbkIsV0FBQyw2QkFBZ0IsTUFBSzs7OztRQUVsQixRQUFRLFVBQVUsWUFBWSxLQUFLO1lBQ3hCLE1BQU07O21CQUFmOztRQUNGLEtBQVMsTUFBTTtRQUNmLFFBQVMsR0FBRztVQUNYLEVBQUUsS0FBTSxNQUFNO1FBQ2YsT0FBUyxNQUFNO1FBQ2YsUUFDSSxNQUFZLE9BQU0sSUFBSSxzQkFBaUIsU0FBUSxVQUFVLFFBQVEsS0FBSyxPQUFPLE1BQzdFLEtBQVksR0FBRyxLQUNmLFFBQVksR0FBRyxVQUNmLE1BQVksTUFBTSxVQUNsQixvQkFBWSxNQUFNLCtCQUFXLE9BQzdCLE1BQVksR0FBRyxXQUNmLE1BQVksTUFBTSxFQUFFLE1BQU0sT0FDMUIsTUFBYSxFQUFFLE1BQU0sRUFBRSxLQUFLLEdBQUcsS0FBSyxNQUFNLEVBQUUsS0FBSyxLQUFHLEdBQ3BELEtBQVksR0FBRyxNQUFNLEtBQ3JCLEtBQVksR0FBRyxNQUFNLEtBQ3JCLFVBQVksTUFBTSxZQUNsQixRQUFhLEtBQUssSUFBRSxFQUFFLElBQUksSUFBRSxHQUM1QixRQUFZLE1BQU0sRUFBRSxRQUFRLE9BQzVCLFdBQVksTUFBTSxFQUFFLFdBQVcsT0FDL0IsV0FBWSxNQUFNLEVBQUUsV0FBVyxPQUMvQixLQUFZLE1BQU0sRUFBRSxTQUFPLEVBQzNCLEtBQVksTUFBTSxFQUFFLE9BQ3BCLE1BQWEsVUFBVSxNQUFNLFVBQVUsS0FBSyxNQUFNLEtBQUssS0FBSyxPQUFPLE1BQU0sS0FBSyxPQUFPLFFBQ3JGLFFBQVksTUFBTSxRQUNsQixTQUFZLE9BQU8sS0FBSyxHQUFHLE9BQU8saUJBQVE7O21CQUFNLEdBQUcsTUFBTTs7WUFDSSxLQUFLOztZQUF0RSxLQUFLLFVBQWEsTUFBTSxFQUFFLFFBQVEsY0FBSzs7d0JBQU8sRUFBRSxLQUFHLEVBQUUsRUFBRSxLQUFHOzs7WUFDd0IsS0FBSzs7WUFBdkYsS0FBSyxhQUFhLE1BQU0sRUFBRSxXQUFXLGNBQUs7O3dCQUFPLEVBQUUsS0FBRyxFQUFFLEVBQUUsS0FBRyxFQUFFLEVBQUUsS0FBRyxFQUFFLEVBQUUsS0FBRzs7O1lBQ0EsS0FBSzs7WUFBaEYsS0FBSyxhQUFhLE1BQU0sRUFBRSxXQUFXLGNBQUs7O3dCQUFPLEVBQUUsS0FBRyxFQUFFLEVBQUUsS0FBRyxFQUFFLEVBQUUsS0FBRzs7O1lBQ2pFLEtBQUssVUFBUyxLQUFLLGtCQUFTLEtBQUs7O1lBQ2hDLFFBQVEsTUFBTSxFQUFFLE1BQU07WUFDdEIsa0JBQVEsS0FBSyw2QkFBUSxLQUFLLFFBQVEsS0FBSyxLQUFLLE9BQU87WUFDbkQsZ0JBQVEsS0FBSyw0QkFBTSxLQUFLLGdCQUFRLFFBQVEsS0FBSyxLQUFLLE9BQUssS0FBSyxPQUFLO1lBQ2pFLE9BQVEsS0FBSyxJQUFJLEVBQUU7WUFDbkIsS0FBUSxLQUFLLElBQUksTUFBTTtZQUN2QixLQUFLLFFBQU8sS0FBSyxLQUFLLEdBQUcsR0FBRyxNQUFNLE1BQU0sRUFBRSxNQUFNLE1BQU0sT0FBSyxFQUFFLElBQUksY0FBSzs7dUJBQU0sS0FBSyxJQUFJOzs7WUFDdEYsS0FBSzs7WUFDSixvQkFBUyxHQUFHLGFBQWEsRUFBRSwwQkFBTSxHQUFHLGFBQWEsSUFBRSxFQUFFO1lBQ3JELEtBQUssVUFBUyxVQUFVLEtBQUssSUFBRSxFQUFFLElBQUksT0FBTyxJQUFFLEVBQUUsTUFBTSxPQUFPLE1BQU0sTUFBTSxPQUFPLFNBQVM7O2VBQzdGLEtBQUssVUFBVTs7O0lBRW5CLFdBQUMsNkJBQWdCOzs7O1FBRWIsUUFBUSxJQUFJLE9BQU87YUFDaUI7O29CQUFsQyxNQUFNOztRQUNSLFdBQVcsTUFBTSxNQUFNLEtBQUssTUFBTTtRQUNsQyxLQUFLLEtBQUssTUFBTTtRQUNoQixPQUFPLEtBQUssT0FBTyxLQUFLO1lBQ3JCLEtBQUssTUFBTSxLQUFLOztZQUNmLE9BQU8sS0FBSyxVQUFVLEtBQUs7aUJBQ0ssS0FBSzs7Z0JBQXJDLE9BQU8sS0FBSyxRQUFROztpQkFDWSxLQUFLOztnQkFBckMsT0FBTyxLQUFLLFFBQVE7OzthQUNWLEtBQUs7O21CQUFqQjs7UUFDRixRQUFRLElBQUksRUFBRSxlQUFlLGNBQUs7Ozs7WUFDOUIsa0JBQU8sSUFBSSxFQUFFLFNBQVMsSUFBSSx5QkFBSztzQkFDNUIsU0FBUyxJQUFJLEtBQUssSUFBSSxTQUFTLElBQUksSUFBRSxTQUFTLElBQUksSUFBRSxLQUFLLElBQUksTUFBTSxJQUFJLFNBQVMsSUFBSSxNQUFNLElBQUksT0FBTyxJQUFJOztrQkFDN0csZ0NBQXlCLFVBQVMsTUFBTSxLQUFLLFFBQVE7OztJQUU1RCxXQUFDLDBCQUFhOzs7O1FBRVYsUUFBUSxJQUFJLFFBQVEsa0JBQU8sS0FBSyw2QkFBUyxLQUFJLEtBQUs7c0JBQ3hCOzttQkFBeEI7O2VBQ0YsTUFBTSxLQUFLOzs7SUFFZixXQUFDLDRCQUFlOzs7O1FBRVosVUFBVSxLQUFLLFFBQU8sTUFBTSxLQUFLLE1BQU0sTUFBTSxLQUFLLE1BQU0sbUJBQVEsS0FBSyw2QkFBUztzQkFDckU7O2dDQUNHLEtBQUssNkJBQTRCLEtBQUssVUFBVTs7ZUFDNUQsUUFBUSxjQUFLOzttQkFBTSxVQUFVLFNBQVM7V0FBRyxLQUFLOzs7SUFFbEQsV0FBQyx1QkFBVTs7OztRQUVQLFdBQVksS0FBSyxNQUFNO1FBQ3ZCLFFBQVEsS0FBSyxlQUFlLE1BQU0sRUFBRSxLQUFLLE1BQU0sT0FBTyxLQUFLLG1CQUFtQixTQUFTLEVBQUU7UUFDekYsV0FBWSxNQUFNLEtBQUssU0FBUyxNQUFNO3VCQUNKLE1BQU07O1lBQXhDLFlBQVksTUFBTTs7ZUFDbEI7OztJQUlKLFdBQUMsNEJBQWUsTUFBSzs7OztRQUVqQixVQUFVLElBQUk7UUFDZCxXQUFVLEtBQUssV0FBVyxPQUFPLElBQUk7UUFDckMsaUJBQVc7OzRCQUFTLE1BQU0sSUFBSSxNQUFhOztRQUMzQyxrQkFBVyxNQUFLOztzQkFBWSxVQUFVLFFBQVEsS0FBSyxRQUFPOztRQUMxRDs4QkFFWSxLQUFLOzs7WUFBYjtZQUNBLHNCQUFXLFFBQVEsUUFBUSxpQ0FBWSxpQkFBUTs7dUJBQU0sS0FBSyxFQUFFOzswQkFDbkI7O2dCQUF6QyxPQUFPLGtCQUFrQjs7aUNBQ1o7OztnQkFBVDtnQkFDQSxnQkFBZ0IsUUFBUSxNQUFNLE1BQU0sS0FBSyxNQUFNO29CQUNsQixNQUFNOztvQkFBbkMsYUFBYSxNQUFNOztnQkFDbkIsT0FBTyxPQUFPLE9BQU8sTUFBTSxTQUFTLGVBQU0sR0FBRTs7MkJBQU0sRUFBRSxPQUFPLEVBQUU7O2dCQUM3RCxPQUFPLE1BQU0sTUFBTSxPQUFPLEtBQUssY0FBSzs7Z0NBQVcsRUFBRSxTQUFRLEVBQUUsU0FBUyxNQUFNLE9BQUssRUFBRSxRQUFRLE1BQU0sTUFBSyxFQUFFO29CQUFTLEtBQUs7OzsrQkFFaEgsS0FBSzs7O1lBQWI7WUFDQSxvQkFBUyxRQUFRLE1BQU0saUNBQVksaUJBQVE7O3VCQUFNLEtBQUssRUFBRTs7MEJBQ2hCOztnQkFBeEMsT0FBTyxpQkFBaUI7O2lDQUNaOzs7Z0JBQVI7Z0JBQ0EsVUFBVyxRQUFRLE1BQU0sS0FBSyxLQUFLLEtBQUs7b0JBQ1osS0FBSzs7b0JBQWpDLFlBQVksS0FBSzs7b0JBQ0QsS0FBSzs7b0JBQXJCLFFBQVE7O29CQUNRLEtBQUs7O29CQUFyQixRQUFROztnQkFDUixPQUFPLEtBQUs7OzsrQkFFUixLQUFLOzs7WUFBYjtZQUNBLFFBQVEsVUFBVSxVQUFVLFFBQVEsS0FBSzswQkFDRDs7Z0JBQXhDLE9BQU8saUJBQWlCOztpQ0FDWjs7O2dCQUFSO2dCQUNBLFVBQVcsS0FBSyxRQUFRLEtBQUssUUFBUSxNQUFNLEtBQUssS0FBSyxLQUFLLE9BQUs7Z0JBQy9ELFVBQVMsS0FBSyxTQUFRLE9BQU8sS0FBSyxzQkFBVyxLQUFLLGdDQUFXLEtBQUs7K0JBQ3BDOztvQkFBOUIsWUFBWTs7Z0JBQ1osT0FBTyxLQUFLOzs7dUJBRVgsS0FBSzs7WUFDVixNQUFNLE9BQU8sSUFBSSxLQUFLO2lCQUN3Qjs7d0JBQTVDLHdCQUF3QixLQUFLOztZQUMvQixRQUFRLE9BQU8sTUFBTSxLQUFLLE9BQU8sT0FBTyxNQUFNLGNBQUs7O3VCQUFNLE1BQU0sU0FBUyxFQUFFOzsyQkFDZCxLQUFLOztnQkFBakUsUUFBUSxNQUFNLGlCQUFROzsyQkFBTSxFQUFFLFNBQVMsS0FBSzs7O1lBQzVDLE9BQU8sS0FBSyxNQUFNLEtBQUs7O3VCQUVsQixLQUFLOztZQUNWLE1BQU0sT0FBTyxJQUFJLEtBQUs7aUJBQ3NCOzt3QkFBMUMsd0JBQXdCLEtBQUs7O1lBQy9CLE9BQU8sS0FBSzs7c0JBRVA7O2lCQUNELFFBQWEsUUFBUTs7Z0JBQWhCLE9BQVEsUUFBUTtxQkFDTCxLQUFLOztvQkFBckI7O2dCQUNBLG9CQUFTLEtBQUssbUNBQWMsaUJBQVE7OzJCQUFNLEVBQUU7bUJBQU0sY0FBSzs7MkJBQU0sRUFBRTs7K0JBQ1M7O29CQUF4RSxPQUFPLFFBQVEsVUFBVSxRQUFRLEtBQUssU0FBUSxNQUFNLEtBQUs7Ozs7ZUFFakUsT0FBTyxLQUFLOzs7SUFFaEIsV0FBQyx3QkFBVyxTQUFRLFFBQU87Ozs7UUFFdkI7YUFDSSxRQUFhLFFBQVE7O1lBQWhCLE9BQVEsUUFBUTtpQkFDTCxLQUFLOztnQkFBckI7O2tDQUNZLEtBQUs7OztnQkFBYjtvQkFDOEMsS0FBSyxLQUFLLFdBQVc7O29CQUFuRSxNQUFNLEtBQUssT0FBTyxRQUFRLEtBQUssTUFBTTs7OztRQUM3QyxNQUFNLGVBQU0sR0FBRTs7bUJBQU0sRUFBRSxLQUFLLGNBQWMsRUFBRSxTQUFTLEVBQUUsS0FBSyxjQUFjLEVBQUUsU0FBUyxFQUFFLE9BQU8sRUFBRTs7ZUFDL0Y7OztJQUlKLFdBQUMsY0FBVyxPQUFPLFNBQVMsU0FBUyxTQUFTLFFBQVEsUUFBUSxTQUFTLFVBQVUsU0FBUyxXQUFXLFdBQVc7SUFFaEgsV0FBQywrQkFBa0I7Ozs7UUFFZixRQUFRLFVBQVUsU0FBUyxpQkFBUTs7bUJBQVMsSUFBSSxNQUFNOztzQkFDdEIsS0FBSzs7bUJBQW5DLEtBQUssVUFBVTs7UUFDakIsVUFBVSxLQUFLLFNBQVMsaUJBQVE7OzRCQUFTLEtBQVksVUFBVTs7dUJBQ047O29CQUF2RCwwQkFBMEIsUUFBUSxLQUFLOztRQUN6Qzs0QkFDWSxLQUFLOzs7WUFBYjtZQUNBLE1BQU0sUUFBUSxVQUFVLFlBQVksSUFBSSxrQkFBTyxLQUFLLDJCQUFPOztlQUMvRCxLQUFLLFVBQVU7OztJQUVuQixXQUFDLDBCQUFhLFNBQVE7Ozs7UUFFbEIsUUFBTyxRQUFRLFFBQVE7YUFDVCxLQUFLOzttQkFBakI7O1FBQ0YsVUFBUyxRQUFRLGdCQUFSLFFBQVEsTUFBTyxtQkFBSyxRQUFRLGlCQUFSLFFBQVEsT0FBUSxtQkFBSyxRQUFRLGtCQUFSLFFBQVEsUUFBUyxtQkFBSyxRQUFRLGlCQUFSLFFBQVEsT0FBUTtRQUN4RixZQUFXLFFBQVEsaUJBQVIsUUFBUSxPQUFRO1lBQ1AsT0FBTyxVQUFVOztZQUFyQyxNQUFNLEtBQUs7O1FBQ1gsS0FBSyxVQUFVLE1BQU0saUJBQVE7O29CQUFNOzt1QkFDYSxRQUFRLE1BQU07O1lBQTlELEtBQUssUUFBUyxRQUFRLE1BQU07O3dCQUNvQixRQUFRLGlCQUFSLFFBQVEsT0FBUTs7WUFBaEUsS0FBSyxTQUFTLFFBQVEsT0FBTzs7UUFDN0IsVUFBVSxRQUFRO1FBQ2xCLFFBQVUsUUFBUSxNQUFNLEVBQUUsTUFBTSxjQUFLOzttQkFBUyxLQUFLLElBQUk7O1FBQ3ZELEtBQUssUUFBVyxRQUFRO1FBQ3hCLEtBQUssV0FBVyxRQUFRO3VCQUNmOztZQUNMLE1BQU0sUUFBUTtZQUNkLEtBQUssV0FBVSxJQUFJLElBQUksS0FBSyxNQUFNO2dCQUNHLE9BQU87O2dCQUE1QyxLQUFLLE9BQVUsTUFBTSxNQUFNLEVBQUU7OzthQUM5QixRQUFROztZQUNQLEtBQUssUUFBTyxRQUFRLE9BQU8sWUFBWSxTQUFTO2dCQUNELFFBQVEsT0FBTzs7Z0JBQTlELEtBQUssT0FBTyxVQUFVLFNBQVMsUUFBUTs7O2VBQzNDOzs7SUFFSixXQUFDLHVCQUFVLFNBQVE7Ozs7UUFFZixRQUFRLEtBQUssSUFBSSxRQUFRLE9BQU8sTUFBTTtRQUN0QyxRQUFRLE1BQU0sTUFBTSxjQUFLOzs7OzhCQUFTLEtBQUssOEJBQVUsS0FBSzs7UUFDdEQsUUFDSSxTQUFTLFFBQVEsV0FBVyxTQUFTLFVBQ3JDLEtBQVMsTUFBTSxLQUNmLE9BQWEsTUFBTSxRQUFTLE1BQU0sWUFBWSxhQUFhLFFBQVEsT0FDbkUsTUFBUztRQUNiLEtBQUssU0FBUyxRQUFRLE9BQU8sTUFBTSxhQUFhO1FBQ2hELEtBQUssTUFBUyxRQUFRLE9BQU8sTUFBTSxFQUFFLEtBQUs7WUFDdkMsT0FBTzs7WUFDTixLQUFLLE1BQU0sVUFBVSxTQUFTLFFBQVEsT0FBTztpQkFDZSxNQUFNOztnQkFBbEUsS0FBSyxNQUFNLFVBQVUsU0FBUyxNQUFNLFlBQVk7OztlQUNwRDs7O0lBRUosV0FBQyx1QkFBVSxRQUFPOzs7O1FBRWQsTUFBTSxPQUFPLE1BQU0sRUFBRSxLQUFLO2VBQzFCLE9BQU8sTUFBTSxFQUFFLE1BQU0sTUFBTSxJQUFJLE1BQUksTUFBTSxjQUFLOzttQkFBUyxLQUFLLElBQUk7Ozs7SUFJcEUsV0FBQyx1QkFBVTs7OztRQUVQO2FBQ0ksU0FBYyxlQUFBOztZQUFWLFVBQVUsZUFBQTtZQUNkLFFBQVEsVUFBVSxXQUFXLE1BQU07a0JBQ25COztnQkFBaEI7O1lBQ0EsT0FBTyxLQUFLLFVBQVU7WUFDdEIsS0FBSyxRQUFPLEtBQUssU0FBUyxVQUFVLEtBQUssaUJBQWlCOztlQUM5RDs7O0lBRUosV0FBQyx5QkFBWSxPQUFNOzs7O1FBRWYsT0FBTyxPQUFPO21CQUNILE1BQVMsU0FBUyxTQUFTOzttQkFBcEM7O1lBQ0csU0FBUSxjQUFnQixrQkFBVSxTQUFTOzs7O1lBQzdDLGlCQUFTOztZQUNSLFFBQVEsTUFBTSxjQUFLOzt1QkFBUyxVQUFVLFdBQVcsS0FBSyxRQUFNOztnQkFDdkQsTUFBTSxlQUFNOzs2QkFBYTs7Ozs7bUJBQzVCOztZQUNELE9BQU8sZUFBZSxXQUFVLE9BQU87Ozs7UUFDNUM7YUFDSSxPQUFZOztZQUFSLE9BQVE7WUFDWixRQUFRLFVBQVUsV0FBVyxLQUFLLFFBQU07a0JBQy9COzs7O1lBQ1QsTUFBTSxPQUFPOztlQUNqQjs7O0lBSUosV0FBQzs7ZUFBZSxJQUFJLE9BQU8sTUFBTSwrQkFBK0IsUUFBUSxPQUFPOzs7SUFFL0UsV0FBQywwQkFBYSxRQUFPOzs7O1lBRXFDOzsrQkFBeEMsVUFBVSxRQUFRLE9BQU8sTUFBTTs7UUFDN0MsUUFBUSxJQUFJLE9BQU87UUFDbkIsT0FBUSxNQUFNO1FBQ2Qsa0NBQTJCLFNBQVEsVUFBVSxRQUFRLEtBQUssT0FBTzt1QkFDVDs7WUFBeEQsTUFBTSxhQUFhLE1BQU0sYUFBYSxLQUFLOztRQUMzQyxRQUFRLE1BQU0sRUFBRSxXQUFXLGNBQUs7O21CQUFRLFVBQVUsVUFBVTs7dUJBQ1g7O1lBQWpELE1BQU0saUJBQWlCLE1BQU0sS0FBSzs7WUFDVixNQUFNOztZQUE5QixNQUFNLEtBQUs7O2VBQ1gsTUFBTSxLQUFLOzs7SUFFZixXQUFDLHNCQUFTLEtBQUksT0FBTTs7OztZQUViLElBQUksU0FBUTs7WUFDWCxlQUFlLElBQUksVUFBVSxNQUFNLE1BQU0sSUFBSTs7aUJBQ3pDLElBQUk7O1lBQ1IsT0FBTyxVQUFVLFFBQVEsSUFBSSxLQUFLOztpQkFDOUIsSUFBSTs7WUFDUixrQkFBa0IsSUFBSTs7OztZQUV0QixPQUFPOztnQkFDWCxXQUFXLGtCQUFrQjs7O0lBRWpDLFdBQUMsZ0NBQWEsTUFBSyxNQUFLOzs7O1FBRXBCLE1BQU0sVUFBVSxRQUFRLEtBQUs7UUFDN0IsT0FBTSxHQUFHLFdBQVcsUUFBUSxPQUFPO3lCQUM3QixrQkFBUzs7OztZQUNYLFFBQVEsY0FBYyxTQUFTLFFBQVEsS0FBSyxVQUFVLElBQUksYUFBYSxnQkFBZ0IsSUFBSSxlQUFNLEtBQUk7O3VCQUFXLFVBQVMsaUJBQUEsU0FBUyxLQUFJLFFBQVEsTUFBTTs7bUJBQ3BKLE1BQU0sTUFBTSxJQUFJOzs7O0lBRXhCLFdBQUMsa0NBQWU7Ozs7UUFFWixRQUFRLElBQUksT0FBTztZQUNFLFNBQVEsTUFBTSxpQkFBa0IsTUFBTTs7bUJBQXpELE1BQU07Ozs7eUJBRUYsR0FBRyxTQUFTLFNBQVMsS0FBSzs7ZUFDMUI7O21CQUNGOzs7O0lBRVIsV0FBQyxzQkFBUyxNQUFLOztZQUVxQixPQUFRLEtBQUssV0FBVyxNQUFNOzttQkFBNUQsS0FBSyxNQUFNLElBQUksU0FBUzs7ZUFDMUI7OztJQUVKLFdBQUMsdUJBQVU7Ozs7UUFFUCxVQUFVLElBQUk7WUFDRSxJQUFJLE9BQU0sS0FBTSxJQUFJLEtBQUssSUFBSTs7WUFBN0MsV0FBVzs7Z0JBQ1YsSUFBSSxHQUFHOzs7SUFFWixXQUFDLHdCQUFXOzs7O1VBRVAsVUFBVSxXQUFXLFVBQVUsU0FBUztnQkFDekMsY0FBYSxhQUFhLFlBQVUsU0FBUyxZQUFVLEtBQUssVUFBUTs7O1dBbGhCM0U7OztlQW9oQk0ifQ==
