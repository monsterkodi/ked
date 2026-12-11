var _k_ = {isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var msgbubble

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"


msgbubble = (function ()
{
    function msgbubble ()
    {}

    msgbubble["CAP_L"] = ''
    msgbubble["CAP_R"] = ''
    msgbubble["make"] = function (text, opt)
    {
        var body, fg, k, level, symbol, _27_27_, _28_28_

        if (_k_.isObj(text))
        {
            var list = ['error','info']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                k = list[_a_]
                if ((text[k] != null))
                {
                    if (!(opt != null))
                    {
                        opt = text
                    }
                    opt.level = k
                    text = text[k]
                    break
                }
            }
        }
        opt = (opt != null ? opt : {})
        level = ((_27_27_=opt.level) != null ? _27_27_ : 'info')
        symbol = ((_28_28_=opt.symbol) != null ? _28_28_ : ((level === 'info' ? '⦿' : '⚠')))
        fg = (_k_.isStr(opt.fg) ? color.values(opt.fg) : opt.fg)
        body = (!_k_.empty((opt.body)) ? opt.body : undefined)
        return {text:text,level:level,symbol:symbol,fg:fg,body:body,timeout:opt.timeout}
    }

    msgbubble["symbolText"] = function (msg)
    {
        return _k_.trim(`${msg.symbol} ${msg.text}`)
    }

    msgbubble["width"] = function (msg)
    {
        return kseg(msgbubble.symbolText(msg)).length + 2
    }

    msgbubble["draw"] = function (cells, x, y, w, msg, edge)
    {
        var ch, colors, fg, i, segs, _49_34_

        if (w < 3)
        {
            return
        }
        colors = theme.message[msg.level]
        segs = kseg(msgbubble.symbolText(msg))
        if (segs.length > w - 2)
        {
            segs = (w > 3 ? segs.slice(0,w - 3).concat(['…']) : [segs[0]])
        }
        cells.set(x,y,msgbubble.CAP_L,colors.bg,edge)
        var list = _k_.list(segs)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_49_34_=msg.fg) != null ? _49_34_ : colors.symbol)) : colors.fg)
            cells.set(x + i + 1,y,ch,fg,colors.bg)
        }
        return cells.set(x + w - 1,y,msgbubble.CAP_R,colors.bg,edge)
    }

    return msgbubble
})()

export default msgbubble;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnYnViYmxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnYnViYmxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7OztBQUVULGFBQUQ7Ozs7O0lBUUksV0FBQyxVQUFPO0lBQ1IsV0FBQyxVQUFPO0lBRVIsV0FBQyxtQkFBTSxNQUFLOzs7O1lBRUcsVUFBUjs7d0JBQ1csUUFBUTs7O2dCQUFkO3FCQUNHLEtBQUs7OzBCQUNjOzt3QkFBbEIsTUFBTTs7b0JBQ04sSUFBSSxRQUFRO29CQUNaLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtRQUVBLGtCQUFTLElBQUksMkJBQVE7UUFDckIsbUJBQVMsSUFBSSw4QkFBVSxVQUFTLFNBQVMsTUFBTTtRQUMvQyxNQUFtQixVQUFWLElBQUksTUFBWSxNQUFNLE9BQU8sSUFBSSxNQUFNLElBQUk7UUFDcEQsb0JBQWUsSUFBSSxTQUFRLElBQUksT0FBTztnQkFFdEMsS0FBSyxLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU8sR0FBRyxHQUFHLEtBQUssS0FBSyxRQUFRLElBQUk7OztJQUVwRSxXQUFDLHlCQUFZOzsyQkFBZSxJQUFJLFVBQVUsSUFBSTs7O0lBRTlDLFdBQUMsb0JBQU87O2VBQU8sS0FBSyxVQUFVLFdBQVcsTUFBTSxTQUFTOzs7SUFFeEQsV0FBQyxtQkFBTSxPQUFNLEdBQUUsR0FBRSxHQUFFLEtBQUk7Ozs7WUFFZCxJQUFJOzs7O1FBRVQsU0FBUyxNQUFNLFFBQVEsSUFBSTtRQUMzQixPQUFTLEtBQUssVUFBVSxXQUFXO1lBQ2hDLEtBQUssU0FBUyxJQUFFOztZQUNmLFFBQU8sSUFBSSxJQUFJLEtBQUssTUFBTSxFQUFFLElBQUUsR0FBRyxRQUFRLFNBQVMsS0FBSzs7UUFFM0QsTUFBTSxJQUFJLEVBQUUsRUFBRSxVQUFVLE1BQU0sT0FBTyxHQUFHOzRCQUM1QjthQUFMOztZQUFIO1lBQ0EsTUFBSyxNQUFLLGVBQUssSUFBSSx3QkFBSyxPQUFPLFdBQVUsT0FBTztZQUNoRCxNQUFNLElBQUksSUFBRSxJQUFFLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTzs7ZUFDbkMsTUFBTSxJQUFJLElBQUUsSUFBRSxFQUFFLEVBQUUsVUFBVSxNQUFNLE9BQU8sR0FBRzs7O1dBL0NuRDs7O2VBaURNIn0=
