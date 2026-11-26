var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var projector

import fill from "./fill.js"

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import sue from "../edit/tool/sue.js"

import state from "../edit/state.js"


projector = (function ()
{
    function projector ()
    {}

    projector["attach"] = function (node)
    {
        var child, _12_20_, _13_27_, _15_35_

        if (!(node != null))
        {
            return node
        }
        if ((node.text != null))
        {
            ;(node.regions != null) ? this.spans(node) : this.stateOf(node)
        }
        var list = ((_15_35_=node.children) != null ? _15_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.attach(child)
        }
        return node
    }

    projector["stateOf"] = function (node)
    {
        var name, st, _22_25_, _24_29_, _27_33_, _34_21_, _40_40_

        if (!(node.state != null))
        {
            if ((node.stateName != null))
            {
                name = node.stateName.slice(0, -6)
            }
            else
            {
                this.count = (((_27_33_=this.count) != null ? _27_33_ : 0)) + 1
                name = `popo_node_${this.count}`
            }
            st = new state({cols:0,rows:0},name)
            st.scaling = false
            st.syntax.setExt(this.extOf(node))
            if ((node.s != null))
            {
                st.s = node.s
                st.segls = node.s.lines.slice()
                st.syntax.setSegls(node.s.lines)
                st.clearHistory()
            }
            else
            {
                st.loadLines(((_40_40_=node.lines) != null ? _40_40_ : ['']))
            }
            delete node.s
            delete node.stateName
            delete node.lines
            node.state = st
        }
        st = node.state
        if (st.syntax.ext !== this.extOf(node))
        {
            st.syntax.setExt(this.extOf(node))
            st.syntax.setSegls(st.s.lines)
        }
        return st
    }

    projector["extOf"] = function (node)
    {
        return ((!_k_.empty((node.text)) && _k_.isStr(node.text)) ? node.text : 'md')
    }

    projector["linesOf"] = function (node)
    {
        return this.stateOf(node).s.lines.map(function (l)
        {
            return kseg.str(l)
        })
    }

    projector["textOf"] = function (node)
    {
        return this.linesOf(node).join('\n')
    }

    projector["scaleOf"] = function (node)
    {
        var _62_43_

        return _k_.max(1,parseInt(((_62_43_=node.scale) != null ? _62_43_ : 1)))
    }

    projector["spans"] = function (node)
    {
        return fill.bands(node,node.regions,node.rect.abs)
    }

    projector["glyphs"] = function (node)
    {
        var cells, classes, gi, li, line, lines, out, scale, spans, x, x1, x2, y, _72_29_, _72_32_, _89_52_

        spans = this.spans(node)
        if (_k_.empty(spans))
        {
            return []
        }
        if (_k_.empty(((_72_29_=node.state) != null ? (_72_32_=_72_29_.s) != null ? _72_32_.lines : undefined : undefined)))
        {
            return
        }
        scale = this.scaleOf(node)
        out = []
        lines = node.state.s.lines
        for (li = 0; li < lines.length; li++)
        {
            line = lines[li]
            cells = sue.cellPositionsForLine(lines,li,[])
            classes = node.state.syntax.getClasses(li)
            ;[y,x1,x2] = spans[li]
            for (gi = 0; gi < line.length; gi++)
            {
                x = x1 + cells[gi] * scale
                if (x + scale <= x2)
                {
                    out.push([x,y,line[gi],(((_89_52_=classes[gi]) != null ? _89_52_ : 'text'))])
                }
            }
        }
        return out
    }

    projector["cellOf"] = function (node, pos)
    {
        var col, k, li, scale, si, spans, x, x1, y

        spans = this.spans(node)
        scale = this.scaleOf(node)
        ;[x,li] = pos
        ;[col,k] = node.state.lineCell(x,li)
        si = li
        if (si < 0 || si >= spans.length)
        {
            return
        }
        ;[y,x1] = spans[si]
        return [x1 + col * scale,y + scale - 1]
    }

    projector["posAt"] = function (node, cell)
    {
        return cell
    }

    projector["endOf"] = function (node)
    {
        var lines

        lines = this.stateOf(node).s.lines
        return [lines.slice(-1)[0].length,lines.length - 1]
    }

    return projector
})()

