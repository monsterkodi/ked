var _k_ = {assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var layout

import kxk from "../../../kxk.js"
let noon = kxk.noon
let kseg = kxk.kseg

import belt from "./belt.js"
import sue from "./sue.js"
import nodetype from "./nodetype.js"


layout = (function ()
{
    function layout ()
    {}

    layout["absolutize"] = function (state)
    {
        this.inBox(state.cells.zwh(),state.rectree)
        return state.rectree
    }

    layout["regionize"] = function (state)
    {
        if (!(state.rectree != null))
        {
            return
        }
        this.absolutize(state)
        this.addRegions(state.rectree,(this.blockersIn(state.rectree)),[])
        return state.rectree
    }

    layout["inBox"] = function (box, node)
    {
        var child, h, inner, w, x, y

        if (!(node != null))
        {
            return node
        }
        _k_.assert("kode/ked/edit/tool/layout.kode", 40, 8, "layout: w and r are both given" + " !((node.w != null) && (node.r != null))", !((node.w != null) && (node.r != null)))
        _k_.assert("kode/ked/edit/tool/layout.kode", 41, 8, "layout: h and b are both given" + " !((node.h != null) && (node.b != null))", !((node.h != null) && (node.b != null)))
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
        var scale

        scale = this.scaleOf(node)
        if ((node.spinner != null))
        {
            return _k_.min(scale,room)
        }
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
        var scale, _90_37_

        if (!((node != null ? node.h : undefined) != null))
        {
            return ''
        }
        scale = _k_.max(1,parseInt(((_90_37_=node.scale) != null ? _90_37_ : 1)))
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

    layout["blockersIn"] = function (node)
    {
        var child, entry, found, _128_35_

        found = []
        if (node.blocks && node.rect.abs.w > 0 && node.rect.abs.h > 0)
        {
            found.push(node)
        }
        var list = ((_128_35_=node.children) != null ? _128_35_ : [])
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
        var blocker, child, _144_35_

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
        var list1 = ((_144_35_=node.children) != null ? _144_35_ : [])
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            child = list1[_b_]
            this.addRegions(child,blockers,ancestors.concat([node]))
        }
    }

    layout["flows"] = function (node)
    {
        if (node.flows === false)
        {
            return false
        }
        return (node.text != null) || (node.spinner != null) || !_k_.empty(node.pattern) || !_k_.empty(node.image)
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

    layout["titlify"] = function (state)
    {
        var child, _206_44_

        this.absolutize(state)
        delete state.rectree.title
        var list = ((_206_44_=state.rectree.children) != null ? _206_44_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.titleIn(child,0)
        }
        return state.rectree
    }

    layout["titleIn"] = function (node, depth)
    {
        var child, _217_35_

        if (!(node != null))
        {
            return
        }
        node.title = _k_.lpad(depth + 2) + this.roleOf(node)
        var list = ((_217_35_=node.children) != null ? _217_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.titleIn(child,depth + 2)
        }
    }

    layout["roleOf"] = function (node)
    {
        var _220_35_

        return ((_220_35_=this.typeOf(node)) != null ? _220_35_ : ((!_k_.empty((node.children)) ? 'box' : 'rect')))
    }

    layout["typeOf"] = function (node)
    {
        var type

        var list = ['text','erase','pattern','spinner','bg','fg']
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
        var key, out, value

        out = {}
        for (key in node)
        {
            value = node[key]
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','editor']))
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
        if ((node.editor != null))
        {
            out.s = node.editor.state.s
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
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','editor','s','lines']))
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

    layout["linesOf"] = function (node)
    {
        if (((node != null ? node.editor : undefined) != null))
        {
            return node.editor.state.s.lines.map(function (l)
            {
                return kseg.str(l)
            })
        }
        return []
    }

    layout["textOf"] = function (node)
    {
        return this.linesOf(node).join('\n')
    }

    layout["fitSize"] = function (node, lines, room)
    {
        var cols, h, line, scale, w

        scale = this.scaleOf(node)
        cols = 0
        var list = _k_.list(lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            cols = _k_.max(cols,kseg.width(line))
        }
        w = (cols + 1) * scale
        h = _k_.max(1,lines.length) * scale
        if (room)
        {
            w = _k_.min(w,room.w)
            h = _k_.min(h,room.h)
            w = w - w % scale
            h = h - h % scale
        }
        return {w:_k_.max(w,scale),h:_k_.max(h,scale)}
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

    layout["nodeAtPos"] = function (state, pos)
    {
        this.absolutize(state)
        return this.topmostIn(state.rectree,pos)
    }

    layout["moveNode"] = function (state, node, dir)
    {
        var box, dx, dy, maxRel, newEnd, newRel, oldEnd, oldRel, rect, value, _318_44_, _318_55_

        box = ((_318_55_=((_318_44_=this.parentOf(state.rectree,node)) != null ? _318_44_.rect.abs : undefined)) != null ? _318_55_ : state.cells.zwh())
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
            this.absolutize(state)
            return node
        }
    }

    layout["resizeNode"] = function (state, node, dir)
    {
        var before, box, dh, dw, key, rect, roomH, roomW, step, val, value, _382_44_, _382_55_

        box = ((_382_55_=((_382_44_=this.parentOf(state.rectree,node)) != null ? _382_44_.rect.abs : undefined)) != null ? _382_55_ : state.cells.zwh())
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
        this.absolutize(state)
        if (node.rect.abs.w < step || node.rect.abs.h < step)
        {
            for (key in before)
            {
                val = before[key]
                ;(val != null) ? node[key] = val : delete node[key]
            }
            this.absolutize(state)
            return
        }
        delete node.fit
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
        var index, node, _477_33_

        node = rectree
        var list = _k_.list(path)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            node = (node != null ? (_477_33_=node.children) != null ? _477_33_[index] : undefined : undefined)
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
        var child, key, value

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
            if (!(_k_.in(key,['x','y','w','h','r','b','lines','scale','flows','blocks','type','children'])) && !nodetype.isNodeType(key))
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
        var _504_24_

        parent.children = ((_504_24_=parent.children) != null ? _504_24_ : [])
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
        var cells, db, dr, dx, dy, _561_15_, _562_15_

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
        node.x = ((_561_15_=node.x) != null ? _561_15_ : dx)
        node.y = ((_562_15_=node.y) != null ? _562_15_ : dy)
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
        var child, found, _568_35_, _571_35_

        var list = ((_568_35_=node.children) != null ? _568_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (child === target)
            {
                return node
            }
        }
        var list1 = ((_571_35_=node.children) != null ? _571_35_ : [])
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

    layout["addTextNode"] = function (state, pos, text)
    {
        var child, lines, node, rect, size, _580_38_

        if (!(state.rectree != null))
        {
            return
        }
        node = ((_580_38_=this.nodeAtPos(state,pos)) != null ? _580_38_ : state.rectree)
        lines = text.split('\n')
        rect = node.rect.abs
        child = {text:'md',lines:lines,fit:true,x:pos[0] - rect.x,y:pos[1] - rect.y}
        size = this.fitSize(child,lines)
        child.w = size.w
        child.h = size.h
        return this.appendChild(node,child)
    }

    layout["fitNode"] = function (state, node)
    {
        var box, rect, size, _594_44_, _594_55_

        if (!node.fit || !(node.editor != null))
        {
            return
        }
        box = ((_594_55_=((_594_44_=this.parentOf(state.rectree,node)) != null ? _594_44_.rect.abs : undefined)) != null ? _594_55_ : state.cells.zwh())
        rect = node.rect.abs
        size = this.fitSize(node,node.editor.state.s.lines,{w:box.w - (rect.x - box.x),h:box.h - (rect.y - box.y)})
        if (size.w === rect.w && size.h === rect.h)
        {
            return
        }
        node.w = size.w
        node.h = size.h
        delete node.r
        delete node.b
        this.absolutize(state)
        return node
    }

    layout["tabNode"] = function (nodes, pos, dir)
    {
        var count, i, index, node

        if (_k_.empty(nodes))
        {
            return
        }
        count = nodes.length
        index = -1
        var list = _k_.list(nodes)
        for (i = 0; i < list.length; i++)
        {
            node = list[i]
            if (this.holds(node,pos))
            {
                index = i
            }
        }
        if (index < 0)
        {
            return (dir > 0 ? nodes[0] : nodes[count - 1])
        }
        return nodes[(index + dir + count) % count]
    }

    layout["topmostIn"] = function (node, pos)
    {
        var child, found, hit, _628_35_

        if (!(node != null))
        {
            return
        }
        if (this.holds(node,pos))
        {
            found = node
        }
        var list = ((_628_35_=node.children) != null ? _628_35_ : [])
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
        var _638_29_

        if (!((node.text != null) || (node.spinner != null)))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_638_29_=node.scale) != null ? _638_29_ : 1)))
    }

    layout["holds"] = function (node, pos)
    {
        var rect, x, y

        rect = node.rect.abs
        x = pos[0]
        y = pos[1]
        return x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h
    }

    layout["lineOfRow"] = function (grid, y)
    {
        var cells

        cells = grid[y]
        return {line:cells.map(function (cell)
        {
            return cell.char
        }).join(''),areas:this.areasOfCells(cells,y),classes:cells.map(function (cell)
        {
            return null
        })}
    }

    layout["areasOfCells"] = function (glyphs, y)
    {
        var areas, channel, code, i, value, width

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
                row.push({char:' ',fg:null,bg:null})
            }
            grid.push(row)
        }
        this.paintTree(rectree,grid)
        return grid
    }

    layout["paintTree"] = function (node, grid, rows)
    {
        var child, _698_35_

        if (!(node != null))
        {
            return
        }
        if (!(node.erase != null))
        {
            this.paintNode(node,grid,rows)
        }
        var list = ((_698_35_=node.children) != null ? _698_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.paintTree(child,grid,rows)
        }
    }

    layout["paintNode"] = function (node, grid, rows)
    {
        var cell, chars, gone, i, j, masked, rng, strings, x, y, _718_43_, _728_43_, _730_37_

        if (!(node.regions != null) || (node.text != null))
        {
            return
        }
        masked = this.channelMaskOf(node)
        strings = null
        if (!_k_.empty(node.pattern))
        {
            strings = belt.pattern(node,node.regions)
        }
        for (i = 0; i < node.regions.length; i++)
        {
            rng = node.regions[i]
            if ((rows != null) && !rows.has(rng[1]))
            {
                continue
            }
            chars = Array.from(((_718_43_=(strings != null ? strings[i] : undefined)) != null ? _718_43_ : ''))
            for (j = 0; j < (rng[2] - rng[0]); j++)
            {
                x = rng[0] + j
                y = rng[1]
                if (x < 0 || y < 0 || y >= grid.length || x >= grid[y].length)
                {
                    continue
                }
                cell = grid[y][x]
                gone = ((_728_43_=masked[`${x},${y}`]) != null ? _728_43_ : {})
                if (!_k_.empty(strings) && !gone.char)
                {
                    cell.char = ((_730_37_=chars[j]) != null ? _730_37_ : ' ')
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
    }

    layout["channelMaskOf"] = function (node)
    {
        var channel, channels, child, entry, key, masked, rng, x, _739_35_, _746_37_

        masked = {}
        var list = ((_739_35_=node.children) != null ? _739_35_ : [])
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
            var list1 = ((_746_37_=child.regions) != null ? _746_37_ : [])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvbGF5b3V0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU87SUFBSzs7T0FDTCxXQUFBO09BQUssVUFBQTtPQUFJLGVBQUE7OztBQUU1QixVQUFEOzs7OztJQWdCSSxRQUFDLHlCQUFZOztRQUVULEtBQUMsTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNO2VBRS9CLE1BQU07OztJQUVWLFFBQUMsd0JBQVc7O2NBRUMsTUFBTTs7OztRQUVmLEtBQUMsV0FBVztRQUVaLEtBQUMsV0FBVyxNQUFNLFNBQVMsS0FBQyxXQUFXLE1BQU07ZUFFN0MsTUFBTTs7O0lBRVYsUUFBQyxvQkFBTyxLQUFJOzs7O2NBRU07O21CQUFaOztvR0FFc0MsS0FBSyxlQUFPLEtBQUssaUJBQWpCLEtBQUssZUFBTyxLQUFLO29HQUNqQixLQUFLLGVBQU8sS0FBSyxpQkFBakIsS0FBSyxlQUFPLEtBQUs7UUFFekQsY0FBVSxFQUFFLElBQUksR0FBRyxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUs7UUFDdEMsY0FBVSxFQUFFLElBQUksR0FBRyxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUs7UUFFdEMsY0FBVSxHQUFHLElBQUksSUFBRSxJQUFJLEtBQUMsT0FBTyxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO1FBQ3hELGNBQVUsR0FBRyxJQUFJLElBQUUsSUFBSSxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztRQUN4RCxJQUFJLEtBQUMsWUFBWSxLQUFLLEVBQUUsSUFBSSxJQUFFO1FBRTlCLEtBQUssUUFBUSxLQUFLLEVBQUUsSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTthQUUvRCxLQUFLOztZQUNKLFNBQVMsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksSUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO2dDQUN0QixLQUFLOzs7Z0JBQWQ7Z0JBQ0EsS0FBQyxNQUFNLE1BQU07OztlQUVyQjs7O0lBRUosUUFBQywwQkFBYSxNQUFLLEdBQUU7Ozs7UUFFakIsUUFBUSxLQUFDLFFBQVE7YUFFSSxLQUFLOzsyQkFBcEIsTUFBTTs7WUFDTCxTQUFTOzttQkFBZDs7YUFFaUIsS0FBSzs7WUFBeEIsWUFBUSxNQUFNOztRQUNkLFlBQVEsRUFBRTtlQUNWLElBQUksSUFBSTs7O0lBRVosUUFBQywwQkFBYTs7OztRQUVWLElBQUksb0NBQW9DLEtBQUssUUFBTyxlQUFBLE9BQU87Y0FFbEQ7Ozs7c0JBQ0UsRUFBRSxpQkFBYSxFQUFFOzs7O1FBRTVCLGtCQUFjLEVBQUUsZ0JBQVMsRUFBRSxnQkFBVSxFQUFFLE1BQU07WUFFMUMsRUFBRSxHQUFHLFNBQVM7O29CQUNWLEVBQUUsRUFBRSxHQUFHLE1BQU07O1FBRXBCLHFCQUFjLEVBQUUsZ0JBQVUsRUFBRSxNQUFNO2dCQUVqQyxFQUFFLFFBQU0sTUFBTSxNQUFNOzs7SUFFekIsUUFBQyx5QkFBWTs7OztlQUVHLGVBQUEsS0FBTTs7bUJBQWhCOztRQUVGLGdCQUFZLHFCQUFNLEtBQUssMkJBQVE7WUFFWCxTQUFTOzttQkFBM0IsT0FBTyxLQUFLOztZQUVzQixVQUFWLEtBQUssTUFBYSxLQUFLLEVBQUUsU0FBUzs7c0JBQXZELEtBQUssS0FBSzs7MEJBRVIsc0JBQVksS0FBSyxLQUFLLFdBQVc7OztJQUU1QyxRQUFDLHFCQUFRLFFBQU87O2VBQVMsS0FBQyxLQUFLLEtBQUMsTUFBTSxPQUFPOzs7SUFFN0MsUUFBQyxvQkFBTyxRQUFPOzt3QkFFTTs7bUJBQWY7O1lBRVUsVUFBVDs7Z0JBQ2dDLE1BQU0sU0FBUzs7dUJBQTVDLGtCQUFhLFNBQVM7OzRCQUNsQjs7ZUFFVjs7O0lBRUosUUFBQyxtQkFBTTs7ZUFBSyxLQUFLLE1BQU0sSUFBSTs7O0lBRTNCLFFBQUMscUJBQVEsT0FBTSxPQUFNLEdBQUU7Ozs7UUFFbkIsT0FBTyxLQUFDLE1BQU0sTUFBTTt1QkFFbUM7O21CQUFyRCxLQUFDLEtBQUssT0FBTyxLQUFDLE1BQU0sTUFBTSxNQUFNLEtBQUMsS0FBSzs7dUJBRWdCOzttQkFBdEQsS0FBQyxLQUFLLFFBQVEsS0FBQyxNQUFNLE1BQU0sTUFBTSxLQUFDLEtBQUs7O2VBRXpDLFFBQVEsS0FBQyxLQUFLOzs7SUFFbEIsUUFBQyx5QkFBWTs7OztRQUVUO1lBRW1CLEtBQUssVUFBVyxLQUFLLEtBQUssSUFBSSxJQUFJLEtBQU0sS0FBSyxLQUFLLElBQUksSUFBSTs7WUFBN0UsTUFBTSxLQUFLOzs4QkFFRSxLQUFLOzs7WUFBZDtpQ0FDYSxLQUFDLFdBQVc7OztnQkFBckI7Z0JBQ0EsTUFBTSxLQUFLOzs7ZUFFbkI7OztJQUVKLFFBQUMseUJBQVksTUFBSyxVQUFTOzs7O1FBRXZCLEtBQUssVUFBVSxLQUFDLFlBQVk7WUFFekIsS0FBQyxNQUFNOztnQ0FDUzs7O2dCQUFYO29CQUNZLFlBQVc7O29CQUF2Qjs7MkJBQ1ksUUFBVzs7b0JBQXZCOztnQkFDQSxLQUFLLFVBQVUsS0FBQyxNQUFNLEtBQUssUUFBUTs7OytCQUU5QixLQUFLOzs7WUFBZDtZQUNBLEtBQUMsV0FBVyxNQUFNLFNBQVMsVUFBVSxRQUFROzs7O0lBRXJELFFBQUMsb0JBQU87O1lBRU8sS0FBSyxVQUFTOzttQkFBdkI7O2dCQUVGLEtBQUssa0JBQVMsS0FBSywrQkFBa0IsS0FBSyx1QkFBaUIsS0FBSzs7O0lBRXBFLFFBQUMsMEJBQWE7Ozs7UUFFVixPQUFPLEtBQUssS0FBSztRQUVqQixNQUFNLEtBQUs7UUFDWCxNQUFNLEtBQUssSUFBSSxLQUFLO1FBRXBCO2FBQ0ksSUFBSyxTQUFNOztZQUNYLElBQUksTUFBTSxLQUFLLEVBQUUsRUFBRSxLQUFLLElBQUUsS0FBSzs7ZUFDbkM7OztJQUVKLFFBQUMsb0JBQU8sV0FBVTs7OztRQUVkLE9BQU8sUUFBUSxLQUFLO1FBRXBCLE1BQU0sS0FBSztRQUNYLE1BQU0sS0FBSyxJQUFJLEtBQUs7UUFDcEIsTUFBTSxLQUFLO1FBQ1gsTUFBTSxLQUFLLElBQUksS0FBSztRQUVwQjs0QkFFVzs7O1lBQVA7WUFFQSxLQUFLLElBQUk7WUFDVCxJQUFLLElBQUk7WUFDVCxLQUFLLElBQUk7Z0JBRU4sSUFBSSxPQUFPLEtBQUssT0FBTyxPQUFPLE1BQU0sT0FBTzs7Z0JBQzFDLElBQUksS0FBSztnQkFDVDs7Z0JBRW1CLEtBQUs7O2dCQUE1QixJQUFJLE1BQU0sR0FBRyxFQUFFOztnQkFDUSxNQUFNOztnQkFBN0IsSUFBSSxNQUFNLElBQUksRUFBRTs7O2VBRXBCOzs7SUFFSixRQUFDLHFCQUFROzs7O2NBRVM7O21CQUFaOzthQUVFLE9BQU87O2dCQUNnQixRQUFPOzt3QkFBM0IsVUFBVTs7O2VBRWpCOzs7SUFFSixRQUFDLHNCQUFTOzs7O1FBRU4sS0FBQyxXQUFXO2VBRUwsTUFBTSxRQUFROzhCQUVSLE1BQU0sUUFBUTs7O1lBQXZCO1lBQ0EsS0FBQyxRQUFRLE1BQU07O2VBRW5CLE1BQU07OztJQUVWLFFBQUMsc0JBQVMsTUFBSzs7OztjQUVGOzs7O1FBRVQsS0FBSyxpQkFBYSxRQUFNLEtBQUssS0FBQyxPQUFPOzhCQUV4QixLQUFLOzs7WUFBZDtZQUNBLEtBQUMsUUFBUSxNQUFNLFFBQU07Ozs7SUFFN0IsUUFBQyxxQkFBUTs7OzswQkFBUSxLQUFDLE9BQU8sMENBQWUsS0FBSyxhQUFZLFFBQVE7OztJQUVqRSxRQUFDLHFCQUFROzs7O29CQUVRLE9BQU0sUUFBTyxVQUFTLFVBQVMsS0FBSTs7O1lBQTVDO2lCQUNVLEtBQUs7O3VCQUFiOzs7ZUFFTjs7O0lBRUosUUFBQyxvQkFBTzs7OztRQUVKLE9BQU8sS0FBQyxPQUFPO2FBRUM7O21CQUFkLEtBQUs7Ozs7SUFFWCxRQUFDLHVCQUFVOztjQUVLOzttQkFBVjs7ZUFFRixLQUFLLFVBQVUsS0FBQyxTQUFTOzs7SUFFN0IsUUFBQyx3QkFBVzs7OztRQUVSO2FBRUksT0FBYTs7WUFBVCxRQUFTO3VCQUNELEtBQVEsT0FBTyxRQUFRLFFBQVEsVUFBVSxXQUFXLE9BQU8sT0FBTzs7Z0JBQTlFOztnQkFDRyxRQUFPOztnQkFDTixJQUFJLFdBQVcsTUFBTSxlQUFLOzsyQkFBVSxLQUFDLFVBQVU7Ozs7O2dCQUUvQyxJQUFJLE9BQU87OzthQUVoQixLQUFLOztZQUNKLElBQUksSUFBSSxLQUFLLE9BQU8sTUFBTTs7ZUFFOUI7OztJQUVKLFFBQUMsdUJBQVU7Ozs7UUFFUDthQUVJLE9BQWE7O1lBQVQsUUFBUzt1QkFDRCxLQUFRLE9BQU8sUUFBUSxRQUFRLFVBQVUsV0FBVyxPQUFPLE9BQU8sU0FBUyxJQUFJOztnQkFBM0Y7O2dCQUNHLFFBQU87O2dCQUNOLElBQUksV0FBVyxNQUFNLGVBQUs7OzJCQUFVLEtBQUMsU0FBUzs7Ozs7Z0JBRTlDLElBQUksT0FBTzs7Z0JBQ2UsUUFBTzs7Z0JBQXJDLElBQUksUUFBUSxLQUFDLFFBQVE7OztlQUV6Qjs7O0lBRUosUUFBQyxzQkFBUzs7Y0FFSCxlQUFBLEtBQU07O21CQUNILEtBQUssT0FBTyxNQUFNLEVBQUUsTUFBTSxjQUFLOzt1QkFBTSxLQUFLLElBQUk7Ozs7OztJQUd4RCxRQUFDLHFCQUFROztlQUFRLEtBQUMsUUFBUSxNQUFNLEtBQUs7OztJQUVyQyxRQUFDLHNCQUFTLE1BQUssT0FBTTs7OztRQUVqQixRQUFRLEtBQUMsUUFBUTtRQUNqQixPQUFROzRCQUNJOzs7WUFBUjtZQUNBLGVBQVcsS0FBSyxLQUFLLE1BQU07O1FBRS9CLEtBQUssT0FBSyxLQUFLO1FBQ2YsWUFBUSxFQUFFLE1BQU0sVUFBVTtZQUV2Qjs7WUFDQyxZQUFRLEVBQUUsS0FBSztZQUNmLFlBQVEsRUFBRSxLQUFLO1lBQ2YsSUFBSSxJQUFJLElBQUk7WUFDWixJQUFJLElBQUksSUFBSTs7Z0JBRWYsVUFBTSxFQUFFLE9BQU8sVUFBTSxFQUFFOzs7SUFFNUIsUUFBQyx1QkFBVTs7OztRQUVQO2FBRUksT0FBYTs7WUFBVCxRQUFTO2dCQUNWLFFBQU87O2dCQUNOLElBQUk7b0NBQ1M7OztvQkFBVDtvQkFDQSxJQUFJLFNBQVMsS0FBSyxLQUFDLFNBQVM7Ozs7O2dCQUVoQyxJQUFJLE9BQU87OztlQUVuQjs7O0lBRUosUUFBQyx3QkFBVyxPQUFNOztRQUVkLEtBQUMsV0FBVztlQUNaLEtBQUMsVUFBVSxNQUFNLFFBQVE7OztJQUU3QixRQUFDLHVCQUFVLE9BQU0sTUFBSzs7OztRQUVsQiw0QkFBTyxLQUFDLFNBQVMsTUFBTSxRQUFRLDBCQUFPLEtBQUssdUNBQU0sTUFBTSxNQUFNO1FBQzdELE9BQU8sS0FBSyxLQUFLO2dCQUVWOztpQkFDSDtnQkFBVSxLQUFLOztpQkFDZjtnQkFBVSxLQUFNOztpQkFDaEI7Z0JBQVUsS0FBSzs7aUJBQ2Y7Z0JBQVUsS0FBTTs7OztZQUVqQixRQUFRLEtBQUssZUFBTSxLQUFLOztZQUV2QixpQkFBYSxHQUFHLElBQUksSUFBSSxLQUFLO2lCQUUxQixLQUFLOztnQkFDSixRQUFRLEtBQUMsVUFBVSxLQUFLLEdBQUcsS0FBSyxJQUFJLElBQUksR0FBRyxHQUFHLEVBQUU7cUJBQzdDOztvQkFBUyxLQUFLLElBQUk7Ozs7O2dCQUVyQixTQUFTLEtBQUssSUFBSSxJQUFJO2dCQUN0QixTQUFTLFNBQVM7cUJBRWYsS0FBSzs7b0JBQ0osUUFBUSxLQUFDLFVBQVUsS0FBSyxFQUFFLE9BQU8sR0FBRyxFQUFFO3lCQUNuQzs7d0JBQ0MsU0FBUyxLQUFDLE9BQU8sSUFBSSxFQUFFO3dCQUN2QixLQUFLLElBQUk7d0JBQ1QsS0FBSyxJQUFJLFVBQVUsU0FBUzs7Ozs7b0JBRWhDLFFBQVEsS0FBQyxVQUFVLEtBQUssRUFBRSxRQUFRLEdBQUcsRUFBRTt5QkFDcEM7O3dCQUNDLFNBQVMsS0FBQyxPQUFPLElBQUksRUFBRTt3QkFDdkIsS0FBSyxJQUFJO3dCQUNULEtBQUssSUFBSSxTQUFTOzs7OztZQUUvQixRQUFRLEtBQUssZUFBTSxLQUFLOztZQUV2QixpQkFBYSxHQUFHLElBQUksSUFBSSxLQUFLO2lCQUUxQixLQUFLOztnQkFDSixRQUFRLEtBQUMsVUFBVSxLQUFLLEdBQUcsS0FBSyxJQUFJLElBQUksR0FBRyxHQUFHLEVBQUU7cUJBQzdDOztvQkFBUyxLQUFLLElBQUk7Ozs7O2dCQUVyQixTQUFTLEtBQUssSUFBSSxJQUFJO2dCQUN0QixTQUFTLFNBQVM7cUJBRWYsS0FBSzs7b0JBQ0osUUFBUSxLQUFDLFVBQVUsS0FBSyxFQUFFLE9BQU8sR0FBRyxFQUFFO3lCQUNuQzs7d0JBQ0MsU0FBUyxLQUFDLE9BQU8sSUFBSSxFQUFFO3dCQUN2QixLQUFLLElBQUk7d0JBQ1QsS0FBSyxJQUFJLFVBQVUsU0FBUzs7Ozs7b0JBRWhDLFFBQVEsS0FBQyxVQUFVLEtBQUssRUFBRSxRQUFRLEdBQUcsRUFBRTt5QkFDcEM7O3dCQUNDLFNBQVMsS0FBQyxPQUFPLElBQUksRUFBRTt3QkFDdkIsS0FBSyxJQUFJO3dCQUNULEtBQUssSUFBSSxTQUFTOzs7Ozt1QkFFekI7O1lBRUwsS0FBQyxXQUFXO21CQUNWOzs7O0lBRVYsUUFBQyx5QkFBWSxPQUFNLE1BQUs7Ozs7UUFFcEIsNEJBQU8sS0FBQyxTQUFTLE1BQU0sUUFBUSwwQkFBTyxLQUFLLHVDQUFNLE1BQU0sTUFBTTtRQUM3RCxPQUFPLEtBQUssS0FBSztRQUNqQixPQUFPLEtBQUMsUUFBUTtRQUNoQixRQUFRLElBQUksS0FBSyxLQUFLLElBQUksSUFBSTtRQUM5QixRQUFRLElBQUksS0FBSyxLQUFLLElBQUksSUFBSTtnQkFFdkI7O2lCQUNIO2dCQUFjLE1BQU07O2lCQUNwQjtnQkFBYyxLQUFNOztpQkFDcEI7Z0JBQWMsTUFBTTs7aUJBQ3BCO2dCQUFjLEtBQU07Ozs7UUFFeEIsVUFBVSxFQUFFLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxFQUFFLEtBQUs7WUFFekM7O2lCQUVJLEtBQUs7O2dCQUNKLFFBQVEsS0FBQyxVQUFVLEtBQUssS0FBSyxFQUFFLEdBQUcsS0FBSztxQkFDcEM7O29CQUFTLEtBQUssSUFBSTs7Ozs7Z0JBRXJCLFFBQVEsS0FBQyxVQUFVLEtBQUssRUFBRSxRQUFNLEtBQUssR0FBRyxHQUFHLEVBQUUsUUFBTTtxQkFDaEQ7O29CQUFTLEtBQUssSUFBSTs7OztZQUUxQjs7aUJBRUksS0FBSzs7Z0JBQ0osUUFBUSxLQUFDLFVBQVUsS0FBSyxFQUFFLEtBQUssRUFBRSxHQUFHLEtBQUs7cUJBQ3RDOztvQkFBUyxLQUFLLElBQUk7Ozs7O2dCQUVyQixRQUFRLEtBQUMsVUFBVSxLQUFLLEVBQUUsUUFBTSxLQUFLLEdBQUcsR0FBRyxFQUFFLFFBQU07cUJBQ2hEOztvQkFBUyxLQUFLLElBQUk7Ozs7d0JBRWQ7Ozs7UUFFZixLQUFDLFdBQVc7WUFFVCxLQUFLLEtBQUssSUFBSSxJQUFJLFFBQVEsS0FBSyxLQUFLLElBQUksSUFBSTs7aUJBRXZDLE9BQVc7O2dCQUFQLE1BQU87a0JBQ1IsZUFBTyxLQUFLLE9BQU8sYUFBZ0IsS0FBSzs7WUFFL0MsS0FBQyxXQUFXOzs7ZUFHVCxLQUFLO2VBQ1o7OztJQUVKLFFBQUMsd0JBQVcsTUFBSyxLQUFJLEtBQUksTUFBSzs7OztZQUUwQixVQUFWLEtBQUssTUFBYSxLQUFLLEVBQUUsU0FBUzs7bUJBQTFFLEtBQUMsVUFBVSxLQUFLLEVBQUUsSUFBSSxJQUFJLEtBQUs7O1FBRWpDLEtBQUksTUFBTSxnQkFBVyxNQUFNLFFBQVEsS0FBSyxrQkFBYSxNQUFNLFFBQVEsS0FBSztRQUN4RSxjQUFVLGVBQVUsT0FBTyxRQUFNLEtBQUs7WUFFL0IsTUFBSyxPQUFRLGVBQVMsS0FBSzs7bUJBQWhDOzs7O0lBRU4sUUFBQyx3QkFBVyxPQUFNLEtBQUksS0FBSSxNQUFLOzs7O1lBRWYsVUFBVCxVQUFpQixNQUFNLFNBQVM7O1lBQy9CLGVBQVUsV0FBVSxNQUFNLElBQUksSUFBSTtpQkFDbkIsS0FBSyxPQUFBLE9BQU87OzBCQUF0Qjs7Ozs7WUFFTCxnQkFBWSxLQUFLLEtBQUssTUFBSTtnQkFDakIsUUFBTzs7dUJBQWQ7Ozs7O0lBRVYsUUFBQyx5QkFBWSxTQUFROzs7O1FBRWpCLFNBQVMsS0FBQyxTQUFTLFFBQVE7Y0FFbEI7Ozs7UUFFVCxPQUFPLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFBUSxNQUFNO3NCQUNyQixPQUFPOzttQkFBaEMsT0FBTzs7ZUFFZDs7O0lBRUosUUFBQyxxQkFBUSxTQUFROzs7O1lBRUwsU0FBUTs7OztRQUVoQixTQUFTLEtBQUMsU0FBUyxRQUFRO2NBRWxCOzs7O1FBRVQsT0FBTyxLQUFDLE9BQU8sUUFBUTtjQUVkOzs7O2VBRVQsS0FBSyxRQUFRLE9BQU8sU0FBUyxRQUFROzs7SUFFekMsUUFBQyx5QkFBWSxTQUFROzs7O1FBRWpCLE9BQU87NEJBRU07OztZQUFUO1lBQ0EsUUFBTyx5QkFBQSxLQUFNLDZCQUFVOztlQUUzQjs7O0lBRUosUUFBQyx1QkFBVTs7OztRQUVQLFFBQVEsS0FBQyxTQUFTO2VBQ1gsTUFBTTtlQUNiOzs7SUFFSixRQUFDLHlCQUFZOzs7O2NBRU0saUJBQWlCLFVBQVIsU0FBZSxPQUFPLFVBQVM7O21CQUFyRDs7c0JBQ2U7O21CQUFmOzthQUVFLE9BQWE7O1lBQVQsUUFBUzt5QkFDRixLQUFZLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLFFBQVEsUUFBUSxRQUFRLFNBQVMsT0FBTyxrQkFBb0IsU0FBUyxXQUFXOzt1QkFBN0g7OzthQUVILEtBQUs7O2tCQUM2QixVQUFqQixLQUFLOzt1QkFBbkI7O2dDQUNXLEtBQUs7OztnQkFBZDtxQkFDZSxLQUFDLFdBQVc7OzJCQUF6Qjs7OztlQUVWOzs7SUFFSixRQUFDLDBCQUFhLFFBQU87Ozs7UUFFakIsT0FBTyxzQkFBUCxPQUFPO1FBQ1AsT0FBTyxTQUFTLEtBQUs7ZUFFckI7OztJQUVKLFFBQUMsd0JBQVcsU0FBUSxNQUFLOzs7O1FBRXJCLFNBQVMsS0FBQyxTQUFTLFFBQVE7Y0FFWjs7bUJBQWI7O1FBRUYsV0FBVyxPQUFPO1FBQ2xCLFFBQVcsU0FBUyxRQUFRO1FBQzVCLFVBQVcsUUFBTyxPQUFPLFFBQU0sSUFBSSxRQUFNO2FBRXRDLEtBQUssVUFBQSxTQUFTLFNBQVM7O1lBRXRCLFFBQVEsU0FBUzsyQkFFUixNQUFNOztnQkFDWCxLQUFDLFFBQVEsS0FBSyxPQUFPLEtBQUssSUFBSSxNQUFNLEtBQUs7Z0JBQ3pDLFNBQVMsT0FBTyxNQUFNO2dCQUNuQixRQUFPLE9BQU8sTUFBTSxTQUFTLEtBQUssUUFBVSxNQUFNLFNBQVMsUUFBUTs7OztnQkFFdEUsU0FBUyxPQUFPLE1BQU07Z0JBQ3RCLFNBQVMsT0FBTyxPQUFPLEVBQUU7O21CQUUzQjs7UUFFTixRQUFRLEtBQUMsU0FBUyxRQUFRO2NBRVg7O21CQUFiOztRQUVGLEtBQUMsUUFBUSxLQUFLLE9BQU8sS0FBSyxJQUFJLE1BQU0sS0FBSztRQUV6QyxTQUFTLE9BQU8sTUFBTTtzQkFDVTs7bUJBQXpCLE9BQU87O1FBRWQsS0FBSyxNQUFNLFNBQVMsUUFBUTtRQUM1QixNQUFNLFNBQVMsU0FBUSxRQUFPLE9BQU8sS0FBSyxLQUFHLElBQUcsRUFBRTtlQUVsRDs7O0lBRUosUUFBQyxzQkFBUyxNQUFLLE1BQUs7Ozs7UUFFaEIsS0FBSyxLQUFLLElBQUksR0FBRztRQUNqQixLQUFLLEtBQUssSUFBSSxHQUFHO1FBQ2pCLE1BQU0sR0FBRyxJQUFJLEdBQUcsTUFBTSxLQUFLLElBQUksS0FBSztRQUNwQyxNQUFNLEdBQUcsSUFBSSxHQUFHLE1BQU0sS0FBSyxJQUFJLEtBQUs7UUFFcEMsa0JBQVM7O29CQUFVLG9CQUF5QixVQUFUOztZQUVYLE1BQU0sS0FBSzs7WUFBbkMsS0FBSyxJQUFJLEtBQUssSUFBSTs7WUFDTSxNQUFNLEtBQUs7O1lBQW5DLEtBQUssSUFBSSxLQUFLLElBQUk7O1lBQ00sTUFBTSxLQUFLOztZQUFuQyxLQUFLLElBQUksS0FBSyxJQUFJOztZQUNNLE1BQU0sS0FBSzs7WUFBbkMsS0FBSyxJQUFJLEtBQUssSUFBSTs7UUFFbEIsS0FBSyxlQUFMLEtBQUssd0JBQUs7UUFDVixLQUFLLGVBQUwsS0FBSyx3QkFBSztjQUNVLEtBQUssZ0JBQVcsS0FBSzs7WUFBekMsS0FBSyxJQUFLOztjQUNVLEtBQUssZ0JBQVcsS0FBSzs7bUJBQXpDLEtBQUssSUFBSzs7OztJQUVkLFFBQUMsdUJBQVUsTUFBSzs7Ozs4QkFFQyxLQUFLOzs7WUFBZDtnQkFDVSxVQUFTOzt1QkFBakI7OzsrQkFFTyxLQUFLOzs7WUFBZDtnQkFDRyxRQUFRLEtBQUMsU0FBUyxNQUFNOzt1QkFDckI7OztlQUNWOzs7SUFFSixRQUFDLDBCQUFhLE9BQU0sS0FBSTs7OztjQUVYLE1BQU07Ozs7UUFFZixrQkFBUSxLQUFDLFVBQVUsTUFBTSwyQkFBTyxNQUFNO1FBQ3RDLFFBQVEsS0FBSyxNQUFNO1FBQ25CLE9BQVEsS0FBSyxLQUFLO1FBQ2xCLFNBQVMsS0FBSyxLQUFLLE1BQU0sTUFBTSxJQUFJLEtBQUssRUFBRSxJQUFJLEtBQUcsS0FBSyxFQUFFLEVBQUUsSUFBSSxLQUFHLEtBQUs7UUFDdEUsT0FBUSxLQUFDLFFBQVEsTUFBTTtRQUN2QixNQUFNLElBQUksS0FBSztRQUNmLE1BQU0sSUFBSSxLQUFLO2VBRWYsS0FBQyxZQUFZLEtBQUs7OztJQUV0QixRQUFDLHNCQUFTLE9BQU07Ozs7YUFFSCxLQUFLLFNBQVcsS0FBSzs7OztRQUU5Qiw0QkFBTyxLQUFDLFNBQVMsTUFBTSxRQUFRLDBCQUFPLEtBQUssdUNBQU0sTUFBTSxNQUFNO1FBQzdELE9BQU8sS0FBSyxLQUFLO1FBQ2pCLE9BQU8sS0FBQyxRQUFRLEtBQUssS0FBSyxPQUFPLE1BQU0sRUFBRSxPQUFPLEVBQUUsSUFBSSxLQUFHLEtBQUssSUFBRSxJQUFJLEdBQUcsRUFBRSxJQUFJLEtBQUcsS0FBSyxJQUFFLElBQUk7WUFFdEYsS0FBSyxNQUFLLEtBQUssS0FBTSxLQUFLLE1BQUssS0FBSzs7OztRQUV6QyxLQUFLLElBQUksS0FBSztRQUNkLEtBQUssSUFBSSxLQUFLO2VBQ1AsS0FBSztlQUNMLEtBQUs7UUFFWixLQUFDLFdBQVc7ZUFDWjs7O0lBRUosUUFBQyxzQkFBUyxPQUFNLEtBQUk7Ozs7c0JBRUw7Ozs7UUFFWCxRQUFRLE1BQU07UUFDZCxRQUFROzRCQUNNO2FBQUw7O1lBQUw7Z0JBQ2EsS0FBQyxNQUFNLEtBQUs7O2dCQUF6QixRQUFROzs7WUFFVCxRQUFROztvQkFDTCxNQUFNLElBQUksTUFBTSxLQUFLLE1BQU0sUUFBTTs7ZUFFdkMsT0FBTyxRQUFNLE1BQUksU0FBUzs7O0lBRTlCLFFBQUMsd0JBQVcsTUFBSzs7OztjQUVKOzs7O1lBRU8sS0FBQyxNQUFNLEtBQUs7O1lBQTVCLFFBQVE7OzhCQUVLLEtBQUs7OztZQUFkO2dCQUNHLE1BQU0sS0FBQyxVQUFVLE1BQU07O2dCQUN0QixRQUFROzs7ZUFFaEI7OztJQUVKLFFBQUMsc0JBQVM7Ozs7ZUFFTSxLQUFLLGtCQUFTLEtBQUs7O21CQUE3Qjs7dUJBRUUsc0JBQU0sS0FBSyw0QkFBUTs7O0lBRTNCLFFBQUMsb0JBQU8sTUFBSzs7OztRQUVULE9BQU8sS0FBSyxLQUFLO1FBQ2pCLElBQU8sSUFBSTtRQUNYLElBQU8sSUFBSTtlQUVULEtBQUssS0FBSyxLQUFNLElBQUksS0FBSyxJQUFFLEtBQUssS0FBTSxLQUFLLEtBQUssS0FBTSxJQUFJLEtBQUssSUFBRSxLQUFLOzs7SUFFNUUsUUFBQyx3QkFBWSxNQUFLOzs7O1FBRWQsUUFBUSxLQUFLO2dCQUVaLEtBQUssTUFBTSxjQUFLOzttQkFBUyxLQUFLO1dBQU0sS0FBSyxJQUFJLE1BQU0sS0FBQyxhQUFhLE1BQU0sR0FBRyxRQUFRLE1BQU0sY0FBSzs7bUJBQVM7Ozs7SUFFM0csUUFBQywyQkFBZSxRQUFPOzs7O1FBRW5CO3FCQUV3QixJQUFJLFNBQVMsT0FBTyxJQUFJLFNBQVM7OztZQUFwRDtZQUFLO1lBRU4sSUFBSTttQkFFRSxJQUFJLE9BQU87O2dCQUViLFFBQVEsT0FBTyxHQUFHO2dCQUNsQixRQUFRO3VCQUVGLElBQUUsUUFBUSxPQUFPLFVBQVcsT0FBTyxJQUFFLE9BQU8sYUFBWTs7b0JBQzFELFNBQVM7OytCQUU0Qzs7b0JBQXpELE1BQU0sTUFBTSxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sS0FBSyxNQUFNLEVBQUU7O2dCQUV4QyxLQUFLOzs7ZUFFYjs7O0lBRUosUUFBQyxxQkFBUTs7OztjQUVJOzs7O1FBRVQ7UUFDQSxPQUFPLFFBQVEsS0FBSzthQUVoQixJQUFLLE9BQUksS0FBSzs7WUFDZDtpQkFDSSxJQUFLLE9BQUksS0FBSzs7Z0JBQ2QsSUFBSSxNQUFNLEtBQUssSUFBSSxHQUFHLEtBQUssR0FBRzs7WUFDbEMsS0FBSyxLQUFLOztRQUNkLEtBQUMsVUFBVSxRQUFRO2VBRW5COzs7SUFFSixRQUFDLHdCQUFXLE1BQUssTUFBSzs7OztjQUVUOzs7O2NBRXlCLEtBQUs7O1lBQXZDLEtBQUMsVUFBVSxLQUFLLEtBQUs7OzhCQUVSLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxVQUFVLE1BQU0sS0FBSzs7OztJQUU5QixRQUFDLHdCQUFXLE1BQUssTUFBSzs7OztjQUVULEtBQUsscUJBQVksS0FBSzs7OztRQUUvQixTQUFTLEtBQUMsY0FBYztRQUV4QixVQUFVO3VCQUVELEtBQUs7O1lBQ1YsVUFBVSxLQUFLLFFBQVEsS0FBSyxLQUFLOzthQUVqQyxJQUFLLE9BQUksS0FBSyxRQUFROztZQUV0QixNQUFRLEtBQUssUUFBUTtpQkFFVCxrQkFBYyxLQUFLLElBQUksSUFBSTs7Z0JBQXZDOztZQUVBLFFBQVEsTUFBTSxpQkFBSyxrQkFBQSxRQUFTLHNDQUFLO2lCQUU3QixJQUFLLFFBQUssSUFBSSxLQUFLLElBQUk7O2dCQUV2QixJQUFJLElBQUksS0FBSztnQkFDYixJQUFJLElBQUk7b0JBRUksSUFBSSxLQUFLLElBQUksS0FBSyxLQUFLLEtBQUssVUFBVSxLQUFLLEtBQUssR0FBRzs7b0JBQS9EOztnQkFFQSxPQUFPLEtBQUssR0FBRztnQkFDZixrQkFBTyxVQUFVLEtBQUs7K0JBRWMsYUFBZ0IsS0FBSzs7b0JBQXpELEtBQUssa0JBQU8sTUFBTSx5QkFBSzs7K0JBRUksS0FBSyxRQUFXLEtBQUs7O29CQUFoRCxLQUFLLEtBQUssS0FBSzs7K0JBQ1ksS0FBSyxRQUFXLEtBQUs7O29CQUFoRCxLQUFLLEtBQUssS0FBSzs7Ozs7O0lBRTNCLFFBQUMsNEJBQWU7Ozs7UUFFWjs4QkFFYSxLQUFLOzs7WUFBZDtrQkFFZ0IsTUFBTTs7Z0JBQXRCOztZQUVBLFdBQVcsTUFBTTtnQkFDb0IsVUFBWjs7Z0JBQXpCLFlBQVk7O21DQUVELE1BQU07OztnQkFBYjtxQkFDSSxJQUFLLElBQUksUUFBSyxJQUFJOztvQkFFbEIsU0FBVyxLQUFLLElBQUk7b0JBQ3BCLFFBQVEsT0FBTzswQkFFUjs7d0JBQ0g7d0JBQ0EsT0FBTyxPQUFPOzt5Q0FFSDs7O3dCQUFYO3dCQUNBLE1BQU0sV0FBVzs7Ozs7ZUFFakM7OztXQW52QlA7OztlQXF2Qk0ifQ==
