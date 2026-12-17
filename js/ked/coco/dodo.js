var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var dodo

import fs from "fs"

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

    dodo["CONTEXT"] = 3
    dodo["MAX_EDITS"] = 2000
    dodo["diff"] = function (rel, old, now)
    {
        var a, b, out

        if (old === now)
        {
            return ''
        }
        if (!(old != null))
        {
            return belt.gitDiffForNewFile(rel,now)
        }
        a = dodo.lines(old)
        b = dodo.lines(now)
        out = [`diff --git a/${rel} b/${rel}`,`--- a/${rel}`,`+++ b/${rel}`].concat(dodo.hunks(dodo.ops(a,b),a,b))
        return out.join('\n') + '\n'
    }

    dodo["lines"] = function (text)
    {
        var lines, parts

        if (_k_.empty(text))
        {
            return []
        }
        parts = text.split('\n')
        lines = parts.slice(0,-1).map(function (l)
        {
            return l + '\n'
        })
        if (parts.slice(-1)[0].length)
        {
            lines.push(parts.slice(-1)[0])
        }
        return lines
    }

    dodo["ops"] = function (a, b)
    {
        var mid, pre, suf

        pre = 0
        while (pre < a.length && pre < b.length && a[pre] === b[pre])
        {
            pre += 1
        }
        suf = 0
        while (suf < a.length - pre && suf < b.length - pre && a[a.length - 1 - suf] === b[b.length - 1 - suf])
        {
            suf += 1
        }
        mid = dodo.myers(a.slice(pre,a.length - suf),b.slice(pre,b.length - suf))
        return Array(pre).fill(' ').concat(mid,Array(suf).fill(' '))
    }

    dodo["myers"] = function (a, b)
    {
        var d, k, m, max, n, off, trace, v, x, y

        n = a.length
        m = b.length
        max = n + m
        if (max === 0)
        {
            return []
        }
        off = max + 1
        v = new Int32Array(2 * max + 3)
        trace = []
        for (d = 0; d <= max; d++)
        {
            if (d > dodo.MAX_EDITS)
            {
                return Array(n).fill('-').concat(Array(m).fill('+'))
            }
            trace.push(v.slice(off - d - 1,off + d + 2))
            k = -d
            while (k <= d)
            {
                if (k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]))
                {
                    x = v[off + k + 1]
                }
                else
                {
                    x = v[off + k - 1] + 1
                }
                y = x - k
                while (x < n && y < m && a[x] === b[y])
                {
                    x += 1
                    y += 1
                }
                v[off + k] = x
                if (x >= n && y >= m)
                {
                    return dodo.backtrack(trace,d,n,m)
                }
                k += 2
            }
        }
        return []
    }

    dodo["backtrack"] = function (trace, depth, n, m)
    {
        var base, d, k, ops, prev, px, py, vv, x, y

        ops = []
        x = n
        y = m
        d = depth
        while (d > 0)
        {
            vv = trace[d]
            base = d + 1
            k = x - y
            if (k === -d || (k !== d && vv[k - 1 + base] < vv[k + 1 + base]))
            {
                prev = k + 1
            }
            else
            {
                prev = k - 1
            }
            px = vv[prev + base]
            py = px - prev
            while (x > px && y > py)
            {
                ops.push(' ')
                x -= 1
                y -= 1
            }
            ops.push((prev === k + 1 ? '+' : '-'))
            x = px
            y = py
            d -= 1
        }
        while (x > 0 && y > 0)
        {
            ops.push(' ')
            x -= 1
            y -= 1
        }
        return ops.reverse()
    }

    dodo["hunks"] = function (ops, a, b)
    {
        var ai, bi, c, changed, ctx, e, groups, hi, i, line, lo, news, ni, ns, oi, olds, op, os, out, range, row, rows, s, span

        rows = []
        oi = 0
        ni = 0
        var list = _k_.list(ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            rows.push([op,oi,ni])
            if (op !== '+')
            {
                oi += 1
            }
            if (op !== '-')
            {
                ni += 1
            }
        }
        changed = []
        var list1 = _k_.list(rows)
        for (i = 0; i < list1.length; i++)
        {
            row = list1[i]
            if (row[0] !== ' ')
            {
                changed.push(i)
            }
        }
        if (_k_.empty(changed))
        {
            return []
        }
        ctx = dodo.CONTEXT
        groups = [[changed[0],changed[0]]]
        var list2 = _k_.list(changed.slice(1))
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            c = list2[_c_]
            c - groups.slice(-1)[0][1] - 1 <= 2 * ctx ? groups.slice(-1)[0][1] = c : groups.push([c,c])
        }
        out = []
        var list3 = _k_.list(groups)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            lo = list3[_d_][0]
            hi = list3[_d_][1]
            s = _k_.max(0,lo - ctx)
            e = _k_.min(rows.length - 1,hi + ctx)
            span = rows.slice(s,e + 1)
            olds = span.filter(function (r)
            {
                return r[0] !== '+'
            }).length
            news = span.filter(function (r)
            {
                return r[0] !== '-'
            }).length
            os = (olds ? rows[s][1] + 1 : rows[s][1])
            ns = (news ? rows[s][2] + 1 : rows[s][2])
            range = function (start, count)
            {
                return (count === 1 ? `${start}` : `${start},${count}`)
            }
            out.push(`@@ -${range(os,olds)} +${range(ns,news)} @@`)
            var list4 = _k_.list(span)
            for (var _e_ = 0; _e_ < list4.length; _e_++)
            {
                op = list4[_e_][0]
                ai = list4[_e_][1]
                bi = list4[_e_][2]
                line = (op === '+' ? b[bi] : a[ai])
                out.push(op + line.replace(/\n$/,''))
                if (!line.endsWith('\n'))
                {
                    out.push('\\ No newline at end of file')
                }
            }
        }
        return out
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZG9kby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9kb2RvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBUzs7T0FDQSxXQUFQOzs7QUFFWCxRQUFEOzs7OztJQVNJLE1BQUMsc0JBQVMsTUFBSzs7OztjQUVXLFVBQVIsV0FBbUIsTUFBTSxRQUFROzttQkFBN0M7O1FBRUYsUUFBUSxLQUFLLE1BQU07NEJBQ1AsTUFBTSxRQUFRLGVBQU0sR0FBRTs7bUJBQU0sRUFBRSxXQUFXLEVBQUU7Ozs7WUFBbkQ7aUJBQ2MsTUFBTSxTQUFRLGVBQUEsS0FBTSx3QkFBYyxPQUFPLFVBQVUsS0FBSzs7dUJBQXBFOztZQUNGLE9BQU8sS0FBSyxNQUFNLGlCQUFROzs4QkFBTSxFQUFFLEdBQU07ZUFBTSxjQUFLOzt1QkFBTSxFQUFFLE1BQU07O1lBQ2pFLE9BQU8sS0FBSyxNQUFNLGlCQUFROzs4QkFBTSxFQUFFLEdBQU07ZUFBTSxjQUFLOzt1QkFBTSxFQUFFLE1BQU07O1lBQ2pFLGFBQVcsRUFBRSxLQUFLLFdBQVM7Z0JBQ2pCLE1BQU0sTUFBTSxHQUFHLEtBQUcsS0FBSyxRQUFRLEtBQUssVUFBUyxLQUFLLEtBQUs7O3VCQUEvRDs7WUFDRixNQUFNLE9BQU8sR0FBRyxLQUFLLFVBQU87O2VBQ2hDLE1BQU0sS0FBSzs7O0lBRWYsTUFBQyx1QkFBVSxLQUFJOzs7O1FBRVgsT0FBTzs0QkFDRyxJQUFJLFFBQVE7OztZQUFsQjtnQkFDVSxHQUFHOzt1QkFBWDs7WUFDRixPQUFPLEtBQUssUUFBUSxLQUFLLEdBQUc7a0JBQ1Q7O3VCQUFqQjs7Z0JBQzRCLFVBQWYsR0FBRyxhQUFvQixHQUFHLGFBQVk7O3VCQUFuRDs7O2VBQ047OztJQUVKLE1BQUMsWUFBUztJQUVWLE1BQUMsY0FBVztJQUVaLE1BQUMsbUJBQU0sS0FBSSxLQUFJOzs7O1lBRUgsUUFBTzs7bUJBQWI7O2NBQ3NDOzttQkFBdEMsS0FBSyxrQkFBa0IsSUFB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