export default projector;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvamVjdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9wb3BvL3Byb2plY3Rvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sV0FBQTs7T0FDSSxVQUFBO0lBQVM7O09BQ0EsVUFBUDs7T0FDTyxZQUFaOzs7QUFFTixhQUFEOzs7OztJQUVJLFdBQUMscUJBQVE7Ozs7Y0FFUzs7bUJBQVo7O2FBRUMsS0FBSzs7Y0FDRCxLQUFLLG1CQUFXLEtBQUMsTUFBTSxRQUFVLEtBQUMsUUFBUTs7NkJBRXBDLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxPQUFPOztlQUVaOzs7SUFFSixXQUFDLHNCQUFTOzs7O2NBRUMsS0FBSzs7aUJBRUwsS0FBSzs7Z0JBQ0osT0FBTyxLQUFLLGdCQUFVOzs7O2dCQUV0QixLQUFDLG1CQUFTLEtBQUMsMkJBQVEsTUFBSztnQkFDeEIsb0JBQW9CLEtBQUM7O1lBRXpCLFNBQVMsT0FBTyxLQUFLLEVBQUUsS0FBSyxHQUFHO1lBQy9CLEdBQUcsVUFBVTtZQUNiLEdBQUcsT0FBTyxPQUFPLEtBQUMsTUFBTTtpQkFFckIsS0FBSzs7Z0JBQ0osR0FBRyxJQUFJLEtBQUs7Z0JBQ1osR0FBRyxRQUFRLEtBQUssRUFBRSxNQUFNO2dCQUN4QixHQUFHLE9BQU8sU0FBUyxLQUFLLEVBQUU7Z0JBQzFCLEdBQUc7Ozs7Z0JBRUgsR0FBRyxvQkFBVSxLQUFLLDRCQUFTOzttQkFFeEIsS0FBSzttQkFDTCxLQUFLO21CQUNMLEtBQUs7WUFFWixLQUFLLFFBQVE7O1FBRWpCLEtBQUssS0FBSztZQUVQLEdBQUcsT0FBTyxRQUFPLEtBQUMsTUFBTTs7WUFDdkIsR0FBRyxPQUFPLE9BQU8sS0FBQyxNQUFNO1lBQ3hCLEdBQUcsT0FBTyxTQUFTLEdBQUcsRUFBRTs7ZUFFNUI7OztJQUVKLFdBQUMsb0JBQU87OzZCQUFlLEtBQUssVUFBdUIsVUFBYixLQUFLLFNBQWUsS0FBSyxPQUFPOzs7SUFFdEUsV0FBQyxzQkFBUzs7ZUFBUSxLQUFDLFFBQVEsTUFBTSxFQUFFLE1BQU0sY0FBSzs7bUJBQU0sS0FBSyxJQUFJOzs7O0lBRTdELFdBQUMscUJBQVE7O2VBQVEsS0FBQyxRQUFRLE1BQU0sS0FBSzs7O0lBRXJDLFdBQUMsc0JBQVM7Ozs7dUJBQVkscUJBQU0sS0FBSywyQkFBUTs7O0lBRXpDLFdBQUMsb0JBQU87O2VBRUosS0FBSyxNQUFNLEtBQUssS0FBSyxRQUFRLEtBQUssS0FBSzs7O0lBRTNDLFdBQUMscUJBQVE7Ozs7UUFFTCxRQUFRLEtBQUMsTUFBTTtzQkFDRDs7OztnQ0FDSCxLQUFLLGtDQUFPLHFCQUFHOzs7O1FBRTFCLFFBQVEsS0FBQyxRQUFRO1FBQ2pCO1FBRUEsUUFBUSxLQUFLLE1BQU0sRUFBRTthQUVqQixLQUFNLFFBQUksTUFBTTs7WUFFaEIsT0FBVSxNQUFNO1lBQ2hCLFFBQVUsSUFBSSxxQkFBcUIsTUFBTTtZQUN6QyxVQUFVLEtBQUssTUFBTSxPQUFPLFdBQVc7Y0FFdEMsRUFBRSxHQUFHLE1BQU0sTUFBTTtpQkFFZCxLQUFNLFFBQUksS0FBSzs7Z0JBQ2YsSUFBSSxLQUFLLE1BQU0sTUFBTTtvQkFDNkIsSUFBSSxTQUFTOztvQkFBL0QsSUFBSSxNQUFNLEVBQUUsRUFBRSxLQUFLLGVBQUssUUFBUSx5QkFBTTs7OztlQUU5Qzs7O0lBRUosV0FBQyxxQkFBUSxNQUFLOzs7O1FBRVYsUUFBUSxLQUFDLE1BQVE7UUFDakIsUUFBUSxLQUFDLFFBQVE7VUFFaEIsRUFBRSxNQUFPO1VBQ1QsSUFBSSxLQUFLLEtBQUssTUFBTSxTQUFTLEVBQUU7UUFDaEMsS0FBVTtZQUVMLEtBQUssS0FBSyxNQUFNLE1BQU07Ozs7VUFFMUIsRUFBRSxNQUFNLE1BQU07Z0JBRWQsS0FBSyxNQUFJLE1BQU8sSUFBSSxRQUFNOzs7SUFFL0IsV0FBQyxvQkFBTyxNQUFLOztlQUFROzs7SUFnQnJCLFdBQUMsb0JBQU87Ozs7UUFFSixRQUFRLEtBQUMsUUFBUSxNQUFNLEVBQUU7Z0JBQ3hCLG1CQUFVLE9BQU8sTUFBTSxTQUFPOzs7V0F6SHRDOzs7ZUEySE0ifQ==
//# sourceURL=../../../kode/ked/popo/projector.kode
