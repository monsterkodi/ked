var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var sue

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let slash = kxk.slash

import colorspans from "./colorspans.js"


sue = (function ()
{
    function sue ()
    {}

    sue["FG_COLOR"] = 31
    sue["BG_COLOR"] = 32
    sue["FG_BG_COLOR"] = 33
    sue["STYLE"] = 34
    sue["LINE_SCALE"] = 40
    sue["SCALE"] = 41
    sue["WRAP"] = 42
    sue["IMAGE"] = 50
    sue["LINK"] = 60
    sue["CLOSE"] = 99
    sue["TAG"] = 0xE0000
    sue["MAGIC"] = 0x21
    sue["DIGIT"] = 0x30
    sue["LO"] = 0xE0021
    sue["HI"] = 0xE007E
    sue["LEN"] = 4
    sue["MAX"] = 9999
    sue["addFlags"] = function (have, add)
    {
        var ch

        have = (have != null ? have : '')
        add = (add != null ? add : '')
        var list = _k_.list(Array.from(add))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            if (!have.includes(ch))
            {
                have += ch
            }
        }
        return have
    }

    sue["isMark"] = function (value)
    {
        return _k_.in(value[0],[this.LINE_SCALE,this.SCALE,this.WRAP,this.CLOSE,this.IMAGE])
    }

    sue["isTag"] = function (ch)
    {
        var cp

        cp = ch.codePointAt(0)
        return this.LO <= cp && cp <= this.HI
    }

    sue["tagOf"] = function (ch)
    {
        return String.fromCodePoint(this.TAG + ch.codePointAt(0))
    }

    sue["plainOf"] = function (ch)
    {
        return String.fromCodePoint(ch.codePointAt(0) - this.TAG)
    }

    sue["textOf"] = function (symbols)
    {
        var ch, out

        out = ''
        var list = _k_.list(Array.from(symbols))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            out += this.plainOf(ch)
        }
        return out
    }

    sue["fromString"] = function (text)
    {
        var ch, out

        out = ''
        var list = _k_.list(Array.from(text))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            out += this.tagOf(ch)
        }
        return out
    }

    sue["hex4"] = function (n)
    {
        var s

        s = n.toString(16)
        while (s.length < 4)
        {
            s = '0' + s
        }
        return s
    }

    sue["escape"] = function (body)
    {
        var c, i, out

        out = ''
        for (i = 0; i < body.length; i++)
        {
            c = body.charCodeAt(i)
            if (c > 0x20 && c < 0x7F)
            {
                out += body[i]
            }
            else
            {
                out += '\\u' + this.hex4(c)
            }
        }
        return out
    }

    sue["digits"] = function (n)
    {
        var k, out

        n = _k_.clamp(0,this.MAX,n)
        out = ''
        for (k = 0; k < this.LEN; k++)
        {
            out = String.fromCharCode(this.DIGIT + n % 10) + out
            n = Math.floor(n / 10)
        }
        return out
    }

    sue["payloadTotal"] = function (arr, i)
    {
        var d, k, n

        if (i + 1 + this.LEN > arr.length)
        {
            return 0
        }
        if (arr[i].codePointAt(0) - this.TAG !== this.MAGIC)
        {
            return 0
        }
        n = 0
        for (k = 1; k <= this.LEN; k++)
        {
            d = arr[i + k].codePointAt(0) - this.TAG - this.DIGIT
            if (d < 0 || d > 9)
            {
                return 0
            }
            n = n * 10 + d
        }
        return 1 + this.LEN + n
    }

    sue["splitTags"] = function (seg)
    {
        var cps, i

        cps = Array.from(seg)
        i = cps.length
        while (i > 0 && this.isTag(cps[i - 1]))
        {
            i -= 1
        }
        return [cps.slice(0, typeof i === 'number' ? i : -1).join(''),cps.slice(i, typeof cps.length === 'number' ? cps.length : -1).join('')]
    }

    sue["collect"] = function (pending, y, x, areas)
    {
        var arr, body, i, total, value

        arr = Array.from(pending)
        i = 0
        while (i < arr.length)
        {
            total = this.payloadTotal(arr,i)
            if (total === 0)
            {
                i += 1
                continue
            }
            if (i + total > arr.length)
            {
                break
            }
            body = this.textOf(arr.slice(i + 1 + this.LEN, i + total))
            value = null
            try
            {
                value = JSON.parse(body)
            }
            catch (err)
            {
                value = null
            }
            if (value !== null)
            {
                areas.push({x:x,y:y,value:value})
            }
            i += total
        }
    }

    sue["insertionIndex"] = function (oldLine, newLine)
    {
        var newLen, oldLen, p, s

        oldLen = oldLine.length
        newLen = newLine.length
        if (newLen <= oldLen)
        {
            return -1
        }
        p = 0
        while (p < oldLen && oldLine[p] === newLine[p])
        {
            p += 1
        }
        s = 0
        while (s < oldLen - p && newLine[newLen - 1 - s] === oldLine[oldLen - 1 - s])
        {
            s += 1
        }
        if (oldLen - s !== p)
        {
            return -1
        }
        return p
    }

    sue["styleOfValues"] = function (values)
    {
        values = (values != null ? values : [])
        if (values.length > 1)
        {
            return [values[1],values[0]]
        }
        else
        {
            return [values[0],null]
        }
    }

    sue["styleFlagsAt"] = function (areas, lines, x, y)
    {
        var area, box, f, flags, u, ul

        flags = ''
        ul = null
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] !== this.STYLE)
            {
                continue
            }
            box = this.boxForAreaAndLines(area,lines)
            if (!(box != null))
            {
                continue
            }
            if (y < box.y || y >= box.y + box.h)
            {
                continue
            }
            if (x < box.x || x >= box.x + box.w)
            {
                continue
            }
            ;[f,u] = this.styleOfValues(box.values)
            flags = this.addFlags(flags,f)
            if ((u != null))
            {
                ul = u
            }
        }
        return [flags,ul]
    }

    sue["linkTarget"] = function (text)
    {
        text = (text != null ? typeof text.trim === "function" ? text.trim() : undefined : undefined)
        if (_k_.empty((text)) || /\s/.test(text))
        {
            return
        }
        if (/^([a-z][\w+.-]*:\/\/|mailto:)\S+$/i.test(text))
        {
            return text
        }
        if (/^(~|\.\.?)?\/\S*$/.test(text))
        {
            return text
        }
        if (/^[^:]+\/[^:\/]+\.\w+(:\d+){0,2}$/.test(text))
        {
            return text
        }
        if (/^[^:\/]+\.\w+:\d+(:\d+)?$/.test(text))
        {
            return text
        }
    }

    sue["resolveLink"] = function (target, dir)
    {
        var all, col, file, line

        if (target.startsWith('file://'))
        {
            target = decodeURI(target.slice(7))
        }
        else if (/^([a-z][\w+.-]*:\/\/|mailto:)/i.test(target))
        {
            return {url:target}
        }
        ;[all,file,line,col] = /^(.*?)(?::(\d+))?(?::(\d+))?$/.exec(target)
        if (_k_.empty(file))
        {
            return
        }
        return {file:slash.absolute(file,dir),row:(line ? parseInt(line) - 1 : 0),col:(col ? parseInt(col) - 1 : 'ind')}
    }

    sue["rangesWithLink"] = function (ranges, areas, lines, target)
    {
        var add, area, keep, links, rng, w

        links = []
        keep = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            area.value[0] === this.LINK ? links.push(area) : keep.push(area)
        }
        links = this.rangesCutFromAreasInLines(ranges,links,lines)
        add = []
        var list1 = _k_.list(ranges)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            rng = list1[_b_]
            w = rng[2] - rng[0]
            if (w > 0)
            {
                add.push({x:rng[0],y:rng[1],value:[this.LINK,w,1,target]})
            }
        }
        return keep.concat(links).concat(add)
    }

    sue["rangesWithToggledFlag"] = function (ranges, areas, lines, flag)
    {
        var add, area, flags, h, keep, next, rng, styles, ul, values, w

        styles = []
        keep = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] === this.STYLE)
            {
                styles.push(area)
            }
            else
            {
                keep.push(area)
            }
        }
        styles = this.rangesCutFromAreasInLines(ranges,styles,lines)
        add = []
        var list1 = _k_.list(ranges)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            rng = list1[_b_]
            ;[flags,ul] = this.styleFlagsAt(areas,lines,rng[0],rng[1])
            if (flags.includes(flag))
            {
                flags = flags.replace(flag,'')
            }
            else
            {
                flags += flag
            }
            if (_k_.empty(flags))
            {
                continue
            }
            w = _k_.max(1,(rng[2] - rng[0]))
            h = rng[3] - rng[1] + 1
            values = [flags]
            if ((ul != null))
            {
                values = [ul,flags]
            }
            add.push({x:rng[0],y:rng[1],value:[this.STYLE,w,h].concat(values)})
        }
        next = keep.concat(styles)
        return next.concat(add)
    }

    sue["runsForLine"] = function (areas, lines, y)
    {
        var area, code, data, mark, marks, open, runs, scale, width, _289_26_, _299_38_, _303_48_, _308_48_

        if (y < 0 || y >= lines.length)
        {
            return []
        }
        marks = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.y !== y)
            {
                continue
            }
            code = area.value[0]
            if (code !== this.SCALE && code !== this.CLOSE)
            {
                continue
            }
            marks.push(area)
        }
        if (_k_.empty(marks))
        {
            return []
        }
        marks.sort(function (a, b)
        {
            return a.x - b.x
        })
        width = (((_289_26_=lines[y]) != null ? _289_26_ : [])).length
        runs = []
        open = null
        var list1 = _k_.list(marks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            mark = list1[_b_]
            if (mark.value[0] === this.SCALE)
            {
                if (!(open != null))
                {
                    open = mark
                }
                continue
            }
            data = this.dataOf(((_299_38_=mark.value) != null ? _299_38_ : []))
            if (!_k_.empty(data[0]) && data[0] !== this.SCALE)
            {
                continue
            }
            if (!(open != null))
            {
                continue
            }
            scale = _k_.clamp(1,7,parseInt(((_303_48_=open.value[3]) != null ? _303_48_ : 2)))
            if (mark.x > open.x && scale > 1)
            {
                runs.push([open.x,mark.x,scale])
            }
            open = null
        }
        if ((open != null))
        {
            scale = _k_.clamp(1,7,parseInt(((_308_48_=open.value[3]) != null ? _308_48_ : 2)))
            if (width > open.x && scale > 1)
            {
                runs.push([open.x,width,scale])
            }
        }
        return runs
    }

    sue["cellPositionsForLine"] = function (lines, y, runs, hide, pads)
    {
        var cell, cells, cw, gi, hi, line, pad, ri, scale, _315_25_

        line = ((_315_25_=lines[y]) != null ? _315_25_ : [])
        cells = [0]
        cell = 0
        scale = 1
        ri = 0
        hi = 0
        for (gi = 0; gi < line.length; gi++)
        {
            if (ri < runs.length && gi === runs[ri][0])
            {
                scale = runs[ri][2]
            }
            cw = kseg.segWidth(line[gi])
            if (!(cw >= 1))
            {
                cw = 1
            }
            if ((hide != null ? hide[hi] : undefined) === gi)
            {
                cw = 0
                hi += 1
            }
            else if (pad = (pads != null ? pads[gi] : undefined))
            {
                cw += pad[0] + pad[1]
            }
            cell += cw * scale
            cells.push(cell)
            if (ri < runs.length && gi + 1 === runs[ri][1])
            {
                scale = 1
                ri += 1
            }
        }
        return cells
    }

    sue["dataOf"] = function (value)
    {
        return value.slice(3)
    }

    sue["sueAscii"] = function (symbols)
    {
        var ch, out

        out = ''
        var list = _k_.list(Array.from(symbols))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            if (this.isTag(ch))
            {
                out += this.plainOf(ch)
            }
            else
            {
                out += ch
            }
        }
        return out
    }

    sue["sueEncode"] = function (value)
    {
        var body

        body = this.escape(JSON.stringify(value))
        return this.fromString('!' + this.digits(body.length) + body)
    }

    sue["sueDecode"] = function (symbols)
    {
        var arr, total

        arr = Array.from(symbols)
        if (_k_.empty(arr))
        {
            return
        }
        total = this.payloadTotal(arr,0)
        if (total === 0 || total !== arr.length)
        {
            return
        }
        try
        {
            return JSON.parse(this.textOf(arr.slice(1 + this.LEN, typeof total === 'number' ? total : -1)))
        }
        catch (err)
        {
            return
        }
    }

    sue["adjust"] = function (areas, oldLines, newLines)
    {
        var area, blocks, map, ny, result, _382_78_, _382_96_

        if (_k_.empty(areas))
        {
            return areas
        }
        map = colorspans.lineMap(oldLines,newLines)
        blocks = this.changedBlocks(map,newLines.length)
        result = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            ny = map[area.y]
            if ((ny != null) && ny >= 0)
            {
                result = result.concat(this.adjustInLine(area,ny,((_382_78_=oldLines[area.y]) != null ? _382_78_ : []),((_382_96_=newLines[ny]) != null ? _382_96_ : [])))
            }
            else if ((blocks[area.y] != null))
            {
                result = result.concat(this.adjustInBlock(area,blocks[area.y],oldLines,newLines))
            }
        }
        return result
    }

    sue["adjustInLine"] = function (area, ny, oldLine, newLine)
    {
        var adj, value, x

        x = area.x
        value = area.value
        if (!(_k_.eql(oldLine, newLine)))
        {
            if (value[0] === this.SCALE && this.insertionIndex(oldLine,newLine) === area.x)
            {
                return [{x:x,y:ny,value:value}]
            }
            if (this.spansLine(value))
            {
                adj = colorspans.adjustSegment([area.x,area.y,area.x + value[1],area],oldLine,newLine)
                if (!(adj != null) || adj[2] <= adj[0])
                {
                    return []
                }
                x = adj[0]
                value = this.withWidth(value,adj[2] - adj[0])
            }
            else
            {
                adj = colorspans.adjustSegment([area.x,area.y,area.x + 1,area],oldLine,newLine)
                if (!(adj != null))
                {
                    return []
                }
                x = adj[0]
            }
        }
        return [{x:x,y:ny,value:value}]
    }

    sue["changedBlocks"] = function (map, newLen)
    {
        var block, blocks, i, o1, y

        blocks = []
        y = 0
        while (y < map.length)
        {
            if (map[y] >= 0)
            {
                y += 1
                continue
            }
            o1 = y
            while (y < map.length && map[y] < 0)
            {
                y += 1
            }
            block = {o1:o1,o2:y,n1:(o1 > 0 ? map[o1 - 1] + 1 : 0),n2:(y < map.length ? map[y] : newLen)}
            for (i = o1; i < y; i++)
            {
                blocks[i] = block
            }
        }
        return blocks
    }

    sue["adjustInBlock"] = function (area, block, oldLines, newLines)
    {
        var a, adj, value, x, y, _434_18_, _435_18_

        block.old = ((_434_18_=block.old) != null ? _434_18_ : this.flatLines(oldLines,block.o1,block.o2))
        block.new = ((_435_18_=block.new) != null ? _435_18_ : this.flatLines(newLines,block.n1,block.n2))
        value = area.value
        a = block.old.starts[area.y - block.o1] + area.x
        if (this.spansLine(value))
        {
            adj = colorspans.adjustSegment([a,0,a + value[1],area],block.old.flat,block.new.flat)
            if (!(adj != null))
            {
                return []
            }
            return this.piecesInFlat(block.new,adj[0],adj[2]).map((function (p)
            {
                return {x:p[0],y:block.n1 + p[1],value:this.withWidth(value,p[2] - p[0])}
            }).bind(this))
        }
        if (_k_.empty(block.new.starts))
        {
            return []
        }
        adj = colorspans.adjustSegment([a,0,a + 1,area],block.old.flat,block.new.flat)
        if (!(adj != null))
        {
            return []
        }
        ;[x,y] = this.posInFlat(block.new,adj[0])
        if (value[0] === this.LINE_SCALE && x !== 0)
        {
            return []
        }
        return [{x:x,y:block.n1 + y,value:value}]
    }

    sue["flatLines"] = function (lines, y1, y2)
    {
        var flat, g, starts, y, _464_31_

        flat = []
        starts = []
        for (y = y1; y < y2; y++)
        {
            if (y > y1)
            {
                flat.push('\n')
            }
            starts.push(flat.length)
            var list = _k_.list((((_464_31_=lines[y]) != null ? _464_31_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                g = list[_a_]
                flat.push(g)
            }
        }
        return {flat:flat,starts:starts}
    }

    sue["posInFlat"] = function (fl, idx)
    {
        var y

        y = fl.starts.length - 1
        while (y > 0 && fl.starts[y] > idx)
        {
            y -= 1
        }
        return [idx - fl.starts[y],y]
    }

    sue["piecesInFlat"] = function (fl, a, b)
    {
        var end, pieces, start, x1, x2, y

        pieces = []
        var list = _k_.list(fl.starts)
        for (y = 0; y < list.length; y++)
        {
            start = list[y]
            end = fl.flat.length
            if ((fl.starts[y + 1] != null))
            {
                end = fl.starts[y + 1] - 1
            }
            x1 = _k_.max(a,start)
            x2 = _k_.min(b,end)
            if (x2 > x1)
            {
                pieces.push([x1 - start,y,x2 - start])
            }
        }
        return pieces
    }

    sue["withWidth"] = function (value, w)
    {
        return [value[0],w].concat(value.slice(2))
    }

    sue["spansLine"] = function (value)
    {
        var _489_95_

        return !this.isMark(value) && _k_.isNum(value[1]) && value[1] > 0 && (((_489_95_=value[2]) != null ? _489_95_ : 1)) === 1
    }

    sue["boxForAreaAndLines"] = function (area, lines)
    {
        var cols, h, line, open, value, w, _501_24_, _504_33_

        value = area.value
        if (!(_k_.isArr(value)))
        {
            return
        }
        if (value.length < 3)
        {
            return
        }
        if (!(_k_.isNum(value[1])))
        {
            return
        }
        if (this.isMark(value))
        {
            return
        }
        cols = value[1]
        h = ((_501_24_=value[2]) != null ? _501_24_ : 1)
        if (cols < 0)
        {
            line = ((_504_33_=lines[area.y]) != null ? _504_33_ : [])
            w = _k_.max(0,(line.length - area.x))
            open = true
        }
        else
        {
            w = cols
            open = false
        }
        return {x:area.x,y:area.y,w:w,h:h,values:this.dataOf(value),open:open}
    }

    sue["boxMinusRange"] = function (box, rng)
    {
        var mh, my1, my2, parts, rx1, rx2, ry1, ry2, x1, x2, y1, y2

        ;[rx1,ry1,rx2,ry2] = rng
        x1 = box.x
        x2 = box.x + box.w
        y1 = box.y
        y2 = box.y + box.h - 1
        if (rx2 <= x1 || rx1 >= x2 || ry2 < y1 || ry1 > y2)
        {
            return [box]
        }
        parts = []
        if (ry1 > y1)
        {
            parts.push({x:x1,y:y1,w:box.w,h:ry1 - y1,values:box.values,open:box.open})
        }
        if (ry2 < y2)
        {
            parts.push({x:x1,y:ry2 + 1,w:box.w,h:y2 - ry2,values:box.values,open:box.open})
        }
        my1 = _k_.max(y1,ry1)
        my2 = _k_.min(y2,ry2)
        if (my2 >= my1)
        {
            mh = my2 - my1 + 1
            if (rx1 > x1)
            {
                parts.push({x:x1,y:my1,w:rx1 - x1,h:mh,values:box.values,open:false})
            }
            if (rx2 < x2)
            {
                parts.push({x:rx2,y:my1,w:x2 - rx2,h:mh,values:box.values,open:box.open})
            }
        }
        return parts
    }

    sue["rangesCutFromAreasInLines"] = function (ranges, areas, lines)
    {
        var area, box, next, part, parts, result, rng

        result = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            box = this.boxForAreaAndLines(area,lines)
            if (!(box != null))
            {
                result.push(area)
                continue
            }
            parts = [box]
            var list1 = _k_.list(ranges)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                rng = list1[_b_]
                next = []
                var list2 = _k_.list(parts)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    part = list2[_c_]
                    next = next.concat(this.boxMinusRange(part,rng))
                }
                parts = next
                if (_k_.empty(parts))
                {
                    break
                }
            }
            var list3 = _k_.list(parts)
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                part = list3[_d_]
                result.push(this.areaWithBoxGeometry(area,part))
            }
        }
        return result
    }

    sue["areaWithBoxGeometry"] = function (area, box)
    {
        var cols

        cols = (box.open ? -1 : box.w)
        return {x:box.x,y:box.y,value:[area.value[0],cols,box.h].concat(box.values)}
    }

    sue["areasWithoutLineScales"] = function (areas, indices)
    {
        var area, keep

        keep = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (_k_.in(area.y,indices) && area.value[0] === sue.LINE_SCALE)
            {
                continue
            }
            keep.push(area)
        }
        return keep
    }

    sue["areasForColors"] = function (colors)
    {
        var areas, span, _591_31_, _594_31_

        areas = []
        if (!(colors != null))
        {
            return areas
        }
        var list = _k_.list((((_591_31_=colors.fg) != null ? _591_31_ : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            areas.push({x:span[0],y:span[1],value:[this.FG_COLOR(span[2] - span[0]),1,span[3]]})
        }
        var list1 = _k_.list((((_594_31_=colors.bg) != null ? _594_31_ : [])))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            span = list1[_b_]
            areas.push({x:span[0],y:span[1],value:[BG_COLOR,(span[2] - span[0]),1,span[3]]})
        }
        return areas
    }

    sue["areasWithRun"] = function (areas, y, x1, x2, scale)
    {
        var close, open

        open = {x:x1,y:y,value:[sue.SCALE,-1,1,scale]}
        close = {x:x2,y:y,value:[sue.CLOSE,-1,1,sue.SCALE]}
        return areas.concat([open,close])
    }

    sue["areasWithRunScale"] = function (areas, y, x1, scale)
    {
        var area, out

        out = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.y === y && area.x === x1 && area.value[0] === sue.SCALE)
            {
                out.push({x:area.x,y:area.y,value:[sue.SCALE,-1,1,scale]})
            }
            else
            {
                out.push(area)
            }
        }
        return out
    }

    sue["areasWithoutRun"] = function (areas, y, x1, x2)
    {
        var area, data, out

        out = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.y === y && area.x === x1 && area.value[0] === sue.SCALE)
            {
                continue
            }
            if (area.y === y && area.x === x2 && area.value[0] === sue.CLOSE)
            {
                data = sue.dataOf(area.value)
                if (_k_.empty(data) || data[0] === sue.SCALE)
                {
                    continue
                }
            }
            out.push(area)
        }
        return out
    }

    sue["areasWithSteppedRunsInLines"] = function (areas, pieces, delta, lines)
    {
        var piece, r, run, scale, x1, x2, y

        var list = _k_.list(pieces)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            piece = list[_a_]
            ;[x1,y,x2] = piece
            if (x1 >= x2)
            {
                continue
            }
            run = null
            var list1 = _k_.list(sue.runsForLine(areas,lines,y))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                r = list1[_b_]
                if (r[0] <= x1 && x2 <= r[1])
                {
                    run = r
                    break
                }
            }
            if ((run != null))
            {
                scale = _k_.clamp(1,7,(run[2] + delta))
                if (scale <= 1)
                {
                    areas = sue.areasWithoutRun(areas,y,run[0],run[1])
                }
                else
                {
                    areas = sue.areasWithRunScale(areas,y,run[0],scale)
                }
            }
            else if (delta > 0)
            {
                scale = _k_.clamp(1,7,(1 + delta))
                if (scale > 1)
                {
                    areas = sue.areasWithRun(areas,y,x1,x2,scale)
                }
            }
        }
        return areas
    }

    sue["areasWithLineBases"] = function (areas, bases)
    {
        var base, byLine, y

        byLine = {}
        var list = _k_.list(bases)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_][0]
            base = list[_a_][1]
            byLine[y] = base
        }
        return areas.map(function (area)
        {
            if (area.value[0] === sue.LINE_SCALE && (byLine[area.y] != null))
            {
                return {x:area.x,y:area.y,value:area.value.slice(0,4).concat([byLine[area.y]])}
            }
            else
            {
                return area
            }
        })
    }

    sue["areasWithSteppedLineScales"] = function (areas, indices, delta, lineHeight)
    {
        var i, keep, scales, y

        if (_k_.empty(indices))
        {
            return areas
        }
        scales = []
        var list = _k_.list(indices)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_]
            scales.push(_k_.clamp(1,7,(lineHeight(y) + delta)))
        }
        keep = sue.areasWithoutLineScales(areas,indices)
        var list1 = _k_.list(indices)
        for (i = 0; i < list1.length; i++)
        {
            y = list1[i]
            if (scales[i] > 1)
            {
                keep.push({x:0,y:y,value:[sue.LINE_SCALE,-1,1,scales[i]]})
            }
        }
        return keep
    }

    sue["desue"] = function (text)
    {
        var areas, clean, line, lines, pending, seg, tags, visible, y

        lines = text.split('\n')
        clean = []
        areas = []
        for (y = 0; y < lines.length; y++)
        {
            line = []
            pending = ''
            var list = _k_.list(kseg(lines[y]))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                seg = list[_a_]
                ;[visible,tags] = this.splitTags(seg)
                if (!_k_.empty(visible))
                {
                    if (!_k_.empty(pending))
                    {
                        this.collect(pending,y,line.length,areas)
                    }
                    pending = ''
                    line.push(visible)
                }
                pending += tags
            }
            if (!_k_.empty(pending))
            {
                this.collect(pending,y,line.length,areas)
            }
            clean.push(line.join(''))
        }
        return {text:clean.join('\n'),sue:areas}
    }

    sue["ensue"] = function (text, sue)
    {
        var area, i, lines, mine, out, segs, x, y

        if (_k_.empty(sue))
        {
            return text
        }
        lines = text.split('\n')
        for (y = 0; y < lines.length; y++)
        {
            mine = []
            var list = _k_.list(sue)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                area = list[_a_]
                if (area.y === y)
                {
                    mine.push(area)
                }
            }
            if (_k_.empty(mine))
            {
                continue
            }
            mine.sort(function (a, b)
            {
                return a.x - b.x
            })
            segs = kseg(lines[y])
            out = ''
            i = 0
            for (x = 0; x <= segs.length; x++)
            {
                while (i < mine.length && mine[i].x <= x)
                {
                    out += this.sueEncode(mine[i].value)
                    i += 1
                }
                if (x < segs.length)
                {
                    out += segs[x]
                }
            }
            while (i < mine.length)
            {
                out += this.sueEncode(mine[i].value)
                i += 1
            }
            lines[y] = out
        }
        return lines.join('\n')
    }

    return sue
})()

