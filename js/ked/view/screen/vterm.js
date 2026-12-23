var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var vterm

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import placements from "./placements.js"


vterm = (function ()
{
    vterm["BLOCK_MARK"] = '·'
    function vterm (cols, rows)
    {
        this.cols = cols
        this.rows = rows
    
        this["placements"] = this["placements"].bind(this)
        this["colored"] = this["colored"].bind(this)
        this["text"] = this["text"].bind(this)
        this["put"] = this["put"].bind(this)
        this["set"] = this["set"].bind(this)
        this["apc"] = this["apc"].bind(this)
        this["osc"] = this["osc"].bind(this)
        this["csi"] = this["csi"].bind(this)
        this["feedPlacements"] = this["feedPlacements"].bind(this)
        this["feed"] = this["feed"].bind(this)
        this["resize"] = this["resize"].bind(this)
        this["blankRow"] = this["blankRow"].bind(this)
        this["reset"] = this["reset"].bind(this)
        this.reset()
    }

    vterm.prototype["reset"] = function ()
    {
        var y

        this.grid = []
        this.images = new placements()
        this.x = 0
        this.y = 0
        this.style = ''
        this.saved = [0,0]
        for (y = 0; y < this.rows; y++)
        {
            this.grid.push(this.blankRow())
        }
    }

    vterm.prototype["blankRow"] = function ()
    {
        var row, x

        row = []
        for (x = 0; x < this.cols; x++)
        {
            row.push({char:' ',style:''})
        }
        return row
    }

    vterm.prototype["resize"] = function (cols, rows)
    {
        if (cols === this.cols && rows === this.rows)
        {
            return
        }
        this.cols = cols
        this.rows = rows
        return this.reset()
    }

    vterm.prototype["feed"] = function (bytes)
    {
        var bel, ch, i, j, kind, n, seg, st

        i = 0
        n = bytes.length
        while (i < n)
        {
            ch = bytes[i]
            if (ch === '\x1b')
            {
                kind = bytes[i + 1]
                if (kind === '[')
                {
                    j = i + 2
                    while (j < n && !/[@-~]/.test(bytes[j]))
                    {
                        j += 1
                    }
                    this.csi(bytes.slice(i + 2, typeof j === 'number' ? j : -1),bytes[j])
                    i = j + 1
                    continue
                }
                if (kind === ']')
                {
                    bel = bytes.indexOf('\x07',i)
                    st = bytes.indexOf('\x1b\\',i)
                    if (bel >= 0 && (st < 0 || bel < st))
                    {
                        this.osc(bytes.slice(i + 2, typeof bel === 'number' ? bel : -1))
                        i = bel + 1
                    }
                    else
                    {
                        if (st < 0)
                        {
                            st = n
                        }
                        this.osc(bytes.slice(i + 2, typeof st === 'number' ? st : -1))
                        i = st + 2
                    }
                    continue
                }
                if (kind === '_')
                {
                    st = bytes.indexOf('\x1b\\',i)
                    if (st < 0)
                    {
                        st = n
                    }
                    this.apc(bytes.slice(i + 2, typeof st === 'number' ? st : -1))
                    i = st + 2
                    continue
                }
                if (kind === '7')
                {
                    this.saved = [this.x,this.y]
                }
                if (kind === '8')
                {
                    this.x = this.saved[0]
                    this.y = this.saved[1]
                }
                i += 2
                continue
            }
            if (ch === '\n')
            {
                this.x = 0
                this.y += 1
                i += 1
                continue
            }
            if (ch === '\r')
            {
                this.x = 0
                i += 1
                continue
            }
            j = i
            while (j < n && !(_k_.in(bytes[j],'\x1b\n\r')))
            {
                j += 1
            }
            var list = _k_.list(kseg(bytes.slice(i, typeof j === 'number' ? j : -1)))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                seg = list[_a_]
                this.put(seg,_k_.max(1,kseg.segWidth(seg)))
            }
            i = j
        }
        return this
    }

    vterm.prototype["feedPlacements"] = function (bytes)
    {
        var col, m, re, row

        re = /\x1b\[(\d*);?(\d*)H|\x1b_(G[^\x1b]*)\x1b\\|\x1b([78])/g
        m = re.exec(bytes)
        while (m)
        {
            if ((m[3] != null))
            {
                this.apc(m[3])
            }
            else if (m[4] === '7')
            {
                this.saved = [this.x,this.y]
            }
            else if (m[4] === '8')
            {
                this.x = this.saved[0]
                this.y = this.saved[1]
            }
            else
            {
                row = parseInt(m[1]) || 1
                col = parseInt(m[2]) || 1
                this.y = row - 1
                this.x = col - 1
            }
            m = re.exec(bytes)
        }
        return this
    }

    vterm.prototype["csi"] = function (params, final)
    {
        var k, nums

        nums = params.split(';').map(function (p)
        {
            return parseInt(p)
        })
        switch (final)
        {
            case 'H':
                this.y = _k_.max(0,(nums[0] || 1) - 1)
                return this.x = _k_.max(0,(nums[1] || 1) - 1)

            case 'C':
                return this.x += nums[0] || 1

            case 'X':
                for (k = 0; k < (nums[0] || 1); k++)
                {
                    this.set(this.x + k,this.y,' ',this.style)
                }
                break
            case 'J':
                if (params === '2')
                {
                    return this.reset()
                }
                break
            case 'm':
                if (_k_.in(params,['','0']))
                {
                    return this.style = ''
                }
                else
                {
                    return this.style += `\x1b[${params}m`
                }
                break
        }

    }

    vterm.prototype["osc"] = function (body)
    {
        var c, key, meta, pair, r, scale, semi, text, value, width

        if (!body.startsWith('66;'))
        {
            return
        }
        semi = body.indexOf(';',3)
        meta = body.slice(3, typeof semi === 'number' ? semi : -1)
        text = body.slice(semi + 1)
        scale = 1
        width = 1
        var list = _k_.list(meta.split(':'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pair = list[_a_]
            ;[key,value] = pair.split('=')
            if (key === 's')
            {
                scale = parseInt(value)
            }
            if (key === 'w')
            {
                width = parseInt(value)
            }
        }
        for (r = 0; r < scale; r++)
        {
            for (c = 0; c < scale * width; c++)
            {
                this.set(this.x + c,this.y + r,vterm.BLOCK_MARK,this.style)
            }
        }
        this.set(this.x,this.y,text,this.style)
        return this.x += scale * width
    }

    vterm.prototype["apc"] = function (body)
    {
        var args, key, pair, semi, value, _190_103_, _190_122_, _190_141_, _190_160_, _190_179_, _190_197_, _190_56_, _190_84_

        if (!body.startsWith('G'))
        {
            return
        }
        semi = body.indexOf(';')
        if (semi < 0)
        {
            semi = body.length
        }
        args = {}
        var list = _k_.list(body.slice(1, typeof semi === 'number' ? semi : -1).split(','))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pair = list[_a_]
            ;[key,value] = pair.split('=')
            args[key] = value
        }
        switch (args.a)
        {
            case 'p':
                return this.images.add({i:parseInt(args.i),p:parseInt(((_190_56_=args.p) != null ? _190_56_ : 1)),x:this.x,y:this.y,h:parseInt(((_190_84_=args.h) != null ? _190_84_ : 0)),px:parseInt(((_190_103_=args.X) != null ? _190_103_ : 0)),py:parseInt(((_190_122_=args.Y) != null ? _190_122_ : 0)),pw:parseInt(((_190_141_=args.w) != null ? _190_141_ : 0)),ph:parseInt(((_190_160_=args.h) != null ? _190_160_ : 0)),sy:parseInt(((_190_179_=args.y) != null ? _190_179_ : 0)),z:parseInt(((_190_197_=args.z) != null ? _190_197_ : 0))})

            case 'd':
                if (_k_.in(args.d,['r','R']))
                {
                    return this.images.removeRange(parseInt(args.x),parseInt(args.y))
                }
                else if (!(args.i != null))
                {
                    return this.images.clear()
                }
                else if ((args.p != null))
                {
                    return this.images.remove(parseInt(args.i),parseInt(args.p))
                }
                else
                {
                    return this.images.remove(parseInt(args.i))
                }
                break
        }

    }

    vterm.prototype["set"] = function (x, y, char, style)
    {
        if (x < 0 || y < 0 || x >= this.cols || y >= this.rows)
        {
            return
        }
        return this.grid[y][x] = {char:char,style:style}
    }

    vterm.prototype["put"] = function (char, width)
    {
        this.set(this.x,this.y,char,this.style)
        if (width > 1)
        {
            this.set(this.x + 1,this.y,'',this.style)
        }
        return this.x += width
    }

    vterm.prototype["text"] = function ()
    {
        return this.grid.map(function (row)
        {
            return row.map(function (cell)
            {
                return cell.char
            }).join('').replace(/\s+$/,'')
        })
    }

    vterm.prototype["colored"] = function ()
    {
        var cell, line, lines, row, style

        lines = []
        var list = _k_.list(this.grid)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            line = ''
            style = null
            var list1 = _k_.list(row)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                cell = list1[_b_]
                if (cell.style !== style)
                {
                    line += '\x1b[0m' + cell.style
                    style = cell.style
                }
                line += cell.char
            }
            lines.push(line + '\x1b[0m')
        }
        return lines
    }

    vterm.prototype["placements"] = function ()
    {
        return this.images.list()
    }

    return vterm
})()

