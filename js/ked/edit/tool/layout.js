var _k_ = {assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var layout

import kxk from "../../../kxk.js"
let noon = kxk.noon

import belt from "./belt.js"
import sue from "./sue.js"


layout = (function ()
{
    function layout ()
    {}

    layout["absolutize"] = function (cells, rectree)
    {
        this.inBox({x:0,y:0,w:cells.cols,h:cells.rows},rectree)
        return rectree
    }

    layout["inBox"] = function (box, node)
    {
        var child, h, inner, w, x, y, _30_54_, _30_66_, _31_54_, _31_66_, _42_24_

        if (!(node != null))
        {
            return node
        }
        _k_.assert("kode/ked/edit/tool/layout.kode", 30, 8, "layout: w and r are both given" + " !((node.w != null) && (node.r != null))", !((node.w != null) && (node.r != null)))
        _k_.assert("kode/ked/edit/tool/layout.kode", 31, 8, "layout: h and b are both given" + " !((node.h != null) && (node.b != null))", !((node.h != null) && (node.b != null)))
        x = _k_.clamp(0,box.w,(this.offset(box.w,node.x)))
        y = _k_.clamp(0,box.h,(this.offset(box.h,node.y)))
        w = _k_.clamp(0,(box.w - x),(this.extent(box.w,node.x,node.w,node.r)))
        h = _k_.clamp(0,(box.h - y),(this.extent(box.h,node.y,node.h,node.b)))
        h = this.linesHeight(node,h,box.h - y)
        node.rect = {abs:{x:box.x + x,y:box.y + y,w:w,h:h},rel:{x:x,y:y,w:w,h:h}}
        if ((node.children != null))
        {
            inner = {x:box.x + x,y:box.y + y,w:w,h:h}
            var list = _k_.list(node.children)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                child = list[_a_]
                this.inBox(inner,child)
            }
        }
        return node
    }

    layout["linesHeight"] = function (node, h, room)
    {
        var scale, _55_33_

        scale = this.scaleOf(node)
        if (scale <= 1)
        {
            return h
        }
        if ((node.h != null))
        {
            h = _k_.max(scale,h)
        }
        h = _k_.min(h,room)
        return h - h % scale
    }

    layout["parseHeight"] = function (text)
    {
        var lines, m, scale

        m = /^\s*(\d*%?)\s*(?:x\s*(\d*))?\s*$/i.exec(String((text != null ? text : '')))
        if (!(m != null))
        {
            return
        }
        if (_k_.empty(m[1]) && _k_.empty(m[2]))
        {
            return
        }
        scale = _k_.clamp(1,7,((!_k_.empty((m[2])) ? parseInt(m[2]) : 1)))
        if (m[1].endsWith('%'))
        {
            return {h:m[1],scale:scale}
        }
        lines = (!_k_.empty((m[1])) ? parseInt(m[1]) : 1)
        return {h:lines * scale,scale:scale}
    }

    layout["heightText"] = function (node)
    {
        var scale, _77_27_, _79_37_

        if (!((node != null ? node.h : undefined) != null))
        {
            return ''
        }
        scale = _k_.max(1,parseInt(((_79_37_=node.scale) != null ? _79_37_ : 1)))
        if (scale <= 1)
        {
            return String(node.h)
        }
        if (_k_.isStr(node.h) && node.h.endsWith('%'))
        {
            return `${node.h}x${scale}`
        }
        return `${_k_.max(1,Math.floor(parseInt(node.h) / scale))}x${scale}`
    }

    layout["offset"] = function (extent, value)
    {
        return this.edge(this.exact(extent,value))
    }

    layout["exact"] = function (extent, value)
    {
        if (!!_k_.empty(value))
        {
            return 0
        }
        if (_k_.isStr(value))
        {
            if (value.endsWith('%'))
            {
                return extent * parseInt(value) / 100
            }
            return parseInt(value)
        }
        return value
    }

    layout["edge"] = function (v)
    {
        return Math.floor(v + 1e-9)
    }

    layout["extent"] = function (total, start, w, r)
    {
        var left

        left = this.exact(total,start)
        if (!_k_.empty(w))
        {
            return this.edge(left + this.exact(total,w)) - this.edge(left)
        }
        if (!_k_.empty(r))
        {
            return this.edge(total - this.exact(total,r)) - this.edge(left)
        }
        return total - this.edge(left)
    }

    layout["regionize"] = function (cells, rectree)
    {
        if (!(rectree != null))
        {
            return
        }
        this.absolutize(cells,rectree)
        this.addRegions(rectree,(this.blockersIn(rectree)),[])
        return rectree
    }

    layout["blockersIn"] = function (node)
    {
        var child, entry, found, _127_35_

        found = []
        if (node.blocks && node.rect.abs.w > 0 && node.rect.abs.h > 0)
        {
            found.push(node)
        }
        var list = ((_127_35_=node.children) != null ? _127_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            var list1 = _k_.list(this.blockersIn(child))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                entry = list1[_b_]
                found.push(entry)
            }
        }
        return found
    }

    layout["addRegions"] = function (node, blockers, ancestors)
    {
        var blocker, child, _143_35_

        node.regions = this.intervalsOf(node)
        if (this.flows(node))
        {
            var list = _k_.list(blockers)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                blocker = list[_a_]
                if (blocker === node)
                {
                    continue
                }
                if (_k_.in(blocker,ancestors))
                {
                    continue
                }
                node.regions = this.cutBy(node.regions,blocker)
            }
        }
        var list1 = ((_143_35_=node.children) != null ? _143_35_ : [])
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            child = list1[_b_]
            this.addRegions(child,blockers,ancestors.concat([node]))
        }
    }

    layout["flows"] = function (node)
    {
        var _150_17_

        if (node.flows === false)
        {
            return false
        }
        return (node.text != null) || !_k_.empty(node.pattern) || !_k_.empty(node.image)
    }

    layout["intervalsOf"] = function (node)
    {
        var bot, out, rect, top, y

        rect = node.rect.abs
        top = rect.y
        bot = rect.y + rect.h
        out = []
        for (y = top; y < bot; y++)
        {
            out.push([rect.x,y,rect.x + rect.w])
        }
        return out
    }

    layout["cutBy"] = function (intervals, blocker)
    {
        var bx1, bx2, by1, by2, out, rect, rng, x1, x2, y

        rect = blocker.rect.abs
        bx1 = rect.x
        bx2 = rect.x + rect.w
        by1 = rect.y
        by2 = rect.y + rect.h
        out = []
        var list = _k_.list(intervals)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            x1 = rng[0]
            y = rng[1]
            x2 = rng[2]
            if (y < by1 || y >= by2 || bx2 <= x1 || bx1 >= x2)
            {
                out.push(rng)
                continue
            }
            if (x1 < bx1)
            {
                out.push([x1,y,bx1])
            }
            if (bx2 < x2)
            {
                out.push([bx2,y,x2])
            }
        }
        return out
    }

    layout["dumpRegions"] = function (rectree)
    {
        var cell, chars, grid, lines, row

        grid = this.gridOf(rectree)
        if (!(grid != null))
        {
            return ''
        }
        lines = []
        var list = _k_.list(grid)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            chars = []
            var list1 = _k_.list(row)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                cell = list1[_b_]
                if (cell.char === '')
                {
                    chars.push(' ')
                }
                else
                {
                    chars.push(cell.char)
                }
            }
            lines.push(chars.join(''))
        }
        return lines.join('\n')
    }

    layout["pageOf"] = function (tree)
    {
        var key

        if (!(tree != null))
        {
            return tree
        }
        for (key in tree)
        {
            if (key !== 'children')
            {
                return {children:[tree]}
            }
        }
        return tree
    }

    layout["titlify"] = function (cells, page)
    {
        var child, _223_35_

        this.absolutize(cells,page)
        delete page.title
        var list = ((_223_35_=page.children) != null ? _223_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.titleIn(child,0)
        }
        return page
    }

    layout["titleIn"] = function (node, depth)
    {
        var child, _234_35_

        if (!(node != null))
        {
            return
        }
        node.title = _k_.lpad(depth + 2) + this.roleOf(node)
        var list = ((_234_35_=node.children) != null ? _234_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.titleIn(child,depth + 2)
        }
    }

    layout["roleOf"] = function (node)
    {
        var _237_35_

        return ((_237_35_=this.typeOf(node)) != null ? _237_35_ : ((!_k_.empty((node.children)) ? 'box' : 'rect')))
    }

    layout["typeOf"] = function (node)
    {
        var type

        var list = ['text','erase','pattern','bg','fg']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            type = list[_a_]
            if ((node[type] != null))
            {
                return type
            }
        }
        return null
    }

    layout["argOf"] = function (node)
    {
        var type

        type = this.typeOf(node)
        if ((type != null))
        {
            return node[type]
        }
    }

    layout["sourceOf"] = function (rectree)
    {
        if (!(rectree != null))
        {
            return ''
        }
        return noon.stringify(this.dataNode(rectree))
    }

    layout["plainNode"] = function (node)
    {
        var key, out, value, _269_21_

        out = {}
        for (key in node)
        {
            value = node[key]
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','state']))
            {
                continue
            }
            if (key === 'children')
            {
                out.children = value.map((function (child)
                {
                    return this.plainNode(child)
                }).bind(this))
            }
            else
            {
                out[key] = value
            }
        }
        if ((node.state != null))
        {
            out.s = node.state.s
            out.stateName = node.state.name
        }
        return out
    }

    layout["dataNode"] = function (node)
    {
        var key, out, value

        out = {}
        for (key in node)
        {
            value = node[key]
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','state','s','stateName','lines']))
            {
                continue
            }
            if (key === 'children')
            {
                out.children = value.map((function (child)
                {
                    return this.dataNode(child)
                }).bind(this))
            }
            else
            {
                out[key] = value
            }
            if (key === 'text')
            {
                out.lines = this.linesOf(node)
            }
        }
        return out
    }

    layout["extOf"] = function (node)
    {
        return ((!_k_.empty((node.text)) && _k_.isStr(node.text)) ? node.text : 'md')
    }

    layout["linesOf"] = function (node)
    {
        return this.stateOf(node).s.lines.map(function (l)
        {
            return kseg.str(l)
        })
    }

    layout["textOf"] = function (node)
    {
        return this.linesOf(node).join('\n')
    }

    layout["scaleOf"] = function (node)
    {
        var _295_43_

        return _k_.max(1,parseInt(((_295_43_=node.scale) != null ? _295_43_ : 1)))
    }

    layout["liveNode"] = function (plain)
    {
        var child, key, out, value

        out = {}
        for (key in plain)
        {
            value = plain[key]
            if (key === 'children')
            {
                out.children = []
                var list = _k_.list(value)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    child = list[_a_]
                    out.children.push(this.liveNode(child))
                }
            }
            else
            {
                out[key] = value
            }
        }
        return out
    }

    layout["nodeForPos"] = function (cells, rectree, pos)
    {
        this.absolutize(cells,rectree)
        return this.topmostIn(rectree,pos)
    }

    layout["moveNode"] = function (cells, rectree, node, dir)
    {
        var box, dx, dy, maxRel, newEnd, newRel, oldEnd, oldRel, rect, value, _318_38_, _318_49_, _327_25_, _327_36_, _331_21_, _338_25_, _351_25_, _351_36_, _355_21_, _362_25_

        box = ((_318_49_=(this.parentOf(rectree,node) != null ? this.parentOf(rectree,node).rect.abs : undefined)) != null ? _318_49_ : {x:0,y:0,w:cells.cols,h:cells.rows})
        rect = node.rect.abs
        switch (dir)
        {
            case 'left':
                dx = -1
                break
            case 'right':
                dx = 1
                break
            case 'up':
                dy = -1
                break
            case 'down':
                dy = 1
                break
        }

        if (dx && ((node.w != null) || (node.r != null)))
        {
            maxRel = _k_.max(0,(box.w - rect.w))
            if ((node.w != null))
            {
                value = this.incrValue(node.x,(rect.x - box.x),dx,0,maxRel)
                if ((value != null))
                {
                    node.x = value
                }
            }
            else
            {
                oldRel = rect.x - box.x
                oldEnd = maxRel - oldRel
                if ((node.x != null))
                {
                    value = this.incrValue(node.x,oldRel,dx,0,maxRel)
                    if ((value != null))
                    {
                        newRel = this.offset(box.w,value)
                        node.x = value
                        node.r = oldEnd - (newRel - oldRel)
                    }
                }
                else
                {
                    value = this.incrValue(node.r,oldEnd,-dx,0,maxRel)
                    if ((value != null))
                    {
                        newEnd = this.offset(box.w,value)
                        node.r = value
                        node.x = maxRel - newEnd
                    }
                }
            }
        }
        if (dy && ((node.h != null) || (node.b != null)))
        {
            maxRel = _k_.max(0,(box.h - rect.h))
            if ((node.h != null))
            {
                value = this.incrValue(node.y,(rect.y - box.y),dy,0,maxRel)
                if ((value != null))
                {
                    node.y = value
                }
            }
            else
            {
                oldRel = rect.y - box.y
                oldEnd = maxRel - oldRel
                if ((node.y != null))
                {
                    value = this.incrValue(node.y,oldRel,dy,0,maxRel)
                    if ((value != null))
                    {
                        newRel = this.offset(box.h,value)
                        node.y = value
                        node.b = oldEnd - (newRel - oldRel)
                    }
                }
                else
                {
                    value = this.incrValue(node.b,oldEnd,-dy,0,maxRel)
                    if ((value != null))
                    {
                        newEnd = this.offset(box.h,value)
                        node.b = value
                        node.y = maxRel - newEnd
                    }
                }
            }
        }
        if (!_k_.empty(value))
        {
            this.absolutize(cells,rectree)
            return node
        }
    }

    layout["resizeNode"] = function (cells, rectree, node, dir)
    {
        var before, box, dh, dw, key, rect, roomH, roomW, step, val, value, _382_38_, _382_49_, _398_21_, _407_21_

        box = ((_382_49_=(this.parentOf(rectree,node) != null ? this.parentOf(rectree,node).rect.abs : undefined)) != null ? _382_49_ : {x:0,y:0,w:cells.cols,h:cells.rows})
        rect = node.rect.abs
        step = this.scaleOf(node)
        roomW = box.w - (rect.x - box.x)
        roomH = box.h - (rect.y - box.y)
        switch (dir)
        {
            case 'less cols':
                dw = -step
                break
            case 'more cols':
                dw = step
                break
            case 'less rows':
                dh = -step
                break
            case 'more rows':
                dh = step
                break
        }

        before = {w:node.w,r:node.r,h:node.h,b:node.b}
        if (dw)
        {
            if ((node.w != null))
            {
                value = this.stepWidth(node,rect.w,dw,step,roomW)
                if ((value != null))
                {
                    node.w = value
                }
            }
            else
            {
                value = this.incrValue(node.r,roomW - rect.w,-dw,0,roomW - step)
                if ((value != null))
                {
                    node.r = value
                }
            }
        }
        if (dh)
        {
            if ((node.h != null))
            {
                value = this.incrValue(node.h,rect.h,dh,step,roomH)
                if ((value != null))
                {
                    node.h = value
                }
            }
            else
            {
                value = this.incrValue(node.b,roomH - rect.h,-dh,0,roomH - step)
                if ((value != null))
                {
                    node.b = value
                }
            }
        }
        if (!!_k_.empty(value))
        {
            return
        }
        this.absolutize(cells,rectree)
        if (node.rect.abs.w < step || node.rect.abs.h < step)
        {
            for (key in before)
            {
                val = before[key]
                ;(val != null) ? node[key] = val : delete node[key]
            }
            this.absolutize(cells,rectree)
            return
        }
        return node
    }

    layout["stepWidth"] = function (node, old, dir, step, room)
    {
        var w

        if (_k_.isStr(node.w) && node.w.endsWith('%'))
        {
            return this.incrValue(node.w,old,dir,step,room)
        }
        w = (dir > 0 ? (Math.floor(old / step) + 1) * step : (Math.ceil(old / step) - 1) * step)
        w = _k_.clamp(step,Math.ceil(room / step) * step,w)
        if (w !== old && w !== parseInt(node.w))
        {
            return w
        }
    }

    layout["incrValue"] = function (field, old, dir, minv, maxv)
    {
        var rep, res

        if (_k_.isStr(field) && field.endsWith('%'))
        {
            rep = parseInt(field) + ((dir > 0 ? 1 : -1))
            if ((0 <= rep && rep <= 100))
            {
                return `${rep}%`
            }
        }
        else
        {
            res = _k_.clamp(minv,maxv,old + dir)
            if (res !== old)
            {
                return res
            }
        }
    }

    layout["removeNode"] = function (rectree, node)
    {
        var parent

        parent = this.parentOf(rectree,node)
        if (!(parent != null))
        {
            return
        }
        parent.children.splice(parent.children.indexOf(node),1)
        if (_k_.empty(parent.children))
        {
            delete parent.children
        }
        return parent
    }

    layout["pathOf"] = function (rectree, node)
    {
        var parent, path

        if (node === rectree)
        {
            return []
        }
        parent = this.parentOf(rectree,node)
        if (!(parent != null))
        {
            return
        }
        path = this.pathOf(rectree,parent)
        if (!(path != null))
        {
            return
        }
        return path.concat([parent.children.indexOf(node)])
    }

    layout["nodeAtPath"] = function (rectree, path)
    {
        var index, node, _476_33_

        node = rectree
        var list = _k_.list(path)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            node = (node != null ? (_476_33_=node.children) != null ? _476_33_[index] : undefined : undefined)
        }
        return node
    }

    layout["ownProps"] = function (node)
    {
        var props

        props = this.dataNode(node)
        delete props.children
        return props
    }

    layout["isNodeData"] = function (data)
    {
        var child, key, value, _494_24_

        if (!(data != null) || _k_.isArr(data) || typeof(data) !== 'object')
        {
            return false
        }
        if (_k_.empty(data))
        {
            return false
        }
        for (key in data)
        {
            value = data[key]
            if (!(_k_.in(key,['x','y','w','h','r','b','text','lines','pattern','image','erase','bg','fg','scale','flows','blocks','type','children'])))
            {
                return false
            }
        }
        if ((data.children != null))
        {
            if (!(_k_.isArr(data.children)))
            {
                return false
            }
            var list = _k_.list(data.children)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                child = list[_a_]
                if (!this.isNodeData(child))
                {
                    return false
                }
            }
        }
        return true
    }

    layout["appendChild"] = function (parent, node)
    {
        var _503_24_

        parent.children = ((_503_24_=parent.children) != null ? _503_24_ : [])
        parent.children.push(node)
        return node
    }

    layout["shiftNode"] = function (rectree, node, dir)
    {
        var at, grand, index, other, parent, siblings, target

        parent = this.parentOf(rectree,node)
        if (!(parent != null))
        {
            return false
        }
        siblings = parent.children
        index = siblings.indexOf(node)
        target = (dir === 'up' ? index - 1 : index + 1)
        if ((0 <= target && target < siblings.length))
        {
            other = siblings[target]
            if (!_k_.empty(other.children))
            {
                this.reframe(node,parent.rect.abs,other.rect.abs)
                siblings.splice(index,1)
                dir === 'up' ? other.children.push(node) : other.children.unshift(node)
            }
            else
            {
                siblings.splice(index,1)
                siblings.splice(target,0,node)
            }
            return true
        }
        grand = this.parentOf(rectree,parent)
        if (!(grand != null))
        {
            return false
        }
        this.reframe(node,parent.rect.abs,grand.rect.abs)
        siblings.splice(index,1)
        if (_k_.empty(siblings))
        {
            delete parent.children
        }
        at = grand.children.indexOf(parent)
        grand.children.splice(((dir === 'up' ? at : at + 1)),0,node)
        return true
    }

    layout["reframe"] = function (node, from, to)
    {
        var cells, db, dr, dx, dy, _560_15_, _561_15_, _562_34_, _562_50_, _563_34_, _563_50_

        dx = from.x - to.x
        dy = from.y - to.y
        dr = (to.x + to.w) - (from.x + from.w)
        db = (to.y + to.h) - (from.y + from.h)
        cells = function (value)
        {
            return (value != null) && !(_k_.isStr(value))
        }
        if (cells(node.x))
        {
            node.x = node.x + dx
        }
        if (cells(node.y))
        {
            node.y = node.y + dy
        }
        if (cells(node.r))
        {
            node.r = node.r + dr
        }
        if (cells(node.b))
        {
            node.b = node.b + db
        }
        node.x = ((_560_15_=node.x) != null ? _560_15_ : dx)
        node.y = ((_561_15_=node.y) != null ? _561_15_ : dy)
        if (!(node.w != null) && !(node.r != null))
        {
            node.r = dr
        }
        if (!(node.h != null) && !(node.b != null))
        {
            return node.b = db
        }
    }

    layout["parentOf"] = function (node, target)
    {
        var child, found, _567_35_, _570_35_

        var list = ((_567_35_=node.children) != null ? _567_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (child === target)
            {
                return node
            }
        }
        var list1 = ((_570_35_=node.children) != null ? _570_35_ : [])
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            child = list1[_b_]
            if (found = this.parentOf(child,target))
            {
                return found
            }
        }
        return null
    }

    layout["addTextNode"] = function (cells, rectree, pos, text)
    {
        var child, lines, node, rect, _579_47_

        if (!(rectree != null))
        {
            return
        }
        node = ((_579_47_=this.nodeForPos(cells,rectree,pos)) != null ? _579_47_ : rectree)
        lines = text.split('\n')
        rect = node.rect.abs
        child = {text:'md',lines:lines,x:pos[0] - rect.x,y:pos[1] - rect.y,w:Array.from(lines[0]).length + 1,h:1}
        return this.appendChild(node,child)
    }

    layout["topmostIn"] = function (node, pos)
    {
        var child, found, hit, _592_35_

        if (!(node != null))
        {
            return
        }
        if (this.holds(node,pos))
        {
            found = node
        }
        var list = ((_592_35_=node.children) != null ? _592_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (hit = this.topmostIn(child,pos))
            {
                found = hit
            }
        }
        return found
    }

    layout["scaleOf"] = function (node)
    {
        var _600_28_, _602_29_

        if (!(node.text != null))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_602_29_=node.scale) != null ? _602_29_ : 1)))
    }

    layout["holds"] = function (node, pos)
    {
        var rect, x, y

        rect = node.rect.abs
        x = pos[0]
        y = pos[1]
        return x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h
    }

    layout["repaintRows"] = function (root, dirty)
    {
        var cell, grid, grown, rows, widen, y, ys

        grid = root.grid
        rows = new Set(dirty.filter(function (y)
        {
            return (0 <= y && y < grid.length)
        }))
        widen = (function (node)
        {
            var child, grown, rect, y, _618_50_, _624_39_

            if (this.scaleOf(node) > 1 && (node.regions != null ? node.regions.some(function (rng)
                {
                    return rows.has(rng[1])
                }) : undefined))
            {
                rect = node.rect.abs
                for (y = rect.y; y < _k_.min(grid.length,rect.y + rect.h); y++)
                {
                    if (!rows.has(y))
                    {
                        rows.add(y)
                        grown = true
                    }
                }
            }
            var list = ((_624_39_=node.children) != null ? _624_39_ : [])
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                child = list[_a_]
                widen(child)
            }
        }).bind(this)
        grown = true
        while (grown)
        {
            grown = false
            widen(root)
        }
        ys = Array.from(rows)
        var list = _k_.list(ys)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            y = list[_b_]
            var list1 = _k_.list(grid[y])
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                cell = list1[_c_]
                cell.char = ' '
                cell.fg = null
                cell.bg = null
                cell.block = null
                cell.clss = null
            }
        }
        this.paintTree(root,grid,rows)
        var list2 = _k_.list(ys)
        for (var _d_ = 0; _d_ < list2.length; _d_++)
        {
            y = list2[_d_]
            root.rows[y] = this.lineOfRow(grid,y)
        }
    }

    layout["lineOfRow"] = function (grid, y)
    {
        var block, bottom, cell, classes, glyph, glyphs, line, row, x, _683_36_

        row = grid[y]
        glyphs = []
        x = 0
        while (x < row.length)
        {
            cell = row[x]
            block = cell.block
            if (!_k_.empty(block))
            {
                bottom = block.y + block.scale - 1
                if (bottom === y)
                {
                    if (block.x === x)
                    {
                        glyphs.push({char:block.char,fg:cell.fg,bg:cell.bg,scale:block.scale,node:block.node,clss:block.clss})
                        x += block.scale
                    }
                    else
                    {
                        x += 1
                    }
                    continue
                }
                glyphs.push({char:' ',fg:cell.fg,bg:cell.bg,scale:1})
                x += 1
                continue
            }
            glyphs.push({char:cell.char,fg:cell.fg,bg:cell.bg,scale:1,clss:cell.clss})
            x += 1
        }
        line = []
        classes = []
        var list = _k_.list(glyphs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            glyph = list[_a_]
            line.push(glyph.char)
            classes.push(((_683_36_=glyph.clss) != null ? _683_36_ : null))
        }
        return {line:line.join(''),areas:this.areasOfGlyphs(glyphs,y),classes:classes}
    }

    layout["areasOfGlyphs"] = function (glyphs, y)
    {
        var areas, channel, code, i, j, scale, value, width

        areas = []
        var list = [[sue.FG_COLOR,'fg'],[sue.BG_COLOR,'bg']]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            code = list[_a_][0]
            channel = list[_a_][1]
            i = 0
            while (i < glyphs.length)
            {
                value = glyphs[i][channel]
                width = 1
                while (i + width < glyphs.length && glyphs[i + width][channel] === value)
                {
                    width += 1
                }
                if (!_k_.empty(value))
                {
                    areas.push({x:i,y:y,value:[code,width,1,value]})
                }
                i += width
            }
        }
        i = 0
        while (i < glyphs.length)
        {
            scale = glyphs[i].scale
            if (scale <= 1)
            {
                i += 1
                continue
            }
            j = i + 1
            while (j < glyphs.length && glyphs[j].scale === scale && glyphs[j].node === glyphs[i].node)
            {
                j += 1
            }
            areas.push({x:i,y:y,value:[sue.SCALE,-1,1,scale]})
            areas.push({x:j,y:y,value:[sue.CLOSE,-1,1,sue.SCALE]})
            i = j
        }
        return areas
    }

    layout["gridOf"] = function (rectree)
    {
        var grid, rect, row, x, y

        if (!(rectree != null))
        {
            return
        }
        grid = []
        rect = rectree.rect.abs
        for (y = 0; y < rect.h; y++)
        {
            row = []
            for (x = 0; x < rect.w; x++)
            {
                row.push({char:' ',fg:null,bg:null,block:null,clss:null})
            }
            grid.push(row)
        }
        this.paintTree(rectree,grid)
        return grid
    }

    layout["paintTree"] = function (node, grid, rows)
    {
        var child, _748_52_, _748_66_, _750_35_

        if (!(node != null))
        {
            return
        }
        if (!(node.erase != null) || (node.text != null))
        {
            this.paintNode(node,grid,rows)
        }
        var list = ((_750_35_=node.children) != null ? _750_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.paintTree(child,grid,rows)
        }
    }

    layout["paintNode"] = function (node, grid, rows)
    {
        var cell, chars, classes, gone, i, j, masked, rng, strings, x, y, _755_29_, _764_25_, _766_25_, _775_43_, _785_43_, _788_58_, _789_41_, _790_48_

        if (!(node.regions != null))
        {
            return
        }
        masked = this.channelMaskOf(node)
        strings = null
        classes = null
        if (!_k_.empty(node.pattern))
        {
            strings = belt.pattern(node,node.regions)
        }
        else if ((node.text != null) && this.scaleOf(node) === 1)
        {
            ;[strings,classes] = this.textRows(node)
        }
        else if ((node.text != null))
        {
            strings = node.regions.map(function (rng)
            {
                return belt.fillBlank(rng[2] - rng[0])
            })
        }
        for (i = 0; i < node.regions.length; i++)
        {
            rng = node.regions[i]
            if ((rows != null) && !rows.has(rng[1]))
            {
                continue
            }
            chars = Array.from(((_775_43_=(strings != null ? strings[i] : undefined)) != null ? _775_43_ : ''))
            for (j = 0; j < (rng[2] - rng[0]); j++)
            {
                x = rng[0] + j
                y = rng[1]
                if (x < 0 || y < 0 || y >= grid.length || x >= grid[y].length)
                {
                    continue
                }
                cell = grid[y][x]
                gone = ((_785_43_=masked[`${x},${y}`]) != null ? _785_43_ : {})
                if (!_k_.empty(strings) && !gone.char)
                {
                    if ((cell.block != null))
                    {
                        this.unblock(grid,cell.block)
                    }
                    cell.char = ((_789_41_=chars[j]) != null ? _789_41_ : ' ')
                    cell.clss = ((_790_48_=(classes != null ? classes[i] != null ? classes[i][j] : undefined : undefined)) != null ? _790_48_ : null)
                }
                if (!_k_.empty(node.fg) && !gone.fg)
                {
                    cell.fg = node.fg
                }
                if (!_k_.empty(node.bg) && !gone.bg)
                {
                    cell.bg = node.bg
                }
            }
        }
        if (this.scaleOf(node) > 1)
        {
            return this.paintScaled(node,grid,masked,rows)
        }
    }

    layout["textRows"] = function (node)
    {
        var ch, chars, classes, clss, rows, x, y

        chars = {}
        classes = {}
        var list = _k_.list(this.glyphs(node))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            x = list[_a_][0]
            y = list[_a_][1]
            ch = list[_a_][2]
            clss = list[_a_][3]
            chars[`${x},${y}`] = ch
            classes[`${x},${y}`] = clss
        }
        rows = node.regions.map(function (rng)
        {
            var row, _809_47_

            row = ''
            for (x = rng[0]; x < rng[2]; x++)
            {
                row += ((_809_47_=chars[`${x},${rng[1]}`]) != null ? _809_47_ : ' ')
            }
            return row
        })
        clss = node.regions.map(function (rng)
        {
            var row, _815_51_

            row = []
            for (x = rng[0]; x < rng[2]; x++)
            {
                row.push(((_815_51_=classes[`${x},${rng[1]}`]) != null ? _815_51_ : null))
            }
            return row
        })
        return [rows,clss]
    }

    layout["renderRegions"] = function (node)
    {
        console.log('renderRegions',belt.bands)
        return belt.bands(node,node.regions,node.rect.abs)
    }

    layout["glyphs"] = function (node)
    {
        var cells, classes, gi, li, line, lines, out, scale, spans, x, x1, x2, y, _830_29_, _830_32_, _847_52_

        console.log('glyphs')
        spans = this.renderRegions(node)
        if (_k_.empty(spans))
        {
            return []
        }
        if (_k_.empty(((_830_29_=node.state) != null ? (_830_32_=_830_29_.s) != null ? _830_32_.lines : undefined : undefined)))
        {
            return
        }
        scale = this.scaleOf(node)
        out = []
        lines = node.state.s.lines
        for (li = 0; li < lines.length; li++)
        {
            line = lines[li]
            cells = sue.cellPositionsForLine(lines,li,[])
            classes = node.state.syntax.getClasses(li)
            ;[y,x1,x2] = spans[li]
            for (gi = 0; gi < line.length; gi++)
            {
                x = x1 + cells[gi] * scale
                if (x + scale <= x2)
                {
                    out.push([x,y,line[gi],(((_847_52_=classes[gi]) != null ? _847_52_ : 'text'))])
                }
            }
        }
        return out
    }

    layout["posForNodeAt"] = function (node, pos)
    {
        var col, k, li, scale, si, spans, x, x1, y

        spans = this.renderRegions(node)
        scale = this.scaleOf(node)
        ;[x,li] = pos
        ;[col,k] = node.state.lineCell(x,li)
        si = li
        if (si < 0 || si >= spans.length)
        {
            return
        }
        ;[y,x1] = spans[si]
        return [x1 + col * scale,y + scale - 1]
    }

    layout["paintScaled"] = function (node, grid, masked, rows)
    {
        var char, chars, clss, rect, scale, x, x1, x2, y, _884_53_

        scale = this.scaleOf(node)
        rect = node.rect.abs
        chars = {}
        var list = _k_.list(layout.glyphs(node))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            x = list[_a_][0]
            y = list[_a_][1]
            char = list[_a_][2]
            clss = list[_a_][3]
            chars[`${x},${y}`] = [char,clss]
        }
        var list1 = _k_.list(belt.bands(node,node.regions,rect))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            y = list1[_b_][0]
            x1 = list1[_b_][1]
            x2 = list1[_b_][2]
            if ((rows != null) && !rows.has(y))
            {
                continue
            }
            x = x1
            while (x + scale <= x2)
            {
                if (!this.charMaskedIn(masked,x,y,scale))
                {
                    ;[char,clss] = ((_884_53_=chars[`${x},${y}`]) != null ? _884_53_ : [' ',null])
                    this.markBlock(grid,x,y,scale,char,node,clss)
                }
                x += scale
            }
        }
    }

    layout["charMaskedIn"] = function (masked, x, y, scale)
    {
        var c, r

        for (r = y; r < y + scale; r++)
        {
            for (c = x; c < x + scale; c++)
            {
                if ((masked[`${c},${r}`] != null ? masked[`${c},${r}`].char : undefined))
                {
                    return true
                }
            }
        }
        return false
    }

    layout["markBlock"] = function (grid, x, y, scale, char, node, clss)
    {
        var block, c, cell, r, _906_54_

        block = {x:x,y:y,scale:scale,char:char,node:node,clss:clss}
        for (r = y; r < _k_.min(grid.length,y + scale); r++)
        {
            for (c = x; c < _k_.min(grid[r].length,x + scale); c++)
            {
                cell = grid[r][c]
                if ((cell.block != null))
                {
                    this.unblock(grid,cell.block)
                }
                cell.block = block
                cell.char = ((c === x && r === y) ? char : '')
            }
        }
    }

    layout["unblock"] = function (grid, block)
    {
        var c, cell, r

        for (r = block.y; r < _k_.min(grid.length,block.y + block.scale); r++)
        {
            for (c = block.x; c < _k_.min(grid[r].length,block.x + block.scale); c++)
            {
                cell = grid[r][c]
                if (cell.block === block)
                {
                    cell.block = null
                    cell.char = ' '
                    cell.clss = null
                }
            }
        }
    }

    layout["channelMaskOf"] = function (node)
    {
        var channel, channels, child, entry, key, masked, rng, x, _927_35_, _929_39_, _934_37_

        masked = {}
        var list = ((_927_35_=node.children) != null ? _927_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (!(child.erase != null))
            {
                continue
            }
            channels = child.erase
            if (_k_.isStr(channels))
            {
                channels = [channels]
            }
            var list1 = ((_934_37_=child.regions) != null ? _934_37_ : [])
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                rng = list1[_b_]
                for (x = rng[0]; x < rng[2]; x++)
                {
                    key = `${x},${rng[1]}`
                    entry = masked[key]
                    if (!(entry != null))
                    {
                        entry = {}
                        masked[key] = entry
                    }
                    var list2 = _k_.list(channels)
                    for (var _c_ = 0; _c_ < list2.length; _c_++)
                    {
                        channel = list2[_c_]
                        entry[channel] = true
                    }
                }
            }
        }
        return masked
    }

    return layout
})()

