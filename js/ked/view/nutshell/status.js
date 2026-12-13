var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var status

import kxk from "../../../kxk.js"
let post = kxk.post
let pretty = kxk.pretty

import view from "../base/view.js"
import gauge from "../base/gauge.js"


status = (function ()
{
    _k_.extend(status, view)
    function status (screen)
    {
        this.screen = screen
    
        this["refresh"] = this["refresh"].bind(this)
        this["onSession"] = this["onSession"].bind(this)
        this["onStatus"] = this["onStatus"].bind(this)
        this["stop"] = this["stop"].bind(this)
        status.__super__.constructor.call(this,this.screen,'nutshell_status')
        this.stats = {}
        this.context = new gauge(this.screen,'nutshell_gauge_context',{fg:'nutshell.gaugeContext',laberFgs:{'/':['','dim']},laberFgc:{'/':'dim'}})
        this.daily = new gauge(this.screen,'nutshell_gauge_daily',{fg:'nutshell.gaugeDaily',laberFgs:{' ':['','dim']},laberFgc:{'.':'dim'},minWidth:10})
        this.weekly = new gauge(this.screen,'nutshell_gauge_weekly',{fg:'nutshell.gaugeWeekly',laberFgs:{' ':['','dim']},laberFgc:{'.':'dim'},minWidth:10})
        this.gauges = [this.context,this.daily,this.weekly]
        post.on('coco.status',this.onStatus)
        post.on('coco.session',this.onSession)
    }

    status.prototype["stop"] = function ()
    {
        post.removeListener('coco.status',this.onStatus)
        return post.removeListener('coco.session',this.onSession)
    }

    status.prototype["onStatus"] = function (stats)
    {
        if (!(_k_.isStr((stats != null ? stats.session_id : undefined))))
        {
            return
        }
        this.stats[stats.session_id] = stats
        if (stats.session_id === this.session)
        {
            return this.refresh()
        }
    }

    status.prototype["onSession"] = function (session)
    {
        if (!(_k_.isStr(session)))
        {
            return
        }
        this.session = session
        return this.refresh()
    }

    status.prototype["refresh"] = function ()
    {
        var cw, five, seven, stats, _45_34_, _46_34_

        stats = this.stats[this.session]
        cw = (stats != null ? stats.context_window : undefined)
        five = (stats != null ? (_45_34_=stats.rate_limits) != null ? _45_34_.five_hour : undefined : undefined)
        seven = (stats != null ? (_46_34_=stats.rate_limits) != null ? _46_34_.seven_day : undefined : undefined)
        this.context.set((cw != null ? cw.used_percentage : undefined))
        this.daily.set((five != null ? five.used_percentage : undefined))
        this.weekly.set((seven != null ? seven.used_percentage : undefined))
        this.context.setLaber(status.contextText(cw))
        this.daily.setLaber(status.resetText(five))
        this.weekly.setLaber(status.resetText(seven))
        return post.emit('redraw')
    }

    status["compact"] = function (n)
    {
        if (n >= 1e6)
        {
            return Math.round(n / 1e6) + 'm'
        }
        if (n >= 1e3)
        {
            return Math.round(n / 1e3) + 'k'
        }
        return String(n)
    }

    status["contextText"] = function (cw)
    {
        var u, used, _65_103_, _65_31_, _65_65_

        if (!(_k_.isObj((cw != null ? cw.current_usage : undefined))) || !cw.context_window_size)
        {
            return ''
        }
        u = cw.current_usage
        used = (((_65_31_=u.input_tokens) != null ? _65_31_ : 0)) + (((_65_65_=u.cache_read_input_tokens) != null ? _65_65_ : 0)) + (((_65_103_=u.cache_creation_input_tokens) != null ? _65_103_ : 0))
        return `${status.compact(used)}/${status.compact(cw.context_window_size)}`
    }

    status["resetText"] = function (limit)
    {
        var ms

        if (!(_k_.isNum((limit != null ? limit.resets_at : undefined))))
        {
            return ''
        }
        ms = limit.resets_at * 1000 - Date.now()
        return (ms > 0 ? pretty.duration(ms) : '')
    }

    status.prototype["layout"] = function (x, y, w, h)
    {
        status.__super__.layout.call(this,x,y,w,h)
    
        return this.layout_hbox(x,y,w,1,this.gauges,{padding:0,spacing:1,maxsize:36,align:'right'})
    }

    status.prototype["draw"] = function ()
    {
        var g

        if (this.hidden() || this.collapsed())
        {
            return
        }
        var list = _k_.list(this.gauges)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            g = list[_a_]
            g.draw()
        }
    }

    return status
})()