export default sue;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvc3VlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDbEIsaUJBQUE7OztBQUVMLE9BQUQ7Ozs7O0lBRUksS0FBQyxhQUFhO0lBQ2QsS0FBQyxhQUFhO0lBQ2QsS0FBQyxnQkFBYTtJQUNkLEtBQUMsVUFBYTtJQUNkLEtBQUMsZUFBYTtJQUNkLEtBQUMsVUFBYTtJQUNkLEtBQUMsU0FBYTtJQUNkLEtBQUMsVUFBYTtJQUNkLEtBQUMsU0FBYTtJQUNkLEtBQUMsVUFBYTtJQXdCZCxLQUFDLFFBQU87SUFDUixLQUFDLFVBQU87SUFDUixLQUFDLFVBQU87SUFDUixLQUFDLE9BQU87SUFDUixLQUFDLE9BQU87SUFDUixLQUFDLFFBQU87SUFDUixLQUFDLFFBQU87SUFFUixLQUFDLHVCQUFVLE1BQUs7Ozs7UUFFWixRQUFBLGVBQUEsT0FBUTtRQUNSLE9BQUEsY0FBQSxNQUFROzRCQUVFLE1BQU0sS0FBSzs7O1lBQWpCO2lCQUNrQixLQUFLLFNBQVM7O2dCQUFoQyxRQUFROzs7ZUFFWjs7O0lBRUosS0FBQyxxQkFBUTs7c0JBQVMsTUFBTSxJQUFPLEtBQUMsV0FBVyxLQUFDLE1BQU0sS0FBQyxLQUFLLEtBQUMsTUFBTSxLQUFDOzs7SUFFaEUsS0FBQyxvQkFBTzs7OztRQUNKLEtBQUssR0FBRyxZQUFZO2VBQ3BCLEtBQUMsTUFBTSxNQUFPLE1BQU0sS0FBQzs7O0lBRXpCLEtBQUMsb0JBQU87O2VBQU0sT0FBTyxjQUFjLEtBQUMsTUFBTSxHQUFHLFlBQVk7OztJQUV6RCxLQUFDLHNCQUFTOztlQUFNLE9BQU8sY0FBYyxHQUFHLFlBQVksS0FBSyxLQUFDOzs7SUFFMUQsS0FBQyxxQkFBUTs7OztRQUNMLE1BQU07NEJBQ0ksTUFBTSxLQUFLOzs7WUFBakI7WUFDQSxPQUFPLEtBQUMsUUFBUTs7ZUFDcEI7OztJQUVKLEtBQUMseUJBQVk7Ozs7UUFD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
