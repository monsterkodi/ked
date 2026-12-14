var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nutmenu

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import radio from "../base/radio.js"
import msg from "../base/msg.js"


nutmenu = (function ()
{
    _k_.extend(nutmenu, view)
    nutmenu["ACTIONS"] = ['filter','expand','collapse']
    nutmenu["MSGTYPS"] = ['ask','answer','compact','delta','edit','tool']
    function nutmenu (screen)
    {
        this.screen = screen
    
        var r

        this["draw"] = this["draw"].bind(this)
        nutmenu.__super__.constructor.call(this,this.screen,'nutmenu')
        this.action = new radio(this.screen,'nutmenu_action',{})
        this.msgtyp = new radio(this.screen,'nutmenu_msgtyp',{})
        var list = [this.action,this.msgtyp]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            r = list[_a_]
            r.setColor('bg',theme.nutshell.frame)
        }
        this.action.setItems(nutmenu.ACTIONS.map(function (a)
        {
            return {color:theme.nutshell.hover,label:msg.ICONS[a]}
        }))
        this.msgtyp.setItems(nutmenu.MSGTYPS.map(function (t)
        {
            return {color:theme.message[t].bg,fg:theme.message[t].symbol,label:msg.ICONS[t]}
        }))
        this.mouseItems = [this.action,this.msgtyp]
    }

    nutmenu.prototype["layout"] = function (x, y, w, h)
    {
        var aw, mw

        aw = _k_.min(nutmenu.ACTIONS.length * 4,parseInt(w / 2))
        mw = _k_.min(nutmenu.MSGTYPS.length * 6,_k_.max(0,w - aw - 1))
        nutmenu.__super__.layout.call(this,x,y,aw + 1 + mw,h)
        this.action.layout(x,y,aw,h)
        return this.msgtyp.layout(x + aw + 1,y,mw,h)
    }

    nutmenu.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.action.draw()
        return this.msgtyp.draw()
    }

    return nutmenu
})()

export default nutmenu;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0bWVudS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9udXRtZW51LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBa0IsWUFBUjs7T0FDUSxXQUFYO09BQWdCLFlBQWhCO09BQXNCLFVBQXRCOzs7QUFFTixXQUFEOzt3QkFBUztJQU9MLFNBQUMsYUFBVSxTQUFTLFNBQVM7SUFDN0IsU0FBQyxhQUFVLE1BQU0sU0FBUyxVQUFVLFFBQVEsT0FBTzthQUVuRCxTQUFJOztRQUFEOzs7OztnREFFTyxLQUFDLE9BQU87UUFFZCxLQUFDLGFBQWEsTUFBTSxLQUFDLE9BQU87UUFDNUIsS0FBQyxhQUFhLE1BQU0sS0FBQyxPQUFPO29CQUVsQixLQUFDLE9BQU8sS0FBQzs7O1lBQWY7WUFDQSxFQUFFLFNBQVMsS0FBSyxNQUFNLFNBQVM7O1FBRW5DLEtBQUMsT0FBTyxTQUFTLFFBQVEsUUFBUSxjQUFLOztvQkFBTSxNQUFNLE1BQU0sU0FBUyxNQUFNLE1BQU0sSUFBSSxNQUFNOztRQUN2RixLQUFDLE9BQU8sU0FBUyxRQUFRLFFBQVEsY0FBSzs7b0JBQU0sTUFBTSxNQUFNLFFBQVEsR0FBRyxHQUFHLEdBQUcsTUFBTSxRQUFRLEdBQUcsT0FBTyxNQUFNLElBQUksTUFBTTs7UUFFakgsS0FBQyxjQUFjLEtBQUMsT0FBTyxLQUFDOzs7dUJBRTVCLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzs7O1FBRVYsYUFBUyxRQUFRLFFBQVEsU0FBTyxXQUFNLElBQUU7UUFDeEMsYUFBUyxRQUFRLFFBQVEsU0FBTyxVQUFNLEVBQUUsSUFBRSxLQUFHOzJDQUV2QyxFQUFFLEVBQUUsS0FBRyxJQUFFLEdBQUc7UUFFbEIsS0FBQyxPQUFPLE9BQU8sRUFBTyxFQUFFLEdBQUc7ZUFDM0IsS0FBQyxPQUFPLE9BQU8sSUFBRSxLQUFHLEVBQUUsRUFBRSxHQUFHOzs7dUJBRS9COztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7O1FBRW5CLEtBQUMsT0FBTztlQUNSLEtBQUMsT0FBTzs7O1dBeENmOzs7ZUEwQ00ifQ==
