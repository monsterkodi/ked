var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, k: {f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m',F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m',RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',or:(x,z)=>Math.min(255,Math.round(30+25*x+(z-x)*25*Math.max(0,z-5)*0.2)),og:(x,z)=>Math.min(255,Math.round(10+25*x+(z-x)*25*Math.max(0,z-5)*0.2)),ob:(x,z)=>Math.min(255,Math.round(40+24*x+(z-x)*24*Math.max(0,z-5)*0.2)),d:(r,g,b,z)=>_k_.k.rgb(_k_.k.or(r,z),_k_.k.og(g,z),_k_.k.ob(b,z)),r:(i)=>_k_.k.d(i,0,0,i),g:(i)=>_k_.k.d(0,i,0,i),b:(i)=>_k_.k.d(0,0,i,i),y:(i)=>_k_.k.d(i,i,0,i),m:(i)=>_k_.k.d(i,0,i,i),c:(i)=>_k_.k.d(0,i,i,i),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}};_k_.r2=_k_.k.F256(_k_.k.r(2));_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.b2=_k_.k.F256(_k_.k.b(2));_k_.b3=_k_.k.F256(_k_.k.b(3));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.b7=_k_.k.F256(_k_.k.b(7))

var LineMap, NodeSourceMap, SourceMap

import kstr from "../kxk/kstr.js"
import slash from "../kxk/slash.js"
import nfs from "../kxk/nfs.js"

import module from "module"

NodeSourceMap = module.SourceMap

SourceMap = (function ()
{
    function SourceMap (source, name)
    {
        this.source = source
        this.name = name
    
        this.toks = []
        this.lines = []
        this.stripped = 0
        this.verbose = false
    }

    SourceMap.prototype["verb"] = function (...args)
    {
        if (this.verbose)
        {
            return console.log(...args)
        }
    }

    SourceMap.prototype["mark"] = function (s, tok)
    {
        var i

        this.toks.push([s,tok])
        i = this.toks.length - 1
        return s + '\u0001' + i + '\u0001'
    }

    SourceMap.prototype["plain"] = function (s)
    {
        return s.replaceAll(/\u0001\d+\u0001/g,'')
    }

    SourceMap.prototype["strip"] = function (code)
    {
        var at, chunk, col, head, js, li, m, nl, out, pos, rg, scol, sli, tc, tk, tl, tok

        if (_k_.empty(code))
        {
            return code
        }
        out = ''
        li = 0
        col = 0
        sli = 0
        scol = 0
        pos = 0
        rg = /\u0001(\d+)\u0001/g
        while ((m = rg.exec(code)))
        {
            chunk = code.slice(pos, typeof m.index === 'number' ? m.index : -1)
            nl = chunk.lastIndexOf('\n')
            if (nl >= 0)
            {
                li += chunk.split('\n').length - 1
                col = chunk.length - nl - 1
            }
            else
            {
                col += chunk.length
            }
            out += chunk
            tk = this.toks[Number(m[1])]
            if (tk)
            {
                ;[js,tok] = tk
                at = chunk.length - js.length
                if (at >= 0)
                {
                    head = at ? chunk.slice(0, typeof at === 'number' ? at : -1) : ''
                    nl = head.lastIndexOf('\n')
                    tl = sli + head.split('\n').length - 1
                    tc = nl >= 0 ? head.length - nl - 1 : scol + head.length
                    this.add([tok.line - 1,tok.col],[tl,tc],js)
                    this.stripped++
                    this.verb(_k_.b5(li),_k_.b3(col),_k_.r2(tok.line),_k_.b2(tok.col),js)
                }
                else
                {
                    this.verb(_k_.r4(`token ${tok.text} does not fit what was written`))
                }
            }
            else
            {
                this.verb(_k_.r4(`no token for tag ${m[1]}`))
            }
            pos = m.index + m[0].length
            sli = li
            scol = col
        }
        this.verb(_k_.b7('t'),this.stripped,'of',this.toks.length)
        return out + code.slice(pos)
    }

    SourceMap.prototype["done"] = function (s)
    {
        var c, li, lm, ln, ls

        ls = s.split('\n')
        this.verb(_k_.b5('d'),this.stripped,'of',this.toks.length,'tags in',ls.length,'lines,',this.lines.length,'mapped')
        this.verb(ls)
        for (li = 0; li < ls.length; li++)
        {
            ln = ls[li]
            this.verb(`${_k_.b3(kstr.lstrip,li,4)} ${ln}${_k_.r2('◂')}`)
            if (lm = this.lines[li])
            {
                var list = _k_.list(lm.columns)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    c = list[_a_]
                    if (!c)
                    {
                        continue
                    }
                    this.verb(`${_k_.r4(c.jsstr)} ${c.sourceLine} ${c.sourceColumn}`)
                }
            }
        }
    }

    SourceMap.prototype["add"] = function (source, target, jsstr)
    {
        var column, line, _122_21_

        ;[line,column] = target
        this.lines[line] = ((_122_21_=this.lines[line]) != null ? _122_21_ : new LineMap(line))
        this.lines[line].verbose = this.verbose
        return this.lines[line].add(column,source,jsstr)
    }

    SourceMap.prototype["generate"] = function ()
    {
        var buffer, file, lastColumn, lastSourceColumn, lastSourceLine, lineMap, mapping, needComma, writingline

        writingline = 0
        lastColumn = 0
        lastSourceLine = 0
        lastSourceColumn = 0
        needComma = false
        buffer = ''
        var list = _k_.list(this.lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lineMap = list[_a_]
            if (!lineMap)
            {
                continue
            }
            var list1 = _k_.list(lineMap.columns)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                mapping = list1[_b_]
                if (!mapping)
                {
                    continue
                }
                while (writingline < mapping.line)
                {
                    lastColumn = 0
                    needComma = false
                    buffer += ";"
                    writingline++
                }
                if (needComma)
                {
                    buffer += ","
                    needComma = false
                }
                buffer += this.encodeVlq(mapping.column - lastColumn)
                lastColumn = mapping.column
                buffer += this.encodeVlq(0)
                buffer += this.encodeVlq(mapping.sourceLine - lastSourceLine)
                lastSourceLine = mapping.sourceLine
                buffer += this.encodeVlq(mapping.sourceColumn - lastSourceColumn)
                lastSourceColumn = mapping.sourceColumn
                needComma = true
            }
        }
        file = slash.file(slash.swapExt(this.source,'js'))
        return {version:3,file:file,sources:[this.name || this.source],mappings:buffer}
    }

    SourceMap.prototype["jscode"] = function (v3Map)
    {
        var dataURL, encoded, sourceURL

        encoded = this.base64encode(JSON.stringify(v3Map))
        dataURL = `//# sourceMappingURL=data:application/json;base64,${encoded}`
        sourceURL = this.name ? `//# sourceURL=${this.name}` : `//# sourceURL=file://${this.source}`
        return `\n\n${dataURL}\n${sourceURL}\n`
    }

    SourceMap.prototype["decodejs"] = function (encoded)
    {
        return JSON.parse(this.base64decode(encoded))
    }

    SourceMap.prototype["sourcePosition"] = async function (file, line, col = 0)
    {
        var at, entry, map, mark, rg, sm, src, text

        text = await nfs.read(file)
        if (!text)
        {
            return
        }
        mark = 'sourceMappingURL=data:application/json;base64,'
        at = text.lastIndexOf(mark)
        if (at < 0)
        {
            return
        }
        rg = /^[A-Za-z0-9+\/=]*/.exec(text.slice((at + mark.length)))
        if (!rg[0])
        {
            return
        }
        try
        {
            map = this.decodejs(rg[0])
            sm = new NodeSourceMap(map)
            entry = sm.findEntry(line - 1,col)
        }
        catch (err)
        {
            console.error(err)
            return
        }
        if (!entry.originalSource)
        {
            return
        }
        src = slash.absolute(entry.originalSource,slash.dir(file))
        return {file:src,line:entry.originalLine + 1,col:entry.originalColumn}
    }

    SourceMap.prototype["encodeVlq"] = function (value)
    {
        var answer, nextChunk, signBit, valueToEncode, VLQ_CONTINUATION_BIT, VLQ_SHIFT, VLQ_VALUE_MASK

        VLQ_SHIFT = 5
        VLQ_CONTINUATION_BIT = 1 << VLQ_SHIFT
        VLQ_VALUE_MASK = VLQ_CONTINUATION_BIT - 1
        signBit = value < 0 ? 1 : 0
        valueToEncode = (Math.abs(value) << 1) + signBit
        answer = ''
        while (valueToEncode || !answer)
        {
            nextChunk = valueToEncode & VLQ_VALUE_MASK
            valueToEncode = valueToEncode >> VLQ_SHIFT
            if (valueToEncode)
            {
                nextChunk |= VLQ_CONTINUATION_BIT
            }
            answer += this.encodeBase64(nextChunk)
        }
        return answer
    }

    SourceMap.prototype["base64decode"] = function (src)
    {
        return Buffer.from(src,'base64').toString()
    }

    SourceMap.prototype["base64encode"] = function (src)
    {
        return Buffer.from(src).toString('base64')
    }

    SourceMap.prototype["encodeBase64"] = function (value)
    {
        var BASE64_CHARS

        BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
        return BASE64_CHARS[value]
    }

    return SourceMap
})()


