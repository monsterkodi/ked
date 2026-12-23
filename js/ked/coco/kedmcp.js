var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var kedmcp

import kxk from "../../kxk.js"
let sleep = kxk.sleep
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let ansi = kxk.ansi
let nfs = kxk.nfs
let noon = kxk.noon

import belt from "../edit/tool/belt.js"

import vterm from "../view/screen/vterm.js"

import mode from "../edit/mode.js"
import editor from "../edit/editor.js"

import prjcts from "../index/prjcts.js"

import fishy from "../util/fishy.js"
import config from "../util/config.js"

import child_process from "child_process"


kedmcp = (function ()
{
    function kedmcp ()
    {}

    kedmcp["tools"] = `revealFile
    open a file in ked
    filePath      string: absolute path of the file (required)
    line          int: 1-based line, the cursor goes there
    endLine       int: 1-based last line, the lines from line to endLine are selected

revealFiles
    open several files in ked, each in its own tab, the last one stays active. answers with one line per file
    files         files: the files to open, in order, each with filePath (required, absolute path), line (int, 1-based, the cursor goes there) and endLine (int, 1-based, the lines from line to endLine are selected)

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
    nutshellOnly  bool: show the message in the nutshell turns only, not in the title and without opening a tab for a body

sendEvent
    tell ked what happens in a claude session. the ked-events plugin sends these, there is no need to call it yourself
    event         string: the name of the event, named after the hook that sends it: prompt.submit session.load session.state tool.run tool.run.done turn.step.text and others (required)
    transcript    string: absolute path of the session's transcript, a jsonl file
    data          object: the fields of the event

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
    current ked config as json. without keys the whole config except the long files.sources list, ask for that one by name
    value           string: key of a single value to return
    values          strings: keys of multiple values to return

queryKedModes
    which modes are active in an editor as json, and with modes the plain data of those mode instances
    modes           strings: the names of the modes to query
    editor          string: the name of the editor, default editor, the main one. an unknown name answers with the known names
    
queryKedOverlays
    the popups of ked: menu quicky browse saveas droop macro clippo context poplist finder searcher replacer differ. without parameters the names of the shown ones as a json list. with overlays the state of each: its input text, the number of choices, the current choice and the first rows, and the names of its editors, to use with the editor parameter of queryKedEditor and queryKedModes. the differ has a view, list or diff, and in the diff view the files and the visible rows of the new and old pane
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
    from            int: the first screen row, 1-based, default 1
    to              int: the last screen row, default the last row. colors make the answer big, a screen with an animation is refused as too large without a range
    img            bool: list the image placements after the text: name, id.placement, row, col, size in px, offset in the cell, z. names with many placements (map, gutter, scrollbar) are one line: name ×count rows cols
    imgs            strings: names whose placements are listed one by one, like map. implies img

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
    kedmcp["TYPES"] = {string:{type:'string'},int:{type:'integer'},bool:{type:'boolean'},strings:{type:'array',items:{type:'string'}},object:{type:'object'},files:{type:'array',items:{type:'object',properties:{filePath:{type:'string'},line:{type:'integer'},endLine:{type:'integer'}},required:['filePath']}}}
    kedmcp["schemas"] = function ()
    {
        var _126_31_

        return kedmcp.parsed = ((_126_31_=kedmcp.parsed) != null ? _126_31_ : kedmcp.parseSchemas(kedmcp.tools))
    }

    kedmcp["parseSchemas"] = function (text)
    {
        var at, desc, entries, key, lines, name, properties, required, schema, schemas, type, value

        schemas = {}
        for (name in noon.parse(text))
        {
            entries = noon.parse(text)[name]
            lines = []
            properties = {}
            required = []
            if (entries instanceof Array)
            {
                lines = entries.slice()
                entries = {}
            }
            for (key in entries)
            {
                value = entries[key]
                if (!(value != null))
                {
                    lines.push(key)
                    continue
                }
                at = value.indexOf(': ')
                type = value.slice(0,at)
                desc = value.slice(at + 2)
                if (desc.endsWith('(required)'))
                {
                    required.push(key)
                    desc = desc.slice(0,desc.length - '(required)'.length).trim()
                }
                properties[key] = Object.assign({},kedmcp.TYPES[type],{description:desc})
            }
            schema = {type:'object',properties:properties}
            if (!_k_.empty(required))
            {
                schema.required = required
            }
            schemas[name] = {description:lines.join(' '),inputSchema:schema}
        }
        return schemas
    }

    kedmcp["revealFile"] = async function (args)
    {
        var path

        path = args.filePath
        if (!await nfs.fileExists(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        return kedmcp.place(args)
    }

    kedmcp["revealFiles"] = async function (args)
    {
        var done, item, path

        if (_k_.empty(args.files))
        {
            return {error:'no files'}
        }
        done = []
        var list = _k_.list(args.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            path = (item != null ? item.filePath : undefined)
            if (!path || !await nfs.fileExists(path))
            {
                done.push(`no such file: ${path}`)
                continue
            }
            await ked.openTab(path)
            done.push(kedmcp.place(item))
        }
        if (!done.some(function (line)
            {
                return line.startsWith('Revealed')
            }))
        {
            return {error:done.join('\n')}
        }
        return done.join('\n')
    }

    kedmcp["place"] = function (args)
    {
        var lines, state, upto, y, _181_41_

        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_181_41_=args.line) != null ? _181_41_ : 1)) - 1,0),lines.length - 1)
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
        return `Revealed ${args.filePath}:${y + 1}`
    }

    kedmcp["showDiff"] = async function (args)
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

    kedmcp["say"] = function (text, nutshellOnly, opt)
    {
        if (!nutshellOnly)
        {
            post.emit('message',text,opt)
        }
        return post.emit('nutshell.message',text,opt)
    }

    kedmcp["showMessage"] = function (args)
    {
        var _205_124_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        kedmcp.say(args.title,args.nutshellOnly,{symbol:((!_k_.empty((args.body)) ? '✉︎' : '')),body:args.body,timeout:(((_205_124_=args.timeout) != null ? _205_124_ : 0))})
        return 'message shown'
    }

    kedmcp["diagnostics"] = async function (args)
    {
        var hits, path, text, _211_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_211_29_=args.filePath) != null ? _211_29_ : ked.editor.state.currentFile())
        if (_k_.empty(path))
        {
            return {error:'no file'}
        }
        if (slash.ext(path) !== 'kode')
        {
            return {error:`not a kode file: ${path}`}
        }
        text = await kedmcp.diagnosedText(path)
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

    kedmcp["queryKedFiles"] = async function (args, cwd)
    {
        var blocks, diff, file, head, state, tab, tabs

        state = ked.editor.state
        tabs = ked.title.titletabs
        head = [kedmcp.currentLine(tabs.active,cwd)]
        if (args.tabs)
        {
            var list = _k_.list(tabs.tabs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                tab = list[_a_]
                head.push(`tab      ${kedmcp.tabLine(tab,tabs.isDirty(tab),cwd)}`)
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
                diff = await kedmcp.unsavedDiff(file,state.getText(),cwd)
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
                diff = await kedmcp.unsavedDiff(tab.file,kseg.str(tab.state.s.lines),cwd)
                blocks.push(diff)
            }
        }
        return blocks.filter(function (block)
        {
            return !_k_.empty(block)
        }).join('\n\n')
    }

    kedmcp["restartKed"] = function (args)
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

    kedmcp["BLOCKED_KEYS"] = ['cmd+q','alt+q','ctrl+q','cmd+s','ctrl+s','shift+cmd+s','shift+ctrl+s']
    kedmcp["sendKeys"] = async function (args)
    {
        var char, delay, event, key, keys, _254_25_, _265_62_

        keys = ((_254_25_=args.keys) != null ? _254_25_ : [])
        if (_k_.empty(keys))
        {
            return {error:'no keys'}
        }
        var list = _k_.list(keys)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            if (_k_.in(key,kedmcp.BLOCKED_KEYS))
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
                    event = ((_265_62_=ked.t.parseRaw(Buffer.from(char))) != null ? _265_62_ : ked.t.keyEventForChar(char))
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
            return kedmcp.queryKedScreen({})
        }
        return `sent ${keys.length} keys`
    }

    kedmcp["queryKedConfig"] = function (args)
    {
        var found, key, keys, missing, rest, value, _279_28_

        keys = (((_279_28_=args.values) != null ? _279_28_ : [])).slice()
        if ((args.value != null))
        {
            keys.unshift(args.value)
        }
        if (_k_.empty(keys))
        {
            rest = Object.assign({},config.data)
            if ((rest.files != null ? rest.files.sources : undefined))
            {
                rest.files = Object.assign({},rest.files)
                delete rest.files.sources
            }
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

    kedmcp["editorNamed"] = function (name)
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

    kedmcp["queryKedModes"] = function (args)
    {
        var found, inst, name, named, state, unknown, _316_40_, _316_64_

        named = kedmcp.editorNamed(args.editor)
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
            inst = ((_316_40_=mode.get(state,name)) != null ? _316_40_ : ((_316_64_=mode.states.get(state)) != null ? _316_64_[name] : undefined))
            found[name] = Object.assign({active:mode.isActive(state,name)},kedmcp.modeData(inst))
        }
        return JSON.stringify(found)
    }

    kedmcp["queryKedEditor"] = function (args, cwd)
    {
        var data, ed, file, from, named, state, syntax, to, total, x, y, _333_39_, _354_30_, _355_28_, _360_43_

        named = kedmcp.editorNamed(args.editor)
        if (named.error)
        {
            return named
        }
        ed = named.editor
        state = ed.state
        ;[x,y] = state.mainCursor()
        file = state.currentFile()
        data = {file:(ed === ked.editor && !_k_.empty((file)) ? kedmcp.relPath(file,cwd) : null),name:ed.name,visible:ed.visible(),dirty:state.isDirty(),readOnly:((_333_39_=state.readOnly) != null ? _333_39_ : false),focus:ed.hasFocus(),lines:state.s.lines.length,view:{x:state.s.view[0],line:state.s.view[1] + 1},rows:ed.cells.rows,cols:ed.cells.cols,totalRows:state.totalRows(),cursor:{line:y + 1,col:x + 1},cursors:state.s.cursors.length,selections:state.s.selections.length,highlights:state.s.highlights.length,undo:state.h.length - 1,redo:state.r.length,wrap:{wrappable:state.wrappable,word:state.wrap.word,ranges:state.wrap.ranges.length},scaling:state.scaling,features:Object.keys(ed.feats).filter(function (f)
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
            from = ((_354_30_=args.from) != null ? _354_30_ : ((args.lines ? data.view.line : 1)))
            to = ((_355_28_=args.to) != null ? _355_28_ : (((args.from != null) ? total : data.view.line + data.rows - 1)))
            from = Math.max(1,from)
            to = Math.min(total,to)
            data.text = {from:from,to:to,lines:state.s.lines.slice(from - 1,to).map(function (l)
            {
                return kseg.str(l)
            })}
        }
        if (args.syntax)
        {
            syntax = ((_360_43_=ed.syntaxAtPos([x,y])) != null ? _360_43_ : ed.syntaxAtPos([x - 1,y]))
            data.syntax = (syntax ? {line:y + 1,col:syntax.x + 1,class:syntax.class,color:syntax.color} : null)
        }
        return JSON.stringify(data)
    }

    kedmcp["SCREEN_MAX"] = 100000
    kedmcp["queryKedScreen"] = function (args)
    {
        var frame, lines, term, text, _374_53_, _374_68_, _381_80_

        frame = ked.screen.lastFrame
        if (!frame)
        {
            return {error:'no frame drawn yet'}
        }
        term = new vterm(frame.cols,frame.rows)
        term.feed(frame.bytes)
        lines = ((args.fg || args.bg) ? term.colored() : term.text())
        if ((args.from != null) || (args.to != null))
        {
            lines = lines.slice(Math.max(1,((_374_53_=args.from) != null ? _374_53_ : 1)) - 1,((_374_68_=args.to) != null ? _374_68_ : lines.length))
        }
        text = lines.join('\n')
        if (args.fg || args.bg)
        {
            if (!args.fg)
            {
                text = ansi.stripFG(text)
            }
            if (!args.bg)
            {
                text = ansi.stripBG(text)
            }
        }
        if (text.length > kedmcp.SCREEN_MAX)
        {
            return {error:`screen too large: ${text.length} characters, use from and to`}
        }
        if (!args.img && _k_.empty(args.imgs))
        {
            return text
        }
        lines = kedmcp.imageLines(ked.t.placedImages(),ked.t.imgNames,((_381_80_=args.imgs) != null ? _381_80_ : []))
        return `${text}\n\nimages\n${(!_k_.empty((lines)) ? lines.join('\n') : 'none')}`
    }

    kedmcp["imageLines"] = function (placed, names, detailed)
    {
        var cols, counts, group, img, lines, name, rows, shown, x1, x2, xs, y1, y2, ys, _388_32_, _389_41_, _393_32_

        counts = {}
        var list = _k_.list(placed)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            img = list[_a_]
            name = ((_388_32_=names[img.i]) != null ? _388_32_ : 'image')
            counts[name] = (((_389_41_=counts[name]) != null ? _389_41_ : 0)) + 1
        }
        lines = []
        shown = {}
        var list1 = _k_.list(placed)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            img = list1[_b_]
            name = ((_393_32_=names[img.i]) != null ? _393_32_ : 'image')
            if (counts[name] === 1 || _k_.in(name,detailed))
            {
                lines.push(`${name} id ${img.i} pl ${img.p} row ${img.y + 1} col ${img.x + 1} ${img.pw}x${img.ph}px +${img.px},${img.py} z${img.z}`)
            }
            else if (!shown[name])
            {
                shown[name] = true
                group = placed.filter(function (p)
                {
                    var _398_57_

                    return (((_398_57_=names[p.i]) != null ? _398_57_ : 'image')) === name
                })
                ys = group.map(function (p)
                {
                    return p.y + 1
                })
                xs = group.map(function (p)
                {
                    return p.x + 1
                })
                y1 = ys.reduce(function (a, b)
                {
                    return Math.min(a,b)
                })
                y2 = ys.reduce(function (a, b)
                {
                    return Math.max(a,b)
                })
                x1 = xs.reduce(function (a, b)
                {
                    return Math.min(a,b)
                })
                x2 = xs.reduce(function (a, b)
                {
                    return Math.max(a,b)
                })
                rows = (y1 === y2 ? `row ${y1}` : `rows ${y1}-${y2}`)
                cols = (x1 === x2 ? `col ${x1}` : `cols ${x1}-${x2}`)
                lines.push(`${name} ×${counts[name]} ${rows} ${cols}`)
            }
        }
        return lines
    }

    kedmcp["queryKedLog"] = function (args)
    {
        var lines, _412_47_

        lines = ked.logfile.query((((_412_47_=args.amount) != null ? _412_47_ : 10)),args.match)
        if (_k_.empty(lines))
        {
            return 'no log lines'
        }
        return lines.join('\n')
    }

    kedmcp["queryKedPosts"] = function (args)
    {
        var entries, _418_84_

        entries = post.recent({match:args.match,since:args.since,amount:(((_418_84_=args.amount) != null ? _418_84_ : 20))})
        if (_k_.empty(entries))
        {
            return (!_k_.empty((args.since)) ? `no posts after #${args.since}` : 'no posts')
        }
        return entries.map(function (e)
        {
            return kedmcp.postLine(e)
        }).join('\n')
    }

    kedmcp["postLine"] = function (entry)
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

    kedmcp["queryKedIndex"] = function (args, cwd)
    {
        var blocks, detail, entries, entry, exclude, file, files, head, indexer, info, infos, keep, name, names, place, prj, rows, site, sites, text, _441_33_, _442_45_, _450_31_, _451_41_, _460_31_, _465_71_, _484_38_

        indexer = ked.indexer
        exclude = (args.all ? [] : config.get('searcher.exclude',[]))
        keep = function (file)
        {
            return !(_k_.in(slash.ext(file),exclude))
        }
        place = function (file, line)
        {
            return `${kedmcp.relPath(file,cwd)}:${line}`
        }
        blocks = []
        var list = ((_441_33_=args.classes) != null ? _441_33_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            entries = (((_442_45_=indexer.classes[name]) != null ? _442_45_ : [])).filter(function (c)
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
        var list2 = ((_450_31_=args.funcs) != null ? _450_31_ : [])
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            name = list2[_c_]
            infos = (((_451_41_=indexer.funcs[name]) != null ? _451_41_ : [])).filter(function (f)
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
        var list4 = ((_460_31_=args.posts) != null ? _460_31_ : [])
        for (var _e_ = 0; _e_ < list4.length; _e_++)
        {
            name = list4[_e_]
            sites = kedmcp.postSites(indexer,name,keep)
            if (_k_.empty(sites))
            {
                blocks.push(`no post: ${name}`)
            }
            var list5 = _k_.list(sites)
            for (var _f_ = 0; _f_ < list5.length; _f_++)
            {
                site = list5[_f_]
                text = `${site.kind} ${site.name} ${place(site.file,site.line + 1)}`
                detail = (site.kind === 'on' ? site.handler : (((_465_71_=site.args) != null ? _465_71_ : [])).join(' '))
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
                names = (((_484_38_=info.classes) != null ? _484_38_ : [])).filter(function (c)
                {
                    return c.clss
                }).map(function (c)
                {
                    return c.name
                })
                if (!_k_.empty(names))
                {
                    blocks.push(`${kedmcp.relPath(file,cwd)}: ${names.join(' ')}`)
                }
            }
        }
        return blocks.join('\n')
    }

    kedmcp["postSites"] = function (indexer, prefix, keep)
    {
        var file, info, site, sites, _494_35_

        sites = []
        for (file in indexer.files)
        {
            info = indexer.files[file]
            if (!keep(file))
            {
                continue
            }
            var list = ((_494_35_=info.posts) != null ? _494_35_ : [])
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

    kedmcp["OVERLAYS"] = ['menu','quicky','browse','saveas','droop','macro','clippo','context','poplist','finder','searcher','replacer','differ']
    kedmcp["queryKedOverlays"] = function (args)
    {
        var found, name, shown, unknown, _511_66_

        shown = kedmcp.OVERLAYS.filter(function (name)
        {
            return ked[name].visible()
        })
        if (_k_.empty(args.overlays))
        {
            return JSON.stringify(shown)
        }
        unknown = args.overlays.filter(function (name)
        {
            return !(_k_.in(name,kedmcp.OVERLAYS))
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
            found[name] = kedmcp.overlayData(ked[name],(((_511_66_=args.rows) != null ? _511_66_ : 10)))
        }
        return JSON.stringify(found)
    }

    kedmcp["overlayData"] = function (overlay, rows)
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
                data.diff = kedmcp.diffData(overlay,rows)
            }
        }
        return data
    }

    kedmcp["diffData"] = function (overlay, rows)
    {
        var delta, diff, files

        delta = mode.get(overlay.diffed.state,'delta')
        files = delta.patch.map(function (file)
        {
            var _540_55_

            return ((_540_55_=file.newPath) != null ? _540_55_ : file.oldPath)
        })
        diff = {variant:(overlay.diffOnly ? 'file' : 'commit'),solo:delta.solo,side:(!delta.solo && delta.gammaEditor.hasFocus() ? 'old' : 'new'),files:files}
        diff.cursor = overlay.diffed.state.mainCursorRow()
        diff.top = overlay.diffed.state.s.view[1]
        if (rows > 0)
        {
            diff.new = kedmcp.paneRows(overlay.diffed,rows)
            if (!delta.solo)
            {
                diff.old = kedmcp.paneRows(delta.gammaEditor,rows)
            }
        }
        return diff
    }

    kedmcp["paneRows"] = function (editor, rows)
    {
        var top

        top = editor.state.s.view[1]
        return editor.state.s.lines.slice(top,top + rows).map(function (line)
        {
            return kseg.str(line)
        })
    }

    kedmcp["modeData"] = function (inst)
    {
        var data, json, key, plain, value

        data = {}
        for (key in ((inst != null ? inst : {})))
        {
            value = ((inst != null ? inst : {}))[key]
            plain = kedmcp.plainValue(value,2)
            if (!(plain != null))
            {
                continue
            }
            json = JSON.stringify(plain)
            data[key] = (json.length > 200 ? `…${json.length} chars` : plain)
        }
        return data
    }

    kedmcp["plainValue"] = function (value, depth)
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
                return kedmcp.plainValue(item,depth - 1)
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
            inner = kedmcp.plainValue(item,depth - 1)
            if (!(inner != null))
            {
                return
            }
            plain[key] = inner
        }
        return plain
    }

    kedmcp["promptText"] = function (cursorLines = true)
    {
        var state

        state = ked.editor.state
        if (((ked.title.titletabs.active != null ? ked.title.titletabs.active.text : undefined) != null))
        {
            return kedmcp.cleanPrompt(state.getText())
        }
        if (!cursorLines && _k_.empty(state.s.selections))
        {
            return ''
        }
        return state.textOfSelectionOrCursorLines().replace(/\n+$/,'')
    }

    kedmcp["cleanPrompt"] = function (text)
    {
        return text.replace(/\r\n?/g,'\n').replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n').replace(/^\n+/,'').replace(/\n+$/,'')
    }

    kedmcp["isPrivate"] = function (v)
    {
        return (v >= 0xE000 && v <= 0xF8FF) || (v >= 0xF0000 && v <= 0xFFFFD) || (v >= 0x100000 && v <= 0x10FFFD)
    }

    kedmcp["hexPrivate"] = function (text)
    {
        return text.replace(/[\u{E000}-\u{F8FF}\u{F0000}-\u{FFFFD}\u{100000}-\u{10FFFD}]/gu,function (c)
        {
            var v

            v = c.codePointAt(0)
            return "U+" + v.toString(16).toUpperCase().padStart((v > 0xFFFF ? 6 : 4),'0')
        })
    }

    kedmcp["unhexPrivate"] = function (text)
    {
        return text.replace(/U\+([0-9A-F]{4,6})/g,function (m, h)
        {
            var n, v

            var list = [6,5,4]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                n = list[_a_]
                if (h.length < n)
                {
                    continue
                }
                v = parseInt(h.slice(0,n),16)
                if (kedmcp.isPrivate(v))
                {
                    return String.fromCodePoint(v) + h.slice(n)
                }
            }
            return m
        })
    }

    kedmcp["currentLine"] = function (active, cwd)
    {
        var file, parts, spans, state

        if (active)
        {
            return `current  ${kedmcp.tabLine(active,false,cwd)}`
        }
        state = ked.editor.state
        file = state.currentFile()
        parts = [`current  ${(!_k_.empty((file)) ? kedmcp.relPath(file,cwd) : 'untitled')}`]
        if (!_k_.empty(file))
        {
            parts.push(`line ${state.mainCursorRow() + 1}`)
        }
        spans = state.s.selections.map(function (rng)
        {
            return kedmcp.lineLabel(rng)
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

    kedmcp["tabLine"] = function (tab, dirty, cwd)
    {
        var line

        if (tab.kind === 'diff')
        {
            line = `diff ${tab.label}  ${slash.tilde(tab.dir)}`
        }
        else if (tab.file)
        {
            line = kedmcp.relPath(tab.file,cwd)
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

    kedmcp["unsavedDiff"] = async function (file, text, cwd)
    {
        var exists, old, rel

        rel = kedmcp.relPath(file,cwd)
        exists = await nfs.fileExists(file)
        old = (exists ? file : '/dev/null')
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

    kedmcp["diagnosedText"] = async function (path)
    {
        var state

        state = ked.editor.state
        if (path === state.currentFile() && state.isDirty())
        {
            return state.getText()
        }
        if (!await nfs.fileExists(path))
        {
            return null
        }
        return await nfs.read(path)
    }

    kedmcp["relPath"] = function (file, cwd)
    {
        if (cwd && file.startsWith(cwd + '/'))
        {
            return file.slice(cwd.length + 1)
        }
        return file
    }

    kedmcp["lineSpan"] = function (rng)
    {
        var lineEnd

        lineEnd = rng[3]
        if (rng[2] === 0 && rng[3] > rng[1])
        {
            lineEnd -= 1
        }
        return [rng[1],lineEnd]
    }

    kedmcp["lineLabel"] = function (rng)
    {
        var lineEnd, lineStart

        ;[lineStart,lineEnd] = kedmcp.lineSpan(rng)
        return (lineStart === lineEnd ? `${lineStart + 1}` : `${lineStart + 1}-${lineEnd + 1}`)
    }

    return kedmcp
})()

export default kedmcp;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkbWNwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9jb2NvL2tlZG1jcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFXO0lBQU07SUFBTTtJQUFLO0lBQUs7SUFBSztJQUFJOztPQUMvQixXQUFUOztPQUNTLFlBQVI7O09BQ1EsV0FBZDtPQUFtQixhQUFuQjs7T0FDYyxhQUFkOztPQUNjLFlBQWQ7T0FBb0IsYUFBcEI7O09BQ0gsb0JBQUE7OztBQUVILFVBQUQ7Ozs7O0lBRUksUUFBQyxVQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0lBMEdSLFFBQUMsV0FDRyxRQUFTLEtBQUssVUFDZCxLQUFTLEtBQUssV0FDZCxNQUFTLEtBQUssV0FDZCxTQUFTLEtBQUssUUFBUSxPQUFPLEtBQUssV0FDbEMsUUFBUyxLQUFLLFVBQ2QsT0FBUyxLQUFLLFFBQVEsT0FBTyxLQUFLLFNBQVMsWUFBWSxVQUFVLEtBQUssVUFBVSxNQUFNLEtBQUssV0FBVyxTQUFTLEtBQUssWUFBWSxVQUFVO0lBRTlJLFFBQUM7Ozs7ZUFBWSxPQUFPLG9CQUFQLE9BQU8sNkJBQVUsT0FBTyxhQUFhLE9BQU87OztJQUV6RCxRQUFDLDJCQUFjOzs7O1FBRVg7YUFDSSxRQUFnQixLQUFLLE1BQU07O1lBQXRCLFVBQVcsS0FBSyxNQUFNO1lBQzNCO1lBQ0E7WUFDQTtnQkFDRyxtQkFBVzs7Z0JBQ1YsUUFBUSxRQUFRO2dCQUNoQjs7aUJBQ0EsT0FBYTs7Z0JBQVQsUUFBUztzQkFDTjs7b0JBQ0gsTUFBTSxLQUFLO29CQUNYOztnQkFDSixLQUFPLE1BQU0sUUFBUTtnQkFDckIsT0FBTyxNQUFNLE1BQU0sRUFBRTtnQkFDckIsT0FBTyxNQUFNLE1BQU0sS0FBSztvQkFDckIsS0FBSyxTQUFTOztvQkFDYixTQUFTLEtBQUs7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
