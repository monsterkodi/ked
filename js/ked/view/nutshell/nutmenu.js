var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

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
    nutmenu["PERSISTED"] = ['filter','expand']
    function nutmenu (screen, turns)
    {
        this.screen = screen
        this.turns = turns
    
        var a, r, t

        this["draw"] = this["draw"].bind(this)
        this["loadStates"] = this["loadStates"].bind(this)
        this["applyExpand"] = this["applyExpand"].bind(this)
        this["applyHidden"] = this["applyHidden"].bind(this)
        this["restore"] = this["restore"].bind(this)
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
                this.states[a][t] = a === 'filter' || (a === 'expand' && _k_.in(t,['ask','answer']))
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
        this.applyExpand()
        this.applyHidden()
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
        var _57_24_

        this.states[this.current][item.id] = item.state
        if (this.current === 'expand')
        {
            this.applyExpand()
        }
        if (this.current === 'filter')
        {
            this.turns.setHidden(item.id,!(item.state))
        }
        if (this.current === 'collapse')
        {
            this.turns.setExpanded(item.id,item.state)
        }
        if (_k_.in(this.current,nutmenu.PERSISTED))
        {
            return (ked != null ? (_57_24_=ked.session) != null ? _57_24_.set(`nutshell▸menu▸${this.current}`,Object.assign({},this.states[this.current])) : undefined : undefined)
        }
    }

    nutmenu.prototype["restore"] = function ()
    {
        var a, saved, t, _62_32_

        var list = _k_.list(nutmenu.PERSISTED)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            a = list[_a_]
            saved = (ked != null ? (_62_32_=ked.session) != null ? _62_32_.get(`nutshell▸menu▸${a}`) : undefined : undefined)
            if (!saved)
            {
                continue
            }
            var list1 = _k_.list(nutmenu.MSGTYPS)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                t = list1[_b_]
                if (typeof(saved[t]) === 'boolean')
                {
                    this.states[a][t] = saved[t]
                }
            }
        }
        this.loadStates()
        this.applyExpand()
        return this.applyHidden()
    }

    nutmenu.prototype["applyHidden"] = function ()
    {
        var t

        var list = _k_.list(nutmenu.MSGTYPS)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            this.turns.hiddenTypes[t] = !this.states.filter[t]
        }
    }

    nutmenu.prototype["applyExpand"] = function ()
    {
        var t

        var list = _k_.list(nutmenu.MSGTYPS)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            this.turns.expandNew[t] = this.states.expand[t]
        }
    }

    nutmenu.prototype["loadStates"] = function ()
    {
        var item

        var list = _k_.list(this.msgtyp.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.state = (this.current === 'collapse' ? this.turns.anyExpanded(item.id) : this.states[this.current][item.id])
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
        if (this.current === 'collapse')
        {
            this.loadStates()
        }
        this.action.draw()
        return this.msgtyp.draw()
    }

    return nutmenu
})()

