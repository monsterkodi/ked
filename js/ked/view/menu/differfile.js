var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var differfile

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import diritem from "../../util/diritem.js"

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
        this.fileStyle = 'row'
        this.key = null
    }

    differfile["fileText"] = function (path)
    {
        return diritem.row({type:'file',path:path,false:false}).text
    }

    differfile["textForPath"] = function (path)
    {
        var parts

        parts = crumps.partsOfPath(path)
        parts[parts.length - 1] = differfile.fileText(path)
        return '  ' + parts.map(function (p)
        {
            return ` ${p} `
        }).join('')
    }

    differfile["bubbleCol"] = function (path)
    {
        return kseg.width(differfile.textForPath(path)) - kseg.width(differfile.fileText(path)) - 1
    }

    differfile.prototype["set"] = function (root, path, status)
    {
        var key

        this.status = status
        this.setSymbol(status)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2RpZmZlcmZpbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFlBQVQ7O09BQ1MsY0FBUjs7T0FDUSxhQUFaOzs7QUFFTixjQUFEOzsyQkFBWTthQU1SLFlBQUcsUUFBTzs7OzttREFFQSxPQUFPO1FBRWIsS0FBQyxTQUFTLEtBQVEsTUFBTSxLQUFLO1FBQzdCLEtBQUMsU0FBUyxPQUFRLE1BQU0sS0FBSztRQUM3QixLQUFDLFNBQVMsUUFBUSxLQUFDLE1BQU07UUFFekIsS0FBQyxZQUFZO1FBQ2IsS0FBQyxNQUFNOzs7SUFFWCxZQUFDLHVCQUFVOztlQUFRLFFBQVEsS0FBSSxLQUFLLE9BQU8sS0FBSyxLQUFLLE1BQUEsUUFBTzs7O0lBRTVELFlBQUMsMEJBQWE7Ozs7UUFFVixRQUFRLE9BQU8sWUFBWTtRQUMzQixNQUFNLE1BQU0sU0FBTyxLQUFLLFdBQVcsU0FBUztlQUM1QyxPQUFPLE1BQU0sY0FBSzs7dUJBQVU7V0FBTSxLQUFLOzs7SUFFM0MsWUFBQyx3QkFBVzs7ZUFBUSxLQUFLLE1BQU0sV0FBVyxZQUFZLFNBQVMsS0FBSyxNQUFNLFdBQVcsU0FBUyxTQUFTOzs7MEJBRXZHLGtCQUFLLE1BQUssTUFBSzs7OztRQUVYLEtBQUMsU0FBUztRQUNWLEtBQUMsVUFBVTtRQUVYLFNBQVMsUUFBUTtZQUNYLFFBQU8sS0FBQzs7OztRQUNkLEtBQUMsTUFBTTtRQUVQLEtBQUMsT0FBTztrREFDRjs7OzBCQUVWLHNCQUFTOzs7O1FBRUwsNkNBQVk7WUFDVCxNQUFNLFNBQVEsVUFBVyxLQUFDOztZQUN6QixTQUFTLEtBQUMsT0FBTyxNQUFNLGNBQWMsVUFBVSxLQUFDLE9BQU8sTUFBTSxjQUFjO1lBQzNFLEtBQUssS0FBSyxZQUFXLFNBQVMsWUFBWTs7ZUFDOUM7OztXQTdDUDs7O2VBK0NNIn0=
