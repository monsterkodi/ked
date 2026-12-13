var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var status

import kxk from "../../../kxk.js"
let post = kxk.post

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
        this.context = new gauge(this.screen,'nutshell_gauge_context',{fg:'nutshell.gaugeContext'})
        this.daily = new gauge(this.screen,'nutshell_gauge_daily',{fg:'nutshell.gaugeDaily'})
        this.weekly = new gauge(this.screen,'nutshell_gauge_weekly',{fg:'nutshell.gaugeWeekly'})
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
        var stats, _44_42_, _45_39_, _45_50_, _46_39_, _46_50_

        stats = this.stats[this.session]
        this.context.set((stats != null ? (_44_42_=stats.context_window) != null ? _44_42_.used_percentage : undefined : undefined))
        this.daily.set((stats != null ? (_45_39_=stats.rate_limits) != null ? (_45_50_=_45_39_.five_hour) != null ? _45_50_.used_percentage : undefined : undefined : undefined))
        this.weekly.set((stats != null ? (_46_39_=stats.rate_limits) != null ? (_46_50_=_46_39_.seven_day) != null ? _46_50_.used_percentage : undefined : undefined : undefined))
        return post.emit('redraw')
    }

    status.prototype["layout"] = function (x, y, w, h)
    {
        status.__super__.layout.call(this,x,y,w,h)
    
        var g, gw, right

        right = x + w
        var list = _k_.list(this.gauges.slice().reverse())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            g = list[_a_]
            gw = g.width()
            if (right - gw >= x)
            {
                right -= gw
                g.layout(right,y,gw,1)
                right -= 1
            }
            else
            {
                g.layout(x,y,0,0)
            }
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdHVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L251dHNoZWxsL3N0YXR1cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNOztPQUNBLFdBQVo7T0FBaUIsWUFBakI7OztBQUVOLFVBQUQ7O3VCQUFRO2FBT0osUUFBSTs7UUFBRDs7Ozs7OytDQUVPLEtBQUMsT0FBTztRQUVkLEtBQUM7UUFDRCxLQUFDLGNBQWMsTUFBTSxLQUFDLE9BQU8sMEJBQXlCLEdBQUc7UUFDekQsS0FBQyxZQUFjLE1BQU0sS0FBQyxPQUFPLHdCQUF5QixHQUFHO1FBQ3pELEtBQUMsYUFBYyxNQUFNLEtBQUMsT0FBTyx5QkFBeUIsR0FBRztRQUN6RCxLQUFDLFVBQVcsS0FBQyxRQUFRLEtBQUMsTUFBTSxLQUFDO1FBRTdCLEtBQUssR0FBRyxjQUFlLEtBQUM7UUFDeEIsS0FBSyxHQUFHLGVBQWUsS0FBQzs7O3NCQUU1Qjs7UUFFSSxLQUFLLGVBQWUsY0FBZSxLQUFDO2VBQ3BDLEtBQUssZUFBZSxlQUFlLEtBQUM7OztzQkFFeEMsdUJBQVU7O2NBRXlCLFdBQXJCLGdCQUFBLE1BQU87Ozs7UUFDakIsS0FBQyxNQUFNLE1BQU0sY0FBYztZQUNiLE1BQU0sZUFBYyxLQUFDOzttQkFBbkMsS0FBQzs7OztzQkFFTCx3QkFBVzs7Y0FFYyxVQUFYOzs7O1FBQ1YsS0FBQyxVQUFVO2VBQ1gsS0FBQzs7O3NCQUVMOzs7O1FBRUksUUFBUSxLQUFDLE1BQU0sS0FBQztRQUNoQixLQUFDLFFBQVEsS0FBSSx5QkFBQSxNQUFPLGtDQUFnQjtRQUNwQyxLQUFDLE1BQU0sS0FBTSx5QkFBQSxNQUFPLHdDQUFhLDZCQUFXO1FBQzVDLEtBQUMsT0FBTyxLQUFLLHlCQUFBLE1BQU8sd0NBQWEsNkJBQVc7ZUFDNUMsS0FBSyxLQUFLOzs7c0JBRWQscUJBQVEsR0FBRSxHQUFFLEdBQUU7OzBDQUVKLEVBQUUsRUFBRSxFQUFFOzs7O1FBRVosUUFBUSxJQUFJOzRCQUNILEtBQUMsT0FBTyxRQUFROzs7WUFBckI7WUFDQSxLQUFLLEVBQUU7Z0JBQ0osUUFBUSxNQUFNOztnQkFDYixTQUFTO2dCQUNULEVBQUUsT0FBTyxNQUFNLEVBQUUsR0FBRztnQkFDcEIsU0FBUzs7OztnQkFFVCxFQUFFLE9BQU8sRUFBRSxFQUFFLEVBQUU7Ozs7O3NCQUUzQjs7OztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7OzRCQUVWLEtBQUM7OztZQUFOO1lBQ0EsRUFBRTs7OztXQWhFYjs7O2VBa0VNIn0=
