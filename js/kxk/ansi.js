var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var Ansi, STYLES

import kstr from "./kstr.js"

STYLES = {f0:'#000',f1:'#F00',f2:'#0D0',f3:'#DD0',f4:'#00F',f5:'#D0D',f6:'#0DD',f7:'#AAA',f8:'#555',f9:'#F55',f10:'#5F5',f11:'#FF5',f12:'#55F',f13:'#F5F',f14:'#5FF',f15:'#FFF',b0:'#000',b1:'#A00',b2:'#0A0',b3:'#A50',b4:'#00A',b5:'#A0A',b6:'#0AA',b7:'#AAA',b8:'#555',b9:'#F55',b10:'#5F5',b11:'#FF5',b12:'#55F',b13:'#F5F',b14:'#5FF',b15:'#FFF'}

function toHexString (num)
{
    num = num.toString(16)
    while (num.length < 2)
    {
        num = `0${num}`
    }
    return num
}

function initStyles ()
{
    var b, blue, c, g, gray, green, l, n, r, red, rgb

    for (red = 0; red <= 5; red++)
    {
        for (green = 0; green <= 5; green++)
        {
            for (blue = 0; blue <= 5; blue++)
            {
                c = 16 + (red * 36) + (green * 6) + blue
                r = red > 0 ? red * 40 + 55 : 0
                g = green > 0 ? green * 40 + 55 : 0
                b = blue > 0 ? blue * 40 + 55 : 0
                rgb = (function () { var r_a_ = []; var list = [r,g,b]; for (var _b_ = 0; _b_ < list.length; _b_++)  { n = list[_b_];r_a_.push(toHexString(n))  } return r_a_ }).bind(this)().join('')
                STYLES[`f${c}`] = `#${rgb}`
                STYLES[`b${c}`] = `#${rgb}`
            }
        }
    }
    for (gray = 0; gray <= 23; gray++)
    {
        c = gray + 232
        l = toHexString(gray * 10 + 8)
        STYLES[`f${c}`] = `#${l}${l}${l}`
        STYLES[`b${c}`] = `#${l}${l}${l}`
    }
}