export default vterm;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidnRlcm0uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvc2NyZWVuL3Z0ZXJtLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07O09BQ0EsaUJBQUE7OztBQUVsQixTQUFEOztJQUVJLE9BQUMsZUFBWTthQUViLE9BQUksTUFBTTs7UUFBUDtRQUFNOzs7Ozs7Ozs7Ozs7Ozs7UUFBUyxLQUFDOzs7cUJBRW5COzs7O1FBRUksS0FBQztRQUNELEtBQUMsYUFBYTtRQUNkLEtBQUMsSUFBUztRQUNWLEtBQUMsSUFBUztRQUNWLEtBQUMsUUFBUztRQUNWLEtBQUMsU0FBVSxFQUFFO2FBRVQsSUFBSyxPQUFJLEtBQUM7O1lBQ1YsS0FBQyxLQUFLLEtBQUssS0FBQzs7OztxQkFFcEI7Ozs7UUFFSTthQUNJLElBQUssT0FBSSxLQUFDOztZQUNWLElBQUksTUFBSyxLQUFLLElBQUksTUFBTTs7ZUFDNUI7OztxQkFFSixxQkFBUSxNQUFLOztZQUVILFNBQVEsS0FBQyxRQUFTLFNBQVEsS0FBQzs7OztRQUVqQyxLQUFDLE9BQU87UUFDUixLQUFDLE9BQU87ZUFDUixLQUFDOzs7cUJBRUwsbUJBQU07Ozs7UUFFRixJQUFJO1FBQ0osSUFBSSxNQUFNO2VBRUosSUFBSTs7WUFFTixLQUFLLE1BQU07Z0JBRVIsT0FBTTs7Z0JBRUwsT0FBTyxNQUFNLElBQUU7b0JBRVosU0FBUTs7b0JBQ1AsSUFBSSxJQUFFOzJCQUNPLElBQUksTUFBVSxRQUFRLEtBQUssTUFBTTs7d0JBQTlDLEtBQUs7O29CQUNMLEtBQUMsSUFBSSxZQUFNLElBQUUsVUFBSSxpQkFBQSxRQUFHLE1BQU07b0JBQzFCLElBQUksSUFBRTtvQkFDTjs7b0JBRUQsU0FBUTs7b0JBQ1AsTUFBTSxNQUFNLFFBQVEsT0FBTztvQkFDM0IsS0FBTSxNQUFNLFFBQVEsU0FBUzt3QkFDMUIsT0FBTyxNQUFPLEtBQUssS0FBSyxNQUFNOzt3QkFDN0IsS0FBQyxJQUFJLFlBQU0sSUFBRSxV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
