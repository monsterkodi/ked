var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var msg

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import bubble from "../base/bubble.js"


msg = (function ()
{
    _k_.extend(msg, bubble)
    msg["CAP_L"] = String.fromCharCode(0xe0b6)
    msg["CAP_R"] = String.fromCharCode(0xe0b4)
    msg["HOVER"] = 0.5
    msg["ICONS"] = {info:'⦿',error:'⚠',ask:'❯',answer:'❮',tool:'⚙'}
    msg["parse"] = function (text, opt)
    {
        var body, fg, k, symbol, type

        type = null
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
                    type = k
                    text = text[k]
                    break
                }
            }
        }
        opt = (opt != null ? opt : {})
        if (!(type != null) && (msg.ICONS[opt.type] != null))
        {
            type = opt.type
        }
        type = (type != null ? type : 'info')
        symbol = (_k_.isStr(opt.symbol) ? opt.symbol : undefined)
        if (symbol === msg.ICONS[type])
        {
            symbol = undefined
        }
        fg = (_k_.isStr(opt.fg) ? color.values(opt.fg) : opt.fg)
        body = (!_k_.empty((opt.body)) ? opt.body : undefined)
        return {text:text,type:type,symbol:symbol,fg:fg,body:body,timeout:opt.timeout}
    }

    function msg (screen, name)
    {
        this["want"] = this["want"].bind(this)
        this["minWidth"] = this["minWidth"].bind(this)
        this["symbolText"] = this["symbolText"].bind(this)
        this["hasBody"] = this["hasBody"].bind(this)
        this["icon"] = this["icon"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["fill"] = this["fill"].bind(this)
        msg.__super__.constructor.call(this,screen,name)
        this.type = 'info'
        this.mark = ''
        this.item = {}
    }

    msg.prototype["fill"] = function (text, opt)
    {
        Object.assign(this,msg.parse(text,opt))
        return this
    }

    msg.prototype["onMouseLeave"] = function (event)
    {
        if (this.pointerOut)
        {
            post.emit('pointer',this.pointerOut)
        }
        return msg.__super__.onMouseLeave.call(this,event)
    }

    msg.prototype["icon"] = function ()
    {
        var _62_27_

        return ((_62_27_=this.symbol) != null ? _62_27_ : msg.ICONS[this.type])
    }

    msg.prototype["hasBody"] = function ()
    {
        return (this.body != null) || (this.ref != null)
    }

    msg.prototype["symbolText"] = function ()
    {
        return _k_.trim(`${this.icon()} ${this.text}`)
    }

    msg.prototype["minWidth"] = function ()
    {
        return 3
    }

    msg.prototype["want"] = function ()
    {
        var w

        w = kseg(this.symbolText()).length + 2
        if (this.mark.length)
        {
            w += this.mark.length + 1
        }
        return w
    }

    msg.prototype["draw"] = function ()
    {
        var bg, ch, colors, edge, fg, i, markW, segs, w, _87_31_

        if (this.hidden() || this.collapsed() || this.cells.cols < 3)
        {
            return
        }
        colors = theme.message[this.type]
        bg = (this.hover ? color.brighten(colors.bg,msg.HOVER) : colors.bg)
        edge = this.color.empty
        markW = (this.mark.length ? this.mark.length + 1 : 0)
        w = _k_.min(kseg(this.symbolText()).length + 2,_k_.max(3,this.cells.cols - markW))
        segs = kseg(this.symbolText())
        if (segs.length > w - 2)
        {
            segs = ((w > 3 ? segs.slice(0,w - 3).concat(['…']) : [segs[0]]))
        }
        this.cells.set(0,0,msg.CAP_L,bg,edge)
        var list = _k_.list(segs)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_87_31_=this.fg) != null ? _87_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,bg)
        }
        this.cells.set(w - 1,0,msg.CAP_R,bg,edge)
        var list1 = _k_.list(kseg(this.mark))
        for (i = 0; i < list1.length; i++)
        {
            ch = list1[i]
            this.cells.set(w + 1 + i,0,ch,colors.fg,edge)
        }
    }

    return msg
})()

