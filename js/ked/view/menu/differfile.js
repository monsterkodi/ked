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
        this["draw"] = this["draw"].bind(this)
        this["set"] = this["set"].bind(this)
        differfile.__super__.constructor.call(this,screen,name)
        this.setColor('bg',theme.diff['divider bg'])
        this.setColor('rule',theme.diff.divider)
        this.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
        this.crumbs.setColor('hover',theme.dirtree.crumbs.hover)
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

    differfile.prototype["draw"] = function ()
    {
        var _39_60_

        if (this.hidden())
        {
            return
        }
        this.bubble.setColor('bg',((_39_60_=theme.diff[`file ${this.status}`]) != null ? _39_60_ : theme.hover.blur))
        return differfile.__super__.draw.call(this)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2RpZmZlcmZpbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGFBQVo7OztBQUVOLGNBQUQ7OzJCQUFZO2FBTVIsWUFBRyxRQUFPOzs7OzttREFFQSxPQUFPO1FBRWIsS0FBQyxTQUFTLEtBQU8sTUFBTSxLQUFLO1FBQzVCLEtBQUMsU0FBUyxPQUFPLE1BQU0sS0FBSztRQUU1QixLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sUUFBUSxPQUFPO1FBQzlDLEtBQUMsT0FBTyxTQUFTLFFBQVEsTUFBTSxRQUFRLE9BQU87UUFDOUMsS0FBQyxTQUFTLFFBQVEsS0FBQyxNQUFNO1FBRXpCLEtBQUMsTUFBTTs7OzBCQUVYLGtCQUFLLE1BQUssTUFBSzs7OztRQUVYLEtBQUMsU0FBUztRQUVWLFNBQVMsUUFBUTtZQUNaLFFBQU8sS0FBQzs7OztRQUNiLEtBQUMsTUFBTTtRQUVQLEtBQUMsT0FBTztrREFDRjs7OzBCQUVWOzs7O1lBRVMsS0FBQzs7OztRQUVOLEtBQUMsT0FBTyxTQUFTLGVBQUssTUFBTSxhQUFhLEtBQUMsK0JBQVksTUFBTSxNQUFNOzs7OzBCQUl0RSxzQkFBUzs7OztRQUVMLDZDQUFZO1lBQ1QsTUFBTSxTQUFRLFVBQVcsS0FBQzs7WUFDekIsU0FBUyxLQUFDLE9BQU8sTUFBTSxjQUFjLFVBQVUsS0FBQyxPQUFPLE1BQU0sY0FBYztZQUMzRSxLQUFLLEtBQUssWUFBVyxTQUFTLFlBQVk7O2VBQzlDOzs7V0E1Q1A7OztlQThDTSJ9