Ansi = (function ()
{
    function Ansi ()
    {}

    Ansi["strip"] = function (s)
    {
        var STRIPANSI

        if (!(_k_.isStr(s)))
        {
            return s
        }
        STRIPANSI = /\x1B[[(?);]{0,2}(;?\d)*./g
        return s.replace(STRIPANSI,'')
    }

    Ansi["stripFG"] = function (s)
    {
        if (!(_k_.isStr(s)))
        {
            return s
        }
        return s.replace(/\x1b\[(?:3[0-79]|9[0-7]|38[;:][0-9;:]*)m/g,'')
    }

    Ansi["stripBG"] = function (s)
    {
        if (!(_k_.isStr(s)))
        {
            return s
        }
        return s.replace(/\x1b\[(?:4[0-79]|10[0-7]|48[;:][0-9;:]*)m/g,'')
    }

    Ansi["link"] = function (url, text = url)
    {
        var s

        s = `\x1b]8;;${url}\x1b\\`
        s += `${text}\x1b]8;;\x1b\\`
        return s
    }

    Ansi["html"] = function (s)
    {
        var andi, d, diss, htmlLine, i, l, lines, span, _96_32_

        andi = new Ansi()
        lines = []
        var list = ((_96_32_=(s != null ? s.split('\n') : undefined)) != null ? _96_32_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            l = list[_a_]
            diss = andi.dissect(l)[1]
            htmlLine = ''
            for (i = 0; i < diss.length; i++)
            {
                d = diss[i]
                span = d.styl && `<span style=\"${d.styl}\">${d.match}</span>` || d.match
                if (parseInt(i))
                {
                    if (diss[i - 1].start + diss[i - 1].match.length < d.start)
                    {
                        htmlLine += ' '
                    }
                }
                htmlLine += span
            }
            lines.push(htmlLine)
        }
        return lines.join('\n')
    }

    Ansi["colors"] = function ()
    {
        var b, blue, g, green, h, hex, n, r, red, rgb

        hex = ['#000000','#cd0000','#00cd00','#cdcd00','#0000ee','#cd00cd','#00cdcd','#e5e5e5','#7f7f7f','#ff0000','#00ff00','#ffff00','#5c5cff','#ff00ff','#00ffff','#ffffff']
        for (red = 0; red <= 5; red++)
        {
            for (green = 0; green <= 5; green++)
            {
                for (blue = 0; blue <= 5; blue++)
                {
                    r = (red > 0 ? red * 40 + 55 : 0)
                    g = (green > 0 ? green * 40 + 55 : 0)
                    b = (blue > 0 ? blue * 40 + 55 : 0)
                    rgb = (function () { var r_a_ = []; var list = [r,g,b]; for (var _b_ = 0; _b_ < list.length; _b_++)  { n = list[_b_];r_a_.push(toHexString(n))  } return r_a_ }).bind(this)().join('')
                    hex.push(`#${rgb}`)
                }
            }
        }
        for (g = 0; g < 24; g++)
        {
            h = g * 10 + 8
            hex.push(`#${toHexString(h)}${toHexString(h)}${toHexString(h)}`)
        }
        return hex
    }

    Ansi["bg"] = function (c, s)
    {
        var b, g, m, r

        ;[r,g,b] = kstr.hexColor(c)
        m = `\x1b[48;2;${r};${g};${b}m`
        return ((s != null) ? m + s + Ansi.reset('bg') : m)
    }

    Ansi["fg"] = function (c, s)
    {
        var b, g, m, r

        ;[r,g,b] = kstr.hexColor(c)
        m = `\x1b[38;2;${r};${g};${b}m`
        return ((s != null) ? m + s + Ansi.reset('fg') : m)
    }

    Ansi["scale"] = function (size, s)
    {
        if (size < 2)
        {
            return s
        }
        return `\x1b]66;s=${_k_.min(size,7)};${s}\x07`
    }

    Ansi["reset"] = function (...kinds)
    {
        if (_k_.empty(kinds))
        {
            return "\x1b[0m"
        }
        return kinds.map(function (k)
        {
            return (k === 'fg' ? "\x1b[39m" : (k === 'bg' ? "\x1b[49m" : ''))
        }).join('')
    }

    Ansi["bg256"] = function (c)
    {
        return `\x1b[48;5;${Ansi.idx256(c)}m`
    }

    Ansi["idx256"] = function (c)
    {
        var b, g, r

        ;[r,g,b] = kstr.hexColor(c)
        if ((r === g && g === b))
        {
            return 232 + parseInt((g - 8) / 10)
        }
        r = (r > 0 ? parseInt((r - 55) / 40) : 0)
        g = (g > 0 ? parseInt((g - 55) / 40) : 0)
        b = (b > 0 ? parseInt((b - 55) / 40) : 0)
        return 16 + (r * 36) + (g * 6) + b
    }

    Ansi["log256Colors"] = function ()
    {
        var i, j, s

        s = ''
        for (i = 0; i < 4; i++)
        {
            for (j = 0; j < 4; j++)
            {
                s += `\x1b[48;5;${i * 4 + j}m\x1b[38;5;${i * 4 + j}m ● \x1b[48;5;0m` + Ansi.bg256(Ansi.c256[i * 4 + j]) + Ansi.idx256(Ansi.c256[i * 4 + j]) + ' '
            }
            s += '\x1b[49m\n'
        }
        for (i = 0; i < 36; i++)
        {
            for (j = 0; j < 6; j++)
            {
                s += `\x1b[48;5;${i * 6 + j + 16}m\x1b[38;5;${i * 6 + j + 16}m ● \x1b[48;5;0m` + Ansi.bg256(Ansi.c256[i * 6 + j + 16]) + Ansi.idx256(Ansi.c256[i * 6 + j + 16]) + '  '
            }
            s += '\x1b[49m\n'
        }
        for (i = 0; i < 4; i++)
        {
            for (j = 0; j < 6; j++)
            {
                s += `\x1b[48;5;${i * 6 + j + 16 + 6 * 36}m\x1b[38;5;${i * 6 + j + 16 + 6 * 36}m ● \x1b[48;5;0m` + Ansi.bg256(Ansi.c256[i * 6 + j + 16 + 6 * 36]) + Ansi.idx256(Ansi.c256[i * 6 + j + 16 + 6 * 36]) + '  '
            }
            s += '\x1b[49m\n'
        }
        console.log(s)
    }

    Ansi.prototype["dissect"] = function (input)
    {
        this.input = input
    
        this.diss = []
        this.text = ""
        this.tokenize()
        return [this.text,this.diss]
    }

    Ansi.prototype["tokenize"] = function ()
    {
        var addStyle, addText, ansiCode, ansiHandler, ansiMatch, bg, delStyle, fg, handler, i, invert, length, process, resetStyle, setBG, setFG, st, start, toHighIntensity, tokens

        start = 0
        ansiHandler = 2
        ansiMatch = false
        invert = false
        fg = bg = ''
        st = []
        resetStyle = function ()
        {
            fg = bg = ''
            invert = false
            return st = []
        }
        addStyle = function (style)
        {
            if (!(_k_.in(style,st)))
            {
                return st.push(style)
            }
        }
        delStyle = function (style)
        {
            return st.splice(st.indexOf(style),1)
        }
        setFG = function (cs)
        {
            if (cs.length === 5)
            {
                return fg = `rgb(${cs[2]},${cs[3]},${cs[4]})`
            }
            else
            {
                return fg = STYLES[`f${cs[2]}`]
            }
        }
        setBG = function (cs)
        {
            if (cs.length === 5)
            {
                return bg = `rgb(${cs[2]},${cs[3]},${cs[4]})`
            }
            else
            {
                return bg = STYLES[`b${cs[2]}`]
            }
        }
        addText = (function (t)
        {
            var addMatch, addSpace, i, match, mstrt, space, sstrt

            start = this.text.length
            match = ''
            mstrt = start
            space = ''
            sstrt = start
            addMatch = (function ()
            {
                var style

                if (match.length)
                {
                    style = ''
                    if (invert)
                    {
                        if (bg.length)
                        {
                            style += `color:${bg};`
                        }
                        else
                        {
                            style += 'color:#000;'
                        }
                        if (fg.length)
                        {
                            style += `background-color:${fg};`
                        }
                        else
                        {
                            style += 'background-color:#fff;'
                        }
                    }
                    else
                    {
                        if (fg.length)
                        {
                            style += `color:${fg};`
                        }
                        if (bg.length)
                        {
                            style += `background-color:${bg};`
                        }
                    }
                    if (st.length)
                    {
                        style += st.join(';')
                    }
                    this.diss.push({match:match,start:mstrt,styl:style})
                    return match = ''
                }
            }).bind(this)
            addSpace = (function ()
            {
                if (space.length)
                {
                    this.diss.push({match:space,start:sstrt,styl:`background-color:${bg};`})
                    return space = ''
                }
            }).bind(this)
            for (i = 0; i < t.length; i++)
            {
                if (t[i] !== ' ')
                {
                    if (match === '')
                    {
                        mstrt = start + i
                    }
                    match += t[i]
                    addSpace()
                }
                else
                {
                    if (bg.length)
                    {
                        if (space === '')
                        {
                            sstrt = start + i
                        }
                        space += t[i]
                    }
                    addMatch()
                }
            }
            addMatch()
            addSpace()
            this.text += t
            start = this.text.length
            return ''
        }).bind(this)
        toHighIntensity = function (c)
        {
            var i

            for (i = 0; i <= 7; i++)
            {
                if (c === STYLES[`f${i}`])
                {
                    return STYLES[`f${8 + i}`]
                }
            }
            return c
        }
        ansiCode = function (m, c)
        {
            var code, cs

            ansiMatch = true
            if (c.trim().length === 0)
            {
                c = '0'
            }
            cs = c.trimRight(';').split(';')
            var list = _k_.list(cs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                code = list[_a_]
                code = parseInt(code,10)
                switch (code)
                {
                    case 0:
                        resetStyle()
                        break
                    case 1:
                        addStyle('font-weight:bold')
                        fg = toHighIntensity(fg)
                        break
                    case 2:
                        addStyle('opacity:0.5')
                        break
                    case 4:
                        addStyle('text-decoration:underline')
                        break
                    case 7:
                        invert = true
                        break
                    case 27:
                        invert = false
                        break
                    case 8:
                        addStyle('display:none')
                        break
                    case 9:
                        addStyle('text-decoration:line-through')
                        break
                    case 39:
                        fg = STYLES["f15"]
                        break
                    case 49:
                        bg = STYLES["b0"]
                        break
                    case 38:
                        setFG(cs)
                        break
                    case 48:
                        setBG(cs)
                        break
                    case 28:
                        delStyle('display:none')
                        break
                    case 22:
                        delStyle('font-weight:bold')
                        delStyle('opacity:0.5')
                        break
                    default:
                        if ((30 <= code && code <= 37))
                    {
                        fg = STYLES[`f${code - 30}`]
                    }
                    else if ((40 <= code && code <= 47))
                    {
                        bg = STYLES[`b${code - 40}`]
                    }
                    else if ((90 <= code && code <= 97))
                    {
                        fg = STYLES[`f${8 + code - 90}`]
                    }
                    else if ((100 <= code && code <= 107))
                    {
                        bg = STYLES[`b${8 + code - 100}`]
                    }
                }

                if (_k_.in(code,[38,48]))
                {
                    break
                }
            }
            return ''
        }
        tokens = [{pattern:/^\x08+/,sub:''},{pattern:/^\x1b\[[012]?K/,sub:''},{pattern:/^\x1b\[((?:\d{1,3};?)+|)m/,sub:ansiCode},{pattern:/^\x1b\[?[\d;]{0,3}/,sub:''},{pattern:/^([^\x1b\x08\n]+)/,sub:addText}]
        process = (function (handler, i)
        {
            if (i > ansiHandler && ansiMatch)
            {
                return
            }
            ansiMatch = false
            return this.input = this.input.replace(handler.pattern,handler.sub)
        }).bind(this)
        while ((length = this.input.length) > 0)
        {
            var list = _k_.list(tokens)
            for (i = 0; i < list.length; i++)
            {
                handler = list[i]
                process(handler,i)
            }
            if (this.input.length === length)
            {
                break
            }
        }
    }

    return Ansi
})()

initStyles()
Ansi.c256 = Ansi.colors()
export default Ansi;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYW5zaS5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvYW5zaS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sV0FBQTs7QUFJTixVQUVJLEdBQUssT0FDTCxHQUFLLE9BQ0wsR0FBSyxPQUNMLEdBQUssT0FDTCxHQUFLLE9BQ0wsR0FBSyxPQUNMLEdBQUssT0FDTCxHQUFLLE9BRUwsR0FBSyxPQUNMLEdBQUssT0FDTCxJQUFLLE9BQ0wsSUFBSyxPQUNMLElBQUssT0FDTCxJQUFLLE9BQ0wsSUFBSyxPQUNMLElBQUssT0FFTCxHQUFLLE9BQ0wsR0FBSyxPQUNMLEdBQUssT0FDTCxHQUFLLE9BQ0wsR0FBSyxPQUNMLEdBQUssT0FDTCxHQUFLLE9BQ0wsR0FBSyxPQUVMLEdBQUssT0FDTCxHQUFLLE9BQ0wsSUFBSyxPQUNMLElBQUssT0FDTCxJQUFLLE9BQ0wsSUFBSyxPQUNMLElBQUssT0FDTCxJQUFLOztTQUVULGFBQWM7O0lBQ1YsTUFBTSxJQUFJLFNBQVM7V0FDYixJQUFJLFNBQVM7O1FBQU8sVUFBVTs7V0FDcEM7OztTQUVKOzs7O1NBQ1EsTUFBTyxVQUFHOzthQUNOLFFBQVMsWUFBRzs7aUJBQ1IsT0FBUSxXQUFHOztnQkFDWCxJQUFJLE1BQU0sTUFBTSxPQUFPLFFBQVEsS0FBSztnQkFDcEMsSUFBTyxNQUFRLElBQU8sTUFBUSxLQUFLLEtBQVE7Z0JBQzNDLElBQU8sUUFBUSxJQUFPLFFBQVEsS0FBSyxLQUFRO2dCQUMzQyxJQUFPLE9BQVEsSUFBTyxPQUFRLEtBQUssS0FBUTtnQkFDM0MsZ0RBQWdDLEVBQUcsRUFBRyxtREFBWix3QkFBbkIsWUFBWSxtQ0FBdUIsS0FBSztnQkFDL0MsV0FBVyxXQUFXO2dCQUN0QixXQUFXLFdBQVc7Ozs7U0FFOUIsT0FBUSxXQUFHOztRQUNYLElBQUksT0FBSztRQUNULElBQUksWUFBWSxPQUFLLEtBQUs7UUFDMUIsV0FBVyxXQUFXLElBQUksSUFBSTtRQUM5QixXQUFXLFdBQVcsSUFBSSxJQUFJOzs7O0FBRXJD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