LineMap = (function ()
{
    function LineMap (line)
    {
        this.line = line
    
        this.columns = []
        this.verbose = false
    }

    LineMap.prototype["verb"] = function (...args)
    {
        if (this.verbose)
        {
            return console.log(...args)
        }
    }

    LineMap.prototype["add"] = function (column, srcloc, jsstr)
    {
        var sourceColumn, sourceLine

        ;[sourceLine,sourceColumn] = srcloc
        if (this.columns[column])
        {
            this.verb(`LineMap has column ${column}`,sourceLine,sourceColumn)
            return
        }
        return this.columns[column] = {line:this.line,column:column,sourceLine:sourceLine,sourceColumn:sourceColumn,jsstr:jsstr}
    }

    return LineMap
})()

export default SourceMap;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3JjbWFwLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvc3JjbWFwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxXQUFOO09BQVcsWUFBWDtPQUFpQixVQUFqQjs7T0FDSCxhQUFBOztBQUtKLGdCQUFnQixPQUFPOztBQUV0QixhQUFEOzthQUVJLFdBQUssUUFBUzs7UUFBVjtRQUFTOztRQUVULEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxXQUFXO1FBQ1osS0FBQyxVQUFXOzs7eUJBRWhCLHNCQUFNOztZQUE4QixLQUFDOzttQkFBdEIsUUFBUSxPQUFJOzs7O3lCQUkzQixtQkFBTyxHQUFHOzs7O1FBRU4sS0FBQyxLQUFLLE1BQU0sRUFBRztRQUNmLElBQUksS0FBQyxLQUFLLFNBQU87ZUFDakIsSUFBSSxXQUFXLElBQUk7Ozt5QkFNdkIsb0JBQVE7O2VBQU0sRUFBRSxXQUFXLG1CQUFvQjs7O3lCQUsvQyxvQkFBUTs7OztzQkFFWTs7bUJBQWQ7O1FBRUYsTUFBTztRQUNQLEtBQU87UUFDUCxNQUFPO1FBQ1AsTUFBTztRQUNQLE9BQU87UUFDUCxNQUFPO1FBQ1AsS0FBTztnQkFFQSxJQUFJLEdBQUcsS0FBSzs7WUFFZixRQUFRLFdBQUssWUFBTSxFQUFFLHFCQUFGLEVBQUU7WUFDckIsS0FBUSxNQUFNLFlBQVk7Z0JBRXZCLE1BQU07O2dCQUNMLE1BQU8sTUFBTSxNQUFNLE1BQU0sU0FBUztnQkFDbEMsTUFBTyxNQUFNLFNBQVMsS0FBSzs7OztnQkFFM0IsT0FBTyxNQUFNOztZQUVqQixPQUFPO1lBU1AsS0FBSyxLQUFDLEtBQUssT0FBTyxFQUFFO2dCQUVqQjs7a0JBRUUsR0FBSSxPQUFPO2dCQUNaLEtBQU0sTUFBTSxTQUFTLEdBQUc7b0JBRXJCLE1BQU07O29CQUVMLE9BQVUsS0FBUSxZQUFNLFVBQUksa0JBQUEsV0FBUztvQkFDckMsS0FBTyxLQUFLLFlBQVk7b0JBQ3hCLEtBQU8sTUFBTSxLQUFLLE1BQU0sTUFBTSxTQUFTO29CQUN2QyxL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
//# sourceURL=../../kode/kode/srcmap.kode
