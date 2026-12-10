var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var cocoTools

import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import belt from "../edit/tool/belt.js"

import fishy from "./fishy.js"
import config from "./config.js"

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
    current ked config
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
        var lines, path, state, upto, y, _83_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_83_41_=args.line) != null ? _83_41_ : 1)) - 1,0),lines.length - 1)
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
        var _102_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_102_113_=args.timeout) != null ? _102_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _108_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_108_29_=args.filePath) != null ? _108_29_ : ked.editor.state.currentFile())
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
        return {error:'queryKedConfig is not implemented yet'}
    }

    cocoTools["queryKedModes"] = function (args)
    {
        return {error:'queryKedModes is not implemented yet'}
    }

    cocoTools["queryKedEditor"] = function (args)
    {
        return {error:'queryKedEditor is not implemented yet'}
    }

    cocoTools["queryKedScreen"] = function (args)
    {
        return {error:'queryKedScreen is not implemented yet'}
    }

    cocoTools["queryKedLog"] = function (args)
    {
        var lines, _153_47_

        lines = ked.logfile.query((((_153_47_=args.amount) != null ? _153_47_ : 10)),args.match)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ3JCLG9CQUFBO09BQWMsU0FBQTs7O0FBRWpCLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7SUFvRVIsV0FBQywrQkFBWTs7OztRQUVULE9BQU8sS0FBSzthQUMyQixHQUFHLFdBQVc7O29CQUFuRCx1QkFBdUI7O2NBQ3ZCLElBQUksU0FBUztRQUNmLFFBQVEsSUFBSSxPQUFPO1FBQ25CLFFBQVEsTUFBTSxFQUFFO1FBQ2hCLElBQUksS0FBSyxJQUFJLEtBQUssZUFBSyxLQUFLLDBCQUFPLE1BQUssRUFBRSxHQUFHLE1BQU0sU0FBUztRQUM1RCxNQUFNLGFBQWEsRUFBRSxLQUFJLE9BQU87YUFDN0IsS0FBSzs7WUFDSixPQUFPLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEVBQUUsR0FBRyxNQUFNLFNBQVM7WUFDNUQsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEtBQUssV0FBVyxNQUFNLE9BQU87Ozs7WUFFdkQsTUFBTTs7MkJBQ0UsUUFBUSxJQUFJOzs7SUFFNUIsV0FBQyw2QkFBVTs7OztRQUVQLGNBQVMsSUFBSSxhQUFZLElBQUksS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLElBQUksS0FBSztZQUN4RCxNQUFNOztvQkFBM0IsTUFBTSxNQUFNOztzQkFDVSxNQUFNOzttQkFBNUI7OzRCQUNXLE1BQU0sTUFBTSxvQkFBb0IsTUFBTSxNQUFNLGNBQUs7O3NCQUFTLEVBQUUsVUFBVSxFQUFFO1dBQVEsS0FBSzs7O0lBRXRHLFdBQUMsMEJBQWE7Ozs7c0JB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
