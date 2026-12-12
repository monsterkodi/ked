var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
    msg["ICONS"] = {info:'⦿',error:'⚠',ask:'',answer:'🗩',tool:'⚙︎',read:'👁︎',write:''}
    function msg (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["want"] = this["want"].bind(this)
        this["symbolText"] = this["symbolText"].bind(this)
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
        var _65_27_

        return ((_65_27_=this.symbol) != null ? _65_27_ : msg.ICONS[this.type])
    }

    msg.prototype["hasBody"] = function ()
    {
        return (this.body != null) || (this.ref != null)
    }

    msg.prototype["symbolText"] = function ()
    {
        return this.icon() + ' ' + (((this.item.expanded && this.hasBody()) ? '' : this.text))
    }

    msg.prototype["want"] = function ()
    {
        return kseg(this.symbolText()).length + 2
    }

    msg.prototype["draw"] = function ()
    {
        var bg, ch, colors, edge, fg, i, segs, w, _83_31_

        if (this.hidden() || this.collapsed() || this.cells.cols < 3)
        {
            return
        }
        colors = theme.message[this.type]
        bg = (this.hover ? color.brighten(colors.bg,0.5) : colors.bg)
        edge = this.color.empty
        w = _k_.min(kseg(this.symbolText()).length + 2,_k_.max(3,this.cells.cols))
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
            fg = (i === 0 ? (((_83_31_=this.fg) != null ? _83_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,bg)
        }
        return this.cells.set(w - 1,0,'',bg,edge)
    }

    return msg
})()

export default msg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUO09BQWUsWUFBZjs7T0FDUyxhQUFaOzs7QUFFTixPQUFEOztvQkFBSztJQVFELEtBQUMsV0FDRyxLQUFRLElBQ1IsTUFBUSxJQUNSLElBQVEsSUFDUixPQUFRLEtBQ1IsS0FBUSxLQUNSLEtBQVEsTUFDUixNQUFRO2FBRVosS0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7OzRDQUVELEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxPQUFPO1FBQ1IsS0FBQzs7O0lBRUwsS0FBQyxvQkFBTyxNQUFLOzs7O1lBRUUsVUFBUjs7d0JBQ1csUUFBUTs7O2dCQUFkO3FCQUNHLEtBQUs7OzBCQUNlOzt3QkFBbkIsTUFBTzs7b0JBQ1AsT0FBTztvQkFDUCxPQUFPLEtBQUs7b0JBQ1o7Ozs7UUFFWixPQUFBLGNBQUE7Y0FDdUIsa0JBQVUsSUFBSSxNQUFNLElBQUk7O1lBQS9DLE9BQU8sSUFBSTs7UUFDWCxRQUFBLGVBQUEsT0FBUTtRQUVSLFVBQXVCLFVBQWQsSUFBSSxVQUFnQixJQUFJLFNBQVM7WUFDcEIsV0FBVSxJQUFJLE1BQU07O1lBQTFDLFNBQVM7O1FBQ1QsTUFBbUIsVUFBVixJQUFJLE1BQVksTUFBTSxPQUFPLElBQUksTUFBTSxJQUFJO1FBQ3BELG9CQUFlLElBQUksU0FBUSxJQUFJLE9BQU87Z0JBRXRDLEtBQVEsS0FDUixLQUFRLEtBQ1IsT0FBUSxPQUNSLEdBQVEsR0FDUixLQUFRLEtBQ1IsUUFBUSxJQUFJOzs7bUJBRWhCLG1CQUFNLE1BQUs7O1FBRVAsT0FBTyxPQUFPLEtBQUUsSUFBSSxNQUFNLEtBQUs7ZUFDL0I7OzttQkFFSiwyQkFBYzs7WUFFeUIsS0FBQzs7WUFBcEMsS0FBSyxLQUFLLFVBQVUsS0FBQzs7b0RBQ2Y7OzttQkFFVjs7Ozt5QkFBZSxLQUFDLDRCQUFTLElBQUksTUFBTSxLQUFDOzs7bUJBQ3BDOztnQkFBZSxLQUFDLGtCQUFTLEtBQUM7OzttQkFDMUI7O2VBQWUsS0FBQyxTQUFTLFNBQVEsS0FBQyxLQUFLLFlBQWEsS0FBQyxhQUFhLEtBQUssS0FBQzs7O21CQUN4RTs7ZUFBZSxLQUFLLEtBQUMsY0FBYyxTQUFTOzs7bUJBRTVDOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUMsZUFBZSxLQUFDLE1BQU0sT0FBTzs7OztRQUVoRCxTQUFTLE1BQU0sUUFBUSxLQUFDO1FBQ3hCLE1BQVMsS0FBQyxRQUFRLE1BQU0sU0FBUyxPQUFPLEdBQUcsT0FBTyxPQUFPO1FBQ3pELE9BQVMsS0FBQyxNQUFNO1FBQ2hCLFlBQWEsS0FBSyxLQUFDLGNBQWMsU0FBTyxVQUFNLEVBQUUsS0FBQyxNQUFNO1FBQ3ZELE9BQVMsS0FBSyxLQUFDO1lBQ21ELEtBQUssU0FBUyxJQUFFOztZQUFsRixTQUFVLElBQUksSUFBSSxLQUFLLE1BQU0sRUFBRSxJQUFFLEdBQUcsUUFBUSxTQUFTLEtBQUs7O1FBRTFELEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLEdBQUc7NEJBQ1Y7YUFBTDs7WUFBSDtZQUNBLE1BQUssTUFBSyxlQUFLLEtBQUMsd0JBQUssT0FBTyxXQUFVLE9BQU87WUFDN0MsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsR0FBRyxHQUFHOztlQUMzQixLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLEdBQUc7OztXQWhGL0I7OztlQWtGTSJ9