export default layout;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvbGF5b3V0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU87O09BQ0EsV0FBQTtPQUFLLFVBQUE7OztBQUV4QixVQUFEOzs7OztJQWdCSSxRQUFDLHlCQUFZLE9BQU07O1FBRWYsS0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNLEtBQUssRUFBRSxNQUFNLE1BQU07ZUFFM0M7OztJQUVKLFFBQUMsb0JBQU8sS0FBSTs7OztjQUVNOzttQkFBWjs7b0dBRXNDLEtBQUssZUFBTyxLQUFLLGlCQUFqQixLQUFLLGVBQU8sS0FBSztvR0FDakIsS0FBSyxlQUFPLEtBQUssaUJBQWpCLEtBQUssZUFBTyxLQUFLO1FBRXpELGNBQVUsRUFBRSxJQUFJLEdBQUcsS0FBQyxPQUFPLElBQUksRUFBRSxLQUFLO1FBQ3RDLGNBQVUsRUFBRSxJQUFJLEdBQUcsS0FBQyxPQUFPLElBQUksRUFBRSxLQUFLO1FBRXRDLGNBQVUsR0FBRyxJQUFJLElBQUUsSUFBSSxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztRQUN4RCxjQUFVLEdBQUcsSUFBSSxJQUFFLElBQUksS0FBQyxPQUFPLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7UUFDeEQsSUFBSSxLQUFDLFlBQVksS0FBSyxFQUFFLElBQUksSUFBRTtRQUU5QixLQUFLLFFBQVEsS0FBSyxFQUFFLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7YUFFL0QsS0FBSzs7WUFDSixTQUFTLEVBQUUsSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTtnQ0FDdEIsS0FBSzs7O2dCQUFkO2dCQUNBLEtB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
//# sourceURL=../../../../kode/ked/edit/tool/layout.kode
