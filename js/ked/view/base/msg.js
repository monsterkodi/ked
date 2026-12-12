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
    msg["ICONS"] = {info:'⦿',error:'⚠',ask:'',task:'',answer:'🗩',tool:'',read:'👁︎',write:'',edit:'',delta:icons.diff}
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
        var _70_27_

        return ((_70_27_=this.symbol) != null ? _70_27_ : msg.ICONS[this.type])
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
        var _73_63_

        return ' '.repeat((this.expanded() ? 1 : _k_.max(1,(((_73_63_=this.indent) != null ? _73_63_ : 0)) - 1 - kseg(this.icon()).length)))
    }

    msg.prototype["symbolText"] = function ()
    {
        return this.icon() + this.gap() + ((this.expanded() ? '' : this.text))
    }

    msg.prototype["want"] = function ()
    {
        return kseg(this.symbolText()).length + 2
    }

    msg.prototype["draw"] = function ()
    {
        var bg, ch, colors, edge, fg, i, segs, w, _90_31_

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
            fg = (i === 0 ? (((_90_31_=this.fg) != null ? _90_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,bg)
        }
        return this.cells.set(w - 1,0,'',bg,edge)
    }

    return msg
})()

export default msg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXNnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbXNnLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUO09BQWUsWUFBZjtPQUFxQixZQUFyQjs7T0FDUyxhQUFaOzs7QUFFTixPQUFEOztvQkFBSztJQVFELEtBQUMsV0FDRyxLQUFRLElBQ1IsTUFBUSxJQUNSLElBQVEsSUFDUixLQUFRLElBQ1IsT0FBUSxLQUNSLEtBQVEsSUFDUixLQUFRLE1BQ1IsTUFBUSxJQUNSLEtBQVEsSUFDUixNQUFRLE1BQU07SUFFbEIsS0FBQyxVQUFPLE9BQU8sYUFBYTthQUU1QixLQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs0Q0FFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsT0FBTztRQUNSLEtBQUM7OztJQUVMLEtBQUMsb0JBQU8sTUFBSzs7OztZQUVFLFVBQVI7O3dCQUNXLFFBQVE7OztnQkFBZDtxQkFDRyxLQUFLOzswQkFDZTs7d0JBQW5CLE1BQU87O29CQUNQLE9BQU87b0JBQ1AsT0FBTyxLQUFLO29CQUNaOzs7O1FBRVosT0FBQSxjQUFBO2NBQ3VCLGtCQUFVLElBQUksTUFBTSxJQUFJOztZQUEvQyxPQUFPLElBQUk7O1FBQ1gsUUFBQSxlQUFBLE9BQVE7UUFFUixVQUF1QixVQUFkLElBQUksVUFBZ0IsSUFBSSxTQUFTO1lBQ3BCLFdBQVUsSUFBSSxNQUFNOztZQUExQyxTQUFTOztRQUNULE1BQW1CLFVBQVYsSUFBSSxNQUFZLE1BQU0sT0FBTyxJQUFJLE1BQU0sSUFBSTtRQUNwRCxvQkFBZSxJQUFJLFNBQVEsSUFBSSxPQUFPO2dCQUV0QyxLQUFRLEtBQ1IsS0FBUSxLQUNSLE9BQVEsT0FDUixHQUFRLEdBQ1IsS0FBUSxLQUNSLFFBQVEsSUFBSTs7O21CQUVoQixtQkFBTSxNQUFLOztRQUVQLE9BQU8sT0FBTyxLQUFFLElBQUksTUFBTSxLQUFLO2VBQy9COzs7bUJBRUosMkJBQWM7O1lBRXlCLEtBQUM7O1lBQXBDLEtBQUssS0FBSyxVQUFVLEtBQUM7O29EQUNmOzs7bUJBRVY7Ozs7eUJBQWUsS0FBQyw0QkFBUyxJQUFJLE1BQU0sS0FBQzs7O21CQUNwQzs7Z0JBQWUsS0FBQyxrQkFBUyxLQUFDOzs7bUJBQzFCOztlQUFlLEtBQUMsS0FBSyxZQUFhLEtBQUM7OzttQkFDbkM7Ozs7ZUFBZSxJQUFJLFFBQU8sS0FBQyxhQUFhLFlBQVEsYUFBRyxLQUFDLDRCQUFTLE1BQUssSUFBSSxLQUFLLEtBQUMsUUFBUTs7O21CQUNwRjs7ZUFBZSxLQUFDLFNBQVMsS0FBQyxVQUFTLEtBQUMsYUFBYSxLQUFLLEtBQUM7OzttQkFDdkQ7O2VBQWUsS0FBSyxLQUFDLGNBQWMsU0FBUzs7O21CQUU1Qzs7OztZQUVTLEtBQUMsWUFBWSxLQUFDLGVBQWUsS0FBQyxNQUFNLE9BQU87Ozs7UUFFaEQsU0FBUyxNQUFNLFFBQVEsS0FBQztRQUN4QixNQUFTLEtBQUMsUUFBUSxNQUFNLFNBQVMsT0FBTyxHQUFHLE9BQU8sT0FBTztRQUN6RCxPQUFTLEtBQUMsTUFBTTtRQUNoQixZQUFhLEtBQUssS0FBQyxjQUFjLFNBQU8sVUFBTSxFQUFFLEtBQUMsTUFBTTtRQUN2RCxPQUFTLEtBQUssS0FBQztZQUNtRCxLQUFLLFNBQVMsSUFBRTs7WUFBbEYsU0FBVSxJQUFJLElBQUksS0FBSyxNQUFNLEVBQUUsSUFBRSxHQUFHLFFBQVEsU0FBUyxLQUFLOztRQUUxRCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxHQUFHOzRCQUNWO2FBQUw7O1lBQUg7WUFDQSxNQUFLLE1BQUssZUFBSyxLQUFDLHdCQUFLLE9BQU8sV0FBVSxPQUFPO1lBQzdDLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRzs7ZUFDM0IsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxHQUFHOzs7V0F2Ri9COzs7ZUF5Rk0ifQ==
