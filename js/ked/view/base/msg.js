var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var msg

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import bubble from "../base/bubble.js"


msg = (function ()
{
    _k_.extend(msg, bubble)
    msg["ICONS"] = {info:'⦿',error:'⚠',ask:'',task:'',answer:'󰗣',tool:'',read:'👁︎',write:'',edit:'',compact:'',filter:'󰈲',expand:'',collapse:'',delta:icons.diff}
    msg["FINAL"] = String.fromCharCode(0xf075)
    function msg (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["want"] = this["want"].bind(this)
        this["symbolText"] = this["symbolText"].bind(this)
        this["gap"] = this["gap"].bind(this)
        this["expanded"] = this["expanded"].bind(this)
        this["hasBody"] = this["hasBody"].bind(this)
        this["icon"] = this["icon"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["fill"] = this["fill"].bind(this)
        msg.__super__.constructor.call(this,this.screen,this.name)
        this.type = 'info'
        this.item = {}
    }

    msg["parse"] = function (text, opt)
    {
        var body, fg, k, m, symbol, type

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
        m = {text:text,type:type,symbol:symbol,fg:fg,body:body,timeout:opt.timeout}
        if (opt.click)
        {
            m.click = opt.click
        }
        return m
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
        var _78_27_

        return ((_78_27_=this.symbol) != null ? _78_27_ : msg.ICONS[this.type])
    }

    msg.prototype["hasBody"] = function ()
    {
        return (this.body != null) || (this.ref != null)
    }

    msg.prototype["expanded"] = function ()
    {
        return this.item.expanded && this.hasBody()
    }

    msg.prototype["gap"] = function ()
    {
        var _81_63_

        return ' '.repeat((this.expanded() ? 1 : _k_.max(1,(((_81_63_=this.indent) != null ? _81_63_ : 0)) - 1 - kseg.width(this.icon()))))
    }

    msg.prototype["symbolText"] = function ()
    {
        return this.icon() + this.gap() + ((this.expanded() ? '' : this.text))
    }

    msg.prototype["want"] = function ()
    {
        return kseg.width(this.symbolText()) + 2
    }

    msg.prototype["draw"] = function ()
    {
        var bg, ch, colors, edge, fg, i, segs, w, x, _99_31_

        if (this.hidden() || this.collapsed() || this.cells.cols < 3)
        {
            return
        }
        colors = theme.message[this.type]
        bg = (this.hover ? color.brighten(colors.bg,0.5) : colors.bg)
        edge = this.color.empty
        w = _k_.min(kseg.width(this.symbolText()) + 2,_k_.max(3,this.cells.cols))
        segs = kseg(this.symbolText())
        if (kseg.width(segs) > w - 2)
        {
            segs = ((w > 3 ? segs.slice(0, typeof kseg.segiAtWidth(segs,w - 3) === 'number' ? kseg.segiAtWidth(segs,w - 3) : -1).concat(['…']) : [segs[0]]))
        }
        x = 1
        this.cells.set(0,0,'',bg,edge)
        var list = _k_.list(segs)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_99_31_=this.fg) != null ? _99_31_ : colors.symbol)) : colors.fg)
            this.cells.set(x,0,ch,fg,bg)
            x += _k_.max(1,kseg.segWidth(ch))
        }
        return this.cells.set(w - 1,0,'',bg,edge)
    }

    return msg
})()

