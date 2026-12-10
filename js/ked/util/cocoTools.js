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
    classes, methods and post sites straight from the indexer
    classes         strings: classes to list
    funcs           strings: funcs to list
    posts           strings: posts to list`
    cocoTools["revealFile"] = async function (args)
    {
        var lines, path, state, upto, y, _85_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_85_41_=args.line) != null ? _85_41_ : 1)) - 1,0),lines.length - 1)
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
        var _104_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_104_113_=args.timeout) != null ? _104_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _110_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_110_29_=args.filePath) != null ? _110_29_ : ked.editor.state.currentFile())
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
        var found, key, keys, missing, rest, value, _151_28_

        keys = (((_151_28_=args.values) != null ? _151_28_ : [])).slice()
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
        var found, inst, name, state, unknown, _176_40_, _176_64_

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
            inst = ((_176_40_=mode.get(state,name)) != null ? _176_40_ : ((_176_64_=mode.states.get(state)) != null ? _176_64_[name] : undefined))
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
        var lines, _195_47_

        lines = ked.logfile.query((((_195_47_=args.amount) != null ? _195_47_ : 10)),args.match)
        if (_k_.empty(lines))
        {
            return 'no log lines'
        }
        return lines.join('\n')
    }

    cocoTools["queryKedIndex"] = function (args)
    {
        return {error:'queryKedIndex is not implemented yet'}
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCO09BQXlCLFdBQXpCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ0osWUFBUjs7T0FDTSxXQUFaOztPQUNILG9CQUFBO09BQWMsU0FBQTs7O0FBRWpCLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7SUFvRVIsV0FBQywrQkFBWTs7OztRQUVULE9BQU8sS0FBSzthQUMyQixHQUFHLFdBQVc7O29CQUFuRCx1QkFBdUI7O2NBQ3ZCLElBQUksU0FBUztRQUNmLFFBQVEsSUFBSSxPQUFPO1FBQ25CLFFBQVEsTUFBTSxFQUFFO1FBQ2hCLElBQUksS0FBSyxJQUFJLEtBQUssZUFBSyxLQUFLLDBCQUFPLE1BQUssRUFBRSxHQUFHLE1BQU0sU0FBUztRQUM1RCxNQUFNLGFBQWEsRUFBRSxLQUFJLE9BQU87YUFDN0IsS0FBSzs7WUFDSixPQUFPLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEVBQUUsR0FBRyxNQUFNLFNBQVM7WUFDNUQsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEtBQUssV0FBVyxNQUFNLE9BQU87Ozs7WUFFdkQsTUFBTTs7MkJBQ0UsUUFBUSxJQUFJOzs7SUFFNUIsV0FBQyw2QkFBVTs7OztRQUVQLGNBQVMsSUFBSSxhQUFZLElBQUksS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLElBQUksS0FBSztZQUN4RCxNQUFNOztvQkFBM0IsTUFBTSxNQUFNOztzQkFDVSxNQUFNOzttQkFBNUI7OzRCQUNXLE1BQU0sTUFBTSxvQkFBb0IsTUFBTSxNQUFNLGNBQUs7O3NCQUFTLEVBQUUsVUFBVSxFQUFFO1dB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
