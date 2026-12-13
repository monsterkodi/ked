var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var status

import kxk from "../../../kxk.js"
let post = kxk.post

import view from "../base/view.js"


status = (function ()
{
    _k_.extend(status, view)
    function status (screen)
    {
        this.screen = screen
    
        this["onStatus"] = this["onStatus"].bind(this)
        this["stop"] = this["stop"].bind(this)
        status.__super__.constructor.call(this,this.screen,'nutshell_status')
        this.stats = {}
        post.on('coco.status',this.onStatus)
    }

    status.prototype["stop"] = function ()
    {
        return post.removeListener('coco.status',this.onStatus)
    }

    status.prototype["onStatus"] = function (stats)
    {
        if (!(_k_.isStr((stats != null ? stats.session_id : undefined))))
        {
            return
        }
        return this.stats[stats.session_id] = stats
    }

    return status
})()

export default status;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdHVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L251dHNoZWxsL3N0YXR1cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNOztPQUNBLFdBQVo7OztBQUVOLFVBQUQ7O3VCQUFRO2FBTUosUUFBSTs7UUFBRDs7OzsrQ0FFTyxLQUFDLE9BQU87UUFFZCxLQUFDO1FBRUQsS0FBSyxHQUFHLGNBQWMsS0FBQzs7O3NCQUUzQjs7ZUFFSSxLQUFLLGVBQWUsY0FBYyxLQUFDOzs7c0JBRXZDLHVCQUFVOztjQUV5QixXQUFyQixnQkFBQSxNQUFPOzs7O2VBQ2pCLEtBQUMsTUFBTSxNQUFNLGNBQWM7OztXQXJCbEM7OztlQXVCTSJ9
