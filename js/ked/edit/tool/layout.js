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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvbGF5b3V0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU87SUFBSzs7T0FDTCxXQUFBO09BQUssVUFBQTtPQUFJLGVBQUE7OztBQUU1QixVQUFEOzs7OztJQWdCSSxRQUFDLHlCQUFZOztRQUVULEtBQUMsTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNO2VBRS9CLE1BQU07OztJQUVWLFFBQUMsd0JBQVc7O2NBRUMsTUFBTTs7OztRQUVmLEtBQUMsV0FBVztRQUVaLEtBQUMsV0FBVyxNQUFNLFNBQVMsS0FBQyxXQUFXLE1BQU07ZUFFN0MsTUFBTTs7O0lBRVYsUUFBQyxvQkFBTyxLQUFJOzs7O2NBRU07O21CQUFaOztvR0FFc0MsS0FBSyxlQUFPLEtBQUssaUJBQWpCLEtBQUssZUFBTyxLQUFLO29HQUNqQixLQUFLLGVBQU8sS0FBSyxpQkFBakIsS0FBSyxlQUFPLEtBQUs7UUFFekQsY0FBVSxFQUFFLElBQUksR0FBRyxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUs7UUFDdEMsY0FBVSxFQUFFLElBQUksR0FBRyxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUs7UUFFdEMsY0FBVSxHQUFHLElBQUksSUFBRSxJQUFJLEtBQUMsT0FBTyxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO1FBQ3hELGNBQVUsR0FBRyxJQUFJLElBQUUsSUFBSSxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztRQUN4RCxJQUFJLEtBQUMsWUFBWSxLQUFLLEVBQUUsSUFBSSxJQUFFO1FBRTlCLEtBQUssUUFBUSxLQUFLLEVBQUUsSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTthQUUvRCxLQUFLOztZQUNKLFNBQVMsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksSUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO2dDQUN0QixLQUFLOzs7Z0JBQWQ7Z0JBQ0EsS0FBQyxNQUFNLE1BQU07OztlQUVyQjs7O0lBRUosUUFBQywwQkFBYSxNQUFLLEdBQUU7Ozs7UUFFakIsUUFBUSxTQUFTLFlBQVk7WUFFUixTQUFTLFdBQVcsVUFBUzs7MkJBQTVDLE1BQU07O1lBQ0wsU0FBUzs7bUJBQWQ7O2FBRWlCLEtBQUs7O1lBQXhCLFlBQVEsTUFBTTs7UUFDZCxZQUFRLEVBQUU7ZUFDVixJQUFJLElBQUk7OztJQUVaLFFBQUMsMEJBQWE7Ozs7UUFFVixJQUFJLG9DQUFvQyxLQUFLLFFBQU8sZUFBQSxPQUFPO2NBRWxEOzs7O3NCQUNFLEVBQUUsaUJBQWEsRUFBRTs7OztRQUU1QixrQkFBYyxFQUFFLGdCQUFTLEVBQUUsZ0JBQVUsRUFBRSxNQUFNO1lBRTFDLEVBQUUsR0FBRyxTQUFTOztvQkFDVixFQUFFLEVBQUUsR0FBRyxNQUFNOztRQUVwQixxQkFBYyxFQUFFLGdCQUFVLEVBQUUsTUFBTTtnQkFFakMsRUFBRSxRQUFNLE1BQU0sTUFBTTs7O0lBRXpCLFFBQUMseUJBQVk7Ozs7ZUFFRyxlQUFBLEtBQU07O21CQUFoQjs7UUFFRixnQkFBWSxxQkFBTSxLQUFLLDJCQUFRO1lBRVgsU0FBUzs7bUJBQTNCLE9BQU8sS0FBSzs7WUFFc0IsVUFBVixLQUFLLE1BQWEsS0FBSyxFQUFFLFNBQVM7O3NCQUF2RCxLQUFLLEtBQUs7OzBCQUVSLHNCQUFZLEtBQUssS0FBSyxXQUFXOzs7SUFFNUMsUUFBQyxxQkFBUSxRQUFPOztlQUFTLEtBQUMsS0FBSyxLQUFDLE1BQU0sT0FBTzs7O0lBRTdDLFFBQUMsb0JBQU8sUUFBTzs7d0JBRU07O21CQUFmOztZQUVVLFVBQVQ7O2dCQUNnQyxNQUFNLFNBQVM7O3VCQUE1QyxrQkFBYSxTQUFTOzs0QkFDbEI7O2VBRVY7OztJQUVKLFFBQUMsbUJBQU07O2VBQUssS0FBSyxNQUFNLElBQUk7OztJQUUzQixRQUFDLHFCQUFRLE9BQU0sT0FBTSxHQUFFOzs7O1FBRW5CLE9BQU8sS0FBQyxNQUFNLE1BQU07dUJBRW1DOzttQkFBckQsS0FBQyxLQUFLLE9BQU8sS0FBQyxNQUFNLE1BQU0sTUFBTSxLQUFDLEtBQUs7O3VCQUVnQjs7bUJBQXRELEtBQUMsS0FBSyxRQUFRLEtBQUMsTUFBTSxNQUFNLE1BQU0sS0FBQyxLQUFLOztlQUV6QyxRQUFRLEtBQUMsS0FBSzs7O0lBRWxCLFFBQUMseUJBQVk7Ozs7UUFFVDtZQUVtQixLQUFLLFVBQVcsS0FBSyxLQUFLLElBQUksSUFBSSxLQUFNLEtBQUssS0FBSyxJQUFJLElBQUk7O1lBQTdFLE1BQU0sS0FBSzs7OEJBRUUsS0FBSzs7O1lBQWQ7aUNBQ2EsS0FBQyxXQUFXOzs7Z0JBQXJCO2dCQUNBLE1BQU0sS0FBSzs7O2VBRW5COzs7SUFFSixRQUFDLHlCQUFZLE1BQUssVUFBUzs7OztRQUV2QixLQUFLLFVBQVUsS0FBQyxZQUFZO1lBRXpCLFNBQVMsVUFBVTs7Z0NBQ0g7OztnQkFBWDtvQkFDWSxZQUFXOztvQkFBdkI7OzJCQUNZLFFBQVc7O29CQUF2Qjs7Z0JBQ0EsS0FBSyxVQUFVLEtBQUMsTUFBTSxLQUFLLFFBQVE7OzsrQkFFOUIsS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFdBQVcsTUFBTSxTQUFTLFVBQVUsUUFBUTs7OztJQUVyRCxRQUFDLDBCQUFhOzs7O1FBRVYsT0FBTyxLQUFLLEtBQUs7UUFFakIsTUFBTSxLQUFLO1FBQ1gsTUFBTSxLQUFLLElBQUksS0FBSztRQUVwQjthQUNJLElBQUssU0FBTTs7WUFDWCxJQUFJLE1BQU0sS0FBSyxFQUFFLEVBQUUsS0FBSyxJQUFFLEtBQUs7O2VBQ25DOzs7SUFFSixRQUFDLG9CQUFPLFdBQVU7Ozs7UUFFZCxPQUFPLFFBQVEsS0FBSztRQUVwQixNQUFNLEtBQUs7UUFDWCxNQUFNLEtBQUssSUFBSSxLQUFLO1FBQ3BCLE1BQU0sS0FBSztRQUNYLE1BQU0sS0FBSyxJQUFJLEtBQUs7UUFFcEI7NEJBRVc7OztZQUFQO1lBRUEsS0FBSyxJQUFJO1lBQ1QsSUFBSyxJQUFJO1lBQ1QsS0FBSyxJQUFJO2dCQUVOLElBQUksT0FBTyxLQUFLLE9BQU8sT0FBTyxNQUFNLE9BQU87O2dCQUMxQyxJQUFJLEtBQUs7Z0JBQ1Q7O2dCQUVtQixLQUFLOztnQkFBNUIsSUFBSSxNQUFNLEdBQUcsRUFBRTs7Z0JBQ1EsTUFBTTs7Z0JBQTdCLElBQUksTUFBTSxJQUFJLEVBQUU7OztlQUVwQjs7O0lBRUosUUFBQyxxQkFBUTs7OztjQUVTOzttQkFBWjs7YUFFRSxPQUFPOztnQkFDZ0IsUUFBTzs7d0JBQTNCLFVBQVU7OztlQUVqQjs7O0lBRUosUUFBQyxzQkFBUzs7OztRQUVOLEtBQUMsV0FBVztlQUVMLE1BQU0sUUFBUTs4QkFFUixNQUFNLFFBQVE7OztZQUF2QjtZQUNBLEtBQUMsUUFBUSxNQUFNOztlQUVuQixNQUFNOzs7SUFFVixRQUFDLHNCQUFTLE1BQUs7Ozs7Y0FFRjs7OztRQUVULEtBQUssaUJBQWEsUUFBTSxLQUFLLFNBQVMsV0FBVzs4QkFFcEMsS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFFBQVEsTUFBTSxRQUFNOzs7O0lBRTdCLFFBQUMsdUJBQVU7O2NBRUs7O21CQUFWOztlQUVGLEtBQUssVUFBVSxLQUFDLFNBQVM7OztJQUU3QixRQUFDLHdCQUFXOzs7O1FBRVI7YUFFSSxPQUFhOztZQUFULFFBQVM7dUJBQ0QsS0FBUSxPQUFPLFFBQVEsUUFBUSxVQUFVLFdBQVcsT0FBTyxPQUFPLFNBQVM7O2dCQUF2Rjs7Z0JBQ0csUUFBTzs7Z0JBQ04sSUFBSSxXQUFXLE1BQU0sZUFBSzs7MkJBQVUsS0FBQyxVQUFVOzs7OztnQkFFL0MsSUFBSSxPQUFPOzs7YUFFaEIsS0FBSzs7WUFDSixJQUFJLElBQUksS0FBSyxPQUFPLE1BQU07O2VBRTlCOzs7SUFFSixRQUFDLHVCQUFVOzs7O1FBRVA7UUFDQSxPQUFTLFNBQVMsV0FBVztRQUM3QixTQUFTLFNBQVMsV0FBVyxVQUFTO2FBRWxDLE9BQWE7O1lBQVQsUUFBUzt1QkFDRCxLQUFRLE9BQU8sUUFBUSxRQUFRLFVBQVUsV0FBVyxPQUFPLE9BQU8sU0FBUyxPQUFPLElBQUk7O2dCQUFsRzs7Z0JBQ0csUUFBTzs7Z0JBQ04sSUFBSSxXQUFXLE1BQU0sZUFBSzs7MkJBQVUsS0FBQyxTQUFTOzs7OztnQkFFOUMsSUFBSSxPQUFPOztnQkFDZSxVQUFXLFFBQU87O2dCQUFoRCxJQUFJLFFBQVEsS0FBQyxRQUFROzs7ZUFFekI7OztJQUVKLFFBQUMsc0JBQVM7O2NBRUgsZUFBQSxLQUFNOzttQkFDSCxLQUFLLE9BQU8sTUFBTSxFQUFFLE1BQU0sY0FBSzs7dUJBQU0sS0FBSyxJQUFJOzs7Ozs7SUFHeEQsUUFBQyxxQkFBUTs7ZUFBUSxLQUFDLFFBQVEsTUFBTSxLQUFLOzs7SUFFckMsUUFBQyxzQkFBUyxNQUFLLE9BQU07Ozs7UUFFakIsUUFBUSxTQUFTLFlBQVk7UUFDN0IsT0FBUTs0QkFDSTs7O1lBQVI7WUFDQSxlQUFXLEtBQUssS0FBSyxNQUFNOztRQUUvQixLQUFLLE9BQUssS0FBSztRQUNmLFlBQVEsRUFBRSxNQUFNLFVBQVU7WUFFdkI7O1lBQ0MsWUFBUSxFQUFFLEtBQUs7WUFDZixZQUFRLEVBQUUsS0FBSztZQUNmLElBQUksSUFBSSxJQUFJO1lBQ1osSUFBSSxJQUFJLElBQUk7O2dCQUVmLFVBQU0sRUFBRSxPQUFPLFVBQU0sRUFBRTs7O0lBRTVCLFFBQUMsdUJBQVU7Ozs7UUFFUDthQUVJLE9BQWE7O1lBQVQsUUFBUztnQkFDVixRQUFPOztnQkFDTixJQUFJO29DQUNTOzs7b0JBQVQ7b0JBQ0EsSUFBSSxTQUFTLEtBQUssS0FBQyxTQUFTOzs7OztnQkFFaEMsSUFBSSxPQUFPOzs7ZUFFbkI7OztJQUVKLFFBQUMsd0JBQVcsT0FBTTs7UUFFZCxLQUFDLFdBQVc7ZUFDWixLQUFDLFVBQVUsTUFBTSxRQUFROzs7SUFFN0IsUUFBQyx1QkFBVSxPQUFNLE1BQUs7Ozs7UUFFbEIsNEJBQU8sS0FBQyxTQUFTLE1BQU0sUUFBUSwwQkFBTyxLQUFLLHVDQUFNLE1BQU0sTUFBTTtRQUM3RCxPQUFPLEtBQUssS0FBSztnQkFFVjs7aUJBQ0g7Z0JBQVUsS0FBSzs7aUJBQ2Y7Z0JBQVUsS0FBTTs7aUJBQ2hCO2dCQUFVLEtBQUs7O2lCQUNmO2dCQUFVLEtBQU07Ozs7WUFFakIsUUFBUSxLQUFLLGVBQU0sS0FBSzs7WUFFdkIsaUJBQWEsR0FBRyxJQUFJLElBQUksS0FBSztpQkFFMUIsS0FBSzs7Z0JBQ0osUUFBUSxLQUFDLFVBQVUsS0FBSyxHQUFHLEtBQUssSUFBSSxJQUFJLEdBQUcsR0FBRyxFQUFFO3FCQUM3Qzs7b0JBQVMsS0FBSyxJQUFJOzs7OztnQkFFckIsU0FBUyxLQUFLLElBQUksSUFBSTtnQkFDdEIsU0FBUyxTQUFTO3FCQUVmLEtBQUs7O29CQUNKLFFBQVEsS0FBQyxVQUFVLEtBQUssRUFBRSxPQUFPLEdBQUcsRUFBRTt5QkFDbkM7O3dCQUNDLFNBQVMsS0FBQyxPQUFPLElBQUksRUFBRTt3QkFDdkIsS0FBSyxJQUFJO3dCQUNULEtBQUssSUFBSSxVQUFVLFNBQVM7Ozs7O29CQUVoQyxRQUFRLEtBQUMsVUFBVSxLQUFLLEVBQUUsUUFBUSxHQUFHLEVBQUU7eUJBQ3BDOzt3QkFDQyxTQUFTLEtBQUMsT0FBTyxJQUFJLEVBQUU7d0JBQ3ZCLEtBQUssSUFBSTt3QkFDVCxLQUFLLElBQUksU0FBUzs7Ozs7WUFFL0IsUUFBUSxLQUFLLGVBQU0sS0FBSzs7WUFFdkIsaUJBQWEsR0FBRyxJQUFJLElBQUksS0FBSztpQkFFMUIsS0FBSzs7Z0JBQ0osUUFBUSxLQUFDLFVBQVUsS0FBSyxHQUFHLEtBQUssSUFBSSxJQUFJLEdBQUcsR0FBRyxFQUFFO3FCQUM3Qzs7b0JBQVMsS0FBSyxJQUFJOzs7OztnQkFFckIsU0FBUyxLQUFLLElBQUksSUFBSTtnQkFDdEIsU0FBUyxTQUFTO3FCQUVmLEtBQUs7O29CQUNKLFFBQVEsS0FBQyxVQUFVLEtBQUssRUFBRSxPQUFPLEdBQUcsRUFBRTt5QkFDbkM7O3dCQUNDLFNBQVMsS0FBQyxPQUFPLElBQUksRUFBRTt3QkFDdkIsS0FBSyxJQUFJO3dCQUNULEtBQUssSUFBSSxVQUFVLFNBQVM7Ozs7O29CQUVoQyxRQUFRLEtBQUMsVUFBVSxLQUFLLEVBQUUsUUFBUSxHQUFHLEVBQUU7eUJBQ3BDOzt3QkFDQyxTQUFTLEtBQUMsT0FBTyxJQUFJLEVBQUU7d0JBQ3ZCLEtBQUssSUFBSTt3QkFDVCxLQUFLLElBQUksU0FBUzs7Ozs7dUJBRXpCOztZQUVMLEtBQUMsV0FBVzttQkFDVjs7OztJQUVWLFFBQUMseUJBQVksT0FBTSxNQUFLOzs7O1FBRXBCLDRCQUFPLEtBQUMsU0FBUyxNQUFNLFFBQVEsMEJBQU8sS0FBSyx1Q0FBTSxNQUFNLE1BQU07UUFDN0QsT0FBTyxLQUFLLEtBQUs7UUFDakIsT0FBTyxTQUFTLFlBQVk7UUFDNUIsUUFBUSxJQUFJLEtBQUssS0FBSyxJQUFJLElBQUk7UUFDOUIsUUFBUSxJQUFJLEtBQUssS0FBSyxJQUFJLElBQUk7Z0JBRXZCOztpQkFDSDtnQkFBYyxNQUFNOztpQkFDcEI7Z0JBQWMsS0FBTTs7aUJBQ3BCO2dCQUFjLE1BQU07O2lCQUNwQjtnQkFBYyxLQUFNOzs7O1FBRXhCLFVBQVUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLO1lBRXpDOztpQkFFSSxLQUFLOztnQkFDSixRQUFRLEtBQUMsVUFBVSxLQUFLLEtBQUssRUFBRSxHQUFHLEtBQUs7cUJBQ3BDOztvQkFBUyxLQUFLLElBQUk7Ozs7O2dCQUVyQixRQUFRLEtBQUMsVUFBVSxLQUFLLEVBQUUsUUFBTSxLQUFLLEdBQUcsR0FBRyxFQUFFLFFBQU07cUJBQ2hEOztvQkFBUyxLQUFLLElBQUk7Ozs7WUFFMUI7O2lCQUVJLEtBQUs7O2dCQUNKLFFBQVEsS0FBQyxVQUFVLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxLQUFLO3FCQUN0Qzs7b0JBQVMsS0FBSyxJQUFJOzs7OztnQkFFckIsUUFBUSxLQUFDLFVBQVUsS0FBSyxFQUFFLFFBQU0sS0FBSyxHQUFHLEdBQUcsRUFBRSxRQUFNO3FCQUNoRDs7b0JBQVMsS0FBSyxJQUFJOzs7O3dCQUVkOzs7O1FBRWYsS0FBQyxXQUFXO1lBRVQsS0FBSyxLQUFLLElBQUksSUFBSSxRQUFRLEtBQUssS0FBSyxJQUFJLElBQUk7O2lCQUV2QyxPQUFXOztnQkFBUCxNQUFPO2tCQUNSLGVBQU8sS0FBSyxPQUFPLGFBQWdCLEtBQUs7O1lBRS9DLEtBQUMsV0FBVzs7O2VBR1QsS0FBSztlQUNaOzs7SUFFSixRQUFDLHdCQUFXLE1BQUssS0FBSSxLQUFJLE1BQUs7Ozs7WUFFMEIsVUFBVixLQUFLLE1BQWEsS0FBSyxFQUFFLFNBQVM7O21CQUExRSxLQUFDLFVBQVUsS0FBSyxFQUFFLElBQUksSUFBSSxLQUFLOztRQUVqQyxLQUFJLE1BQU0sZ0JBQVcsTUFBTSxRQUFRLEtBQUssa0JBQWEsTUFBTSxRQUFRLEtBQUs7UUFDeEUsY0FBVSxlQUFVLE9BQU8sUUFBTSxLQUFLO1lBRS9CLE1BQUssT0FBUSxlQUFTLEtBQUs7O21CQUFoQzs7OztJQUVOLFFBQUMsd0JBQVcsT0FBTSxLQUFJLEtBQUksTUFBSzs7OztZQUVmLFVBQVQsVUFBaUIsTUFBTSxTQUFTOztZQUMvQixlQUFVLFdBQVUsTUFBTSxJQUFJLElBQUk7aUJBQ25CLEtBQUssT0FBQSxPQUFPOzswQkFBdEI7Ozs7O1lBRUwsZ0JBQVksS0FBSyxLQUFLLE1BQUk7Z0JBQ2pCLFFBQU87O3VCQUFkOzs7OztJQUVWLFFBQUMseUJBQVksU0FBUTs7OztRQUVqQixTQUFTLEtBQUMsU0FBUyxRQUFRO2NBRWxCOzs7O1FBRVQsT0FBTyxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsTUFBTTtzQkFDckIsT0FBTzs7bUJBQWhDLE9BQU87O2VBRWQ7OztJQUVKLFFBQUMscUJBQVEsU0FBUTs7OztZQUVMLFNBQVE7Ozs7UUFFaEIsU0FBUyxLQUFDLFNBQVMsUUFBUTtjQUVsQjs7OztRQUVULE9BQU8sS0FBQyxPQUFPLFFBQVE7Y0FFZDs7OztlQUVULEtBQUssUUFBUSxPQUFPLFNBQVMsUUFBUTs7O0lBRXpDLFFBQUMseUJBQVksU0FBUTs7OztRQUVqQixPQUFPOzRCQUVNOzs7WUFBVDtZQUNBLFFBQU8seUJBQUEsS0FBTSw2QkFBVTs7ZUFFM0I7OztJQUVKLFFBQUMsdUJBQVU7Ozs7UUFFUCxRQUFRLEtBQUMsU0FBUztlQUNYLE1BQU07ZUFDYjs7O0lBRUosUUFBQyx5QkFBWTs7OztjQUVNLGlCQUFpQixVQUFSLFNBQWUsT0FBTyxVQUFTOzttQkFBckQ7O3NCQUNlOzttQkFBZjs7YUFFRSxPQUFhOztZQUFULFFBQVM7eUJBQ0YsS0FBWSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLE9BQU8sUUFBUSxNQUFNLGtCQUFvQixTQUFTLFdBQVc7O3VCQUEzSTs7O2FBRUgsS0FBSzs7a0JBQzZCLFVBQWpCLEtBQUs7O3VCQUFuQjs7Z0NBQ1csS0FBSzs7O2dCQUFkO3FCQUNlLEtBQUMsV0FBVzs7MkJBQXpCOzs7O2VBRVY7OztJQUVKLFFBQUMsMEJBQWEsUUFBTzs7OztRQUVqQixPQUFPLHNCQUFQLE9BQU87UUFDUCxPQUFPLFNBQVMsS0FBSztlQUVyQjs7O0lBRUosUUFBQyx3QkFBVyxTQUFRLE1BQUs7Ozs7UUFFckIsU0FBUyxLQUFDLFNBQVMsUUFBUTtjQUVaOzttQkFBYjs7UUFFRixXQUFXLE9BQU87UUFDbEIsUUFBVyxTQUFTLFFBQVE7UUFDNUIsVUFBVyxRQUFPLE9BQU8sUUFBTSxJQUFJLFFBQU07YUFFdEMsS0FBSyxVQUFBLFNBQVMsU0FBUzs7WUFFdEIsUUFBUSxTQUFTOzJCQUVSLE1BQU07O2dCQUNYLEtBQUMsUUFBUSxLQUFLLE9BQU8sS0FBSyxJQUFJLE1BQU0sS0FBSztnQkFDekMsU0FBUyxPQUFPLE1BQU07Z0JBQ25CLFFBQU8sT0FBTyxNQUFNLFNBQVMsS0FBSyxRQUFVLE1BQU0sU0FBUyxRQUFROzs7O2dCQUV0RSxTQUFTLE9BQU8sTUFBTTtnQkFDdEIsU0FBUyxPQUFPLE9BQU8sRUFBRTs7bUJBRTNCOztRQUVOLFFBQVEsS0FBQyxTQUFTLFFBQVE7Y0FFWDs7bUJBQWI7O1FBRUYsS0FBQyxRQUFRLEtBQUssT0FBTyxLQUFLLElBQUksTUFBTSxLQUFLO1FBRXpDLFNBQVMsT0FBTyxNQUFNO3NCQUNVOzttQkFBekIsT0FBTzs7UUFFZCxLQUFLLE1BQU0sU0FBUyxRQUFRO1FBQzVCLE1BQU0sU0FBUyxTQUFRLFFBQU8sT0FBTyxLQUFLLEtBQUcsSUFBRyxFQUFFO2VBRWxEOzs7SUFFSixRQUFDLHNCQUFTLE1BQUssTUFBSzs7OztRQUVoQixLQUFLLEtBQUssSUFBSSxHQUFHO1FBQ2pCLEtBQUssS0FBSyxJQUFJLEdBQUc7UUFDakIsTUFBTSxHQUFHLElBQUksR0FBRyxNQUFNLEtBQUssSUFBSSxLQUFLO1FBQ3BDLE1BQU0sR0FBRyxJQUFJLEdBQUcsTUFBTSxLQUFLLElBQUksS0FBSztRQUVwQyxrQkFBUzs7b0JBQVUsb0JBQXlCLFVBQVQ7O1lBRVgsTUFBTSxLQUFLOztZQUFuQyxLQUFLLElBQUksS0FBSyxJQUFJOztZQUNNLE1BQU0sS0FBSzs7WUFBbkMsS0FBSyxJQUFJLEtBQUssSUFBSTs7WUFDTSxNQUFNLEtBQUs7O1lBQW5DLEtBQUssSUFBSSxLQUFLLElBQUk7O1lBQ00sTUFBTSxLQUFLOztZQUFuQyxLQUFLLElBQUksS0FBSyxJQUFJOztRQUVsQixLQUFLLGVBQUwsS0FBSyx3QkFBSztRQUNWLEtBQUssZUFBTCxLQUFLLHdCQUFLO2NBQ1UsS0FBSyxnQkFBVyxLQUFLOztZQUF6QyxLQUFLLElBQUs7O2NBQ1UsS0FBSyxnQkFBVyxLQUFLOzttQkFBekMsS0FBSyxJQUFLOzs7O0lBRWQsUUFBQyx1QkFBVSxNQUFLOzs7OzhCQUVDLEtBQUs7OztZQUFkO2dCQUNVLFVBQVM7O3VCQUFqQjs7OytCQUVPLEtBQUs7OztZQUFkO2dCQUNHLFFBQVEsS0FBQyxTQUFTLE1BQU07O3VCQUNyQjs7O2VBQ1Y7OztJQUVKLFFBQUMsMEJBQWEsT0FBTSxLQUFJOzs7O2NBRVgsTUFBTTs7OztRQUVmLGtCQUFRLEtBQUMsVUFBVSxNQUFNLDJCQUFPLE1BQU07UUFDdEMsUUFBUSxLQUFLLE1BQU07UUFDbkIsT0FBUSxLQUFLLEtBQUs7UUFDbEIsU0FBUyxLQUFLLEtBQUssTUFBTSxNQUFNLElBQUksS0FBSyxFQUFFLElBQUksS0FBRyxLQUFLLEVBQUUsRUFBRSxJQUFJLEtBQUcsS0FBSztRQUN0RSxPQUFRLEtBQUMsUUFBUSxNQUFNO1FBQ3ZCLE1BQU0sSUFBSSxLQUFLO1FBQ2YsTUFBTSxJQUFJLEtBQUs7ZUFFZixLQUFDLFlBQVksS0FBSzs7O0lBRXRCLFFBQUMsc0JBQVMsT0FBTTs7OzthQUVILEtBQUssU0FBVyxLQUFLOzs7O1FBRTlCLDRCQUFPLEtBQUMsU0FBUyxNQUFNLFFBQVEsMEJBQU8sS0FBSyx1Q0FBTSxNQUFNLE1BQU07UUFDN0QsT0FBTyxLQUFLLEtBQUs7UUFDakIsT0FBTyxLQUFDLFFBQVEsS0FBSyxLQUFLLE9BQU8sTUFBTSxFQUFFLE9BQU8sRUFBRSxJQUFJLEtBQUcsS0FBSyxJQUFFLElBQUksR0FBRyxFQUFFLElBQUksS0FBRyxLQUFLLElBQUUsSUFBSTtZQUV0RixLQUFLLE1BQUssS0FBSyxLQUFNLEtBQUssTUFBSyxLQUFLOzs7O1FBRXpDLEtBQUssSUFBSSxLQUFLO1FBQ2QsS0FBSyxJQUFJLEtBQUs7ZUFDUCxLQUFLO2VBQ0wsS0FBSztRQUVaLEtBQUMsV0FBVztlQUNaOzs7SUFFSixRQUFDLHNCQUFTLE9BQU0sS0FBSTs7OztzQkFFTDs7OztRQUVYLFFBQVEsTUFBTTtRQUNkLFFBQVE7NEJBQ007YUFBTDs7WUFBTDtnQkFDYSxLQUFDLE1BQU0sS0FBSzs7Z0JBQXpCLFFBQVE7OztZQUVULFFBQVE7O29CQUNMLE1BQU0sSUFBSSxNQUFNLEtBQUssTUFBTSxRQUFNOztlQUV2QyxPQUFPLFFBQU0sTUFBSSxTQUFTOzs7SUFFOUIsUUFBQyx3QkFBVyxNQUFLOzs7O2NBRUo7Ozs7WUFFTyxLQUFDLE1BQU0sS0FBSzs7WUFBNUIsUUFBUTs7OEJBRUssS0FBSzs7O1lBQWQ7Z0JBQ0csTUFBTSxLQUFDLFVBQVUsTUFBTTs7Z0JBQ3RCLFFBQVE7OztlQUVoQjs7O0lBRUosUUFBQyxvQkFBTyxNQUFLOzs7O1FBRVQsT0FBTyxLQUFLLEtBQUs7UUFDakIsSUFBTyxJQUFJO1FBQ1gsSUFBTyxJQUFJO2VBRVQsS0FBSyxLQUFLLEtBQU0sSUFBSSxLQUFLLElBQUUsS0FBSyxLQUFNLEtBQUssS0FBSyxLQUFNLElBQUksS0FBSyxJQUFFLEtBQUs7OztJQUU1RSxRQUFDLHdCQUFZLE1BQUs7Ozs7UUFFZCxRQUFRLEtBQUs7Z0JBRVosS0FBSyxNQUFNLGNBQUs7O21CQUFTLEtBQUs7V0FBTSxLQUFLLElBQUksTUFBTSxLQUFDLGFBQWEsTUFBTSxHQUFHLFFBQVEsTUFBTSxjQUFLOzttQkFBUzs7OztJQUUzRyxRQUFDLDJCQUFlLFFBQU87Ozs7UUFFbkI7cUJBRXdCLElBQUksU0FBUyxPQUFPLElBQUksU0FBUzs7O1lBQXBEO1lBQUs7WUFFTixJQUFJO21CQUVFLElBQUksT0FBTzs7Z0JBRWIsUUFBUSxPQUFPLEdBQUc7Z0JBQ2xCLFFBQVE7dUJBRUYsSUFBRSxRQUFRLE9BQU8sVUFBVyxPQUFPLElBQUUsT0FBTyxhQUFZOztvQkFDMUQsU0FBUzs7K0JBRTRDOztvQkFBekQsTUFBTSxNQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxLQUFLLE1BQU0sRUFBRTs7Z0JBRXhDLEtBQUs7OztlQUViOzs7SUFFSixRQUFDLHFCQUFROzs7O2NBRUk7Ozs7UUFFVDtRQUNBLE9BQU8sUUFBUSxLQUFLO2FBRWhCLElBQUssT0FBSSxLQUFLOztZQUNkO2lCQUNJLElBQUssT0FBSSxLQUFLOztnQkFDZCxJQUFJLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxHQUFHOztZQUNsQyxLQUFLLEtBQUs7O1FBQ2QsS0FBQyxVQUFVLFFBQVE7ZUFFbkI7OztJQUVKLFFBQUMsd0JBQVcsTUFBSyxNQUFLOzs7O2NBRVQ7Ozs7WUFFcUIsU0FBUyxXQUFXLFVBQVM7O1lBQTNELEtBQUMsVUFBVSxLQUFLLEtBQUs7OzhCQUVSLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxVQUFVLE1BQU0sS0FBSzs7OztJQUU5QixRQUFDLHdCQUFXLE1BQUssTUFBSzs7OztjQUVULEtBQUssb0JBQVksU0FBUyxXQUFXLFVBQVM7Ozs7UUFFdkQsU0FBUyxLQUFDLGNBQWM7UUFFeEIsVUFBVTtZQUVQLFNBQVMsV0FBVyxVQUFTLHNCQUFrQixTQUFTLFVBQVU7O1lBQ2pFLFVBQVUsS0FBSyxRQUFRLEtBQUssS0FBSzs7YUFFakMsSUFBSyxPQUFJLEtBQUssUUFBUTs7WUFFdEIsTUFBUSxLQUFLLFFBQVE7aUJBRVQsa0JBQWMsS0FBSyxJQUFJLElBQUk7O2dCQUF2Qzs7WUFFQSxRQUFRLE1BQU0saUJBQUssa0JBQUEsUUFBUyxzQ0FBSztpQkFFN0IsSUFBSyxRQUFLLElBQUksS0FBSyxJQUFJOztnQkFFdkIsSUFBSSxJQUFJLEtBQUs7Z0JBQ2IsSUFBSSxJQUFJO29CQUVJLElBQUksS0FBSyxJQUFJLEtBQUssS0FBSyxLQUFLLFVBQVUsS0FBSyxLQUFLLEdBQUc7O29CQUEvRDs7Z0JBRUEsT0FBTyxLQUFLLEdBQUc7Z0JBQ2Ysa0JBQU8sVUFBVSxLQUFLOytCQUVjLGFBQWdCLEtBQUs7O29CQUF6RCxLQUFLLGtCQUFPLE1BQU0seUJBQUs7OytCQUVJLEtBQUssUUFBVyxLQUFLOztvQkFBaEQsS0FBSyxLQUFLLEtBQUs7OytCQUNZLEtBQUssUUFBVyxLQUFLOztvQkFBaEQsS0FBSyxLQUFLLEtBQUs7Ozs7OztJQUUzQixRQUFDLDRCQUFlOzs7O1FBRVo7OEJBRWEsS0FBSzs7O1lBQWQ7Z0JBRVksU0FBUyxXQUFXLFdBQVU7O2dCQUExQzs7WUFFQSxXQUFXLFNBQVMsVUFBVTtnQkFDTyxVQUFaOztnQkFBekIsWUFBWTs7bUNBRUQsTUFBTTs7O2dCQUFiO3FCQUNJLElBQUssSUFBSSxRQUFLLElBQUk7O29CQUVsQixTQUFXLEtBQUssSUFBSTtvQkFDcEIsUUFBUSxPQUFPOzBCQUVSOzt3QkFDSDt3QkFDQSxPQUFPLE9BQU87O3lDQUVIOzs7d0JBQVg7d0JBQ0EsTUFBTSxXQUFXOzs7OztlQUVqQzs7O1dBMXRCUDs7O2VBNHRCTSJ9
