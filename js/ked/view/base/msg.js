var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
    msg["isType"] = function (type)
    {
        return _k_.isStr(type) && (theme.message[type] != null)
    }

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
        if (!(type != null) && msg.isType(opt.type))
        {
            type = opt.type
        }
        type = (type != null ? type : 'info')
        symbol = (_k_.isStr(opt.symbol) ? opt.symbol : undefined)
        if (symbol === icons[type])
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
        var _62_27_

        return ((_62_27_=this.symbol) != null ? _62_27_ : icons[this.type])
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
        var _65_63_

        return ' '.repeat((this.expanded() ? 1 : _k_.max(1,(((_65_63_=this.indent) != null ? _65_63_ : 0)) - 1 - kseg.width(this.icon()))))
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
        var bg, ch, colors, edge, fg, i, segs, w, x, _83_31_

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
        this.cells.set(0,0,'\ue0b6',bg,edge)
        var list = _k_.list(segs)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_83_31_=this.fg) != null ? _83_31_ : colors.symbol)) : colors.fg)
            this.cells.set(x,0,ch,fg,bg)
            x += _k_.max(1,kseg.segWidth(ch))
        }
        return this.cells.set(w - 1,0,'\ue0b4',bg,edge)
    }

    return msg
})()

export default msg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUO09BQWUsWUFBZjtPQUFxQixZQUFyQjs7T0FDUyxhQUFaOzs7QUFFTixPQUFEOztvQkFBSztJQVFELEtBQUMscUJBQVE7O2VBQWdCLFVBQVIsVUFBZ0IsTUFBTSxRQUFROzs7YUFFL0MsS0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7NENBRUQsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLE9BQU87UUFDUixLQUFDOzs7SUFFTCxLQUFDLG9CQUFPLE1BQUs7Ozs7WUFFRSxVQUFSOzt3QkFDVyxRQUFROzs7Z0JBQWQ7cUJBQ0csS0FBSzs7MEJBQ2U7O3dCQUFuQixNQUFPOztvQkFDUCxPQUFPO29CQUNQLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtjQUN1QixpQkFBVSxJQUFJLE9BQU8sSUFBSTs7WUFBaEQsT0FBTyxJQUFJOztRQUNYLFFBQUEsZUFBQSxPQUFRO1FBRVIsVUFBdUIsVUFBZCxJQUFJLFVBQWdCLElBQUksU0FBUztZQUNwQixXQUFVLE1BQU07O1lBQXRDLFNBQVM7O1FBQ1QsTUFBbUIsVUFBVixJQUFJLE1BQVksTUFBTSxPQUFPLElBQUksTUFBTSxJQUFJO1FBQ3BELG9CQUFlLElBQUksU0FBUSxJQUFJLE9BQU87UUFFdEMsS0FDSSxLQUFRLEtBQ1IsS0FBUSxLQUNSLE9BQVEsT0FDUixHQUFRLEdBQ1IsS0FBUSxLQUNSLFFBQVEsSUFBSTtZQUVPLElBQUk7O1lBQTNCLEVBQUUsUUFBUSxJQUFJOztlQUNkOzs7bUJBRUosbUJBQU0sTUFBSzs7UUFFUCxPQUFPLE9BQU8sS0FBRSxJQUFJLE1BQU0sS0FBSztlQUMvQjs7O21CQUVKLDJCQUFjOztZQUV5QixLQUFDOztZQUFwQyxLQUFLLEtBQUssVUFBVSxLQUFDOztvREFDZjs7O21CQUVWOzs7O3lCQUFlLEtBQUMsNEJBQVMsTUFBTSxLQUFDOzs7bUJBQ2hDOztnQkFBZSxLQUFDLGtCQUFTLEtBQUM7OzttQkFDMUI7O2VBQWUsS0FBQyxLQUFLLFlBQWEsS0FBQzs7O21CQUNuQzs7OztlQUFlLElBQUksUUFBTyxLQUFDLGFBQWEsWUFBUSxhQUFHLEtBQUMsNEJBQVMsTUFBSyxJQUFJLEtBQUssTUFBTSxLQUFDOzs7bUJBQ2xGOztlQUFlLEtBQUMsU0FBUyxLQUFDLFVBQVMsS0FBQyxhQUFhLEtBQUssS0FBQzs7O21CQUN2RDs7ZUFBZSxLQUFLLE1BQU0sS0FBQyxnQkFBZ0I7OzttQkFFM0M7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQyxlQUFlLEtBQUMsTUFBTSxPQUFPOzs7O1FBRWpELFNBQVMsTUFBTSxRQUFRLEtBQUM7UUFDeEIsTUFBUyxLQUFDLFFBQVEsTUFBTSxTQUFTLE9BQU8sR0FBRyxPQUFPLE9BQU87UUFDekQsT0FBUyxLQUFDLE1BQU07UUFDaEIsWUFBYSxLQUFLLE1BQU0sS0FBQyxnQkFBYyxVQUFNLEVBQUUsS0FBQyxNQUFNO1FBQ3RELE9BQVMsS0FBSyxLQUFDO1lBQ3NFLEtBQUssTUFBTSxRQUFRLElBQUU7O1lBQTFHLFNBQVUsSUFBSSxJQUFJLFdBQUssVUFBSSxLQUFLLFlBQVksS0FBSyxJQUFFLGtCQUF4QixLQUFLLFlBQVksS0FBSyxJQUFFLFNBQUksUUFBUSxTQUFTLEtBQUs7O1FBQzdFLElBQVM7UUFFVCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsU0FBUyxHQUFHOzRCQUNmO2FBQUw7O1lBQUg7WUFDQSxNQUFLLE1BQUssZUFBSyxLQUFDLHdCQUFLLE9BQU8sV0FBVSxPQUFPO1lBQzdDLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUc7WUFDckIsYUFBUyxFQUFFLEtBQUssU0FBUzs7ZUFDN0IsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsU0FBUyxHQUFHOzs7V0FqRnBDOzs7ZUFtRk0ifQ==