export default msg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUO09BQWUsWUFBZjs7T0FDUyxhQUFaOzs7QUFFTixPQUFEOztvQkFBSztJQVdELEtBQUMsVUFBTyxPQUFPLGFBQWE7SUFDNUIsS0FBQyxVQUFPLE9BQU8sYUFBYTtJQUM1QixLQUFDLFVBQU87SUFDUixLQUFDLFdBQVEsS0FBSyxJQUFJLE1BQU0sSUFBSSxJQUFJLElBQUksT0FBTyxJQUFJLEtBQUs7SUFFcEQsS0FBQyxvQkFBTyxNQUFLOzs7O1FBRVQsT0FBTztZQUVJLFVBQVI7O3dCQUNXLFFBQVE7OztnQkFBZDtxQkFDRyxLQUFLOzswQkFDZTs7d0JBQW5CLE1BQU87O29CQUNQLE9BQU87b0JBQ1AsT0FBTyxLQUFLO29CQUNaOzs7O1FBRVosT0FBQSxjQUFBO2NBQ3VCLGtCQUFVLElBQUksTUFBTSxJQUFJOztZQUEvQyxPQUFPLElBQUk7O1FBQ1gsUUFBQSxlQUFBLE9BQVE7UUFFUixVQUF1QixVQUFkLElBQUksVUFBZ0IsSUFBSSxTQUFTO1lBQ3BCLFdBQVUsSUFBSSxNQUFNOztZQUExQyxTQUFTOztRQUNULE1BQW1CLFVBQVYsSUFBSSxNQUFZLE1BQU0sT0FBTyxJQUFJLE1BQU0sSUFBSTtRQUNwRCxvQkFBZSxJQUFJLFNBQVEsSUFBSSxPQUFPO2dCQUV0QyxLQUFLLEtBQUssS0FBSyxLQUFLLE9BQU8sT0FBTyxHQUFHLEdBQUcsS0FBSyxLQUFLLFFBQVEsSUFBSTs7O2FBRWxFLEtBQUcsUUFBTzs7Ozs7Ozs7OzRDQUVBLE9BQU87UUFFYixLQUFDLE9BQU87UUFDUixLQUFDLE9BQU87UUFDUixLQUFDOzs7bUJBRUwsbUJBQU0sTUFBSzs7UUFFUCxPQUFPLE9BQU8sS0FBRSxJQUFJLE1BQU0sS0FBSztlQUMvQjs7O21CQUVKLDJCQUFjOztZQUV5QixLQUFDOztZQUFwQyxLQUFLLEtBQUssVUFBVSxLQUFDOztvREFDZjs7O21CQUVWOzs7O3lCQUFlLEtBQUMsNEJBQVMsSUFBSSxNQUFNLEtBQUM7OzttQkFDcEM7O2dCQUFlLEtBQUMsa0JBQVMsS0FBQzs7O21CQUMxQjs7MkJBQXVCLEtBQUMsVUFBVSxLQUFDOzs7bUJBQ25DOztlQUFlOzs7bUJBRWY7Ozs7UUFFSSxJQUFJLEtBQUssS0FBQyxjQUFjLFNBQVM7WUFDUixLQUFDLEtBQUs7O1lBQS9CLEtBQUssS0FBQyxLQUFLLFNBQVM7O2VBQ3BCOzs7bUJBRUo7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQyxlQUFlLEtBQUMsTUFBTSxPQUFPOzs7O1FBRWhELFNBQVMsTUFBTSxRQUFRLEtBQUM7UUFDeEIsTUFBUyxLQUFDLFFBQVEsTUFBTSxTQUFTLE9BQU8sR0FBRyxJQUFJLFNBQVMsT0FBTztRQUMvRCxPQUFTLEtBQUMsTUFBTTtRQUNoQixTQUFTLEtBQUMsS0FBSyxTQUFTLEtBQUMsS0FBSyxTQUFTLElBQUk7UUFDM0MsWUFBYSxLQUFLLEtBQUMsY0FBYyxTQUFPLFVBQU0sRUFBRSxLQUFDLE1BQU0sT0FBSztRQUM1RCxPQUFTLEtBQUssS0FBQztZQUNtRCxLQUFLLFNBQVMsSUFBRTs7WUFBbEYsU0FBVSxJQUFJLElBQUksS0FBSyxNQUFNLEVBQUUsSUFBRSxHQUFHLFFBQVEsU0FBUyxLQUFLOztRQUUxRCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxNQUFNLEdBQUc7NEJBQ2hCO2FBQUw7O1lBQUg7WUFDQSxNQUFLLE1BQUssZUFBSyxLQUFDLHdCQUFLLE9BQU8sV0FBVSxPQUFPO1lBQzdDLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRzs7UUFDM0IsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxNQUFNLEdBQUc7NkJBRWxCLEtBQUssS0FBQzthQUFYOztZQUFIO1lBQ0EsS0FBQyxNQUFNLElBQUksSUFBRSxJQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sR0FBRzs7OztXQXZGM0M7OztlQXlGTSJ9