export default nutmenu;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0bWVudS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9udXRtZW51LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBa0IsWUFBUjs7T0FDUSxXQUFYO09BQWdCLFlBQWhCO09BQXNCLFVBQXRCOzs7QUFFTixXQUFEOzt3QkFBUztJQU9MLFNBQUMsYUFBVSxTQUFTLFNBQVM7SUFDN0IsU0FBQyxhQUFVLE1BQU0sU0FBUyxVQUFVLFFBQVEsT0FBTztJQUNuRCxTQUFDLGVBQVksU0FBUzthQUV0QixTQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Z0RBRUQsS0FBQyxPQUFPO1FBRWQsS0FBQyxhQUFhLE1BQU0sS0FBQyxPQUFPLGtCQUFpQixnQkFBZ0IsSUFBSSxZQUFZLElBQUksTUFBTTtRQUN2RixLQUFDLGFBQWEsTUFBTSxLQUFDLE9BQU8sa0JBQWlCLGdCQUFnQixJQUFJLFlBQVksSUFBSSxNQUFNO1FBRXZGLEtBQUM7NEJBQ1EsUUFBUTs7O1lBQWI7WUFDQSxLQUFDLE9BQU87aUNBQ0MsUUFBUTs7O2dCQUFiO2dCQUNBLEtBQUMsT0FBTyxHQUFHLEtBQUssTUFBSyxhQUFhLE1BQUssbUJBQWEsR0FBTSxNQUFNOzs7UUFDeEUsS0FBQyxVQUFVLFFBQVEsUUFBUTtxQkFFakIsS0FBQyxPQUFPLEtBQUM7OztZQUFmO1lBQ0EsRUFBRSxTQUFTLEtBQUssTUFBTSxTQUFTOztRQUVuQyxLQUFDLE9BQU8sU0FBUyxRQUFRLFFBQVEsY0FBSyxHQUFFOztvQkFBTSxHQUFHLEVBQUUsT0FBTyxNQUFLLEdBQUcsTUFBTSxNQUFNLFNBQVMsUUFBUSxNQUFNLElBQUksTUFBTTs7UUFDL0csS0FBQyxPQUFPLFNBQVMsUUFBUSxRQUFRLGNBQUs7O29CQUFNLEdBQUcsRUFBRSxNQUFNLE1BQU0sTUFBTSxNQUFNLFFBQVEsR0FBRyxHQUFHLEdBQUcsTUFBTSxRQUFRLEdBQUcsT0FBTyxNQUFNLElBQUksTUFBTTs7UUFFbEksS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBRUQsS0FBQyxPQUFPLEdBQUcsZUFBZSxLQUFDO1FBQzNCLEtBQUMsT0FBTyxHQUFHLGVBQWUsS0FBQztRQUUzQixLQUFDLGNBQWMsS0FBQyxPQUFPLEtBQUM7Ozt1QkFFNUIsNEJBQWU7O2FBRUYsS0FBSzs7OztRQUNkLEtBQUMsVUFBVSxLQUFLO2VBQ2hCLEtBQUM7Ozt1QkFFTCw0QkFBZTs7OztRQUVYLEtBQUMsT0FBTyxLQUFDLFNBQVMsS0FBSyxNQUFNLEtBQUs7WUFDaEIsS0FBQyxZQUFXOztZQUE5QixLQUFDOztZQUMyQyxLQUFDLFlBQVc7O1lBQXhELEtBQUMsTUFBTSxVQUFVLEtBQUssS0FBTyxLQUFLOztZQUNPLEtBQUMsWUFBVzs7WUFBckQsS0FBQyxNQUFNLFlBQVksS0FBSyxHQUFHLEtBQUs7O21CQUM3QixLQUFDLFFBQVcsUUFBUTs7b0JBQ25CLHVCQUFBLElBQUssMkJBQVMscUJBQXFCLEtBQUMsVUFBVSxPQUFPLFVBQVUsS0FBQyxPQUFPLEtBQUM7Ozs7dUJBRWhGOzs7OzRCQUVhLFFBQVE7OztZQUFiO1lBQ0EsU0FBUSx1QkFBQSxJQUFLLDJCQUFTLHFCQUFxQjtpQkFDM0I7O2dCQUFoQjs7aUNBQ1MsUUFBUTs7O2dCQUFiOzJCQUM0QixNQUFNLFFBQU07O29CQUF4QyxLQUFDLE9BQU8sR0FBRyxLQUFLLE1BQU07Ozs7UUFDOUIsS0FBQztRQUNELEtBQUM7ZUFDRCxLQUFDOzs7dUJBRUw7Ozs7NEJBRWEsUUFBUTs7O1lBQWI7WUFDQSxLQUFDLE1BQU0sWUFBWSxNQUFTLEtBQUMsT0FBTyxPQUFPOzs7O3VCQUVuRDs7Ozs0QkFFYSxRQUFROzs7WUFBYjtZQUNBLEtBQUMsTUFBTSxVQUFVLEtBQUssS0FBQyxPQUFPLE9BQU87Ozs7dUJBRTdDOzs7OzRCQUVnQixLQUFDLE9BQU87OztZQUFoQjtZQUNBLEtBQUssU0FBUSxLQUFDLFlBQVcsYUFBYSxLQUFDLE1BQU0sWUFBWSxLQUFLLE1BQU0sS0FBQyxPQUFPLEtBQUMsU0FBUyxLQUFLOzs7O3VCQUVuRyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OztRQUVWLGFBQVMsUUFBUSxRQUFRLFNBQU8sV0FBTSxJQUFFO1FBQ3hDLGFBQVMsUUFBUSxRQUFRLFNBQU8sVUFBTSxFQUFFLElBQUUsS0FBRzsyQ0FFdkMsRUFBRSxFQUFFLEtBQUcsSUFBRSxHQUFHO1FBRWxCLEtBQUMsT0FBTyxPQUFPLEVBQU8sRUFBRSxHQUFHO2VBQzNCLEtBQUMsT0FBTyxPQUFPLElBQUUsS0FBRyxFQUFFLEVBQUUsR0FBRzs7O3VCQUUvQjs7WUFFUyxLQUFDLFlBQVksS0FBQzs7OztZQUVGLEtBQUMsWUFBVzs7WUFBN0IsS0FBQzs7UUFDRCxLQUFDLE9BQU87ZUFDUixLQUFDLE9BQU87OztXQWpHZjs7O2VBbUdNIn0=
