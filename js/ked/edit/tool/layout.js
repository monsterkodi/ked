var _k_ = {assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var layout

import kxk from "../../../kxk.js"
let noon = kxk.noon
let kseg = kxk.kseg

import belt from "./belt.js"
import sue from "./sue.js"
import nodeinfo from "./nodeinfo.js"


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

        scale = nodeinfo.scaleOfNode(node)
        if (nodeinfo.nodeHeight(node) === 1)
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
        if (nodeinfo.nodeFlows(node))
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
        var child, _200_44_

        this.absolutize(state)
        delete state.rectree.title
        var list = ((_200_44_=state.rectree.children) != null ? _200_44_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.titleIn(child,0)
        }
        return state.rectree
    }

    layout["titleIn"] = function (node, depth)
    {
        var child, _211_35_

        if (!(node != null))
        {
            return
        }
        node.title = _k_.lpad(depth + 2) + nodeinfo.roleOfNode(node)
        var list = ((_211_35_=node.children) != null ? _211_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.titleIn(child,depth + 2)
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
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','editor','view']))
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
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','editor','view','s']))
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
        }
        return out
    }

    layout["linesOf"] = function (node)
    {
        var text

        text = (node != null ? node.text : undefined)
        if (_k_.isArr(text))
        {
            return text
        }
        if ((text != null))
        {
            return String(text).split('\n')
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

        scale = nodeinfo.scaleOfNode(node)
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
        var box, dx, dy, maxRel, newEnd, newRel, oldEnd, oldRel, rect, value, _297_44_, _297_55_

        box = ((_297_55_=((_297_44_=this.parentOf(state.rectree,node)) != null ? _297_44_.rect.abs : undefined)) != null ? _297_55_ : state.cells.zwh())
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
        var before, box, dh, dw, key, rect, roomH, roomW, step, val, value, _361_44_, _361_55_

        box = ((_361_55_=((_361_44_=this.parentOf(state.rectree,node)) != null ? _361_44_.rect.abs : undefined)) != null ? _361_55_ : state.cells.zwh())
        rect = node.rect.abs
        step = nodeinfo.scaleOfNode(node)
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
        var index, node, _456_33_

        node = rectree
        var list = _k_.list(path)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            node = (node != null ? (_456_33_=node.children) != null ? _456_33_[index] : undefined : undefined)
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
            if (!(_k_.in(key,['x','y','w','h','r','b','lines','scale','flows','blocks','type','value','max','children'])) && !nodeinfo.isNodeType(key))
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
        var _483_24_

        parent.children = ((_483_24_=parent.children) != null ? _483_24_ : [])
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
        var cells, db, dr, dx, dy, _540_15_, _541_15_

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
        node.x = ((_540_15_=node.x) != null ? _540_15_ : dx)
        node.y = ((_541_15_=node.y) != null ? _541_15_ : dy)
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
        var child, found, _547_35_, _550_35_

        var list = ((_547_35_=node.children) != null ? _547_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (child === target)
            {
                return node
            }
        }
        var list1 = ((_550_35_=node.children) != null ? _550_35_ : [])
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
        var child, lines, node, rect, size, _559_38_

        if (!(state.rectree != null))
        {
            return
        }
        node = ((_559_38_=this.nodeAtPos(state,pos)) != null ? _559_38_ : state.rectree)
        lines = text.split('\n')
        rect = node.rect.abs
        child = {syntax:'md',text:lines,fit:true,x:pos[0] - rect.x,y:pos[1] - rect.y}
        size = this.fitSize(child,lines)
        child.w = size.w
        child.h = size.h
        return this.appendChild(node,child)
    }

    layout["fitNode"] = function (state, node)
    {
        var box, rect, size, _573_44_, _573_55_

        if (!node.fit || !(node.editor != null))
        {
            return
        }
        box = ((_573_55_=((_573_44_=this.parentOf(state.rectree,node)) != null ? _573_44_.rect.abs : undefined)) != null ? _573_55_ : state.cells.zwh())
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
        var child, found, hit, _607_35_

        if (!(node != null))
        {
            return
        }
        if (this.holds(node,pos))
        {
            found = node
        }
        var list = ((_607_35_=node.children) != null ? _607_35_ : [])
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
        var child, _671_35_

        if (!(node != null))
        {
            return
        }
        if (nodeinfo.nodePaints(node) !== 'none')
        {
            this.paintNode(node,grid,rows)
        }
        var list = ((_671_35_=node.children) != null ? _671_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.paintTree(child,grid,rows)
        }
    }

    layout["paintNode"] = function (node, grid, rows)
    {
        var cell, chars, gone, i, j, masked, rng, strings, x, y, _691_43_, _701_43_, _703_37_

        if (!(node.regions != null) || nodeinfo.nodePaints(node) === 'editor')
        {
            return
        }
        masked = this.channelMaskOf(node)
        strings = null
        if (nodeinfo.nodePaints(node) === 'chars' && !_k_.empty(nodeinfo.argOfNode(node)))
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
            chars = Array.from(((_691_43_=(strings != null ? strings[i] : undefined)) != null ? _691_43_ : ''))
            for (j = 0; j < (rng[2] - rng[0]); j++)
            {
                x = rng[0] + j
                y = rng[1]
                if (x < 0 || y < 0 || y >= grid.length || x >= grid[y].length)
                {
                    continue
                }
                cell = grid[y][x]
                gone = ((_701_43_=masked[`${x},${y}`]) != null ? _701_43_ : {})
                if (!_k_.empty(strings) && !gone.char)
                {
                    cell.char = ((_703_37_=chars[j]) != null ? _703_37_ : ' ')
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
        var channel, channels, child, entry, key, masked, rng, x, _712_35_, _719_37_

        masked = {}
        var list = ((_712_35_=node.children) != null ? _712_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (nodeinfo.nodePaints(child) !== 'none')
            {
                continue
            }
            channels = nodeinfo.argOfNode(child)
            if (_k_.isStr(channels))
            {
                channels = [channels]
            }
            var list1 = ((_719_37_=child.regions) != null ? _719_37_ : [])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvbGF5b3V0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU87SUFBSzs7T0FDTCxXQUFBO09BQUssVUFBQTtPQUFJLGVBQUE7OztBQUU1QixVQUFEOzs7OztJQWdCSSxRQUFDLHlCQUFZOztRQUVULEtBQUMsTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNO2VBRS9CLE1BQU07OztJQUVWLFFBQUMsd0JBQVc7O2NBRUUsTUFBTTs7OztRQUVoQixLQUFDLFdBQVc7UUFFWixLQUFDLFdBQVcsTUFBTSxTQUFTLEtBQUMsV0FBVyxNQUFNO2VBRTdDLE1BQU07OztJQUVWLFFBQUMsb0JBQU8sS0FBSTs7OztjQUVNOzttQkFBWjs7b0dBRXNDLEtBQUssZUFBTyxLQUFLLGlCQUFqQixLQUFLLGVBQU8sS0FBSztvR0FDakIsS0FBSyxlQUFPLEtBQUssaUJBQWpCLEtBQUssZUFBTyxLQUFLO1FBRXpELGNBQVUsRUFBRSxJQUFJLEdBQUcsS0FBQyxPQUFPLElBQUksRUFBRSxLQUFLO1FBQ3RDLGNBQVUsRUFBRSxJQUFJLEdBQUcsS0FBQyxPQUFPLElBQUksRUFBRSxLQUFLO1FBRXRDLGNBQVUsR0FBRyxJQUFJLElBQUUsSUFBSSxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztRQUN4RCxjQUFVLEdBQUcsSUFBSSxJQUFFLElBQUksS0FBQyxPQUFPLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7UUFDeEQsSUFBSSxLQUFDLFlBQVksS0FBSyxFQUFFLElBQUksSUFBRTtRQUU5QixLQUFLLFFBQVEsS0FBSyxFQUFFLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7YUFFL0QsS0FBSzs7WUFDSixTQUFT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