export default msg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUO09BQWUsWUFBZjtPQUFxQixZQUFyQjs7T0FDUyxhQUFaOzs7QUFFTixPQUFEOztvQkFBSztJQVFELEtBQUMsV0FDRyxLQUFVLElBQ1YsTUFBVSxJQUNWLElBQVUsSUFDVixLQUFVLElBQ1YsT0FBVSxLQUNWLEtBQVUsSUFDVixLQUFVLE1BQ1YsTUFBVSxJQUNWLEtBQVUsSUFDVixRQUFVLElBQ1YsT0FBVSxLQUNWLE9BQVUsSUFDVixTQUFVLElBQ1YsTUFBUyxNQUFNO0lBRW5CLEtBQUMsVUFBTyxPQUFPLGFBQWE7YUFFNUIsS0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7NENBRUQsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLE9BQU87UUFDUixLQUFDOzs7SUFFTCxLQUFDLG9CQUFPLE1BQUs7Ozs7WUFFRSxVQUFSOzt3QkFDVyxRQUFROzs7Z0JBQWQ7cUJBQ0csS0FBSzs7MEJBQ2U7O3dCQUFuQixNQUFPOztvQkFDUCxPQUFPO29CQUNQLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtjQUN1QixrQkFBVSxJQUFJLE1BQU0sSUFBSTs7WUFBL0MsT0FBTyxJQUFJOztRQUNYLFFBQUEsZUFBQSxPQUFRO1FBRVIsVUFBdUIsVUFBZCxJQUFJLFVBQWdCLElBQUksU0FBUztZQUNwQixXQUFVLElBQUksTUFBTTs7WUFBMUMsU0FBUzs7UUFDVCxNQUFtQixVQUFWLElBQUksTUFBWSxNQUFNLE9BQU8sSUFBSSxNQUFNLElBQUk7UUFDcEQsb0JBQWUsSUFBSSxTQUFRLElBQUksT0FBTztRQUV0QyxLQUNJLEtBQVEsS0FDUixLQUFRLEtBQ1IsT0FBUSxPQUNSLEdBQVEsR0FDUixLQUFRLEtBQ1IsUUFBUSxJQUFJO1lBRU8sSUFBSTs7WUFBM0IsRUFBRSxRQUFRLElBQUk7O2VBQ2Q7OzttQkFFSixtQkFBTSxNQUFLOztRQUVQLE9BQU8sT0FBTyxLQUFFLElBQUksTUFBTSxLQUFLO2VBQy9COzs7bUJBRUosMkJBQWM7O1lBRXlCLEtBQUM7O1lBQXBDLEtBQUssS0FBSyxVQUFVLEtBQUM7O29EQUNmOzs7bUJBRVY7Ozs7eUJBQWUsS0FBQyw0QkFBUyxJQUFJLE1BQU0sS0FBQzs7O21CQUNwQzs7Z0JBQWUsS0FBQyxrQkFBUyxLQUFDOzs7bUJBQzFCOztlQUFlLEtBQUMsS0FBSyxZQUFhLEtBQUM7OzttQkFDbkM7Ozs7ZUFBZSxJQUFJLFFBQU8sS0FBQyxhQUFhLFlBQVEsYUFBRyxLQUFDLDRCQUFTLE1BQUssSUFBSSxLQUFLLE1BQU0sS0FBQzs7O21CQUNsRjs7ZUFBZSxLQUFDLFNBQVMsS0FBQyxVQUFTLEtBQUMsYUFBYSxLQUFLLEtBQUM7OzttQkFDdkQ7O2VBQWUsS0FBSyxNQUFNLEtBQUMsZ0JBQWdCOzs7bUJBRTNDOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUMsZUFBZSxLQUFDLE1BQU0sT0FBTzs7OztRQUVoRCxTQUFTLE1BQU0sUUFBUSxLQUFDO1FBQ3hCLE1BQVMsS0FBQyxRQUFRLE1BQU0sU0FBUyxPQUFPLEdBQUcsT0FBTyxPQUFPO1FBQ3pELE9BQVMsS0FBQyxNQUFNO1FBQ2hCLFlBQWEsS0FBSyxNQUFNLEtBQUMsZ0JBQWMsVUFBTSxFQUFFLEtBQUMsTUFBTTtRQUN0RCxPQUFTLEtBQUssS0FBQztZQUNzRSxLQUFLLE1BQU0sUUFBUSxJQUFFOztZQUExRyxTQUFVLElBQUksSUFBSSxXQUFLLFVBQUksS0FBSyxZQUFZLEtBQUssSUFBRSxrQkFBeEIsS0FBSyxZQUFZLEtBQUssSUFBRSxTQUFJLFFBQVEsU0FBUyxLQUFLOztRQUM3RSxJQUFTO1FBRVQsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRzs0QkFDVjthQUFMOztZQUFIO1lBQ0EsTUFBSyxNQUFLLGVBQUssS0FBQyx3QkFBSyxPQUFPLFdBQVUsT0FBTztZQUM3QyxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsR0FBRyxHQUFHO1lBQ3JCLGFBQVMsRUFBRSxLQUFLLFNBQVM7O2VBQzdCLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksR0FBRzs7O1dBakcvQjs7O2VBbUdNIn0=
