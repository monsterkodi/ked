var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var cocoTools

import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"
import ansi from "../../kxk/ansi.js"

import belt from "../edit/tool/belt.js"

import fishy from "./fishy.js"
import config from "./config.js"

import vterm from "../view/screen/vterm.js"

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
        var lines, path, state, upto, y, _84_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {error:`no such file: ${path}`}
        }
        await ked.openFile(path)
        state = ked.editor.state
        lines = state.s.lines
        y = Math.min(Math.max((((_84_41_=args.line) != null ? _84_41_ : 1)) - 1,0),lines.length - 1)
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
        var _103_113_

        if (_k_.empty(args.title))
        {
            return {error:'no title'}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_103_113_=args.timeout) != null ? _103_113_ : 0))})
        return 'message shown'
    }

    cocoTools["diagnostics"] = async function (args)
    {
        var hits, path, text, _109_29_

        if (!config.get('fishy.ipc'))
        {
            return {error:'fishy.ipc is off'}
        }
        path = ((_109_29_=args.filePath) != null ? _109_29_ : ked.editor.state.currentFile())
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
        var found, key, keys, missing, rest, value, _150_28_

        keys = (((_150_28_=args.values) != null ? _150_28_ : [])).slice()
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
        return {error:'queryKedModes is not implemented yet'}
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
        var lines, _181_47_

        lines = ked.logfile.query((((_181_47_=args.amount) != null ? _181_47_ : 10)),args.match)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1Rvb2xzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29Ub29scy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFlBQVQ7T0FBZSxXQUFmO09BQW9CLFdBQXBCO09BQXlCLFdBQXpCOztPQUNTLFdBQVA7O09BQ08sWUFBQTtPQUFNLGFBQUE7O09BQ0osWUFBUjs7T0FDVCxvQkFBQTtPQUFjLFNBQUE7OztBQUVqQixhQUFEOzs7OztJQUVJLFdBQUMsVUFBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0lBb0VSLFdBQUMsK0JBQVk7Ozs7UUFFVCxPQUFPLEtBQUs7YUFDMkIsR0FBRyxXQUFXOztvQkFBbkQsdUJBQXVCOztjQUN2QixJQUFJLFNBQVM7UUFDZixRQUFRLElBQUksT0FBTztRQUNuQixRQUFRLE1BQU0sRUFBRTtRQUNoQixJQUFJLEtBQUssSUFBSSxLQUFLLGVBQUssS0FBSywwQkFBTyxNQUFLLEVBQUUsR0FBRyxNQUFNLFNBQVM7UUFDNUQsTUFBTSxhQUFhLEVBQUUsS0FBSSxPQUFPO2FBQzdCLEtBQUs7O1lBQ0osT0FBTyxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssVUFBVSxFQUFFLEdBQUcsTUFBTSxTQUFTO1lBQzVELE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxLQUFLLFdBQVcsTUFBTSxPQUFPOzs7O1lBRXZELE1BQU07OzJCQUNFLFFBQVEsSUFBSTs7O0lBRTVCLFdBQUMsNkJBQVU7Ozs7UUFFUCxjQUFTLElBQUksYUFBWSxJQUFJLEtBQUssSUFBSSxNQUFNLEtBQUssTUFBTSxLQUFLLEtBQUssS0FBSyxJQUFJLEtBQUs7WUFDeEQsTUFBTTs7b0JBQTNCLE1BQU0sTUFBTTs7c0JBQ1UsTUFBTTs7bUJBQTVCOzs0QkFDVyxNQUFNLE1BQU0sb0JBQW9CLE1BQU0sTUFBTSxjQUFLOztzQkFBUyxFQUFFLFVBQVUsRUFBRTtXQUFRLEtBQUs7OztJQUV0RyxXQUFDLDBCQUFhOzs7O3NCQUVrQixLQUFLOztvQkFBL0IsTUFBTTs7UUFDUixLQUFLLEtBQUssVUFBVSxLQUFLLE9BQU0scUJBQWMsS0FBSyxTQUFRLEtBQUssTUFBSyxLQUFLLEtBQUssS0FBSyxxQkFBUyxLQUFLLCtCQUFVO2VBQzNHOzs7SUFFSixXQUFDLGdDQUFhOzs7O2FBRXdCLE9BQU8sSUFBSTs7b0JBQTNDLE1BQU07O1FBQ1Isa0JBQU8sS0FBSywrQkFBVyxJQUFJLE9BQU8sTUFBTTtzQkFDYjs7b0JBQXpCLE1BQU07O1lBQzhCLE1BQU0sSUFBSSxVQUFTOztvQkFBdkQsMEJBQTBCOztRQUM1QixhQUFRLFVBQVUsY0FBYztjQUNPOztvQkFBckMsdUJBQXVCOztRQUN6QixPQUFPLE1BQU0sTUFBTSxNQUFLLEtBQUssT0FBTTtzQkFDRDs7bUNBQWhCOztlQUNsQixLQUFLLGNBQUs7O3NCQUFXLElBQUksSUFBRSxLQUFLLElBQUksSUFBRSxLQUFLLElBQUksUUFBUSxJQUFJO1dBQU8sS0FBSzs7O0lBRTNFLFdBQUMsa0NBQWUsTUFBSzs7OztRQUVqQixRQUFRLElBQUksT0FBTztRQUNuQixPQUFRLElBQUksTUFBTTtRQUNsQixRQUFTLFVBQVUsWUFBWSxLQUFLLE9BQU87WUFDeEMsS0FBSzs7Z0NBQ08sS0FBSzs7O2dCQUFaO2dCQUNBLEtBQUssaUJBQWlCLFVBQVUsUUFBUSxJQUFJLEtBQUssUUFBUSxLQUFLOzs7UUFDdEUsVUFBVSxLQUFLLEtBQUs7YUFDYixLQUFLLHFCQUFpQixNQUFNLEVBQUU7O1lBQ2pDLE9BQU8sd0JBQXdCLE1BQU07O1lBQ3RDLEtBQUs7O1lBQ0osT0FBTyxNQUFNO2lCQUNOLEtBQUssc0JBQWlCLFVBQVUsTUFBTTs7Z0JBQ3pDLGFBQVEsVUFBVSxZQUFZLEtBQUssTUFBTSxVQUFVO2dCQUNuRCxPQUFPLEtBQUs7O2lDQUNMLEtBQUs7OztnQkFBWjtxQkFDZ0IsSUFBSSxTQUFZLEtBQUssUUFBUTs7b0JBQTdDOztnQkFDQSxhQUFRLFVBQVUsWUFBWSxJQUFJLEtBQUssS0FBSyxJQUFJLElBQUksTUFBTSxFQUFFLE9BQU87Z0JBQ25FLE9BQU8sS0FBSzs7O2VBQ3BCLE9BQU8saUJBQVE7OzhCQUFnQjtXQUFPLEtBQUs7OztJQUUvQyxXQUFDLHlCQUFZOztZQUVOLElBQUksT0FBTyxNQUFNLGFBQWEsSUFBSSxNQUFNLFVBQVU7O1lBQ2pELEtBQUssS0FBSyxXQUFVLE1BQU07b0JBQ3hCLE1BQU07O1FBQ1o7O21CQUFlLElBQUk7V0FBVztlQUM5Qjs7O0lBRUosV0FBQyw2QkFBZ0I7Ozs7UUFFYixtQkFBUSxLQUFLLGtDQUFhO2FBQ0MsS0FBSzs7WUFBaEMsS0FBSyxRQUFRLEtBQUs7O3NCQUNUOztZQUNMLE9BQU8sT0FBTyxVQUFVLE9BQU87bUJBQ3hCLEtBQUs7bUJBQ1YsS0FBSyxVQUFVOztRQUNyQjtRQUNBOzRCQUNXOzs7WUFBUDtZQUNBLFFBQVEsT0FBTyxJQUFJO2NBQ2hCLGlCQUFTLE1BQU0sT0FBTyxRQUFXLFFBQVEsS0FBSzs7dUJBQ0E7O29CQUFuRCxzQkFBc0IsUUFBUSxLQUFLOzthQUNFLEtBQUssb0JBQWUsS0FBSzs7bUJBQTlELEtBQUssVUFBVSxNQUFNLEtBQUs7O2VBQzVCLEtBQUssVUFBVTs7O0lBQ25CLFdBQUMsNEJBQWlCOztnQkFBUSxNQUFNOzs7SUFDaEMsV0FBQyw2QkFBaUI7O2dCQUFRLE1BQU07OztJQUVoQyxXQUFDLDZCQUFnQjs7OztRQUViLFFBQVEsSUFBSSxPQUFPO2FBQ2lCOztvQkFBbEMsTUFBTTs7UUFDUixXQUFXLE1BQU0sTUFBTSxLQUFLLE1BQU07UUFDbEMsS0FBSyxLQUFLLE1BQU07YUFDZ0IsS0FBSyxPQUFXLEtBQUs7O21CQUFuRCxLQUFLLE9BQU8sS0FBSzs7UUFDbkIsT0FBTyxLQUFLLFVBQVUsS0FBSzthQUNLLEtBQUs7O1lBQXJDLE9BQU8sS0FBSyxRQUFROzthQUNZLEtBQUs7O1lBQXJDLE9BQU8sS0FBSyxRQUFROztlQUNwQjs7O0lBRUosV0FBQywwQkFBYTs7OztRQUVWLFFBQVEsSUFBSSxRQUFRLGtCQUFPLEtBQUssNkJBQVMsS0FBSSxLQUFLO3NCQUN4Qjs7bUJBQXhCOztlQUNGLE1BQU0sS0FBSzs7O0lBRWYsV0FBQyw0QkFBZ0I7O2dCQUFRLE1BQU07OztJQUkvQixXQUFDOztlQUFlLElBQUksT0FBTyxNQUFNLCtCQUErQixRQUFRLE9BQU87OztJQUUvRSxXQUFDLDBCQUFhLFFBQU87Ozs7WUFFcUM7OytCQUF4QyxVQUFVLFFBQVEsT0FBTyxNQUFNOztRQUM3QyxRQUFRLElBQUksT0FBTztRQUNuQixPQUFRLE1BQU07UUFDZCxrQ0FBMkIsU0FBUSxVQUFVLFFBQVEsS0FBSyxPQUFPO3VCQUNUOztZQUF4RCxNQUFNLGFBQWEsTUFBTSxhQUFhLEtBQUs7O1FBQzNDLFFBQVEsTUFBTSxFQUFFLFdBQVcsY0FBSzs7bUJBQVEsVUFBVSxVQUFVOzt1QkFDWDs7WUFBakQsTUFBTSxpQkFBaUIsTUFBTSxLQUFLOztZQUNWLE1BQU07O1lBQTlCLE1BQU0sS0FBSzs7ZUFDWCxNQUFNLEtBQUs7OztJQUVmLFdBQUMsc0JBQVMsS0FBSSxPQUFNOzs7O1lBRWIsSUFBSSxTQUFROztZQUNYLGVBQWUsSUFBSSxVQUFVLE1BQU0sTUFBTSxJQUFJOztpQkFDekMsSUFBSTs7WUFDUixPQUFPLFVBQVUsUUFBUSxJQUFJLEtBQUs7O2lCQUM5QixJQUFJOztZQUNSLGtCQUFrQixJQUFJOzs7O1lBRXRCLE9BQU87O2dCQUNYLFdBQVcsa0JBQWtCOzs7SUFFakMsV0FBQyxnQ0FBYSxNQUFLLE1BQUs7Ozs7UUFFcEIsTUFBTSxVQUFVLFFBQVEsS0FBSztRQUM3QixPQUFNLEdBQUcsV0FBVyxRQUFRLE9BQU87eUJBQzdCLGtCQUFTOzs7O1lBQ1gsUUFBUSxjQUFjLFNBQVMsUUFBUSxLQUFLLFVBQVUsSUFBSSxhQUFhLGdCQUFnQixJQUFJLGVBQU0sS0FBSTs7dUJBQVcsVUFBUyxpQkFBQSxTQUFTLEtBQUksUUFBUSxNQUFNOzttQkFDcEosTUFBTSxNQUFNLElBQUk7Ozs7SUFFeEIsV0FBQyxrQ0FBZTs7OztRQUVaLFFBQVEsSUFBSSxPQUFPO1lBQ0UsU0FBUSxNQUFNLGlCQUFrQixNQUFNOzttQkFBekQsTUFBTTs7Ozt5QkFFRixHQUFHLFNBQVMsU0FBUyxLQUFLOztlQUMxQjs7bUJBQ0Y7Ozs7SUFFUixXQUFDLHNCQUFTLE1BQUs7O1lBRXFCLE9BQVEsS0FBSyxXQUFXLE1BQU07O21CQUE1RCxLQUFLLE1BQU0sSUFBSSxTQUFTOztlQUMxQjs7O0lBRUosV0FBQyx1QkFBVTs7OztRQUVQLFVBQVUsSUFBSTtZQUNFLElBQUksT0FBTSxLQUFNLElBQUksS0FBSyxJQUFJOztZQUE3QyxXQUFXOztnQkFDVixJQUFJLEdBQUc7OztJQUVaLFdBQUMsd0JBQVc7Ozs7VUFFUCxVQUFVLFdBQVcsVUFBVSxTQUFTO2dCQUN6QyxjQUFhLGFBQWEsWUFBVSxTQUFTLFlBQVUsS0FBSyxVQUFROzs7V0EvTzNFOzs7ZUFpUE0ifQ==
