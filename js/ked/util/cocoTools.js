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

    cocoTools["tools"] = {revealFile:{description:'open a file in ked, the editor the user looks at, and show a line. use it to point the user at code',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of the file'},line:{type:'integer',description:'1-based line, the cursor goes there'},endLine:{type:'integer',description:'1-based last line, the lines from line to endLine are selected'}},required:['filePath']}},showDiff:{description:'show a git diff side by side in a new ked tab. answers with the files it shows. use it when the user wants to see changes, a commit or several commits',inputSchema:{type:'object',properties:{rev:{type:'string',description:'a commit (HEAD, a hash) or a range base..head, HEAD~3..HEAD is the last 3 commits as one diff. without rev the uncommitted changes of the working tree, new files included'},paths:{type:'array',items:{type:'string'},description:'git pathspecs that limit the diff: files, directories, patterns like *.kode. without paths the generated *.js files are left out'},repo:{type:'string',description:'a path in the git repo, claude\'s working directory when missing'},tab:{type:'string',description:'the name of the tab. a named tab stays until the user closes it, showing a diff with the same tab name updates that tab in place. without tab the name is derived from the diff'}}}},showMessage:{description:'show a message in the title of ked. it stays until the user clicks it, with a body the click opens the body in a new tab. use it to tell the user something without interrupting',inputSchema:{type:'object',properties:{title:{type:'string',description:'the message, one line'},body:{type:'string',description:'optional longer text, shown in a new tab when the user clicks the message'},timeout:{type:'integer',description:'optional milliseconds after which the message clears itself. without it the message stays until the user clicks it'}},required:['title']}},diagnostics:{description:'the fishy smells of a kode file: the style problems ked marks in the code, one per line as line:column rule message. reads the unsaved text when the file is open in ked. use it after editing kode files',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of a .kode file, the file open in ked when missing'}}}},queryFilesOpenedInKed:{description:'what the user has open in ked: the current file with the cursor line, the selected lines and their text, and whether it has unsaved changes. use it to see what the user looks at or refers to, like "this function" or "the selection"',inputSchema:{type:'object',properties:{includeUnsavedChanges:{type:'boolean',description:'include a unified diff of each buffer with unsaved changes against its file on disk'},includeTabs:{type:'boolean',description:'include the tabs: parked files, diff tabs and message tabs'}}}}}
    cocoTools["revealFile"] = async function (args)
    {
        var lines, path, state, upto, y, _64_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_64_41_=args.line) != null ? _64_41_ : 1)) - 1,0),lines.length - 1)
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
        var _83_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_83_113_=args.timeout) != null ? _83_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _89_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_89_29_=args.filePath) != null ? _89_29_ : ked.editor.state.currentFile())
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ3JCLG9CQUFBO09BQWMsU0FBQTs7O0FBRWpCLGFBQUQ7Ozs7O0lBRUksV0FBQyxXQUVHLFlBQ0ksWUFBYSxzR0FDYixhQUNJLEtBQU0sU0FDTixZQUNJLFVBQVUsS0FBSyxTQUFVLFlBQVksNkJBQ3JDLE1BQVUsS0FBSyxVQUFVLFlBQVksdUNBQ3JDLFNBQVUsS0FBSyxVQUFVLFlBQVksbUVBQ3pDLFVBQVcsY0FFbkIsVUFDSSxZQUFhLHlKQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksS0FBTyxLQUFLLFNBQVMsWUFBWSw4S0FDakMsT0FBTyxLQUFLLFFBQVEsT0FBTyxLQUFLLFVBQVUsWUFBWSxvSUFDdEQsTUFBTyxLQUFLLFNBQVMsWUFBWSxvRUFDakMsS0FBTyxLQUFLLFNBQVMsWUFBWSxzTEFFN0MsYUFDSSxZQUFhLG1MQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksT0FBTyxLQUFLLFNBQVMsWUFBWSx5QkFDakMsTUFBTyxLQUFLLFNBQVMsWUFBWSw2RUFDakMsU0FBUyxLQUFLLFVBQVUsWUFBWSx1SEFDeEMsVUFBVyxXQUVuQixhQUNJLFlBQWEsNE1BQ2IsYUFDSSxLQUFNLFNBQ04sWUFDSSxVQUFVLEtBQUssU0FBUyxZQUFZLHVFQUVoRCx1QkFDSSxZQUFhLDBPQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksdUJBQXVCLEtBQUssVUFBVSxZQUFZLHVGQUNsRCxhQUF1QixLQUFLLFVBQVUsWUFBWTtJQUlsRSxXQUFDLCtCQUFZOzs7O1FBRVQsT0FBTyxLQUFLO2FBQzJCLEdBQUcsV0FBVzs7b0JBQW5ELHVCQUF1Qjs7Y0FDdkIsSUFBSSxTQUFTO1FBQ2YsUUFBUSxJQUFJLE9BQU87UUFDbkIsUUFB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
