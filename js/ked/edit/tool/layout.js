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
        var editor, key, out, type, value

        out = {}
        type = nodeinfo.typeOfNode(node)
        editor = nodeinfo.nodePaints(node) === 'editor'
        for (key in node)
        {
            value = node[key]
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','editor','view','s','lines']))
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
            if (editor && key === type)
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
        var box, dx, dy, maxRel, newEnd, newRel, oldEnd, oldRel, rect, value, _299_44_, _299_55_

        box = ((_299_55_=((_299_44_=this.parentOf(state.rectree,node)) != null ? _299_44_.rect.abs : undefined)) != null ? _299_55_ : state.cells.zwh())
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
        var before, box, dh, dw, key, rect, roomH, roomW, step, val, value, _363_44_, _363_55_

        box = ((_363_55_=((_363_44_=this.parentOf(state.rectree,node)) != null ? _363_44_.rect.abs : undefined)) != null ? _363_55_ : state.cells.zwh())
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
        var index, node, _458_33_

        node = rectree
        var list = _k_.list(path)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            node = (node != null ? (_458_33_=node.children) != null ? _458_33_[index] : undefined : undefined)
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
        var _485_24_

        parent.children = ((_485_24_=parent.children) != null ? _485_24_ : [])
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
        var cells, db, dr, dx, dy, _542_15_, _543_15_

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
        node.x = ((_542_15_=node.x) != null ? _542_15_ : dx)
        node.y = ((_543_15_=node.y) != null ? _543_15_ : dy)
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
        var child, found, _549_35_, _552_35_

        var list = ((_549_35_=node.children) != null ? _549_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (child === target)
            {
                return node
            }
        }
        var list1 = ((_552_35_=node.children) != null ? _552_35_ : [])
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
        var child, lines, node, rect, size, _561_38_

        if (!(state.rectree != null))
        {
            return
        }
        node = ((_561_38_=this.nodeAtPos(state,pos)) != null ? _561_38_ : state.rectree)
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
        var box, rect, size, _575_44_, _575_55_

        if (!node.fit || !(node.editor != null))
        {
            return
        }
        box = ((_575_55_=((_575_44_=this.parentOf(state.rectree,node)) != null ? _575_44_.rect.abs : undefined)) != null ? _575_55_ : state.cells.zwh())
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
        var child, found, hit, _609_35_

        if (!(node != null))
        {
            return
        }
        if (this.holds(node,pos))
        {
            found = node
        }
        var list = ((_609_35_=node.children) != null ? _609_35_ : [])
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
        var child, _673_35_

        if (!(node != null))
        {
            return
        }
        if (nodeinfo.nodePaints(node) !== 'none')
        {
            this.paintNode(node,grid,rows)
        }
        var list = ((_673_35_=node.children) != null ? _673_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.paintTree(child,grid,rows)
        }
    }

    layout["paintNode"] = function (node, grid, rows)
    {
        var cell, chars, gone, i, j, masked, rng, strings, x, y, _693_43_, _703_43_, _705_37_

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
            chars = Array.from(((_693_43_=(strings != null ? strings[i] : undefined)) != null ? _693_43_ : ''))
            for (j = 0; j < (rng[2] - rng[0]); j++)
            {
                x = rng[0] + j
                y = rng[1]
                if (x < 0 || y < 0 || y >= grid.length || x >= grid[y].length)
                {
                    continue
                }
                cell = grid[y][x]
                gone = ((_703_43_=masked[`${x},${y}`]) != null ? _703_43_ : {})
                if (!_k_.empty(strings) && !gone.char)
                {
                    cell.char = ((_705_37_=chars[j]) != null ? _705_37_ : ' ')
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
        var channel, channels, child, entry, key, masked, rng, x, _714_35_, _721_37_

        masked = {}
        var list = ((_714_35_=node.children) != null ? _714_35_ : [])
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
            var list1 = ((_721_37_=child.regions) != null ? _721_37_ : [])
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
