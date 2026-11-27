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
            if (_k_.in(key,['rect','title','index','regions','rendered','grid','rows','state','s','lines']))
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
        var _290_22_

        if (((node != null ? node.state : undefined) != null))
        {
            console.log('state lines')
            return node.state.s.lines.map(function (l)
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
            var child, grown, rect, y, _620_50_, _626_39_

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
            var list = ((_626_39_=node.children) != null ? _626_39_ : [])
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
        var child, _750_52_, _750_66_, _752_35_

        if (!(node != null))
        {
            return
        }
        if (!(node.erase != null) || (node.text != null))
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
        var cell, chars, classes, gone, i, j, masked, rng, strings, x, y, _757_29_, _766_25_, _768_25_, _777_43_, _787_43_, _790_58_, _791_41_, _792_48_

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
        var cells, classes, gi, li, line, lines, out, scale, spans, x, x1, x2, y, _832_29_, _832_32_, _849_52_

        return []
        console.log('glyphs')
        spans = this.renderRegions(node)
        if (_k_.empty(spans))
        {
            return []
        }
        if (_k_.empty(((_832_29_=node.state) != null ? (_832_32_=_832_29_.s) != null ? _832_32_.lines : undefined : undefined)))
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
