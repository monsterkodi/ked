var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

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
    
        var a, r, t

        this["draw"] = this["draw"].bind(this)
        this["loadStates"] = this["loadStates"].bind(this)
        this["onMsgtypState"] = this["onMsgtypState"].bind(this)
        this["onActionState"] = this["onActionState"].bind(this)
        nutmenu.__super__.constructor.call(this,this.screen,'nutmenu')
        this.action = new radio(this.screen,'nutmenu_action',{hoverBrightness:0.5,offDarkness:0.5,radio:true})
        this.msgtyp = new radio(this.screen,'nutmenu_msgtyp',{hoverBrightness:0.5,offDarkness:0.5,check:true})
        this.states = {}
        var list = _k_.list(nutmenu.ACTIONS)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            a = list[_a_]
            this.states[a] = {}
            var list1 = _k_.list(nutmenu.MSGTYPS)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                t = list1[_b_]
                this.states[a][t] = false
            }
        }
        this.current = nutmenu.ACTIONS[0]
        var list2 = [this.action,this.msgtyp]
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            r = list2[_c_]
            r.setColor('bg',theme.nutshell.frame)
        }
        this.action.setItems(nutmenu.ACTIONS.map(function (a, i)
        {
            return {id:a,state:(i === 0),color:theme.nutshell.actions,label:msg.ICONS[a]}
        }))
        this.msgtyp.setItems(nutmenu.MSGTYPS.map(function (t)
        {
            return {id:t,state:false,color:theme.message[t].bg,fg:theme.message[t].symbol,label:msg.ICONS[t]}
        }))
        this.loadStates()
        this.action.on('state.change',this.onActionState)
        this.msgtyp.on('state.change',this.onMsgtypState)
        this.mouseItems = [this.action,this.msgtyp]
    }

    nutmenu.prototype["onActionState"] = function (item)
    {
        if (!item.state)
        {
            return
        }
        this.current = item.id
        return this.loadStates()
    }

    nutmenu.prototype["onMsgtypState"] = function (item)
    {
        return this.states[this.current][item.id] = item.state
    }

    nutmenu.prototype["loadStates"] = function ()
    {
        var item

        var list = _k_.list(this.msgtyp.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.state = this.states[this.current][item.id]
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0bWVudS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9udXRtZW51LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBa0IsWUFBUjs7T0FDUSxXQUFYO09BQWdCLFlBQWhCO09BQXNCLFVBQXRCOzs7QUFFTixXQUFEOzt3QkFBUztJQU9MLFNBQUMsYUFBVSxTQUFTLFNBQVM7SUFDN0IsU0FBQyxhQUFVLE1BQU0sU0FBUyxVQUFVLFFBQVEsT0FBTzthQUVuRCxTQUFJOztRQUFEOzs7Ozs7OztnREFFTyxLQUFDLE9BQU87UUFFZCxLQUFDLGFBQWEsTUFBTSxLQUFDLE9BQU8sa0JBQWlCLGdCQUFnQixJQUFJLFlBQVksSUFBSSxNQUFNO1FBQ3ZGLEtBQUMsYUFBYSxNQUFNLEtBQUMsT0FBTyxrQkFBaUIsZ0JBQWdCLElBQUksWUFBWSxJQUFJLE1BQU07UUFFdkYsS0FBQzs0QkFDUSxRQUFROzs7WUFBYjtZQUNBLEtBQUMsT0FBTztpQ0FDQyxRQUFROzs7Z0JBQWI7Z0JBQ0EsS0FBQyxPQUFPLEdBQUcsS0FBSzs7O1FBQ3hCLEtBQUMsVUFBVSxRQUFRLFFBQVE7cUJBRWpCLEtBQUMsT0FBTyxLQUFDOzs7WUFBZjtZQUNBLEVBQUUsU0FBUyxLQUFLLE1BQU0sU0FBUzs7UUFFbkMsS0FBQyxPQUFPLFNBQVMsUUFBUSxRQUFRLGNBQUssR0FBRTs7b0JBQU0sR0FBRyxFQUFFLE9BQU8sTUFBSyxHQUFHLE1BQU0sTUFBTSxTQUFTLFFBQVEsTUFBTSxJQUFJLE1BQU07O1FBQy9HLEtBQUMsT0FBTyxTQUFTLFFBQVEsUUFBUSxjQUFLOztvQkFBTSxHQUFHLEVBQUUsTUFBTSxNQUFNLE1BQU0sTUFBTSxRQUFRLEdBQUcsR0FBRyxHQUFHLE1BQU0sUUFBUSxHQUFHLE9BQU8sTUFBTSxJQUFJLE1BQU07O1FBRWxJLEtBQUM7UUFFRCxLQUFDLE9BQU8sR0FBRyxlQUFlLEtBQUM7UUFDM0IsS0FBQyxPQUFPLEdBQUcsZUFBZSxLQUFDO1FBRTNCLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQzs7O3VCQUU1Qiw0QkFBZTs7YUFFRixLQUFLOzs7O1FBQ2QsS0FBQyxVQUFVLEtBQUs7ZUFDaEIsS0FBQzs7O3VCQUVMLDRCQUFlOztlQUFRLEtBQUMsT0FBTyxLQUFDLFNBQVMsS0FBSyxNQUFNLEtBQUs7Ozt1QkFFekQ7Ozs7NEJBRWdCLEtBQUMsT0FBTzs7O1lBQWhCO1lBQ0EsS0FBSyxRQUFRLEtBQUMsT0FBTyxLQUFDLFNBQVMsS0FBSzs7Ozt1QkFFNUMscUJBQVEsR0FBRSxHQUFFLEdBQUU7Ozs7UUFFVixhQUFTLFFBQVEsUUFBUSxTQUFPLFdBQU0sSUFBRTtRQUN4QyxhQUFTLFFBQVEsUUFBUSxTQUFPLFVBQU0sRUFBRSxJQUFFLEtBQUc7MkNBRXZDLEVBQUUsRUFBRSxLQUFHLElBQUUsR0FBRztRQUVsQixLQUFDLE9BQU8sT0FBTyxFQUFPLEVBQUUsR0FBRztlQUMzQixLQUFDLE9BQU8sT0FBTyxJQUFFLEtBQUcsRUFBRSxFQUFFLEdBQUc7Ozt1QkFFL0I7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFbkIsS0FBQyxPQUFPO2VBQ1IsS0FBQyxPQUFPOzs7V0FqRWY7OztlQW1FTSJ9
