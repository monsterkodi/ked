var _k_ = {assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var layout

import kxk from "../../../kxk.js"
let noon = kxk.noon
let kseg = kxk.kseg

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
        var key, out, value, _269_22_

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
        var _290_23_

        if (((node != null ? node.editor : undefined) != null))
        {
            console.log('state lines')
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

    layout["scaleOf"] = function (node)
    {
        var _297_43_

        return _k_.max(1,parseInt(((_297_43_=node.scale) != null ? _297_43_ : 1)))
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
        var box, dx, dy, maxRel, newEnd, newRel, oldEnd, oldRel, rect, value, _320_38_, _320_49_, _329_25_, _329_36_, _333_21_, _340_25_, _353_25_, _353_36_, _357_21_, _364_25_

        box = ((_320_49_=(this.parentOf(rectree,node) != null ? this.parentOf(rectree,node).rect.abs : undefined)) != null ? _320_49_ : {x:0,y:0,w:cells.cols,h:cells.rows})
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
        var before, box, dh, dw, key, rect, roomH, roomW, step, val, value, _384_38_, _384_49_, _400_21_, _409_21_

        box = ((_384_49_=(this.parentOf(rectree,node) != null ? this.parentOf(rectree,node).rect.abs : undefined)) != null ? _384_49_ : {x:0,y:0,w:cells.cols,h:cells.rows})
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
        var index, node, _478_33_

        node = rectree
        var list = _k_.list(path)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            node = (node != null ? (_478_33_=node.children) != null ? _478_33_[index] : undefined : undefined)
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
        var child, key, value, _496_24_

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
        var _505_24_

        parent.children = ((_505_24_=parent.children) != null ? _505_24_ : [])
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
        var cells, db, dr, dx, dy, _562_15_, _563_15_, _564_34_, _564_50_, _565_34_, _565_50_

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
        node.x = ((_562_15_=node.x) != null ? _562_15_ : dx)
        node.y = ((_563_15_=node.y) != null ? _563_15_ : dy)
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
        var child, found, _569_35_, _572_35_

        var list = ((_569_35_=node.children) != null ? _569_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            if (child === target)
            {
                return node
            }
        }
        var list1 = ((_572_35_=node.children) != null ? _572_35_ : [])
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
        var child, lines, node, rect, _581_47_

        if (!(rectree != null))
        {
            return
        }
        node = ((_581_47_=this.nodeForPos(cells,rectree,pos)) != null ? _581_47_ : rectree)
        lines = text.split('\n')
        rect = node.rect.abs
        child = {text:'md',lines:lines,x:pos[0] - rect.x,y:pos[1] - rect.y,w:Array.from(lines[0]).length + 1,h:1}
        return this.appendChild(node,child)
    }

    layout["topmostIn"] = function (node, pos)
    {
        var child, found, hit, _594_35_

        if (!(node != null))
        {
            return
        }
        if (this.holds(node,pos))
        {
            found = node
        }
        var list = ((_594_35_=node.children) != null ? _594_35_ : [])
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
        var _602_28_, _604_29_

        if (!(node.text != null))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_604_29_=node.scale) != null ? _604_29_ : 1)))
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
        var block, bottom, cell, classes, glyph, glyphs, line, row, x, _685_36_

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
            classes.push(((_685_36_=glyph.clss) != null ? _685_36_ : null))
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
        var child, _750_52_, _752_35_

        if (!(node != null))
        {
            return
        }
        if (!(node.erase != null))
        {
            this.paintNode(node,grid,rows)
        }
        var list = ((_752_35_=node.children) != null ? _752_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.paintTree(child,grid,rows)
        }
    }

    layout["paintNode"] = function (node, grid, rows)
    {
        var cell, chars, classes, gone, i, j, masked, rng, strings, x, y, _757_29_, _757_43_, _766_25_, _768_25_, _777_43_, _787_43_, _790_58_, _791_41_, _792_48_

        if (!(node.regions != null) || (node.text != null))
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
            chars = Array.from(((_777_43_=(strings != null ? strings[i] : undefined)) != null ? _777_43_ : ''))
            for (j = 0; j < (rng[2] - rng[0]); j++)
            {
                x = rng[0] + j
                y = rng[1]
                if (x < 0 || y < 0 || y >= grid.length || x >= grid[y].length)
                {
                    continue
                }
                cell = grid[y][x]
                gone = ((_787_43_=masked[`${x},${y}`]) != null ? _787_43_ : {})
                if (!_k_.empty(strings) && !gone.char)
                {
                    if ((cell.block != null))
                    {
                        this.unblock(grid,cell.block)
                    }
                    cell.char = ((_791_41_=chars[j]) != null ? _791_41_ : ' ')
                    cell.clss = ((_792_48_=(classes != null ? classes[i] != null ? classes[i][j] : undefined : undefined)) != null ? _792_48_ : null)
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
            var row, _811_47_

            row = ''
            for (x = rng[0]; x < rng[2]; x++)
            {
                row += ((_811_47_=chars[`${x},${rng[1]}`]) != null ? _811_47_ : ' ')
            }
            return row
        })
        clss = node.regions.map(function (rng)
        {
            var row, _817_51_

            row = []
            for (x = rng[0]; x < rng[2]; x++)
            {
                row.push(((_817_51_=classes[`${x},${rng[1]}`]) != null ? _817_51_ : null))
            }
            return row
        })
        return [rows,clss]
    }

    layout["bandsForNode"] = function (node)
    {
        return belt.bands(node,node.regions,node.rect.abs)
    }

    layout["glyphs"] = function (node)
    {
        var cells, classes, gi, li, line, lines, out, scale, spans, x, x1, x2, y, _832_30_, _849_52_

        return []
        console.log('glyphs')
        spans = this.renderRegions(node)
        if (_k_.empty(spans))
        {
            return []
        }
        if (_k_.empty((node.editor != null ? node.editor.state.s.lines : undefined)))
        {
            return
        }
        scale = this.scaleOf(node)
        out = []
        lines = node.editor.state.s.lines
        for (li = 0; li < lines.length; li++)
        {
            line = lines[li]
            cells = sue.cellPositionsForLine(lines,li,[])
            classes = node.editor.state.syntax.getClasses(li)
            ;[y,x1,x2] = spans[li]
            for (gi = 0; gi < line.length; gi++)
            {
                x = x1 + cells[gi] * scale
                if (x + scale <= x2)
                {
                    out.push([x,y,line[gi],(((_849_52_=classes[gi]) != null ? _849_52_ : 'text'))])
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
        ;[col,k] = node.editor.state.lineCell(x,li)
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
        var char, chars, clss, scale, x, x1, x2, y, _885_53_

        scale = this.scaleOf(node)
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
        var list1 = _k_.list(this.bandsForNode(node))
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
                    ;[char,clss] = ((_885_53_=chars[`${x},${y}`]) != null ? _885_53_ : [' ',null])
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
        var block, c, cell, r, _907_54_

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
        var channel, channels, child, entry, key, masked, rng, x, _928_35_, _930_39_, _935_37_

        masked = {}
        var list = ((_928_35_=node.children) != null ? _928_35_ : [])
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
            var list1 = ((_935_37_=child.regions) != null ? _935_37_ : [])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvbGF5b3V0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU87SUFBSzs7T0FDTCxXQUFBO09BQUssVUFBQTs7O0FBRXhCLFVBQUQ7Ozs7O0lBZ0JJLFFBQUMseUJBQVksT0FBTTs7UUFFZixLQUFDLE9BQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLE1BQU0sS0FBSyxFQUFFLE1BQU0sTUFBTTtlQUUzQzs7O0lBRUosUUFBQyxvQkFBTyxLQUFJOzs7O2NBRU07O21CQUFaOztvR0FFc0MsS0FBSyxlQUFPLEtBQUssaUJBQWpCLEtBQUssZUFBTyxLQUFLO29HQUNqQixLQUFLLGVBQU8sS0FBSyxpQkFBakIsS0FBSyxlQUFPLEtBQUs7UUFFekQsY0FBVSxFQUFFLElBQUksR0FBRyxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUs7UUFDdEMsY0FBVSxFQUFFLElBQUksR0FBRyxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUs7UUFFdEMsY0FBVSxHQUFHLElBQUksSUFBRSxJQUFJLEtBQUMsT0FBTyxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLO1FBQ3hELGNBQVUsR0FBRyxJQUFJLElBQUUsSUFBSSxLQUFDLE9BQU8sSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSztRQUN4RCxJQUFJLEtBQUMsWUFBWSxLQUFLLEVBQUUsSUFBSSxJQUFFO1FBRTlCLEtBQUssUUFBUSxLQUFLLEVBQUUsSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTthQUUvRCxLQUFLOztZQUNKLFNBQVMsRUFBRSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksSUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO2dDQUN0QixLQUFLOzs7Z0JBQWQ7Z0JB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
//# sourceURL=../../../../kode/ked/edit/tool/layout.kode
