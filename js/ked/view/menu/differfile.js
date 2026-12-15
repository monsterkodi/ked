var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var differfile

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import crumps from "../base/crumps.js"


differfile = (function ()
{
    _k_.extend(differfile, crumps)
    function differfile (screen, name)
    {
        this["onMouse"] = this["onMouse"].bind(this)
        this["set"] = this["set"].bind(this)
        differfile.__super__.constructor.call(this,screen,name)
        this.setColor('bg',theme.diff['divider bg'])
        this.setColor('rule',theme.diff.divider)
        this.setColor('empty',this.color.bg)
        this.key = null
    }

    differfile.prototype["set"] = function (root, path, status)
    {
        var key

        this.status = status
        key = `${root} ${path}`
        if (key === this.key)
        {
            return
        }
        this.key = key
        this.base = root
        return differfile.__super__.set.call(this,path)
    }

    differfile.prototype["onMouse"] = function (event)
    {
        var onPart, ret

        ret = differfile.__super__.onMouse.call(this,event)
        if (event.type === 'move' && this.hover)
        {
            onPart = this.crumbs.cells.isInsideEvent(event) || this.bubble.cells.isInsideEvent(event)
            post.emit('pointer',((onPart ? 'pointer' : 'text')))
        }
        return ret
    }

    return differfile
})()

export default differfile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2RpZmZlcmZpbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGFBQVo7OztBQUVOLGNBQUQ7OzJCQUFZO2FBTVIsWUFBRyxRQUFPOzs7O21EQUVBLE9BQU87UUFFYixLQUFDLFNBQVMsS0FBUSxNQUFNLEtBQUs7UUFDN0IsS0FBQyxTQUFTLE9BQVEsTUFBTSxLQUFLO1FBQzdCLEtBQUMsU0FBUyxRQUFRLEtBQUMsTUFBTTtRQUV6QixLQUFDLE1BQU07OzswQkFFWCxrQkFBSyxNQUFLLE1BQUs7Ozs7UUFFWCxLQUFDLFNBQVM7UUFFVixTQUFTLFFBQVE7WUFDWixRQUFPLEtBQUM7Ozs7UUFDYixLQUFDLE1BQU07UUFFUCxLQUFDLE9BQU87a0RBQ0Y7OzswQkFFVixzQkFBUzs7OztRQUVMLDZDQUFZO1lBQ1QsTUFBTSxTQUFRLFVBQVcsS0FBQzs7WUFDekIsU0FBUyxLQUFDLE9BQU8sTUFBTSxjQUFjLFVBQVUsS0FBQyxPQUFPLE1BQU0sY0FBYztZQUMzRSxLQUFLLEtBQUssWUFBVyxTQUFTLFlBQVk7O2VBQzlDOzs7V0FqQ1A7OztlQW1DTSJ9
