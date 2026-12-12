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
    msg["HOVER"] = 0.5
    msg["ICONS"] = {info:'⦿',error:'⚠',ask:'❯',answer:'❮',tool:'⚙'}
    msg["parse"] = function (text, opt)
    {
        var body, fg, k, symbol, type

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
        var _56_27_

        return ((_56_27_=this.symbol) != null ? _56_27_ : msg.ICONS[this.type])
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
        var bg, ch, colors, edge, fg, i, markW, segs, w, _81_31_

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
        this.cells.set(0,0,'',bg,edge)
        var list = _k_.list(segs)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_81_31_=this.fg) != null ? _81_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,bg)
        }
        this.cells.set(w - 1,0,'',bg,edge)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUO09BQWUsWUFBZjs7T0FDUyxhQUFaOzs7QUFFTixPQUFEOztvQkFBSztJQVNELEtBQUMsVUFBTztJQUNSLEtBQUMsV0FBUSxLQUFLLElBQUksTUFBTSxJQUFJLElBQUksSUFBSSxPQUFPLElBQUksS0FBSztJQUVwRCxLQUFDLG9CQUFPLE1BQUs7Ozs7WUFFRSxVQUFSOzt3QkFDVyxRQUFROzs7Z0JBQWQ7cUJBQ0csS0FBSzs7MEJBQ2U7O3dCQUFuQixNQUFPOztvQkFDUCxPQUFPO29CQUNQLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtjQUN1QixrQkFBVSxJQUFJLE1BQU0sSUFBSTs7WUFBL0MsT0FBTyxJQUFJOztRQUNYLFFBQUEsZUFBQSxPQUFRO1FBRVIsVUFBdUIsVUFBZCxJQUFJLFVBQWdCLElBQUksU0FBUztZQUNwQixXQUFVLElBQUksTUFBTTs7WUFBMUMsU0FBUzs7UUFDVCxNQUFtQixVQUFWLElBQUksTUFBWSxNQUFNLE9BQU8sSUFBSSxNQUFNLElBQUk7UUFDcEQsb0JBQWUsSUFBSSxTQUFRLElBQUksT0FBTztnQkFFdEMsS0FBSyxLQUFLLEtBQUssS0FBSyxPQUFPLE9BQU8sR0FBRyxHQUFHLEtBQUssS0FBSyxRQUFRLElBQUk7OzthQUVsRSxLQUFHLFFBQU87Ozs7Ozs7Ozs0Q0FFQSxPQUFPO1FBRWIsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPO1FBQ1IsS0FBQzs7O21CQUVMLG1CQUFNLE1BQUs7O1FBRVAsT0FBTyxPQUFPLEtBQUUsSUFBSSxNQUFNLEtBQUs7ZUFDL0I7OzttQkFFSiwyQkFBYzs7WUFFeUIsS0FBQzs7WUFBcEMsS0FBSyxLQUFLLFVBQVUsS0FBQzs7b0RBQ2Y7OzttQkFFVjs7Ozt5QkFBZSxLQUFDLDRCQUFTLElBQUksTUFBTSxLQUFDOzs7bUJBQ3BDOztnQkFBZSxLQUFDLGtCQUFTLEtBQUM7OzttQkFDMUI7OzJCQUF1QixLQUFDLFVBQVUsS0FBQzs7O21CQUNuQzs7ZUFBZTs7O21CQUVmOzs7O1FBRUksSUFBSSxLQUFLLEtBQUMsY0FBYyxTQUFTO1lBQ1IsS0FBQyxLQUFLOztZQUEvQixLQUFLLEtBQUMsS0FBSyxTQUFTOztlQUNwQjs7O21CQUVKOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUMsZUFBZSxLQUFDLE1BQU0sT0FBTzs7OztRQUVoRCxTQUFTLE1BQU0sUUFBUSxLQUFDO1FBQ3hCLE1BQVMsS0FBQyxRQUFRLE1BQU0sU0FBUyxPQUFPLEdBQUcsSUFBSSxTQUFTLE9BQU87UUFDL0QsT0FBUyxLQUFDLE1BQU07UUFDaEIsU0FBUyxLQUFDLEtBQUssU0FBUyxLQUFDLEtBQUssU0FBUyxJQUFJO1FBQzNDLFlBQWEsS0FBSyxLQUFDLGNBQWMsU0FBTyxVQUFNLEVBQUUsS0FBQyxNQUFNLE9BQUs7UUFDNUQsT0FBUyxLQUFLLEtBQUM7WUFDbUQsS0FBSyxTQUFTLElBQUU7O1lBQWxGLFNBQVUsSUFBSSxJQUFJLEtBQUssTUFBTSxFQUFFLElBQUUsR0FBRyxRQUFRLFNBQVMsS0FBSzs7UUFFMUQsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRzs0QkFDVjthQUFMOztZQUFIO1lBQ0EsTUFBSyxNQUFLLGVBQUssS0FBQyx3QkFBSyxPQUFPLFdBQVUsT0FBTztZQUM3QyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxHQUFHLEdBQUc7O1FBQzNCLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksR0FBRzs2QkFFWixLQUFLLEtBQUM7YUFBWDs7WUFBSDtZQUNBLEtBQUMsTUFBTSxJQUFJLElBQUUsSUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLEdBQUc7Ozs7V0FqRjNDOzs7ZUFtRk0ifQ==
