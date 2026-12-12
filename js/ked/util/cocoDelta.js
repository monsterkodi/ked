var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var cocoDelta

import fs from "fs"
import os from "os"

import child_process from "child_process"

import kxk from "../../kxk.js"
let slash = kxk.slash

import belt from "../edit/tool/belt.js"


cocoDelta = (function ()
{
    function cocoDelta ()
    {}

    cocoDelta["reverse"] = function (text, hunks)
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

    cocoDelta["original"] = function (ops, final)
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
            text = cocoDelta.reverse(text,op.hunks)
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

    cocoDelta["diff"] = function (rel, old, now)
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
        dir = fs.mkdtempSync(slash.path(os.tmpdir(),'cocoDelta-'))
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

    cocoDelta["fallback"] = function (rel, hunks)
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

    cocoDelta["relative"] = function (path, root)
    {
        if (_k_.isStr(root) && path.startsWith(root + '/'))
        {
            return slash.relative(path,root)
        }
        return path
    }

    cocoDelta["turnDiff"] = function (edits, root)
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
            rel = cocoDelta.relative(path,root)
            now = ops.slice(-1)[0].content
            if (!(_k_.isStr(now)))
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
            old = ((now != null) ? cocoDelta.original(ops,now) : undefined)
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
                    texts.push(cocoDelta.fallback(rel,hunks))
                }
            }
            else
            {
                text = cocoDelta.diff(rel,old,now)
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

    cocoDelta["names"] = function (paths)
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

    return cocoDelta
})()

