var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var dumpstate

import mode from "../edit/mode.js"

import sue from "../edit/tool/sue.js"
import layout from "../edit/tool/layout.js"


dumpstate = (function ()
{
    function dumpstate ()
    {}

    dumpstate["tags"] = function (state, file, focus)
    {
        var area, names, novim, tags, wrap, _11_41_, _15_54_, _23_21_, _26_37_, _28_38_

        tags = []
        if (!_k_.empty(focus))
        {
            tags.push(`focus: ${focus}`)
        }
        names = (((_11_41_=mode.active[state.name]) != null ? _11_41_ : [])).map(function (m)
        {
            return m.name
        }).sort()
        if (!_k_.empty(names))
        {
            tags.push(`modes: ${names.join(' ')}`)
        }
        novim = mode.get(state,'novim')
        if (((novim != null ? novim.ex : undefined) != null))
        {
            tags.push(`pending: :${novim.ex}`)
        }
        if (state.isDirty())
        {
            tags.push('dirty')
        }
        if (state.h.length > 1)
        {
            tags.push(`undo ${state.h.length - 1}`)
        }
        if (!_k_.empty(state.r))
        {
            tags.push(`redo ${state.r.length}`)
        }
        if (!_k_.empty(file))
        {
            tags.push(`file: ${file}`)
        }
        wrap = []
        if ((state.wrap != null ? state.wrap.all : undefined))
        {
            wrap.push('all')
        }
        else
        {
            var list = _k_.list((((_26_37_=state.s.sue) != null ? _26_37_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                area = list[_a_]
                if (area.value[0] === sue.WRAP)
                {
                    wrap.push(area.y)
                }
            }
        }
        if ((state.wrap != null) && !state.wrap.word)
        {
            wrap.push('char')
        }
        if (!_k_.empty(wrap))
        {
            tags.push(`wrap: ${wrap.join(' ')}`)
        }
        return tags.map(function (tag)
        {
            return `[${tag}]`
        }).join(' ')
    }

    dumpstate["ROWS"] = 10
    dumpstate["section"] = function (info, rows)
    {
        var atCursor, cursors, line, logs, out, ranges, rect, selected, state, tags, text, _57_28_, _60_24_, _71_25_

        state = info.state
        out = [`=== ${info.label}`]
        tags = this.tags(state,info.file,info.focus)
        if (!_k_.empty(tags))
        {
            out.push(`    ${tags}`)
        }
        cursors = state.s.cursors.map(function (c)
        {
            return `${c[0]}:${c[1]}`
        })
        if (cursors.length === 1)
        {
            out.push(`    cursor ${cursors[0]}`)
        }
        else
        {
            out.push(`    cursors ${cursors.join(' ')} main ${state.s.main}`)
        }
        if (!_k_.empty(state.s.selections))
        {
            ranges = state.s.selections.map(function (r)
            {
                return `${r[0]}:${r[1]}-${r[2]}:${r[3]}`
            })
            out.push(`    select ${ranges.join(' ')}`)
        }
        if (rect = (info.cells != null ? info.cells.cellRect : undefined))
        {
            out.push(`    rect ${rect.x}:${rect.y} ${rect.w}x${rect.h}`)
        }
        if ((state.rectree != null))
        {
            selected = this.nodeText(state.rectree,info.selected)
            atCursor = this.nodeText(state.rectree,state.sheetNodeAtCursor())
            line = `    node ${selected}`
            if (atCursor !== selected)
            {
                line += ` · at cursor ${atCursor}`
            }
            out.push(line)
            if (text = this.textCursors(state))
            {
                out.push(`    ${text}`)
            }
        }
        if (!_k_.empty(info.images))
        {
            out.push(`    images ${this.imageBoxes(info.images,info.names,info.cellh).join('  ')}`)
        }
        logs = ((_71_25_=info.logs) != null ? _71_25_ : [])
        if ((rows != null))
        {
            logs = logs.slice(_k_.max(0,logs.length - (rows - out.length)))
            if (out.length >= rows)
            {
                logs = []
            }
        }
        out = out.concat(logs.map(function (l)
        {
            return `    log ${l}`
        }))
        return out
    }

    dumpstate["textCursors"] = function (state)
    {
        var count, cursors, node, path, poss, _84_30_, _88_28_, _90_52_

        if (!(state.rectree != null))
        {
            return
        }
        node = state.sheetActive()
        if (!((node != null ? node.state : undefined) != null))
        {
            return
        }
        path = ((_90_52_=layout.pathOf(state.rectree,node)) != null ? _90_52_ : [])
        cursors = node.state.s.cursors
        count = (cursors.length === 1 ? '1 cursor' : `${cursors.length} cursors`)
        poss = cursors.map(function (c)
        {
            return c[0] + ':' + c[1]
        }).join(' ')
        return `text ${path.join('.')} · ${count} · ${poss}`
    }

    dumpstate["nodeText"] = function (rectree, node)
    {
        var path, rect, text, _102_43_, _104_27_

        if (!(node != null))
        {
            return '-'
        }
        path = ((_102_43_=layout.pathOf(rectree,node)) != null ? _102_43_ : [])
        text = `${path.join('.')} ${layout.roleOf(node)}`
        if (rect = (node.rect != null ? node.rect.abs : undefined))
        {
            text += ` ${rect.x}:${rect.y} ${rect.w}x${rect.h}`
        }
        return text
    }

    dumpstate["imageBoxes"] = function (images, names, cellh)
    {
        var box, boxes, img, key, name, rows, _116_33_

        boxes = {}
        var list = _k_.list(images)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            img = list[_a_]
            name = ((_116_33_=(names != null ? names[img.i] : undefined)) != null ? _116_33_ : img.i)
            rows = 1
            if (_k_.in(name,['cursor','multi']) && cellh && img.h > cellh)
            {
                rows = Math.round(img.h / cellh)
            }
            key = `${name} ${rows}`
            if (box = boxes[key])
            {
                box.x1 = _k_.min(box.x1,img.x)
                box.y1 = _k_.min(box.y1,img.y)
                box.x2 = _k_.max(box.x2,img.x)
                box.y2 = _k_.max(box.y2,img.y)
                box.n += 1
            }
            else
            {
                boxes[key] = {name:name,x1:img.x,y1:img.y,x2:img.x,y2:img.y,n:1,rows:rows}
            }
        }
        return Object.values(boxes).map(function (b)
        {
            var s

            s = `${b.name} ${b.x1}:${b.y1}`
            if (b.x2 !== b.x1 || b.y2 !== b.y1)
            {
                s += `-${b.x2}:${b.y2}`
            }
            if (b.n > 1)
            {
                s += `×${b.n}`
            }
            if (b.rows > 1)
            {
                s += ` h${b.rows}`
            }
            return s
        })
    }

    return dumpstate
})()

export default dumpstate;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHVtcHN0YXRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2R1bXBzdGF0ZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2MsV0FBUDs7T0FDWSxVQUFQO09BQVcsYUFBWDs7O0FBQ1gsYUFBRDs7Ozs7SUFDSSxXQUFDLG1CQUFPLE9BQU0sTUFBSzs7OztRQUVmO3VCQUVxQzs7WUFBckMsS0FBSyxlQUFlOztRQUVwQixtQkFBUyxLQUFLLE9BQU8sTUFBTSxnQ0FBWSxjQUFLOzttQkFBTSxFQUFFO1dBQU07dUJBQ1o7O1lBQTlDLEtBQUssZUFBZSxNQUFNLEtBQUs7O1FBRS9CLFFBQVEsS0FBSyxJQUFJLE1BQU07Y0FDYyxnQkFBQSxNQUFPOztZQUE1QyxLQUFLLGtCQUFrQixNQUFNOztZQUVSLE1BQU07O1lBQTNCLEtBQUssS0FBSzs7WUFDOEIsTUFBTSxFQUFFLFNBQVM7O1lBQXpELEtBQUssYUFBYSxNQUFNLEVBQUUsU0FBTzs7dUJBQ1csTUFBTTs7WUFBbEQsS0FBSyxhQUFhLE1BQU0sRUFBRTs7dUJBQ1M7O1lBQW5DLEtBQUssY0FBYzs7UUFFbkI7YUFDRyxNQUFNLGVBQU4sTUFBTSxLQUFNOztZQUNYLEtBQUssS0FBSzs7OzsyQ0FFRyxNQUFNLEVBQUU7OztnQkFBakI7b0JBQ29CLEtBQUssTUFBTSxPQUFNLElBQUk7O29CQUF6QyxLQUFLLEtBQUssS0FBSzs7OzthQUNILE1BQU0sa0JBQWMsTUFBTSxLQUFLOztZQUFuRCxLQUFLLEtBQUs7O3VCQUNrQzs7WUFBNUMsS0FBSyxjQUFjLEtBQUssS0FBSzs7ZUFFN0IsS0FBSyxjQUFLOzt1QkFBWTtXQUFRLEtBQUs7OztJQUV2QyxXQUFDLFNBQU07SUFLUCxXQUFDLHNCQUFTLE1BQUs7Ozs7UUFFWCxRQUFRLEtBQUs7UUFDYixjQUFnQixLQUFLO1FBQ3JCLE9BQVEsS0FBQyxLQUFLLE1BQU0sS0FBSyxLQUFLLEtBQUs7dUJBRUg7O1lBQWhDLElBQUksWUFBWTs7UUFFaEIsVUFBVSxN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
//# sourceURL=../../../kode/ked/util/dumpstate.kode