export default status;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdHVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L251dHNoZWxsL3N0YXR1cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixZQUFqQjs7O0FBRU4sVUFBRDs7dUJBQVE7YUFPSixRQUFJOztRQUFEOzs7Ozs7K0NBRU8sS0FBQyxPQUFPO1FBRWQsS0FBQztRQUNELEtBQUMsY0FBYyxNQUFNLEtBQUMsT0FBTywwQkFBeUIsR0FBRyx3QkFBd0IsVUFBVSxLQUFLLEdBQUcsUUFBUSxVQUFVLElBQUk7UUFDekgsS0FBQyxZQUFjLE1BQU0sS0FBQyxPQUFPLHdCQUF5QixHQUFHLHNCQUF3QixVQUFVLEtBQUssR0FBRyxRQUFRLFVBQVUsSUFBSSxPQUFPLFNBQVM7UUFDekksS0FBQyxhQUFjLE1BQU0sS0FBQyxPQUFPLHlCQUF5QixHQUFHLHVCQUF3QixVQUFVLEtBQUssR0FBRyxRQUFRLFVBQVUsSUFBSSxPQUFPLFNBQVM7UUFDekksS0FBQyxVQUFXLEtBQUMsUUFBUSxLQUFDLE1BQU0sS0FBQztRQUU3QixLQUFLLEdBQUcsY0FBZSxLQUFDO1FBQ3hCLEtBQUssR0FBRyxlQUFlLEtBQUM7OztzQkFFNUI7O1FBRUksS0FBSyxlQUFlLGNBQWUsS0FBQztlQUNwQyxLQUFLLGVBQWUsZUFBZSxLQUFDOzs7c0JBRXhDLHVCQUFVOztjQUV5QixXQUFyQixnQkFBQSxNQUFPOzs7O1FBQ2pCLEtBQUMsTUFBTSxNQUFNLGNBQWM7WUFDYixNQUFNLGVBQWMsS0FBQzs7bUJBQW5DLEtBQUM7Ozs7c0JBRUwsd0JBQVc7O2NBRWMsVUFBWDs7OztRQUNWLEtBQUMsVUFBVTtlQUNYLEtBQUM7OztzQkFFTDs7OztRQUVJLFFBQVEsS0FBQyxNQUFNLEtBQUM7UUFDaEIsTUFBUSxnQkFBQSxNQUFPO1FBQ2YsUUFBUSx5QkFBQSxNQUFPLCtCQUFhO1FBQzVCLFNBQVEseUJBQUEsTUFBTywrQkFBYTtRQUM1QixLQUFDLFFBQVEsS0FBSSxhQUFBLEdBQUk7UUFDakIsS0FBQyxNQUFNLEtBQU0sZUFBQSxLQUFNO1FBQ25CLEtBQUMsT0FBTyxLQUFLLGdCQUFBLE1BQU87UUFDcEIsS0FBQyxRQUFRLFNBQVMsT0FBTyxZQUFZO1FBQ3JDLEtBQUMsTUFBTSxTQUFXLE9BQU8sVUFBVTtRQUNuQyxLQUFDLE9BQU8sU0FBVSxPQUFPLFVBQVU7ZUFDbkMsS0FBSyxLQUFLOzs7SUFFZCxRQUFDLHNCQUFTOztZQUV5QixLQUFLOzttQkFBbEMsS0FBSyxNQUFNLElBQUksT0FBTzs7WUFDTyxLQUFLOzttQkFBbEMsS0FBSyxNQUFNLElBQUksT0FBTzs7ZUFDeEIsT0FBTzs7O0lBRVgsUUFBQywwQkFBYTs7OztjQUV3QixXQUFyQixhQUFBLEdBQUksaUNBQTZCLEdBQUc7O21CQUEvQzs7UUFDRixJQUFJLEdBQUc7UUFDUCxrQkFBUSxFQUFFLGtDQUFlLGlCQUFNLEVBQUUsNkNBQTBCLGtCQUFNLEVBQUUsa0RBQThCO2tCQUM5RixPQUFPLFFBQVEsU0FBUyxPQUFPLFFBQVEsR0FBRzs7O0lBRWpELFFBQUMsd0JBQVc7Ozs7Y0FFeUIsV0FBcEIsZ0JBQUEsTUFBTzs7bUJBQWxCOztRQUNGLEtBQUssTUFBTSxZQUFZLE9BQU8sS0FBSztnQkFDbkMsS0FBSyxJQUFJLE9BQU8sU0FBUyxNQUFNOzs7c0JBRW5DLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzswQ0FFSixFQUFFLEVBQUUsRUFBRTs7ZUFFWixLQUFDLFlBQVksRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFDLFFBQU8sUUFBUSxFQUFFLFFBQVEsRUFBRSxRQUFRLEdBQUcsTUFBTTs7O3NCQUV0RTs7OztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7OzRCQUVWLEtBQUM7OztZQUFOO1lBQ0EsRUFBRTs7OztXQWpGYjs7O2VBbUZNIn0=
