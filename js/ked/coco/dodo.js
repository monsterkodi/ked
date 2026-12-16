var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var dodo

import fs from "fs"
import os from "os"

import child_process from "child_process"

import kxk from "../../kxk.js"
let slash = kxk.slash

import belt from "../edit/tool/belt.js"


dodo = (function ()
{
    function dodo ()
    {}

    dodo["reverse"] = function (text, hunks)
    {
        var at, hunk, lines, news, olds

        if (!(_k_.isStr(text)) || !Array.isArray(hunks))
        {
            return null
        }
        lines = text.split('\n')
        var list = _k_.list(hunks.slice().sort(function (a, b)
        {
            return b.newStart - a.newStart
        }))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            if (!Array.isArray((hunk != null ? hunk.lines : undefined)) || !Number.isInteger(hunk.newStart))
            {
                return null
            }
            news = hunk.lines.filter(function (l)
            {
                return _k_.in(l[0],' +')
            }).map(function (l)
            {
                return l.slice(1)
            })
            olds = hunk.lines.filter(function (l)
            {
                return _k_.in(l[0],' -')
            }).map(function (l)
            {
                return l.slice(1)
            })
            at = _k_.max(0,hunk.newStart - 1)
            if (lines.slice(at,at + news.length).join('\n') !== news.join('\n'))
            {
                return null
            }
            lines.splice(at,news.length,...olds)
        }
        return lines.join('\n')
    }

    dodo["original"] = function (ops, final)
    {
        var op, text

        text = final
        var list = _k_.list(ops.slice().reverse())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            if (op.create)
            {
                return null
            }
            text = dodo.reverse(text,op.hunks)
            if (!(text != null))
            {
                return undefined
            }
            if (_k_.isStr(op.original) && op.original !== text)
            {
                return undefined
            }
        }
        return text
    }

    dodo["diff"] = function (rel, old, now)
    {
        var dir, file, lines, out, res, side, start, text, _51_29_

        if (old === now)
        {
            return ''
        }
        if (!(old != null))
        {
            return belt.gitDiffForNewFile(rel,now)
        }
        dir = fs.mkdtempSync(slash.path(os.tmpdir(),'dodo-'))
        try
        {
            var list = [['a',old],['b',now]]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                side = list[_a_][0]
                text = list[_a_][1]
                file = slash.path(dir,side,'f')
                fs.mkdirSync(slash.dir(file),{recursive:true})
                fs.writeFileSync(file,text)
            }
            res = child_process.spawnSync('git',['diff','--no-index','--no-color','--no-prefix','-U3','a/f','b/f'],{cwd:dir,encoding:'utf8'})
            out = ((_51_29_=res.stdout) != null ? _51_29_ : '')
        }
        finally
        {
            fs.rmSync(dir,{recursive:true,force:true})
        }
        if (_k_.empty(out))
        {
            return ''
        }
        lines = out.split('\n')
        start = lines.findIndex(function (l)
        {
            return l.startsWith('@@ ')
        })
        if (start < 0)
        {
            return ''
        }
        return [`diff --git a/${rel} b/${rel}`,`--- a/${rel}`,`+++ b/${rel}`].concat(lines.slice(start)).join('\n')
    }

    dodo["fallback"] = function (rel, hunks)
    {
        var hunk, out

        out = [`diff --git a/${rel} b/${rel}`,`--- a/${rel}`,`+++ b/${rel}`]
        var list = _k_.list(hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            out.push(`@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@`)
            out = out.concat(hunk.lines)
        }
        return out.join('\n') + '\n'
    }

    dodo["relative"] = function (path, root)
    {
        if (_k_.isStr(root) && path.startsWith(root + '/'))
        {
            return slash.relative(path,root)
        }
        return path
    }

    dodo["turnDiff"] = function (edits, root, disk = true)
    {
        var hunks, now, old, op, ops, path, rel, text, texts

        texts = []
        for (path in edits)
        {
            ops = edits[path]
            if (_k_.empty(ops))
            {
                continue
            }
            rel = dodo.relative(path,root)
            now = ops.slice(-1)[0].content
            if (!(_k_.isStr(now)) && disk)
            {
                try
                {
                    now = fs.readFileSync(path).toString()
                }
                catch (err)
                {
                    now = null
                }
            }
            old = ((now != null) ? dodo.original(ops,now) : undefined)
            if (old === undefined)
            {
                hunks = []
                var list = _k_.list(ops)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    op = list[_a_]
                    hunks = hunks.concat(op.hunks)
                }
                if (!_k_.empty(hunks))
                {
                    texts.push(dodo.fallback(rel,hunks))
                }
            }
            else
            {
                text = dodo.diff(rel,old,now)
                if (!_k_.empty(text))
                {
                    texts.push(text)
                }
            }
        }
        return texts.map(function (t)
        {
            return (t.endsWith('\n') ? t : t + '\n')
        }).join('')
    }

    dodo["names"] = function (paths)
    {
        var name, names, path

        names = []
        var list = _k_.list(paths)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            path = list[_a_]
            name = slash.file(path)
            if (!(_k_.in(name,names)))
            {
                names.push(name)
            }
        }
        return names.join(' ')
    }

    return dodo
})()

