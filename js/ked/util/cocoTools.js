var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}}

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
    open a file in ked, the editor the user looks at, and show a line. use it to point the user at code
    filePath      string: absolute path of the file (required)
    line          int: 1-based line, the cursor goes there
    endLine       int: 1-based last line, the lines from line to endLine are selected

showDiff
    show a git diff side by side in a new ked tab. answers with the files it shows. use it when the user wants to see changes, a commit or several commits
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

queryFilesOpenedInKed
    what the user has open in ked: the current file with the cursor line, the selected lines and their text, and whether it has unsaved changes. use it to see what the user looks at or refers to, like "this function" or "the selection"
    includeUnsavedChanges  bool: include a unified diff of each buffer with unsaved changes against its file on disk
    includeTabs            bool: include the tabs: parked files, diff tabs and message tabs`
    cocoTools["revealFile"] = async function (args)
    {
        var lines, path, state, upto, y, _47_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_47_41_=args.line) != null ? _47_41_ : 1)) - 1,0),lines.length - 1)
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
        var _66_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_66_113_=args.timeout) != null ? _66_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _72_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_72_29_=args.filePath) != null ? _72_29_ : ked.editor.state.currentFile())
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

    cocoTools["queryFilesOpenedInKed"] = async function (args, cwd)
    {
        var blocks, diff, file, head, state, tab, tabs

        state = ked.editor.state
        tabs = ked.title.titletabs
        head = [cocoTools.currentLine(tabs.active,cwd)]
        if (args.includeTabs)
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
        if (args.includeUnsavedChanges)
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

    cocoTools["promptText"] = function ()
    {
        return ked.editor.state.textOfSelectionOrCursorLines().replace(/\n+$/,'')
    }

    cocoTools["mention"] = function (cwd)
    {
        var file, pos, rng, rngs, state

        state = ked.editor.state
        file = state.currentFile()
        if (_k_.empty(file))
        {
            return null
        }
        rngs = state.s.selections
        if (!_k_.empty(rngs))
        {
            rng = [rngs[0][0],rngs[0][1],(_k_.last(rngs))[2],(_k_.last(rngs))[3]]
        }
        else
        {
            pos = state.mainCursor()
            rng = [pos[0],pos[1],pos[0],pos[1]]
        }
        return `@${cocoTools.relPath(file,cwd)}#L${cocoTools.lineLabel(rng)} `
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ3JCLG9CQUFBO09BQWMsU0FBQTs7O0FBRWpCLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7SUFnQ1IsV0FBQywrQkFBWTs7OztRQUVULE9BQU8sS0FBSzthQUMyQixHQUFHLFdBQVc7O29CQUFuRCx1QkFBdUI7O2NBQ3ZCLElBQUksU0FBUztRQUNmLFFBQVEsSUFBSSxPQUFPO1FBQ25CLFFBQVEsTUFBTSxFQUFFO1FBQ2hCLElBQUksS0FBSyxJQUFJLEtBQUssZUFBSyxLQUFLLDBCQUFPLE1BQUssRUFBRSxHQUFHLE1BQU0sU0FBUztRQUM1RCxNQUFNLGFBQWEsRUFBRSxLQUFJLE9BQU87YUFDN0IsS0FBSzs7WUFDSixPQUFPLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEVBQUUsR0FBRyxNQUFNLFNBQVM7WUFDNUQsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEtBQUssV0FBVyxNQUFNLE9BQU87Ozs7WUFFdkQsTUFBTTs7MkJBQ0UsUUFBUSxJQUFJOzs7SUFFNUIsV0FBQyw2QkFBVTs7OztRQUVQLGNBQVMsSUFBSSxhQUFZLElBQUksS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLElBQUksS0FBSztZQUN4RCxNQUFNOztvQkFBM0IsTUFBTSxNQUFNOztzQkFDVSxNQUFNOzttQkFBNUI7OzRCQUNXLE1BQU0sTUFBTSxvQkFBb0IsTUFBTSxNQUFNLGNBQUs7O3NCQUFTLEVBQUUsVUFBVSxFQUFFO1dBQVEsS0FBSzs7O0lBRXRHLFdBQUMsMEJBQWE7Ozs7c0JBRWtCLEtBQUs7O29CQUEvQixNQUFNOztRQUNSLEtBQUssS0FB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