export default cocoDelta;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb0RlbHRhLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29EZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTtPQUFHLFNBQUE7O09BQ0gsb0JBQUE7O09BQ00sVUFBQTtJQUFTOztPQUNBLFdBQVA7OztBQUVYLGFBQUQ7Ozs7O0lBU0ksV0FBQyxzQkFBUyxNQUFLOzs7O2NBRVcsVUFBUixXQUFtQixNQUFNLFFBQVE7O21CQUE3Qzs7UUFFRixRQUFRLEtBQUssTUFBTTs0QkFDUCxNQUFNLFFBQVEsZUFBTSxHQUFFOzttQkFBTSxFQUFFLFdBQVcsRUFBRTs7OztZQUFuRDtpQkFDYyxNQUFNLFNBQVEsZUFBQSxLQUFNLHdCQUFjLE9BQU8sVUFBVSxLQUFLOzt1QkFBcEU7O1lBQ0YsT0FBTyxLQUFLLE1BQU0saUJBQVE7OzhCQUFNLEVBQUUsR0FBTTtlQUFNLGNBQUs7O3VCQUFNLEVBQUUsTUFBTTs7WUFDakUsT0FBTyxLQUFLLE1BQU0saUJBQVE7OzhCQUFNLEVBQUUsR0FBTTtlQUFNLGNBQUs7O3VCQUFNLEVBQUUsTUFBTTs7WUFDakUsYUFBVyxFQUFFLEtBQUssV0FBUztnQkFDakIsTUFBTSxNQUFNLEdBQUcsS0FBRyxLQUFLLFFBQVEsS0FBSyxVQUFTLEtBQUssS0FBSzs7dUJBQS9EOztZQUNGLE1BQU0sT0FBTyxHQUFHLEtBQUssVUFBTzs7ZUFDaEMsTUFBTSxLQUFLOzs7SUFFZixXQUFDLHVCQUFVLEtBQUk7Ozs7UUFFWCxPQUFPOzRCQUNHLElBQUksUUFBUTs7O1lBQWxCO2dCQUNVLEdBQUc7O3VCQUFYOztZQUNGLE9BQU8sVUFBVSxRQUFRLEtBQUssR0FBRztrQkFDZDs7dUJBQWpCOztnQkFDNEIsVUFBZixHQUFHLGFBQW9CLEdBQUcsYUFBWTs7dUJBQW5EOzs7ZUFDTjs7O0lBRUosV0FBQyxtQkFBTSxLQUFJLEtBQUk7Ozs7WUFFSCxRQUFPOzttQkFBYjs7Y0FDc0M7O21CQUF0QyxLQUFLLGtCQUFrQixJQUFJOztRQUU3QixNQUFNLEdBQUcsWUFBWSxNQUFNLEtBQUssR0FBRyxTQUFTOzs7eUJBRW5CLElBQUksTUFBTSxJQUFJOzs7Z0JBQTlCO2dCQUFLO2dCQUNOLE9BQU8sTUFBTSxLQUFLLElBQUksS0FBSztnQkFDM0IsR0FBRyxVQUFVLE1BQU0sSUFBSSxPQUFNLFVBQVU7Z0JBQ3ZDLEdBQUcsY0FBYyxLQUFLOztZQUMxQixNQUFNLGNBQWMsVUFBVSxPQUFPLE9BQU8sYUFBYSxhQUFhLGNBQWMsTUFBTSxNQUFNLFFBQU8sSUFBSSxJQUFJLFNBQVM7WUFDeEgsZ0JBQU0sSUFBSSw0QkFBUzs7OztZQUVuQixHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTTs7c0JBRXpCOzttQkFBWjs7UUFDRixRQUFRLElBQUksTUFBTTtRQUNsQixRQUFRLE1BQU0sb0JBQVc7O21CQUFNLEVBQUUsV0FBVzs7WUFDcEMsUUFBUTs7bUJBQWQ7O2dDQUNlLFNBQVMsZUFBZSxlQUFlLE9BQU8sT0FBTyxNQUFNLE1BQU0sUUFBUSxLQUFLOzs7SUFFbkcsV0FBQyx1QkFBVSxLQUFJOzs7O1FBRVgsdUJBQXVCLFNBQVMsZUFBZSxlQUFlOzRCQUNsRDs7O1lBQVI7WUFDQSxJQUFJLFlBQVksS0FBSyxZQUFZLEtBQUssYUFBYSxLQUFLLFlBQVksS0FBSztZQUN6RSxNQUFNLElBQUksT0FBTyxLQUFLOztlQUMxQixJQUFJLEtBQUssUUFBUTs7O0lBRXJCLFdBQUMsdUJBQVUsTUFBSzs7WUFFMEIsVUFBUixTQUFnQixLQUFLLFdBQVcsT0FBTzs7bUJBQW5FLE1BQU0sU0FBUyxLQUFLOztlQUN0Qjs7O0lBRUosV0FBQyx1QkFBVSxPQUFNOzs7O1FBRWI7YUFDSSxRQUFZOztZQUFQLE1BQU87MEJBQ007O2dCQUFsQjs7WUFDQSxNQUFPLFVBQVUsU0FBUyxLQUFLO1lBQy9CLE1BQU8saUJBQVE7a0JBQ0QsVUFBUDs7OztvQkFFQyxNQUFNLEdBQUcsYUFBYSxNQUFNOzt1QkFDMUI7O29CQUNGLE1BQU07OztZQUNkLFFBQU0sZUFBTyxVQUFVLFNBQVMsSUFBSSxPQUFPO2dCQUN4QyxRQUFPOztnQkFDTjtvQ0FDd0M7OztvQkFBTjtvQkFBbEMsUUFBUSxNQUFNLE9BQU8sR0FBRzs7K0JBQzBCOztvQkFBbEQsTUFBTSxLQUFLLFVBQVUsU0FBUyxJQUFJOzs7OztnQkFFbEMsT0FBTyxVQUFVLEtBQUssSUFBSSxJQUFJOytCQUNMOztvQkFBekIsTUFBTSxLQUFLOzs7O2VBQ25CLE1BQU0sY0FBSzs7b0JBQU0sRUFBRSxTQUFTLFFBQVEsSUFBSSxJQUFJO1dBQU0sS0FBSzs7O0lBRTNELFdBQUMsb0JBQU87Ozs7UUFFSjs0QkFDWTs7O1lBQVI7WUFDQSxPQUFPLE1BQU0sS0FBSzt5QkFDQyxLQUFZOztnQkFBL0IsTUFBTSxLQUFLOzs7ZUFDZixNQUFNLEtBQUs7OztXQWhHbEI7OztlQWtHTSJ9