export default dodo;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZG9kby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9kb2RvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBSSxTQUFBO09BQUcsU0FBQTs7T0FDSCxvQkFBQTs7T0FDTSxVQUFBO0lBQVM7O09BQ0EsV0FBUDs7O0FBRVgsUUFBRDs7Ozs7SUFTSSxNQUFDLHNCQUFTLE1BQUs7Ozs7Y0FFVyxVQUFSLFdBQW1CLE1BQU0sUUFBUTs7bUJBQTdDOztRQUVGLFFBQVEsS0FBSyxNQUFNOzRCQUNQLE1BQU0sUUFBUSxlQUFNLEdBQUU7O21CQUFNLEVBQUUsV0FBVyxFQUFFOzs7O1lBQW5EO2lCQUNjLE1BQU0sU0FBUSxlQUFBLEtBQU0sd0JBQWMsT0FBTyxVQUFVLEtBQUs7O3VCQUFwRTs7WUFDRixPQUFPLEtBQUssTUFBTSxpQkFBUTs7OEJBQU0sRUFBRSxHQUFNO2VBQU0sY0FBSzs7dUJBQU0sRUFBRSxNQUFNOztZQUNqRSxPQUFPLEtBQUssTUFBTSxpQkFBUTs7OEJBQU0sRUFBRSxHQUFNO2VBQU0sY0FBSzs7dUJBQU0sRUFBRSxNQUFNOztZQUNqRSxhQUFXLEVBQUUsS0FBSyxXQUFTO2dCQUNqQixNQUFNLE1BQU0sR0FBRyxLQUFHLEtBQUssUUFBUSxLQUFLLFVBQVMsS0FBSyxLQUFLOzt1QkFBL0Q7O1lBQ0YsTUFBTSxPQUFPLEdBQUcsS0FBSyxVQUFPOztlQUNoQyxNQUFNLEtBQUs7OztJQUVmLE1BQUMsdUJBQVUsS0FBSTs7OztRQUVYLE9BQU87NEJBQ0csSUFBSSxRQUFROzs7WUFBbEI7Z0JBQ1UsR0FBRzs7dUJBQVg7O1lBQ0YsT0FBTyxLQUFLLFFBQVEsS0FBSyxHQUFHO2tCQUNUOzt1QkFBakI7O2dCQUM0QixVQUFmLEdBQUcsYUFBb0IsR0FBRyxhQUFZOzt1QkFBbkQ7OztlQUNOOzs7SUFFSixNQUFDLG1CQUFNLEtBQUksS0FBSTs7OztZQUVILFFBQU87O21CQUFiOztjQUNzQzs7bUJBQXRDLEtBQUssa0JBQWtCLElBQUk7O1FBRTdCLE1BQU0sR0FBRyxZQUFZLE1BQU0sS0FBSyxHQUFHLFNBQVM7Ozt5QkFFbkIsSUFBSSxNQUFNLElBQUk7OztnQkFBOUI7Z0JBQUs7Z0JBQ04sT0FBTyxNQUFNLEtBQUssSUFBSSxLQUFLO2dCQUMzQixHQUFHLFVBQVUsTUFBTSxJQUFJLE9BQU0sVUFBVTtnQkFDdkMsR0FBRyxjQUFjLEtBQUs7O1lBQzFCLE1BQU0sY0FBYyxVQUFVLE9BQU8sT0FBTyxhQUFhLGFBQWEsY0FBYyxNQUFNLE1BQU0sUUFBTyxJQUFJLElBQUksU0FBUztZQUN4SCxnQkFBTSxJQUFJLDRCQUFTOzs7O1lBRW5CLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNOztzQkFFekI7O21CQUFaOztRQUNGLFFBQVEsSUFBSSxNQUFNO1FBQ2xCLFFBQVEsTUFBTSxvQkFBVzs7bUJBQU0sRUFBRSxXQUFXOztZQUNwQyxRQUFROzttQkFBZDs7Z0NBQ2UsU0FBUyxlQUFlLGVBQWUsT0FBTyxPQUFPLE1BQU0sTUFBTSxRQUFRLEtBQUs7OztJQUVuRyxNQUFDLHVCQUFVLEtBQUk7Ozs7UUFFWCx1QkFBdUIsU0FBUyxlQUFlLGVBQWU7NEJBQ2xEOzs7WUFBUjtZQUNBLElBQUksWUFBWSxLQUFLLFlBQVksS0FBSyxhQUFhLEtBQUssWUFBWSxLQUFLO1lBQ3pFLE1BQU0sSUFBSSxPQUFPLEtBQUs7O2VBQzFCLElBQUksS0FBSyxRQUFROzs7SUFFckIsTUFBQyx1QkFBVSxNQUFLOztZQUUwQixVQUFSLFNBQWdCLEtBQUssV0FBVyxPQUFPOzttQkFBbkUsTUFBTSxTQUFTLEtBQUs7O2VBQ3RCOzs7SUFFSixNQUFDLHVCQUFVLE9BQU0sTUFBSyxPQUFLOzs7O1FBRXZCO2FBQ0ksUUFBWTs7WUFBUCxNQUFPOzBCQUNNOztnQkFBbEI7O1lBQ0EsTUFBTyxLQUFLLFNBQVMsS0FBSztZQUMxQixNQUFPLGlCQUFRO2tCQUNELFVBQVAsU0FBZTs7OztvQkFFZCxNQUFNLEdBQUcsYUFBYSxNQUFNOzt1QkFDMUI7O29CQUNGLE1BQU07OztZQUNkLFFBQU0sZUFBTyxLQUFLLFNBQVMsSUFBSSxPQUFPO2dCQUNuQyxRQUFPOztnQkFDTjtvQ0FDd0M7OztvQkFBTjtvQkFBbEMsUUFBUSxNQUFNLE9BQU8sR0FBRzs7K0JBQ3FCOztvQkFBN0MsTUFBTSxLQUFLLEtBQUssU0FBUyxJQUFJOzs7OztnQkFFN0IsT0FBTyxLQUFLLEtBQUssSUFBSSxJQUFJOytCQUNBOztvQkFBekIsTUFBTSxLQUFLOzs7O2VBQ25CLE1BQU0sY0FBSzs7b0JBQU0sRUFBRSxTQUFTLFFBQVEsSUFBSSxJQUFJO1dBQU0sS0FBSzs7O0lBRTNELE1BQUMsb0JBQU87Ozs7UUFFSjs0QkFDWTs7O1lBQVI7WUFDQSxPQUFPLE1BQU0sS0FBSzt5QkFDQyxLQUFZOztnQkFBL0IsTUFBTSxLQUFLOzs7ZUFDZixNQUFNLEtBQUs7OztXQWhHbEI7OztlQWtHTSJ9
