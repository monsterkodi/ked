var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var differfile

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import crumbs from "../base/crumbs.js"
import bubble from "../base/bubble.js"


differfile = (function ()
{
    _k_.extend(differfile, view)
    function differfile (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onBubbleAction"] = this["onBubbleAction"].bind(this)
        this["onCrumbsAction"] = this["onCrumbsAction"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        differfile.__super__.constructor.call(this,this.screen,this.name)
        this.crumbs = new crumbs(this.screen,`${this.name}_crumbs`)
        this.bubble = new bubble(this.screen,`${this.name}_bubble`)
        this.setColor('bg',theme.diff['divider bg'])
        this.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
        this.crumbs.setColor('hover',theme.dirtree.crumbs.hover)
        this.crumbs.setColor('empty',this.color.bg)
        this.bubble.setColor('empty',this.color.bg)
        this.crumbs.dotlessRelative = true
        this.crumbs.on('action',this.onCrumbsAction)
        this.bubble.on('action',this.onBubbleAction)
        this.mouseItems = [this.crumbs,this.bubble]
        this.cursorCol = null
        this.lit = false
        this.key = null
    }

    differfile["partsOfPath"] = function (path)
    {
        return slash.split(slash.dir(path)).concat([slash.file(path)])
    }

    differfile["textForPath"] = function (path)
    {
        return differfile.partsOfPath(path).map(function (p)
        {
            return ` ${p} `
        }).join('')
    }

    differfile["bubbleCol"] = function (path)
    {
        return kseg.width(differfile.textForPath(path)) - kseg.width(slash.file(path)) - 1
    }

    differfile["partAtCol"] = function (path, col)
    {
        var i, part, parts, x

        parts = differfile.partsOfPath(path)
        x = 0
        var list = _k_.list(parts)
        for (i = 0; i < list.length; i++)
        {
            part = list[i]
            x += 2 + kseg.width(part)
            if (col < x)
            {
                if (i === parts.length - 1)
                {
                    return {file:true}
                }
                return {dir:i}
            }
        }
        return null
    }

    differfile["pathOfPart"] = function (root, path, part)
    {
        if (part.file)
        {
            return slash.path(root,path)
        }
        return slash.path(root,differfile.partsOfPath(path).slice(0, typeof part.dir === 'number' ? part.dir+1 : Infinity).join('/'))
    }

    differfile.prototype["set"] = function (root, path, status)
    {
        this.root = root
        this.path = path
        this.status = status
    
        var file, key

        key = `${this.root} ${this.path}`
        if (key === this.key)
        {
            return
        }
        this.key = key
        file = slash.file(this.path)
        this.crumbs.set(slash.dir(this.path))
        return this.bubble.set({tilde:file,path:slash.path(this.root,this.path),segls:kseg.segls('/' + file)})
    }

    differfile.prototype["setCursorCol"] = function (cursorCol)
    {
        this.cursorCol = cursorCol
    }

    differfile.prototype["layout"] = function (x, y, w, h)
    {
        var bw, cw, d, dirs

        dirs = slash.split(slash.dir(this.path))
        cw = 0
        var list = _k_.list(dirs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            d = list[_a_]
            cw += 2 + kseg.width(d)
        }
        bw = 2 + kseg.width(slash.file(this.path))
        this.crumbs.layout(x,y,cw,1)
        this.bubble.layout(x + cw,y,bw,1)
        return this.cells.layout(x,y,w,1)
    }

    differfile.prototype["applyCursor"] = function ()
    {
        var part

        if ((this.cursorCol != null))
        {
            part = differfile.partAtCol(this.path,this.cursorCol)
            ;((part != null ? part.dir : undefined) != null) ? this.crumbs.hoverIndex = part.dir : delete this.crumbs.hoverIndex
            this.bubble.hover = (part != null ? part.file : undefined) === true
            return this.lit = true
        }
        else if (this.lit)
        {
            delete this.crumbs.hoverIndex
            this.bubble.hover = false
            return this.lit = false
        }
    }

    differfile.prototype["draw"] = function ()
    {
        var _100_60_

        if (this.hidden())
        {
            return
        }
        this.applyCursor()
        this.bubble.setColor('bg',((_100_60_=theme.diff[`file ${this.status}`]) != null ? _100_60_ : theme.hover.blur))
        this.cells.fill_row(0,0,this.cells.cols - 1,'─',theme.diff.divider,this.color.bg)
        this.crumbs.draw()
        return this.bubble.draw()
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

    differfile.prototype["onCrumbsAction"] = function (action, path, event)
    {
        if (action !== 'click' || !(this.crumbs.hoverIndex != null))
        {
            return
        }
        return this.emit('action','dir',differfile.pathOfPart(this.root,this.path,{dir:this.crumbs.hoverIndex}))
    }

    differfile.prototype["onBubbleAction"] = function (action, item)
    {
        if (action !== 'click')
        {
            return
        }
        return this.emit('action','file',differfile.pathOfPart(this.root,this.path,{file:true}))
    }

    return differfile
})()

export default differfile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2RpZmZlcmZpbGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsWUFBVDs7T0FDUyxXQUFaO09BQWlCLGFBQWpCO09BQXdCLGFBQXhCOzs7QUFFTixjQUFEOzsyQkFBWTthQU1SLFlBQUksUUFBUTs7UUFBVDtRQUFROzs7OzttREFFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsYUFBYSxPQUFPLEtBQUMsVUFBVSxLQUFDO1FBQ2pDLEtBQUMsYUFBYSxPQUFPLEtBQUMsVUFBVSxLQUFDO1FBRWpDLEtBQUMsU0FBUyxLQUFLLE1BQU0sS0FBSztRQUUxQixLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sUUFBUSxPQUFPO1FBQzlDLEtBQUMsT0FBTyxTQUFTLFFBQVEsTUFBTSxRQUFRLE9BQU87UUFDOUMsS0FBQyxPQUFPLFNBQVMsUUFBUSxLQUFDLE1BQU07UUFDaEMsS0FBQyxPQUFPLFNBQVMsUUFBUSxLQUFDLE1BQU07UUFFaEMsS0FBQyxPQUFPLGtCQUFrQjtRQUMxQixLQUFDLE9BQU8sR0FBRyxTQUFTLEtBQUM7UUFDckIsS0FBQyxPQUFPLEdBQUcsU0FBUyxLQUFDO1FBRXJCLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUN4QixLQUFDLFlBQWE7UUFDZCxLQUFDLE1BQWE7UUFDZCxLQUFDLE1BQWE7OztJQUVsQixZQUFDLDBCQUFhOztlQUFRLE1BQU0sTUFBTSxNQUFNLElBQUksT0FBTyxRQUFRLE1BQU0sS0FBSzs7O0lBRXRFLFlBQUMsMEJBQWE7O2VBQVEsV0FBVyxZQUFZLE1BQU0sY0FBSzs7dUJBQVU7V0FBTSxLQUFLOzs7SUFFN0UsWUFBQyx3QkFBVzs7ZUFBUSxLQUFLLE1BQU0sV0FBVyxZQUFZLFNBQVMsS0FBSyxNQUFNLE1BQU0sS0FBSyxTQUFTOzs7SUFFOUYsWUFBQyx3QkFBVyxNQUFLOzs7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
