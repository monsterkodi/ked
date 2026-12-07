var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }};_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w8=_k_.k.F256(_k_.k.w(8))

var actExt, addAndJoinValues, addValue, addValues, afterWord, allLines, bangComment, base, blockComment, blocked, chunk, chunked, chunkIndex, codeTypes, coffeePunct, coffeeWord, commentHeader, commentStyle, commentStyles, cppMacro, cppPointer, cppWord, cssWord, dashArrow, dict, dissect, escape, ext, extStack, extTop, file, FILEXT, fillBangComment, fillComment, float, FLOAT, funcArgs, getChunk, getmatch, getValue, handl, handler, handlers, hashComment, hashed, HEADER, HEX, HEXNUM, hnd, interpolation, jsonPunct, jsonWord, jsPunct, jsWord, keyword, kodePunct, KODESYMS, kodeWord, kolorize, kolorizeChunks, kolorPunct, LI, line, luaComment, luaString, mdCloses, mdOrdered, mdPunct, mdRule, MDSPAN, mdString, mdTag, mdUnderscore, mmMacro, mmString, NEWLINE, nimComment, noonComment, noonIndex, noonIndexClass, noonIndexEntry, noonIndexStart, noonKey, noonProp, noonPunct, noonWord, notCode, number, NUMBER, obj, parse, popExt, popStack, property, punct, PUNCT, pushExt, pushStack, ranges, regexp, RULES, setValue, shPunct, simpleString, slashComment, SPACE, spaced, stack, stacked, stackTop, starComment, swtch, syntax, thisCall, todoBox, topType, tripleRegexp, tripleString, TYPEMARKS, TYPEWORDS, UNICODE, unicodeDoc, unicodeKey, urlPunct, urlWord, wordKey, xmlPunct

import fs from "fs"
import path from "path"

import kseg from "../kxk/kseg.js"

import klor from "../kxk/klor.js"

import extlang from "./extlang.js"
let exts = extlang.exts
let lang = extlang.lang

swtch = {pug:{script:{next:'.',to:'js',indent:1}},md:{coffeescript:{turd:'```',to:'coffee',end:'```',add:'code triple'},javascript:{turd:'```',to:'js',end:'```',add:'code triple'}}}
var list = _k_.list(exts)
for (var _a_ = 0; _a_ < list.length; _a_++)
{
    ext = list[_a_]
    swtch.md[ext] = {turd:'```',to:ext,end:'```',add:'code triple'}
}
SPACE = /\s/
HEADER = /^[0█]+$/u
PUNCT = /[^\wäöüßÄÖÜáéíóúÁÉÍÓÚñÑçÇàèìòùÀÈÌÒÙâêîôûÂÊÎÔÛãõÃÕåÅæÆœŒøØłŁđĐÀËÏÐÝÞëïðþÿĀ-ſ]+/u
NUMBER = /^\d+$/
FLOAT = /^\d+f$/
HEXNUM = /^0x[a-fA-F\d]+$/
HEX = /^[a-fA-F\d]+$/
NEWLINE = /\r?\n/
LI = /(\sli\d\s|\sh\d\s)/
UNICODE = {kode:'■□▪◆●◯▸➜⮐…',latin:[[0x00c0,0x00d6],[0x00d8,0x00f6],[0x00f8,0x024f],[0x1e00,0x1eff]],greek:[[0x0370,0x03ff],[0x1f00,0x1fff]],cyrillic:[[0x0400,0x052f],[0x2de0,0x2dff],[0xa640,0xa69f]],symbol:[[0x00a1,0x00bf],[0x00d7,0x00d7],[0x00f7,0x00f7]],punct:[[0x2010,0x205e]],arrow:[[0x2190,0x21ff],[0x27f0,0x27ff],[0x2900,0x297f],[0x2b00,0x2bff]],math:[[0x2200,0x22ff],[0x2a00,0x2aff]],box:[[0x2500,0x259f]],geometric:[[0x25A0,0x25ff]],cjk:[[0x3040,0x30ff],[0x4e00,0x9fff],[0xac00,0xd7af]]}

unicodeKey = function (ch)
{
    var cp, key, r, val

    for (key in UNICODE)
    {
        val = UNICODE[key]
        if (_k_.isStr(val) && val.includes(ch))
        {
            return key
        }
    }
    cp = ch.codePointAt(0)
    for (key in UNICODE)
    {
        val = UNICODE[key]
        if (_k_.isArr(val))
        {
            var list1 = _k_.list(val)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                r = list1[_b_]
                if ((r[0] <= cp && cp <= r[1]))
                {
                    return key
                }
            }
        }
    }
    return null
}

wordKey = function (segs)
{
    var ch, k, key, sg

    key = null
    var list1 = _k_.list(segs)
    for (var _c_ = 0; _c_ < list1.length; _c_++)
    {
        sg = list1[_c_]
        ch = kseg.str(sg)
        if (ch.codePointAt(0) < 0x80)
        {
            return null
        }
        k = unicodeKey(ch)
        if (!k || (key && k !== key))
        {
            return null
        }
        key = k
    }
    return key
}

unicodeDoc = function ()
{
    var b, bases, BASES, ch, cp, cs, head, hex, key, ms, pairs, printable, r, rows, s, val, _95_27_

    printable = function (c)
    {
        return !/[\p{Cn}\p{M}\p{Cs}\p{Co}\p{Cc}\p{Cf}\p{Z}]/u.test(c) && c.normalize('NFC') === c
    }
    hex = function (n)
    {
        return '0x' + n.toString(16).padStart(4,'0')
    }
    rows = function (cs)
    {
        var i, r

        r = []
        for (i = 0; i < cs.length; i += 32)
        {
            r.push(cs.slice(i,i + 32).join(' '))
        }
        return r.join('\n')
    }
    BASES = {cyrillic:'аоеи',greek:'αοει',latin:'aoei',cjk:'あいうえ'}
    pairs = function (ps)
    {
        var i, r

        r = []
        for (i = 0; i < ps.length; i += 10)
        {
            r.push(ps.slice(i,i + 10).join('  '))
        }
        return r.join('\n')
    }
    s = '# kulur\n\n'
    for (key in UNICODE)
    {
        val = UNICODE[key]
        s += `## ${key}\n\n`
        if (_k_.isStr(val))
        {
            s += Array.from(val).join(' ') + '\n\n'
            continue
        }
        bases = ((_95_27_=BASES[key]) != null ? _95_27_ : 'aoei')
        var list1 = _k_.list(val)
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            r = list1[_d_]
            head = `${hex(r[0])} - ${hex(r[1])}`
            cs = []
            ms = []
            for (cp = r[0]; cp <= r[1]; cp++)
            {
                ch = String.fromCodePoint(cp)
                if (printable(ch))
                {
                    cs.push(ch)
                }
                else if (/^\p{M}$/u.test(ch))
                {
                    b = bases[ms.length % bases.length]
                    if ((b + ch).normalize('NFC') === b + ch)
                    {
                        ms.push(b + ' ' + b + ch)
                    }
                }
            }
            if (_k_.empty(cs))
            {
                s += head + `  ■ ${ms.length} combining marks\n\n` + pairs(ms) + '\n\n'
                continue
            }
            if (cs.length > 320)
            {
                s += head + `  ■ 320 □ ${cs.length}\n\n` + rows(cs.slice(0,160)) + '\n...\n' + rows(cs.slice(-160)) + '\n\n'
            }
            else
            {
                s += head + `  ■ ${cs.length}\n\n` + rows(cs) + '\n\n'
            }
            if (!_k_.empty(ms))
            {
                s += `combining marks  ■ ${ms.length}\n\n` + pairs(ms) + '\n\n'
            }
        }
    }
    s += '## outside of the table\n\n'
    s += '✔ ✘ ☀ ★ 😀 🌈 get plain `text unicode`, © ° ± are `symbol`, ASCII like , ; ( ) stays `punct`.\n'
    return s
}
codeTypes = ['interpolation','code triple']

base = function (s)
{
    if (!s)
    {
        return ''
    }
    if (s.length === 1)
    {
        return s
    }
    return String.fromCodePoint(s.codePointAt(0))
}

chunked = function (segls, ext)
{
    var b, chnk, chnk2, chnks, chunkd, chunks, clss, l, lastWord, lastWordIndex, lineno, m, pushLastWord, s, segIndex, segs, sg, tb, ti, turd, uniko, widths, wsum

    if (ext[0] === '.')
    {
        ext = ext.slice(1)
    }
    if (!(_k_.in(ext,exts)))
    {
        ext = 'txt'
    }
    lineno = 0
    chunkd = []
    var list1 = _k_.list(segls)
    for (var _e_ = 0; _e_ < list1.length; _e_++)
    {
        segs = list1[_e_]
        segs = kseg.segl(segs)
        chnks = {chunks:[],chars:0,index:lineno++,number:lineno,ext:ext}
        chunkd.push(chnks)
        if (_k_.empty(segs))
        {
            continue
        }
        chunks = kseg.chunks(kseg.detab(segs))
        if (_k_.empty(chunks))
        {
            continue
        }
        widths = [0]
        wsum = 0
        var list2 = _k_.list(segs)
        for (var _f_ = 0; _f_ < list2.length; _f_++)
        {
            sg = list2[_f_]
            wsum += kseg.segWidth(sg)
            widths.push(wsum)
        }
        lastWord = null
        lastWordIndex = -1
        pushLastWord = function ()
        {
            var clss, wk

            if (lastWord !== null)
            {
                wk = wordKey(lastWord)
                clss = (wk ? 'text unicode ' + wk : 'text')
                chnks.chunks.push({start:widths[lastWordIndex],length:kseg.width(lastWord),match:kseg.str(lastWord),text:kseg.str(lastWord),clss:clss})
                lastWord = null
                return lastWordIndex = -1
            }
        }
        var list3 = _k_.list(chunks)
        for (var _10_ = 0; _10_ < list3.length; _10_++)
        {
            chnk = list3[_10_]
            pushLastWord()
            var list4 = _k_.list(chnk.segl)
            for (segIndex = 0; segIndex < list4.length; segIndex++)
            {
                s = list4[segIndex]
                b = base(s)
                if (m = PUNCT.exec(b))
                {
                    pushLastWord()
                    turd = ''
                    ti = segIndex
                    while (ti < chnk.segl.length)
                    {
                        tb = base(chnk.segl[ti])
                        if (!PUNCT.test(tb))
                        {
                            break
                        }
                        turd += tb
                        ti += 1
                    }
                    clss = 'punct'
                    uniko = unicodeKey(b)
                    if (uniko === 'kode')
                    {
                        clss = 'punct'
                    }
                    else if (uniko)
                    {
                        clss = 'text unicode ' + uniko
                    }
                    else if (b.charCodeAt(0) >= 2000)
                    {
                        clss = 'text unicode'
                    }
                    else
                    {
                        clss = 'punct'
                        if (_k_.in(b,[',',';','{','}','(',')']))
                        {
                            clss += ' minor'
                        }
                    }
                    chnk2 = {start:widths[chnk.index + segIndex],length:kseg.segWidth(s),match:b,text:s,turd:turd,clss:clss}
                    if (uniko === 'kode')
                    {
                        chnk2.kodesym = true
                    }
                    chnks.chunks.push(chnk2)
                }
                else
                {
                    if (lastWord === null)
                    {
                        lastWord = []
                        lastWordIndex = chnk.index + segIndex
                    }
                    lastWord.push(s)
                }
            }
        }
        pushLastWord()
        if (chnks.chunks.length)
        {
            l = _k_.last(chnks.chunks)
            chnks.chars = l.start + l.length
        }
    }
    return chunkd
}
extStack = []
stack = []
handl = []
extTop = null
stackTop = null
notCode = false
topType = ''
ext = ''
line = null
chunk = null
chunkIndex = 0
allLines = []

fillComment = function (n)
{
    var c, i, mightBeHeader, restChunks

    for (i = 0; i < n; i++)
    {
        addValue(i,'comment')
    }
    if (chunkIndex < line.chunks.length - n)
    {
        restChunks = line.chunks.slice(chunkIndex + n)
        mightBeHeader = true
        var list1 = _k_.list(restChunks)
        for (var _12_ = 0; _12_ < list1.length; _12_++)
        {
            c = list1[_12_]
            c.clss = 'comment'
            if (mightBeHeader && !HEADER.test(c.match))
            {
                mightBeHeader = false
            }
        }
        if (mightBeHeader)
        {
            var list2 = _k_.list(restChunks)
            for (var _13_ = 0; _13_ < list2.length; _13_++)
            {
                c = list2[_13_]
                c.clss += ' header'
            }
        }
    }
    return line.chunks.length - chunkIndex + n
}

bangComment = function (n, name)
{
    var c

    addAndJoinValues(n,`comment ${name}`)
    var list1 = _k_.list(line.chunks.slice(chunkIndex + 1))
    for (var _14_ = 0; _14_ < list1.length; _14_++)
    {
        c = list1[_14_]
        c.clss = `comment ${name}`
    }
    return line.chunks.length - chunkIndex
}

hashComment = function ()
{
    if (stackTop && topType !== 'regexp triple')
    {
        return
    }
    if (stackTop && stackTop.lineno === line.number)
    {
        return
    }
    return fillBangComment()
}

fillBangComment = function ()
{
    if (chunk.match === "#")
    {
        if ((chunk.turd != null ? chunk.turd.startsWith('#!') : undefined))
        {
            return bangComment(2,'bang!')
        }
        if ((chunk.turd != null ? chunk.turd.startsWith('##') : undefined))
        {
            return bangComment(2,'bang')
        }
        return fillComment(1)
    }
}

noonComment = function ()
{
    if (stackTop)
    {
        return
    }
    if (chunkIndex === 0)
    {
        return fillBangComment()
    }
}

slashComment = function ()
{
    if (stackTop)
    {
        return
    }
    if ((chunk.turd != null ? chunk.turd.startsWith("//") : undefined))
    {
        return fillComment(2)
    }
}

blockComment = function ()
{
    var type

    if (!chunk.turd || chunk.turd.length < 3)
    {
        return
    }
    type = 'comment triple'
    if (topType && !(_k_.in(topType,['interpolation',type])))
    {
        return
    }
    if (chunk.turd.slice(0, 3) === '###')
    {
        if (topType === type)
        {
            popStack()
        }
        else
        {
            pushStack({type:type,strong:true})
        }
        return addAndJoinValues(3,type)
    }
}

nimComment = function ()
{
    var type

    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    type = 'comment triple'
    if (topType && !(_k_.in(topType,['interpolation',type])))
    {
        return
    }
    if (_k_.in(chunk.turd.slice(0, 3),["#[","]#"]))
    {
        if (topType === type)
        {
            popStack()
        }
        else
        {
            pushStack({type:type,strong:true})
        }
        return addAndJoinValues(2,type)
    }
}

luaComment = function ()
{
    var type

    if (stackTop)
    {
        return
    }
    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    if ((chunk.turd != null ? chunk.turd.startsWith("--") : undefined))
    {
        fillComment(2)
        return
    }
    if (chunk.turd.length < 2)
    {
        return
    }
    type = 'comment triple'
    if (_k_.in(chunk.turd.slice(0, 5),["--[[","--]]"]))
    {
        if (topType === type)
        {
            popStack()
        }
        else
        {
            pushStack({type:type,strong:true})
        }
        return addAndJoinValues(4,type)
    }
}

starComment = function ()
{
    var type

    if (!chunk.turd)
    {
        return
    }
    type = 'comment triple'
    if (topType && topType !== type)
    {
        return
    }
    if (chunk.turd.slice(0, 2) === '/*' && !topType)
    {
        pushStack({type:type,strong:true})
        return addValues(2,type)
    }
    if (chunk.turd.slice(0, 2) === '*/' && topType === type)
    {
        popStack()
        return addValues(2,type)
    }
}

funcArgs = function ()
{
    var before, ch, chs, depth, hi, i, m, open, prev, turd

    if (notCode)
    {
        return
    }
    if (!chunk.turd)
    {
        return
    }
    turd = (chunk.turd[0] === '◯' ? chunk.turd.slice(1, 3) : chunk.turd.slice(0, 2))
    if (_k_.in(turd[0],'=-') && turd[1] === '>')
    {
        prev = getChunk(-1)
        if ((prev != null ? prev.match : undefined) === ':')
        {
            return
        }
        chs = line.chunks
        if ((prev != null ? prev.match : undefined) === ')')
        {
            depth = 0
            open = -1
            i = chunkIndex - 1
            while (i >= 0)
            {
                m = chs[i].match
                if (m === ')')
                {
                    depth++
                }
                else if (m === '(')
                {
                    depth--
                    if (depth === 0)
                    {
                        open = i
                        break
                    }
                }
                i--
            }
            if (open < 0)
            {
                return
            }
            if (open > 0)
            {
                before = chs[open - 1]
                if (before.start + before.length === chs[open].start && !(_k_.in(before.match,'(,')))
                {
                    return
                }
            }
            chs[open].clss = 'punct function argument'
            prev.clss = 'punct function argument'
            var list1 = _k_.list(chs.slice(open + 1, chunkIndex - 1))
            for (var _15_ = 0; _15_ < list1.length; _15_++)
            {
                ch = list1[_15_]
                if (_k_.in(ch.clss,['function call','text']))
                {
                    ch.clss = 'function argument'
                }
            }
            return
        }
        hi = (chs[0].match === '@' ? 1 : 0)
        if (_k_.in((chs[hi] != null ? chs[hi].clss : undefined),['text','dictionary key']) && _k_.in((chs[hi + 1] != null ? chs[hi + 1].match : undefined),':='))
        {
            var list2 = _k_.list(chs.slice(hi + 2, typeof chunkIndex === 'number' ? chunkIndex : -1))
            for (var _16_ = 0; _16_ < list2.length; _16_++)
            {
                ch = list2[_16_]
                if (_k_.in(ch.clss,['function call','text']))
                {
                    ch.clss = 'function argument'
                }
            }
        }
    }
    return
}

dashArrow = function ()
{
    var markFunc

    if (notCode)
    {
        return
    }
    markFunc = function ()
    {
        if (line.chunks[0].clss === 'text')
        {
            if (line.chunks[1].match === '=' && line.chunks[2].match !== '>')
            {
                line.chunks[0].clss = 'function'
                return line.chunks[1].clss += ' function'
            }
            else if (line.chunks[1].match === ':')
            {
                line.chunks[0].clss = 'method'
                return line.chunks[1].clss += ' method'
            }
        }
    }
    if (chunk.turd)
    {
        if (chunk.turd.startsWith('◯->'))
        {
            markFunc()
            addValue(0,'function async')
            addValue(1,'function tail')
            addValue(2,'function head')
            if (line.chunks[0].clss === 'dictionary key' || (line.chunks[0].turd != null ? line.chunks[0].turd.slice(0, 2) : undefined) === '@:')
            {
                line.chunks[0].clss = 'method'
                line.chunks[1].clss = 'punct method'
            }
            else if (line.chunks[0].match === '@' && line.chunks[1].clss === 'dictionary key')
            {
                line.chunks[0].clss = 'punct method class'
                line.chunks[1].clss = 'method class'
                line.chunks[2].clss = 'punct method class'
            }
            return 3
        }
        if (chunk.turd.startsWith('◯=>'))
        {
            markFunc()
            addValue(0,'function bound async')
            addValue(1,'function bound tail')
            addValue(2,'function bound head')
            if (line.chunks[0].clss === 'dictionary key')
            {
                line.chunks[0].clss = 'method'
                line.chunks[1].clss = 'punct method'
            }
            return 3
        }
        if (chunk.turd.startsWith('->'))
        {
            markFunc()
            if (line.chunks[0].clss === 'dictionary key' || (line.chunks[0].turd != null ? line.chunks[0].turd.slice(0, 2) : undefined) === '@:')
            {
                line.chunks[0].clss = 'method'
                line.chunks[1].clss = 'punct method'
            }
            else if (line.chunks[0].match === '@' && line.chunks[1].clss === 'dictionary key')
            {
                line.chunks[0].clss = 'punct method class'
                line.chunks[1].clss = 'method class'
                line.chunks[2].clss = 'punct method class'
            }
            return addAndJoinValues(2,'function')
        }
        if (chunk.turd.startsWith('=>'))
        {
            markFunc()
            if (line.chunks[0].clss === 'dictionary key')
            {
                line.chunks[0].clss = 'method'
                line.chunks[1].clss = 'punct method'
            }
            return addAndJoinValues(2,'function bound')
        }
    }
}

cppPointer = function ()
{
    if (notCode)
    {
        return
    }
    if (chunk.turd)
    {
        if (chunk.turd.startsWith('->'))
        {
            addValue(0,'arrow tail')
            addValue(1,'arrow head')
            return 2
        }
    }
}

commentHeader = function ()
{
    if (topType === 'comment triple')
    {
        if (HEADER.test(chunk.match))
        {
            chunk.clss = 'comment triple header'
            return 1
        }
    }
}

kolorPunct = function ()
{
    if (notCode)
    {
        return
    }
    if (_k_.in(chunk.match,'◌'))
    {
        return addValue(0,'range')
    }
}

kodePunct = function ()
{
    var next, prev, prevEnd

    if (notCode)
    {
        return
    }
    if (_k_.in(chunk.match,'▸➜…'))
    {
        return addValue(0,'keyword')
    }
    if (_k_.in(chunk.match,'⮐'))
    {
        return addValue(0,'keyword return')
    }
    if (_k_.in(chunk.match,'■'))
    {
        return addValue(0,'function class')
    }
    if (_k_.in(chunk.match,'□'))
    {
        return addValue(0,'keyword extends')
    }
    if (next = getChunk(1))
    {
        if (_k_.in(chunk.match,'◯') && !(_k_.in(next.match,'-=')))
        {
            return addValue(0,'await')
        }
        if (_k_.in(chunk.turd,['==','!=','>=','<=']))
        {
            addValue(0,'compare')
            addValue(1,'compare')
            return 2
        }
        if (_k_.in(chunk.match,'<>') && !chunk.turd)
        {
            return addValue(0,'compare')
        }
        if (_k_.in(chunk.match,'◆'))
        {
            if (_k_.in(next.match,['dir','file','main']))
            {
                addValue(0,'keyword')
                setValue(1,'keyword')
                return 2
            }
        }
    }
    if (prev = getChunk(-1))
    {
        if (prev.clss.endsWith('require') && chunk.match !== '"')
        {
            setValue(0,'punct require')
            return 1
        }
        if ((chunk.turd != null ? chunk.turd.startsWith('..') : undefined) && prev.match !== '.')
        {
            if (chunk.turd[2] !== '.')
            {
                return addValues(2,'range')
            }
            if (chunk.turd[3] !== '.')
            {
                return addValues(3,'range')
            }
        }
        if (prev.clss.startsWith('text') || prev.clss === 'property')
        {
            prevEnd = prev.start + prev.length
            if (chunk.match === '(' && prevEnd === chunk.start)
            {
                return thisCall()
            }
            else if (prevEnd < chunk.start)
            {
                if (chunkIndex === 1 || _k_.in((getChunk(-2) != null ? getChunk(-2).match : undefined),['⮐','=','return']))
                {
                    if (_k_.in(chunk.match,'@[({"\''))
                    {
                        return thisCall()
                    }
                    else if (_k_.in(chunk.match,'+-/'))
                    {
                        next = getChunk(1)
                        if (!next || next.match !== '=' && next.start === chunk.start + 1)
                        {
                            return thisCall()
                        }
                    }
                }
            }
        }
    }
}

kodeWord = function ()
{
    var c, prev

    if (notCode)
    {
        return
    }
    if (chunk.match === 'use')
    {
        if ((getChunk(1) != null ? getChunk(1).start : undefined) > chunk.start + chunk.length)
        {
            setValue(0,'keyword require')
            return 1
        }
        else
        {
            setValue(0,'text')
            return 0
        }
    }
    if (prev = getChunk(-1))
    {
        if (prev.match === 'use')
        {
            setValue(0,'require')
            return 1
        }
        if (prev.match === '▸')
        {
            if (_k_.empty(getChunk(-2)))
            {
                var list1 = _k_.list(line.chunks.slice(chunkIndex))
                for (var _17_ = 0; _17_ < list1.length; _17_++)
                {
                    c = list1[_17_]
                    c.clss = 'section' + ((prev.start === 0 ? ' top' : ''))
                }
                return line.chunks.length - chunkIndex
            }
        }
        if (_k_.in(prev.match,['class','extends','function','■','□']))
        {
            setValue(0,'class')
            return 1
        }
        if (prev.match === 'is' && _k_.in(chunk.match,['str','num','obj','arr','func','elem']))
        {
            setValue(0,'keyword')
            return 1
        }
        if (chunk.clss.startsWith('keyword'))
        {
            return 1
        }
        if (prev.match === '@')
        {
            addValue(-1,'this')
            addValue(0,'this')
            return 1
        }
        if (prev.clss.endsWith('require'))
        {
            addValue(0,'require')
            if (prev.clss.endsWith('punct require') && _k_.in(prev.match,'▪◆●'))
            {
                addValue(0,'string')
            }
            else if (chunkIndex === line.chunks.length - 1)
            {
                addValue(0,'string')
            }
            return 1
        }
        if (prev.clss.endsWith('require string'))
        {
            addValue(0,'require string')
            return 1
        }
        if ((prev.clss.startsWith('text') || prev.clss === 'property') && prev.start + prev.length < chunk.start)
        {
            if (chunkIndex === 1 || _k_.in((getChunk(-2) != null ? getChunk(-2).match : undefined),['return','=','⮐']))
            {
                return thisCall()
            }
        }
    }
}

thisCall = function ()
{
    setValue(-1,'function call')
    if (getmatch(-2) === '@')
    {
        setValue(-2,'punct function call')
    }
    return 0
}

coffeePunct = function ()
{
    var next, prev, prevEnd

    if (notCode)
    {
        return
    }
    if (chunk.match === '▸')
    {
        return addValue(0,'meta')
    }
    if (chunk.turd === '~>')
    {
        return addValues(2,'meta')
    }
    if (prev = getChunk(-1))
    {
        if ((chunk.turd != null ? chunk.turd.startsWith('..') : undefined) && prev.match !== '.')
        {
            if (chunk.turd[2] !== '.')
            {
                return addValues(2,'range')
            }
            if (chunk.turd[3] !== '.')
            {
                return addValues(3,'range')
            }
        }
        if (prev.clss.startsWith('text') || prev.clss === 'property')
        {
            prevEnd = prev.start + prev.length
            if (chunk.match === '(' && prevEnd === chunk.start)
            {
                return thisCall()
            }
            else if (prevEnd < chunk.start)
            {
                if (_k_.in(chunk.match,'@[({"\''))
                {
                    return thisCall()
                }
                else if (_k_.in(chunk.match,'+-/'))
                {
                    next = getChunk(1)
                    if (!next || next.match !== '=' && next.start === chunk.start + 1)
                    {
                        return thisCall()
                    }
                }
            }
        }
    }
}

coffeeWord = function ()
{
    var prev

    if (notCode)
    {
        return
    }
    if (prev = getChunk(-1))
    {
        if (prev.clss === 'punct meta')
        {
            if (chunk.start === prev.start + 1)
            {
                setValue(0,'meta')
                return 0
            }
        }
        if (_k_.in(prev.match,['class','extends']))
        {
            setValue(0,'class')
            return 1
        }
        if (chunk.clss.startsWith('keyword'))
        {
            return 1
        }
        if (prev.match === '@')
        {
            addValue(-1,'this')
            addValue(0,'this')
            return 1
        }
        if ((prev.clss.startsWith('text') || prev.clss === 'property') && prev.start + prev.length < chunk.start)
        {
            return thisCall()
        }
    }
}

property = function ()
{
    var prevPrev

    if (notCode)
    {
        return
    }
    if (_k_.in(getmatch(-1),".∙"))
    {
        prevPrev = getChunk(-2)
        if (!(_k_.in((prevPrev != null ? prevPrev.match : undefined),".∙")))
        {
            setValue(-1,'punct property')
            setValue(0,'property')
            if (prevPrev)
            {
                if (!(_k_.in(prevPrev.clss,['property','number'])) && !prevPrev.clss.startsWith('punct'))
                {
                    setValue(-2,'obj')
                }
            }
            return 1
        }
    }
}

cppWord = function ()
{
    var p, prevPrev

    if (notCode)
    {
        return
    }
    if (p = property())
    {
        return p
    }
    if ((getChunk(-2) != null ? getChunk(-2).turd : undefined) === '::')
    {
        if (prevPrev = getChunk(-3))
        {
            setValue(-3,'punct obj')
            addValue(-2,'obj')
            addValue(-1,'obj')
            setValue(0,'method')
            return 1
        }
    }
    if (getmatch(-1) === '<' && _k_.in(getmatch(1),',>') || getmatch(1) === '>' && _k_.in(getmatch(-1),','))
    {
        setValue(-1,'punct template')
        setValue(0,'template')
        setValue(1,'punct template')
        return 2
    }
    if (/[A-Z]/.test(chunk.match[1]))
    {
        switch (chunk.match[0])
        {
            case 'T':
                if (getmatch(1) === '<')
                {
                    setValue(0,'keyword type')
                    return 1
                }
                break
            case 'F':
                setValue(0,'struct')
                return 1

            case 'A':
            case 'U':
                setValue(0,'obj')
                return 1

        }

    }
    if (chunk.clss === 'text' && getmatch(1) === '(')
    {
        setValue(0,'function call')
        return 1
    }
}

noonKey = function ()
{
    if (chunk.clss.startsWith('text unicode'))
    {
        chunk.noonKey = true
    }
    else
    {
        setValue(0,'obj')
    }
    return 1
}

noonProp = function ()
{
    var i, prev

    if (prev = getChunk(-1))
    {
        if (prev.start + prev.length + 1 < chunk.start)
        {
            if (prev.clss !== 'obj' && !prev.noonKey)
            {
                i = chunkIndex - 1
                while (i >= 0)
                {
                    if (i < chunkIndex - 1 && line.chunks[i].start + line.chunks[i].length + 1 < line.chunks[i + 1].start)
                    {
                        break
                    }
                    if (line.chunks[i].clss === 'text' || line.chunks[i].clss === 'obj')
                    {
                        line.chunks[i].clss = 'property'
                        i--
                    }
                    else if (line.chunks[i].clss === 'punct')
                    {
                        line.chunks[i].clss = 'punct property'
                        i--
                    }
                    else if (line.chunks[i].clss.startsWith('text unicode'))
                    {
                        i--
                    }
                    else
                    {
                        break
                    }
                }
            }
        }
        else if (prev.clss === 'obj' || prev.noonKey)
        {
            return noonKey()
        }
    }
    return 0
}

noonPunct = function ()
{
    return noonProp()
}
noonIndexClass = false

noonWord = function ()
{
    if (chunk.start === 0)
    {
        noonIndexClass = false
        return noonKey()
    }
    return noonProp()
}
TYPEMARKS = {'':['struct','struct'],'❖':['type','type'],'☎':['emit','emit'],'✉':['post','post'],'⊞':['recv','post']}
TYPEWORDS = {number:'type number index',string:'type string index',boolean:'type boolean index',bool:'type boolean index'}

noonIndexStart = function (chunks, ci)
{
    var c, n, p

    c = chunks[ci]
    n = chunks[ci + 1]
    if (!n || !NUMBER.test(c.match))
    {
        return false
    }
    if (n.start - (c.start + c.length) < 1)
    {
        return false
    }
    if (ci === 0)
    {
        return true
    }
    p = chunks[ci - 1]
    return c.start - (p.start + p.length) >= 1
}

noonIndex = function ()
{
    var chunks, ci, si, starts, _826_55_

    if (chunkIndex !== 0 || chunk.start === 0 || !NUMBER.test(chunk.match))
    {
        return
    }
    chunks = line.chunks
    if (chunks.length < 2)
    {
        return
    }
    if (!noonIndexStart(chunks,0))
    {
        return
    }
    noonIndexClass = false
    starts = []
    for (ci = 0; ci < chunks.length; ci++)
    {
        if (noonIndexStart(chunks,ci))
        {
            starts.push(ci)
        }
    }
    for (si = 0; si < starts.length; si++)
    {
        noonIndexEntry(chunks,starts[si],(((_826_55_=starts[si + 1]) != null ? _826_55_ : chunks.length)))
    }
    return chunks.length
}

noonIndexEntry = function (chunks, s, e)
{
    var async, c, i, kind, mark, mode, named, nxt, p, spaced

    chunks[s].clss = 'number index'
    i = s + 1
    if (Object.hasOwn(TYPEMARKS,chunks[i].match))
    {
        mark = chunks[i].match
        ;[kind,named] = TYPEMARKS[mark]
        chunks[i].clss = `punct ${kind} index`
        i++
        spaced = kind !== 'type'
        while (i < e)
        {
            c = chunks[i]
            p = chunks[i - 1]
            if (!spaced && c.start !== p.start + p.length)
            {
                break
            }
            c.clss = (c.match === '.' ? `punct ${kind} index` : `${named} index`)
            spaced = false
            i++
        }
        if (mark === '⊞')
        {
            spaced = true
            while (i < e)
            {
                c = chunks[i]
                p = chunks[i - 1]
                if (!spaced && c.start !== p.start + p.length)
                {
                    break
                }
                c.clss = (c.match === '.' ? 'punct method index' : 'method index')
                spaced = false
                i++
            }
        }
        while (i < e)
        {
            c = chunks[i]
            if (c.clss === 'text')
            {
                if (mark === '✉')
                {
                    c.clss = 'function argument index'
                }
                else
                {
                    c.clss = (Object.hasOwn(TYPEWORDS,c.match) ? TYPEWORDS[c.match] : 'type value index')
                }
            }
            i++
        }
    }
    else if (chunks[i].match === '■')
    {
        noonIndexClass = true
        chunks[i].clss = 'punct function class index'
        mode = 'class'
        i++
        while (i < e)
        {
            c = chunks[i]
            if (c.match === '□')
            {
                c.clss = 'punct keyword extends index'
                mode = 'class'
            }
            else if (c.match === '⊕')
            {
                c.clss = 'punct mixin'
                mode = 'mixin'
            }
            else if (c.clss === 'text')
            {
                c.clss = mode
            }
            i++
        }
    }
    else
    {
        async = chunks[i].match === '◯'
        if (async)
        {
            chunks[i].clss = 'punct function async index'
            i++
        }
        nxt = chunks[i + 1]
        if ((chunks[i] != null ? chunks[i].match : undefined) === '@' && nxt && nxt.start === chunks[i].start + 1)
        {
            chunks[i].clss = (async ? 'punct function async index' : 'punct method class index')
            nxt.clss = (async ? 'function async index' : 'method class index')
            i += 2
        }
        else if ((chunks[i] != null ? chunks[i].match : undefined) === '@')
        {
            chunks[i].clss = 'constructor index'
            i++
        }
        else if (i < e)
        {
            chunks[i].clss = (async ? 'function async index' : (noonIndexClass ? 'method index' : 'function index'))
            i++
        }
        while (i < e)
        {
            c = chunks[i]
            if (c.match === '@')
            {
                c.clss = 'punct function argument index'
            }
            else if (c.clss === 'text')
            {
                c.clss = 'function argument index'
            }
            i++
        }
    }
}
MDSPAN = /(code|bold|italic|under|strike)$/
FILEXT = exts.concat(['png','gif','jpg','jpeg','bmp','tiff','icns','mov','toml','cast','text'])

urlPunct = function ()
{
    var d, fileext, i, mdSpan, next, prev, s

    mdSpan = ext === 'md' && MDSPAN.test(topType)
    if (prev = getChunk(-1))
    {
        if (chunk.turd === '://')
        {
            d = 3
            while (getmatch(d + 1) === '.' && getChunk(d + 2) && !getValue(d + 2).startsWith('punct'))
            {
                d += 2
            }
            if (d > 3)
            {
                setValue(-1,'url protocol')
                for (s = 0; s < 3; s++)
                {
                    setValue(s,'punct url')
                }
                for (s = 3; s < d - 2; s += 2)
                {
                    setValue(s,'url subdomain')
                    setValue(s + 1,'punct url')
                }
                setValue(d - 2,'url domain')
                setValue(d - 1,'punct url tld')
                setValue(d,'url tld')
                return d + 1
            }
        }
        if (chunk.match === '.')
        {
            if (!prev.clss.startsWith('number') && prev.clss !== 'semver' && !(_k_.in(prev.match,'\\./')) && !/^\d+$/.test(prev.match) && (_k_.empty((topType)) || mdSpan && prev.match !== '*'))
            {
                if (next = getChunk(1))
                {
                    if (next.start === chunk.start + chunk.length)
                    {
                        fileext = next.match
                        if (!next.clss.startsWith('punct') && (ext !== 'md' || _k_.in(fileext,FILEXT)))
                        {
                            setValue(-1,'file_' + fileext)
                            setValue(0,'file_punct_' + fileext)
                            setValue(1,'file_ext_' + fileext)
                            return 2
                        }
                    }
                }
            }
        }
        if (chunk.match === '/' && !(chunk.turd != null ? chunk.turd.startsWith('/>') : undefined))
        {
            for (i = chunkIndex; i >= 0; i--)
            {
                if (line.chunks[i].start + line.chunks[i].length < (line.chunks[i + 1] != null ? line.chunks[i + 1].start : undefined))
                {
                    break
                }
                if (line.chunks[i].clss.endsWith('dir'))
                {
                    break
                }
                if (line.chunks[i].clss.startsWith('url'))
                {
                    break
                }
                if (line.chunks[i].match === '"')
                {
                    break
                }
                if (mdSpan && _k_.in(line.chunks[i].match,'`*'))
                {
                    break
                }
                if (line.chunks[i].clss.startsWith('punct'))
                {
                    line.chunks[i].clss = 'punct dir'
                }
                else
                {
                    line.chunks[i].clss = 'text dir'
                }
            }
            return 1
        }
    }
    return 0
}

urlWord = function ()
{
    var next, prev

    if (_k_.in(chunk.clss,['keyword','property']))
    {
        return
    }
    if (prev = getChunk(-1))
    {
        if (_k_.in(prev.match,'\\/'))
        {
            next = getChunk(1)
            if (!next || next.start > chunk.start + chunk.length || !(_k_.in(next.match,'\\./')))
            {
                if (ext === 'md')
                {
                    setValue(0,'dir_leaf')
                    return 1
                }
                return addValue(0,'file')
            }
        }
    }
}

jsPunct = function ()
{
    var prev

    if (notCode)
    {
        return
    }
    if (prev = getChunk(-1))
    {
        if (chunk.match === '(')
        {
            if (prev.clss.startsWith('text') || prev.clss === 'property')
            {
                setValue(-1,'function call')
                return 1
            }
        }
    }
}

jsWord = function ()
{
    if (chunk.clss === 'keyword function')
    {
        if (getmatch(-1) === '=' && getValue(-2).startsWith('text'))
        {
            setValue(-2,'function')
        }
    }
    return 0
}

dict = function ()
{
    var prev

    if (notCode)
    {
        return
    }
    if (chunk.match === ':' && !(chunk.turd != null ? chunk.turd.startsWith('::') : undefined))
    {
        if (prev = getChunk(-1))
        {
            if (_k_.in(prev.clss.split(' ')[0],['string','number','text','keyword']))
            {
                setValue(-1,'dictionary key')
                setValue(0,'punct dictionary')
                return 1
            }
            if (prev.match === '*' && _k_.in(getChunk(-2).clss.split(' ')[0],['text','keyword']))
            {
                setValue(-1,'dictionary key')
                setValue(-2,'dictionary key')
                setValue(0,'punct dictionary')
                return 1
            }
        }
    }
}

jsonPunct = function ()
{
    var i, prev

    if (notCode)
    {
        return
    }
    if (chunk.match === ':')
    {
        if (prev = getChunk(-1))
        {
            if (prev.match === '"')
            {
                for (i = Math.max(0,chunkIndex - 2); i >= 0; i--)
                {
                    if ((line.chunks[i] != null ? line.chunks[i].clss : undefined) === 'punct string double')
                    {
                        line.chunks[i].clss = 'punct dictionary'
                        break
                    }
                    if (line.chunks[i])
                    {
                        line.chunks[i].clss = 'dictionary key'
                    }
                }
                setValue(-1,'punct dictionary')
                setValue(0,'punct dictionary')
                return 1
            }
        }
    }
}

jsonWord = function ()
{
    var prev

    if ((topType === 'string double' || topType === 'string single') && (prev = getChunk(-1)))
    {
        if (_k_.in(prev.match,'"^~='))
        {
            if (NUMBER.test(getmatch(0)) && getmatch(1) === '.' && NUMBER.test(getmatch(2)) && getmatch(3) === '.' && NUMBER.test(getmatch(4)))
            {
                if (_k_.in(prev.match,'^~='))
                {
                    setValue(-1,'punct semver')
                    if (getmatch(-2) === '>')
                    {
                        setValue(-2,'punct semver')
                    }
                }
                setValue(0,'semver')
                setValue(1,'punct semver')
                setValue(2,'semver')
                setValue(3,'punct semver')
                setValue(4,'semver')
                return 5
            }
        }
    }
}

escape = function ()
{
    if (chunk.match === '\\' && ((topType != null ? topType.startsWith('regexp') : undefined) || (topType != null ? topType.startsWith('string') : undefined)))
    {
        if (chunkIndex === 0 || !(getChunk(-1) != null ? getChunk(-1).escape : undefined))
        {
            if ((getChunk(1) != null ? getChunk(1).start : undefined) === chunk.start + 1)
            {
                chunk.escape = true
                addValue(0,'escape')
                if (topType === 'string single' && (getChunk(1) != null ? getChunk(1).match : undefined) === "'")
                {
                    setValue(0,topType)
                    return 1
                }
                if (topType === 'string double' && (getChunk(1) != null ? getChunk(1).match : undefined) === '"')
                {
                    setValue(0,topType)
                    return 1
                }
                return stacked()
            }
        }
    }
}

regexp = function ()
{
    var next, prev

    if ((topType != null ? topType.startsWith('string') : undefined))
    {
        return
    }
    if ((topType != null ? topType.startsWith('comment') : undefined))
    {
        return
    }
    if ((getChunk(-1) != null ? getChunk(-1).escape : undefined))
    {
        return stacked()
    }
    if (chunk.match === '/')
    {
        if (topType === 'regexp')
        {
            chunk.clss += ' regexp end'
            popStack()
            return 1
        }
        if (chunkIndex)
        {
            prev = getChunk(-1)
            next = getChunk(1)
            if (!prev.clss.startsWith('punct') && !prev.clss.startsWith('keyword') || _k_.in(prev.match,")]"))
            {
                if ((prev.start + prev.length < chunk.start) && (next != null ? next.start : undefined) > chunk.start + 1)
                {
                    return
                }
                if ((prev.start + prev.length === chunk.start) && (next != null ? next.start : undefined) === chunk.start + 1)
                {
                    return
                }
            }
            if ((next != null ? next.match : undefined) === '=')
            {
                return
            }
            if (prev.clss.startsWith('number'))
            {
                return
            }
        }
        pushStack({type:'regexp'})
        return addValue(0,'regexp start')
    }
    return escape()
}

tripleRegexp = function ()
{
    var type

    if (!chunk.turd || chunk.turd.length < 3)
    {
        return
    }
    type = 'regexp triple'
    if (topType && !(_k_.in(topType,['interpolation',type])))
    {
        return
    }
    if (chunk.turd.slice(0, 3) === '///')
    {
        if (topType === type)
        {
            popStack()
        }
        else
        {
            pushStack({type:type,lineno:line.number})
        }
        return addValues(3,type)
    }
}

simpleString = function ()
{
    var next, scnd, type

    if (topType === 'regexp')
    {
        return
    }
    if ((getChunk(-1) != null ? getChunk(-1).escape : undefined))
    {
        return stacked()
    }
    if (_k_.in(chunk.match,'`"\''))
    {
        type = ((function ()
        {
            switch (chunk.match)
            {
                case '`':
                    return 'string double'

                case '"':
                    return 'string double'

                case "'":
                    return 'string single'

            }

        }).bind(this))()
        if (chunk.match === "'")
        {
            next = getChunk(1)
            if (_k_.in((next != null ? next.match : undefined),['s','d','t','ll','re']))
            {
                if (next.start === chunk.start + chunk.length)
                {
                    scnd = getChunk(2)
                    if (!scnd || scnd.match !== "'")
                    {
                        if (afterWord())
                        {
                            return stacked()
                        }
                    }
                }
            }
        }
        if (chunk.clss === 'punct code triple')
        {
            return 0
        }
        if (topType === type)
        {
            addValue(0,type)
            popStack()
            return 1
        }
        else if (notCode)
        {
            if (topType === "string double nsstring")
            {
                addValue(0,topType)
                popStack()
                return 1
            }
            else
            {
                return stacked()
            }
        }
        pushStack({strong:true,type:type})
        addValue(0,type)
        return 1
    }
    return escape()
}

afterWord = function ()
{
    var prev

    prev = getChunk(-1)
    if (!prev)
    {
        return false
    }
    if (prev.start + prev.length < chunk.start)
    {
        return false
    }
    return !PUNCT.test(prev.match[prev.match.length - 1])
}

tripleString = function ()
{
    var type

    if (!chunk.turd || chunk.turd.length < 3)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if ((getChunk(-1) != null ? getChunk(-1).escape : undefined))
    {
        return stacked()
    }
    type = ((function ()
    {
        switch (chunk.turd.slice(0, 3))
        {
            case '"""':
                return 'string triple'

        }

    }).bind(this))()
    if (type)
    {
        if (type !== topType && (topType != null ? topType.startsWith('string') : undefined))
        {
            return
        }
        if (topType === type)
        {
            popStack()
        }
        else
        {
            pushStack({strong:true,type:type})
        }
        return addValues(3,type)
    }
    return escape()
}

luaString = function ()
{
    var type

    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if ((getChunk(-1) != null ? getChunk(-1).escape : undefined))
    {
        return stacked()
    }
    type = ((function ()
    {
        switch (chunk.turd.slice(0, 2))
        {
            case '[[':
                return 'string triple'

            case ']]':
                return 'string triple'

        }

    }).bind(this))()
    if (type)
    {
        if (type !== topType && (topType != null ? topType.startsWith('string') : undefined))
        {
            return
        }
        if (topType === type)
        {
            popStack()
        }
        else
        {
            pushStack({strong:true,type:type})
        }
        return addValues(2,type)
    }
    return escape()
}

number = function ()
{
    var prev

    if ((topType != null ? topType.startsWith('string') : undefined))
    {
        return 0
    }
    if ((topType != null ? topType.startsWith('comment') : undefined))
    {
        return 0
    }
    if (NUMBER.test(chunk.match))
    {
        prev = getmatch(-1)
        if (prev === '.')
        {
            if (getValue(-4) === 'number float' && getValue(-2) === 'number float')
            {
                if (_k_.in(getmatch(-5),'^~='))
                {
                    setValue(-5,'punct semver')
                    if (getmatch(-6) === '>')
                    {
                        setValue(-6,'punct semver')
                    }
                }
                setValue(-4,'semver')
                setValue(-3,'punct semver')
                setValue(-2,'semver')
                setValue(-1,'punct semver')
                setValue(0,'semver')
                return 1
            }
            if (getValue(-2) === 'number')
            {
                setValue(-2,'number float')
                setValue(-1,'punct number float')
                setValue(0,'number float')
                return 1
            }
        }
        if (hashed())
        {
            chunk.clss = 'number hex'
        }
        else
        {
            chunk.clss = 'number'
        }
        return 1
    }
    if (HEXNUM.test(chunk.match))
    {
        chunk.clss = 'number hex'
        return 1
    }
    if (HEX.test(chunk.match))
    {
        if (hashed())
        {
            chunk.clss = 'number hex'
            return 1
        }
    }
}

hashed = function ()
{
    var prv

    prv = getChunk(-1)
    return (prv != null ? prv.match : undefined) === '#' && prv.start + prv.length === chunk.start
}

float = function ()
{
    if (FLOAT.test(chunk.match))
    {
        if (getmatch(-1) === '.')
        {
            if (getValue(-2) === 'number')
            {
                setValue(-2,'number float')
                addValue(-1,'number float')
                setValue(0,'number float')
                return 1
            }
        }
        chunk.clss = 'number float'
        return 1
    }
}

cssWord = function ()
{
    var prev, prevPrev

    if (_k_.in(chunk.match.slice(-2),['px','em','ex']) && NUMBER.test(chunk.match.slice(0, -2)))
    {
        setValue(0,'number')
        return 1
    }
    if (_k_.in(chunk.match.slice(-1),['s']) && NUMBER.test(chunk.match.slice(0, -1)))
    {
        setValue(0,'number')
        return 1
    }
    if (prev = getChunk(-1))
    {
        if (prev.match === '.' && (getChunk(-2) != null ? getChunk(-2).clss : undefined) !== 'number' && _k_.empty(topType))
        {
            addValue(-1,'class')
            setValue(0,'class')
            return 1
        }
        if (prev.match === "#")
        {
            if (chunk.match.length === 3 || chunk.match.length === 6)
            {
                if (HEX.test(chunk.match))
                {
                    addValue(-1,'number hex')
                    setValue(0,'number hex')
                    return 1
                }
            }
            addValue(-1,'function')
            setValue(0,'function')
            return 1
        }
        if (prev.match === '-')
        {
            if (prevPrev = getChunk(-2))
            {
                if (_k_.in(prevPrev.clss,['class','function']))
                {
                    addValue(-1,prevPrev.clss)
                    setValue(0,prevPrev.clss)
                    return 1
                }
            }
        }
    }
}

mdString = function ()
{
    var after, c, chunks, j, k, next, prev, touches, type, word

    if (!(_k_.in(chunk.match,['"',"'"])) || chunk.clss !== 'punct' || !_k_.empty(topType))
    {
        return 0
    }
    chunks = line.chunks
    word = function (c)
    {
        return c && !c.clss.startsWith('punct')
    }
    touches = function (a, b)
    {
        return a.start + a.length === b.start
    }
    prev = chunks[chunkIndex - 1]
    if (prev && touches(prev,chunk) && !(_k_.in(prev.match,'([')))
    {
        return 0
    }
    next = chunks[chunkIndex + 1]
    if (!word(next) || !touches(chunk,next))
    {
        return 0
    }
    for (j = chunkIndex + 2; j < chunks.length; j++)
    {
        c = chunks[j]
        if (c.match === chunk.match && word(chunks[j - 1]) && touches(chunks[j - 1],c))
        {
            after = chunks[j + 1]
            if (word(after) && touches(c,after))
            {
                continue
            }
            type = (chunk.match === '"' ? 'string double' : 'string single')
            for (k = chunkIndex; k <= j; k++)
            {
                chunks[k].clss = ((k === chunkIndex || k === j || chunks[k].clss.startsWith('punct')) ? 'punct ' + type : type)
            }
            return j - chunkIndex + 1
        }
    }
    return 0
}

mdOrdered = function ()
{
    var after, delim, type

    if (chunkIndex !== 0 || topType)
    {
        return 0
    }
    if (!/^\d+$/.test(chunk.match))
    {
        return 0
    }
    delim = getChunk(1)
    after = getChunk(2)
    if (!delim || !(_k_.in(delim.match,['.',')'])) || delim.start !== chunk.start + chunk.length)
    {
        return 0
    }
    if (!after || after.start <= delim.start + 1)
    {
        return 0
    }
    type = ['ol1','ol2','ol3','ol4','ol5'][parseInt(chunk.start / 4)] + ' marker'
    chunk.clss = type
    delim.clss = 'punct ' + type
    return 2 + todoBox(2)
}

todoBox = function (i)
{
    var a, chs, close, n, next, open

    chs = line.chunks
    open = chs[i]
    if ((open != null ? open.match : undefined) !== '[')
    {
        return 0
    }
    a = chs[i + 1]
    if ((a != null ? a.match : undefined) === ']' && a.start === open.start + 2)
    {
        close = a
        n = 2
    }
    else if (a && !(_k_.in(a.match,['[',']'])) && a.start === open.start + 1 && Array.from(a.match).length === 1 && (chs[i + 2] != null ? chs[i + 2].match : undefined) === ']' && chs[i + 2].start === a.start + a.length)
    {
        close = chs[i + 2]
        a.clss = 'todo marker'
        n = 3
    }
    else
    {
        return 0
    }
    next = chs[i + n]
    if (next && next.start === close.start + 1)
    {
        return 0
    }
    open.clss = 'punct todo marker'
    close.clss = 'punct todo marker'
    return n
}

mdUnderscore = function ()
{
    var body, j, kind, l, lead, pi, s, t, top, type, under

    if ((topType != null ? topType.endsWith('code') : undefined))
    {
        return 0
    }
    s = chunk.match
    l = 0
    while (s[l] === '_')
    {
        l += 1
    }
    if (l === s.length)
    {
        return 0
    }
    t = 0
    while (s[s.length - 1 - t] === '_')
    {
        t += 1
    }
    if (l > 3)
    {
        l = 0
    }
    if (t > 3)
    {
        t = 0
    }
    top = (l === 0 ? ((topType != null ? topType : '')) : ((l === 2 ? 'bold under' : 'italic under')))
    if (!top.endsWith((t === 2 ? 'bold under' : 'italic under')))
    {
        t = 0
    }
    if (l === 0 && t === 0)
    {
        return 0
    }
    under = function (start, n)
    {
        var i

        return (function () { var r_18_ = []; for (i = 0; i < n; i++)  { r_18_.push({start:start + i,length:1,match:'_',text:'_',turd:'_'.repeat(n - i),clss:'punct'})  } return r_18_ }).bind(this)()
    }
    body = {start:chunk.start + l,length:chunk.length - l - t,match:s.slice(l, s.length - t),text:s.slice(l, s.length - t),clss:chunk.clss}
    lead = under(chunk.start,l)
    line.chunks.splice(chunkIndex,1,...lead,body,...under(body.start + body.length,t))
    chunk = line.chunks[chunkIndex]
    if (l === 0)
    {
        return 0
    }
    pi = 0
    var list1 = _k_.list(((l === 3 ? ['bold under','italic under'] : (l === 2 ? ['bold under'] : ['italic under']))))
    for (var _19_ = 0; _19_ < list1.length; _19_++)
    {
        kind = list1[_19_]
        type = ((stackTop != null ? stackTop.merge : undefined) ? stackTop.type + ' ' + kind : kind)
        pushStack({merge:true,type:type})
        for (j = 0; j < ((kind === 'bold under' ? 2 : 1)); j++)
        {
            lead[pi].clss = 'punct ' + type
            pi += 1
        }
    }
    return l
}
RULES = {'-':'dash','*':'star','_':'under'}

mdRule = function ()
{
    var c, ch, chunks, count, kind

    if (chunkIndex !== 0)
    {
        return 0
    }
    ch = chunk.match[0]
    kind = RULES[ch]
    if (!kind)
    {
        return 0
    }
    chunks = line.chunks
    count = 0
    var list1 = _k_.list(chunks)
    for (var _1a_ = 0; _1a_ < list1.length; _1a_++)
    {
        c = list1[_1a_]
        if (c.match !== ch.repeat(c.match.length))
        {
            return 0
        }
        count += c.match.length
    }
    if (count < 3)
    {
        return 0
    }
    var list2 = _k_.list(chunks)
    for (var _1b_ = 0; _1b_ < list2.length; _1b_++)
    {
        c = list2[_1b_]
        c.clss = 'punct rule ' + kind
    }
    return chunks.length
}

mdCloses = function (n, exact = false)
{
    var c, ci, cs, ln, p, r

    ci = chunkIndex + n
    ln = line
    while (ln)
    {
        cs = ln.chunks
        while (ci < cs.length)
        {
            c = cs[ci]
            if (c.match === chunk.match)
            {
                r = 1
                while ((cs[ci + r] != null ? cs[ci + r].match : undefined) === c.match && cs[ci + r].start === c.start + r)
                {
                    r += 1
                }
                p = cs[ci - 1]
                if (exact)
                {
                    if (r === n)
                    {
                        return true
                    }
                }
                else
                {
                    if (r >= n && p && p.start + p.length === c.start && p.match !== c.match)
                    {
                        return true
                    }
                }
                ci += r
            }
            else
            {
                ci += 1
            }
        }
        if (exact)
        {
            break
        }
        ln = allLines[ln.index + 1]
        if (!ln || _k_.empty(ln.chunks))
        {
            break
        }
        ci = 0
    }
    return false
}

mdPunct = function ()
{
    var adv, after, before, lng, n, opens, prev, prv, stuck, ticks, two, type, under, _1560_58_

    adv = mdRule()
    if (adv)
    {
        return adv
    }
    if (chunkIndex === 0)
    {
        if (chunk.turd.length <= 1 && _k_.in(chunk.match,'-*+') && (getChunk(1) != null ? getChunk(1).start : undefined) > chunk.start + 1)
        {
            type = ['li1','li2','li3','li4','li5'][parseInt(chunk.start / 4)]
            n = todoBox(1)
            if (n)
            {
                chunk.clss = 'punct todo marker'
                return 1 + n
            }
            return addValue(0,type + ' marker')
        }
        if (chunk.match === '#')
        {
            switch (chunk.turd)
            {
                case '#':
                    pushStack({merge:true,fill:true,type:'h1'})
                    return addValue(0,'h1')

                case '##':
                    pushStack({merge:true,fill:true,type:'h2'})
                    return addValues(2,'h2')

                case '###':
                    pushStack({merge:true,fill:true,type:'h3'})
                    return addValues(3,'h3')

                case '####':
                    pushStack({merge:true,fill:true,type:'h4'})
                    return addValues(4,'h4')

                case '#####':
                    pushStack({merge:true,fill:true,type:'h5'})
                    return addValues(5,'h5')

            }

        }
    }
    if (chunk.match === '>' && (chunk.turd != null ? chunk.turd[1] : undefined) !== '=')
    {
        if (line.chunks.slice(0, typeof chunkIndex === 'number' ? chunkIndex : -1).every(function (c)
            {
                return c.match === '>'
            }))
        {
            return addValue(0,'quote marker')
        }
    }
    prev = getChunk(-1)
    stuck = prev && prev.start + prev.length === chunk.start && _k_.in(prev.match,'-=')
    if (((chunk.turd != null ? chunk.turd.startsWith('->') : undefined) || (chunk.turd != null ? chunk.turd.startsWith('=>') : undefined)) && !stuck)
    {
        type = (chunk.match === '-' ? 'punct function' : 'punct function bound')
        setValue(0,type)
        setValue(1,type)
        return 2
    }
    adv = mdString()
    if (adv)
    {
        return adv
    }
    if (_k_.in(chunk.match,['*','_']) && !(topType != null ? topType.endsWith('code') : undefined))
    {
        prv = getChunk(-1)
        before = (prv != null) && prv.start + prv.length === chunk.start
        opens = chunk.match === '*'
        after = function (n)
        {
            return opens && (getChunk(n) != null ? getChunk(n).start : undefined) === chunk.start + n && (under !== '' || mdCloses(n))
        }
        two = chunk.match.repeat(2)
        under = (opens ? '' : ' under')
        if ((chunk.turd != null ? chunk.turd.slice(0, 2) : undefined) === two && !(chunk.turd.slice(0, 3) === two + chunk.match && (topType != null ? topType.endsWith('italic' + under) : undefined)))
        {
            type = 'bold' + under
            if ((topType != null ? topType.endsWith(type) : undefined) && before)
            {
                addValues(2,topType)
                popStack()
                return 2
            }
            if (!after(2))
            {
                return (topType ? addValues(2,topType) : 2)
            }
            if ((stackTop != null ? stackTop.merge : undefined))
            {
                type = stackTop.type + ' ' + type
            }
            pushStack({merge:true,type:type})
            return addValues(2,type)
        }
        type = 'italic' + under
        if ((topType != null ? topType.endsWith(type) : undefined) && before)
        {
            addValue(0,topType)
            popStack()
            return 1
        }
        if (after(1))
        {
            if ((stackTop != null ? stackTop.merge : undefined))
            {
                type = stackTop.type + ' ' + type
            }
            pushStack({merge:true,type:type})
            addValue(0,type)
            return 1
        }
    }
    if (chunk.match === '~' && (chunk.turd != null ? chunk.turd.slice(0, 2) : undefined) === '~~' && chunk.turd[2] !== '~' && !(topType != null ? topType.endsWith('code') : undefined))
    {
        prv = getChunk(-1)
        if ((topType != null ? topType.endsWith('strike') : undefined) && (prv != null) && prv.start + prv.length === chunk.start)
        {
            addValues(2,topType)
            popStack()
            return 2
        }
        if ((getChunk(2) != null ? getChunk(2).start : undefined) === chunk.start + 2 && mdCloses(2))
        {
            type = ((stackTop != null ? stackTop.merge : undefined) ? stackTop.type + ' strike' : 'strike')
            pushStack({merge:true,type:type})
            return addValues(2,type)
        }
    }
    if (chunk.match === '`')
    {
        if ((chunk.turd != null ? chunk.turd.slice(0, 3) : undefined) === '```')
        {
            type = 'code triple'
            if ((lng = getChunk(3)) && lng.start === chunk.start + 3 && !lng.clss.startsWith('punct'))
            {
                setValue(3,'code lang')
            }
            if (_k_.in(getmatch(3),['coffeescript','javascript','js']))
            {
                return addValues(3,type)
            }
            pushStack({weak:true,type:type})
            return addValues(3,type)
        }
        ticks = 1
        while ((getChunk(ticks) != null ? getChunk(ticks).match : undefined) === '`' && getChunk(ticks).start === chunk.start + ticks)
        {
            ticks += 1
        }
        type = 'code'
        if ((topType != null ? topType.endsWith(type) : undefined))
        {
            if ((((_1560_58_=stackTop.ticks) != null ? _1560_58_ : 1)) !== ticks)
            {
                return addValues(ticks,topType)
            }
            addValues(ticks,topType)
            popStack()
            return ticks
        }
        if (!mdCloses(ticks,true))
        {
            return ticks
        }
        if ((stackTop != null ? stackTop.merge : undefined))
        {
            type = stackTop.type + ' ' + type
        }
        pushStack({merge:true,type:type,ticks:ticks})
        return addValues(ticks,type)
    }
}

interpolation = function ()
{
    if ((topType != null ? topType.startsWith('string double') : undefined) || topType === 'string triple')
    {
        if ((chunk.turd != null ? chunk.turd.startsWith("\#{") : undefined))
        {
            pushStack({type:'interpolation',weak:true})
            setValue(0,'punct string interpolation')
            setValue(1,'punct string interpolation')
            return 2
        }
    }
    else if (topType === 'interpolation')
    {
        if (chunk.match === '}')
        {
            setValue(0,'punct string interpolation')
            popStack()
            return 1
        }
    }
}

spaced = function ()
{
    var prev

    if (prev = getChunk(-1))
    {
        return prev.start + prev.length < chunk.start
    }
    return false
}

keyword = function ()
{
    var prev

    if (notCode)
    {
        return
    }
    if (!lang[ext])
    {
        return
    }
    prev = getChunk(-1)
    if (lang[ext].hasOwnProperty(chunk.match) && (!prev || (!(_k_.in(prev.match,['.'])) && (spaced() || (_k_.in(prev.match,['@','['])) || (prev.clss !== 'punct')))))
    {
        chunk.clss = lang[ext][chunk.match]
        return
    }
}

mdTag = function ()
{
    var adjacent, c, chunks, i, j, k, str

    chunks = line.chunks
    adjacent = function (k)
    {
        return chunks[k] && chunks[k - 1] && chunks[k - 1].start + chunks[k - 1].length === chunks[k].start
    }
    i = chunkIndex + 1
    if ((chunks[i] != null ? chunks[i].match : undefined) === '/' && adjacent(i))
    {
        i++
    }
    if (!adjacent(i) || chunks[i].clss.startsWith('punct'))
    {
        return
    }
    for (j = i + 1; j < chunks.length; j++)
    {
        if (chunks[j].match === '<')
        {
            return
        }
        if (chunks[j].match === '>')
        {
            chunks[i].clss = 'keyword'
            str = false
            for (k = i + 1; k < j; k++)
            {
                c = chunks[k]
                if (c.match === '"')
                {
                    c.clss = 'punct string double'
                    str = !str
                }
                else if (str)
                {
                    c.clss = c.clss.startsWith('punct') ? 'punct string double' : 'string double'
                }
                else if (!c.clss.startsWith('punct') && chunks[k + 1].match === '=' && adjacent(k + 1))
                {
                    c.clss = 'property'
                }
            }
            return
        }
    }
}

xmlPunct = function ()
{
    if (ext === 'md' && chunk.match === '<' && _k_.empty(topType))
    {
        mdTag()
    }
    if ((chunk.turd != null ? chunk.turd.startsWith('/>') : undefined))
    {
        return addValues(2,'keyword')
    }
    if (chunk.turd === '</')
    {
        return addValues(2,'keyword')
    }
    if (_k_.in(chunk.match,['<','>']))
    {
        return addValue(0,'keyword')
    }
}

cppMacro = function ()
{
    if (chunk.match === "#")
    {
        addValue(0,'define')
        setValue(1,'define')
        return 2
    }
}

mmMacro = function ()
{
    if (chunk.match === "@")
    {
        addValue(0,'define')
        setValue(1,'define')
        return 2
    }
}

mmString = function ()
{
    var type

    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    type = 'string double nsstring'
    if (chunk.turd.slice(0, 2) === '@"')
    {
        pushStack({strong:true,merge:true,type:type})
        return addValues(2,type)
    }
}

shPunct = function ()
{
    if (notCode)
    {
        return
    }
    if (chunk.match === '/' && (getChunk(-1) != null ? getChunk(-1).start : undefined) + (getChunk(-1) != null ? getChunk(-1).length : undefined) === chunk.start)
    {
        return addValue(-1,'dir')
    }
    if (chunk.turd === '--' && (getChunk(2) != null ? getChunk(2).start : undefined) === chunk.start + 2 && (getChunk(-1) != null ? getChunk(-1).start : undefined) + (getChunk(-1) != null ? getChunk(-1).length : undefined) < chunk.start)
    {
        addValue(0,'argument')
        addValue(1,'argument')
        setValue(2,'argument')
        return 3
    }
    if (chunk.match === '-' && (getChunk(1) != null ? getChunk(1).start : undefined) === chunk.start + 1 && (getChunk(-1) != null ? getChunk(-1).start : undefined) + (getChunk(-1) != null ? getChunk(-1).length : undefined) < chunk.start)
    {
        addValue(0,'argument')
        setValue(1,'argument')
        return 2
    }
    if (chunk.match === '~' && (!getChunk(-1) || getChunk(-1).start + getChunk(-1).length < chunk.start))
    {
        setValue(0,'text dir')
        return 1
    }
}

stacked = function ()
{
    if (stackTop)
    {
        if (stackTop.weak)
        {
            return
        }
        if (stackTop.strong)
        {
            chunk.clss = topType
        }
        else
        {
            chunk.clss += ' ' + topType
        }
        return 1
    }
}

pushExt = function (mtch)
{
    extTop = {switch:mtch,start:line,stack:stack}
    return extStack.push(extTop)
}

actExt = function ()
{
    stack = []
    stackTop = null
    topType = ''
    return notCode = false
}

popExt = function ()
{
    stack = extTop.stack
    line.ext = extTop.start.ext
    extStack.pop()
    extTop = extStack.slice(-1)[0]
    stackTop = stack.slice(-1)[0]
    topType = (stackTop != null ? stackTop.type : undefined)
    return notCode = stackTop && !(_k_.in(topType,codeTypes))
}

pushStack = function (o)
{
    stack.push(o)
    stackTop = o
    topType = o.type
    return notCode = !(_k_.in(topType,codeTypes))
}

popStack = function ()
{
    stack.pop()
    stackTop = stack.slice(-1)[0]
    topType = (stackTop != null ? stackTop.type : undefined)
    return notCode = stackTop && !(_k_.in(topType,codeTypes))
}

getChunk = function (d)
{
    return line.chunks[chunkIndex + d]
}

setValue = function (d, value)
{
    if ((0 <= chunkIndex + d && chunkIndex + d < line.chunks.length))
    {
        return line.chunks[chunkIndex + d].clss = value
    }
}

getValue = function (d)
{
    var _1741_34_

    return ((_1741_34_=(getChunk(d) != null ? getChunk(d).clss : undefined)) != null ? _1741_34_ : '')
}

getmatch = function (d)
{
    var _1742_35_

    return ((_1742_35_=(getChunk(d) != null ? getChunk(d).match : undefined)) != null ? _1742_35_ : '')
}

addValue = function (d, value)
{
    if ((0 <= chunkIndex + d && chunkIndex + d < line.chunks.length))
    {
        line.chunks[chunkIndex + d].clss += ' ' + value
    }
    return 1
}

addValues = function (n, value)
{
    var i

    for (i = 0; i < n; i++)
    {
        addValue(i,value)
    }
    return n
}

addAndJoinValues = function (n, value)
{
    var i

    line.chunks[chunkIndex].clss += ' ' + value
    for (i = 1; i < n; i++)
    {
        line.chunks[chunkIndex].match += line.chunks[chunkIndex + i].match
        line.chunks[chunkIndex].text += line.chunks[chunkIndex + i].text
        line.chunks[chunkIndex].length += 1
    }
    line.chunks.splice(chunkIndex + 1,n - 1)
    return 1
}
handlers = {coffee:{punct:[blockComment,hashComment,tripleRegexp,coffeePunct,tripleString,simpleString,interpolation,dashArrow,regexp,dict],word:[keyword,coffeeWord,number,property]},kode:{punct:[blockComment,hashComment,tripleRegexp,kodePunct,tripleString,simpleString,interpolation,funcArgs,dashArrow,regexp,dict],word:[keyword,kodeWord,number,property]},kim:{punct:[blockComment,hashComment,kodePunct,tripleString,interpolation,simpleString,funcArgs,dashArrow,dict],word:[keyword,kodeWord,number,property]},kua:{punct:[blockComment,hashComment,kodePunct,kolorPunct,tripleString,interpolation,simpleString,funcArgs,dashArrow,dict],word:[keyword,kodeWord,number,property]},nim:{punct:[nimComment,hashComment,simpleString,funcArgs,dashArrow],word:[keyword,number,property]},lua:{punct:[luaComment,simpleString,luaString,funcArgs,dashArrow],word:[keyword,number,property]},conf:{punct:[noonComment,noonPunct,urlPunct],word:[noonWord,urlWord,number]},noon:{punct:[noonComment,noonPunct,urlPunct],word:[noonIndex,noonWord,urlWord,number]},js:{punct:[starComment,slashComment,jsPunct,simpleString,dashArrow,regexp,dict],word:[keyword,jsWord,number,property]},ts:{punct:[starComment,slashComment,jsPunct,simpleString,dashArrow,regexp,dict],word:[keyword,jsWord,number,property]},iss:{punct:[starComment,slashComment,simpleString],word:[keyword,number]},ini:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[number]},cpp:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},mm:{punct:[starComment,slashComment,simpleString,cppPointer],word:[keyword,number,float,cppWord]},zig:{punct:[starComment,slashComment,simpleString],word:[keyword,number,float,cppWord]},frag:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},vert:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},hpp:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},c:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},h:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},cs:{punct:[starComment,slashComment,simpleString],word:[keyword,number]},pug:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},styl:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},css:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},sass:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},scss:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},swift:{punct:[starComment,slashComment,simpleString,dict],word:[keyword,number,property]},svg:{punct:[simpleString,xmlPunct],word:[keyword,number]},html:{punct:[simpleString,xmlPunct],word:[keyword,number]},htm:{punct:[simpleString,xmlPunct],word:[keyword,number]},xml:{punct:[simpleString,xmlPunct],word:[number]},sh:{punct:[hashComment,simpleString,urlPunct,shPunct],word:[keyword,urlWord,number]},json:{punct:[simpleString,jsonPunct,urlPunct],word:[keyword,jsonWord,urlWord,number]},yml:{punct:[hashComment,simpleString,urlPunct,shPunct,dict],word:[keyword,jsonWord,urlWord,number,property]},yaml:{punct:[hashComment,simpleString,urlPunct,shPunct,dict],word:[keyword,jsonWord,urlWord,number,property]},log:{punct:[simpleString,urlPunct,dict],word:[urlWord,number]},md:{punct:[mdPunct,urlPunct,xmlPunct],word:[mdRule,mdUnderscore,mdOrdered,urlWord,number]},fish:{punct:[hashComment,simpleString],word:[keyword,number]},py:{punct:[hashComment,simpleString],word:[keyword,number]}}
var list1 = _k_.list(exts)
for (var _1c_ = 0; _1c_ < list1.length; _1c_++)
{
    ext = list1[_1c_]
    if (!(handlers[ext] != null))
    {
        handlers[ext] = {punct:[simpleString],word:[number]}
    }
}
for (ext in handlers)
{
    obj = handlers[ext]
    handlers[ext].punct.push(stacked)
    handlers[ext].word.push(stacked)
}
commentStyles = {}
for (ext in handlers)
{
    handler = handlers[ext]
    punct = handler.punct
    if (_k_.in(hashComment,punct) || _k_.in(noonComment,punct) || _k_.in(nimComment,punct))
    {
        commentStyles[ext] = {start:'#',end:''}
    }
    else if (_k_.in(luaComment,punct))
    {
        commentStyles[ext] = {start:'--',end:''}
    }
    else if (_k_.in(starComment,punct))
    {
        commentStyles[ext] = {start:'/*',end:'*/'}
    }
    else if (_k_.in(slashComment,punct))
    {
        commentStyles[ext] = {start:'//',end:''}
    }
}
var list2 = ['html','htm','xml','svg','md']
for (var _1d_ = 0; _1d_ < list2.length; _1d_++)
{
    ext = list2[_1d_]
    commentStyles[ext] = {start:'<!--',end:'-->'}
}
KODESYMS = []
for (ext in handlers)
{
    handler = handlers[ext]
    var list3 = [kodePunct,coffeePunct,dashArrow]
    for (var _1e_ = 0; _1e_ < list3.length; _1e_++)
    {
        hnd = list3[_1e_]
        if (_k_.in(hnd,handler.punct))
        {
            KODESYMS.push(ext)
            break
        }
    }
}

commentStyle = function (ext)
{
    if (!(_k_.isStr(ext)))
    {
        return
    }
    if (ext[0] === '.')
    {
        ext = ext.slice(1)
    }
    return commentStyles[ext]
}

blocked = function (lines)
{
    var advance, beforeIndex, c, mightBeHeader, mtch, turdChunk, _1935_61_

    extStack = []
    stack = []
    handl = []
    extTop = null
    stackTop = null
    notCode = false
    topType = ''
    ext = ''
    line = null
    chunk = null
    chunkIndex = 0
    allLines = lines
    var list4 = _k_.list(lines)
    for (var _1f_ = 0; _1f_ < list4.length; _1f_++)
    {
        line = list4[_1f_]
        if (stackTop)
        {
            if (stackTop.type === 'comment triple')
            {
                mightBeHeader = true
                var list5 = _k_.list(line.chunks)
                for (var _20_ = 0; _20_ < list5.length; _20_++)
                {
                    chunk = list5[_20_]
                    if (!HEADER.test(chunk.match))
                    {
                        mightBeHeader = false
                        break
                    }
                }
                if (mightBeHeader)
                {
                    var list6 = _k_.list(line.chunks)
                    for (var _21_ = 0; _21_ < list6.length; _21_++)
                    {
                        chunk = list6[_21_]
                        chunk.clss = 'comment triple header'
                    }
                    continue
                }
            }
            if (stackTop.fill)
            {
                popStack()
            }
        }
        if (line.ext === 'md' && _k_.empty(line.chunks))
        {
            while (stackTop && MDSPAN.test(topType))
            {
                popStack()
            }
        }
        if (extTop)
        {
            if (extTop.switch.indent && (line.chunks[0] != null ? line.chunks[0].start : undefined) <= extTop.start.chunks[0].start)
            {
                popExt()
            }
            else
            {
                line.ext = extTop.switch.to
            }
        }
        if (ext !== line.ext)
        {
            actExt()
            handl = handlers[ext = line.ext]
            if (!handl)
            {
                console.warn('no handl?',ext)
                console.warn('no handl?',line)
                console.warn('no handl?',handlers[ext])
            }
        }
        if (!(_k_.in(ext,KODESYMS)))
        {
            var list7 = _k_.list(line.chunks)
            for (var _22_ = 0; _22_ < list7.length; _22_++)
            {
                c = list7[_22_]
                if (c.kodesym && c.clss === 'punct')
                {
                    c.clss = 'text unicode kode'
                }
            }
        }
        chunkIndex = 0
        while (chunkIndex < line.chunks.length)
        {
            chunk = line.chunks[chunkIndex]
            beforeIndex = chunkIndex
            if (chunk.clss.startsWith('punct'))
            {
                if (extTop)
                {
                    if ((extTop.switch.end != null) && extTop.switch.end === chunk.turd)
                    {
                        if (extTop.switch.add)
                        {
                            addValues(chunk.turd.length,extTop.switch.add)
                        }
                        popExt()
                    }
                }
                var list8 = _k_.list(handl.punct)
                for (var _23_ = 0; _23_ < list8.length; _23_++)
                {
                    hnd = list8[_23_]
                    if (advance = hnd())
                    {
                        chunkIndex += advance
                        break
                    }
                }
            }
            else
            {
                if (!notCode)
                {
                    if (mtch = (swtch[line.ext] != null ? swtch[line.ext][chunk.match] : undefined))
                    {
                        if (mtch.turd)
                        {
                            turdChunk = getChunk(-mtch.turd.length)
                            if (mtch.turd === (((_1935_61_=(turdChunk != null ? turdChunk.turd : undefined)) != null ? _1935_61_ : (turdChunk != null ? turdChunk.match : undefined))))
                            {
                                pushExt(mtch)
                            }
                        }
                        else if (mtch.next && getChunk(1).match === mtch.next)
                        {
                            pushExt(mtch)
                        }
                    }
                }
                var list9 = _k_.list(handl.word)
                for (var _24_ = 0; _24_ < list9.length; _24_++)
                {
                    hnd = list9[_24_]
                    if (advance = hnd())
                    {
                        chunkIndex += advance
                        break
                    }
                }
            }
            if (chunkIndex === beforeIndex)
            {
                chunkIndex++
            }
        }
    }
    return lines
}

parse = function (segls, ext = 'kode')
{
    return blocked(chunked(segls,ext))
}

kolorize = function (chunk)
{
    var cn, cr, txt, v, _1954_21_

    txt = ((_1954_21_=chunk.text) != null ? _1954_21_ : chunk.match)
    if (cn = klor.map[chunk.clss])
    {
        if (cn instanceof Array)
        {
            v = txt
            var list4 = _k_.list(cn)
            for (var _25_ = 0; _25_ < list4.length; _25_++)
            {
                cr = list4[_25_]
                v = klor[cr](v)
            }
            return v
        }
        else
        {
            return klor[cn](txt)
        }
    }
    if (chunk.clss.endsWith('file'))
    {
        return _k_.w8(txt)
    }
    else if (chunk.clss.endsWith('ext'))
    {
        return _k_.w3(txt)
    }
    else if (chunk.clss.startsWith('punct'))
    {
        if (LI.test(chunk.clss))
        {
            return kolorize({match:txt,clss:chunk.clss.replace(LI,' ')})
        }
        else
        {
            return _k_.w2(txt)
        }
    }
    else
    {
        if (LI.test(chunk.clss))
        {
            return kolorize({match:txt,clss:chunk.clss.replace(LI,' ')})
        }
        else
        {
            return txt
        }
    }
}

kolorizeChunks = function (chunks = [])
{
    var c, clrzd, i

    clrzd = ''
    c = 0
    for (i = 0; i < chunks.length; i++)
    {
        while (c < chunks[i].start)
        {
            clrzd += ' '
            c++
        }
        clrzd += kolorize(chunks[i])
        c += chunks[i].length
    }
    return clrzd
}

syntax = function (arg)
{
    var clines, index, lines, rngs, text, _1996_19_

    arg = (arg != null ? arg : {})
    text = arg.text
    ext = ((_1996_19_=arg.ext) != null ? _1996_19_ : 'coffee')
    lines = text.split(NEWLINE)
    rngs = parse(lines,ext).map(function (l)
    {
        return l.chunks
    })
    clines = []
    for (index = 0; index < lines.length; index++)
    {
        if (ext === 'js' && lines[index].startsWith('//# source'))
        {
            continue
        }
        clines.push(kolorizeChunks(rngs[index]))
    }
    return clines.join('\n')
}

dissect = function (segls, ext = 'kode')
{
    if (_k_.empty(segls))
    {
        return []
    }
    segls = kseg.segls(segls)
    return parse(segls,ext).map(function (l)
    {
        return l.chunks
    })
}

ranges = function (str, ext = 'kode')
{
    return parse([kseg(str)],ext)[0].chunks
}
export default {
    klor:klor,
    exts:exts,
    parse:parse,
    chunked:chunked,
    ranges:ranges,
    dissect:dissect,
    kolorize:kolorize,
    kolorizeChunks:kolorizeChunks,
    syntax:syntax,
    commentStyle:commentStyle,
    commentStyles:commentStyles,
    UNICODE:UNICODE,
    unicodeDoc:unicodeDoc
}
if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    file = path.resolve(_k_.dir(),'../../kode/kolor/kulur.md')
    fs.writeFileSync(file,unicodeDoc())
    console.log(file)
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia3VsdXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29sb3Iva3VsdXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLFNBQUE7T0FBRyxXQUFBOztPQUNJLFdBQUE7O09BQ0EsV0FBQTs7T0FDTCxjQUFBO0lBQVU7SUFBSzs7QUFNckIsU0FDSSxLQUNJLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxPQUFPLElBQ3BDLElBQ0ksY0FBYyxLQUFLLE1BQU0sR0FBRyxTQUFTLElBQUksTUFBTSxJQUFJLGVBQ25ELFlBQWMsS0FBSyxNQUFNLEdBQUcsS0FBUyxJQUFJLE1BQU0sSUFBSTtvQkFFaEQ7OztJQUFQO0lBQ0EsTUFBTSxHQUFHLFFBQU8sS0FBSyxNQUFNLEdBQUcsSUFBSSxJQUFJLE1BQU0sSUFBSTs7QUFFcEQsUUFBVTtBQUNWLFNBQVU7QUFFVixRQUFVO0FBQ1YsU0FBVTtBQUNWLFFBQVU7QUFDVixTQUFVO0FBQ1YsTUFBVTtBQUNWLFVBQVU7QUFDVixLQUFVO0FBT1YsV0FFSSxLQUFhLGFBQ2IsUUFBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPLFNBQ3RFLFFBQWUsT0FBTyxTQUFTLE9BQU8sU0FDdEMsV0FBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FDdEQsU0FBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FDdEQsUUFBZSxPQUFPLFNBQ3RCLFFBQWUsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPLFNBQVMsT0FBTyxTQUN0RSxPQUFlLE9BQU8sU0FBUyxPQUFPLFNBQ3RDLE1BQWUsT0FBTyxTQUN0QixZQUFlLE9BQU8sU0FDdEIsTUFBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU87O0FBRTFELHVCQUFhOzs7O1NBRUwsT0FBVzs7UUFBUCxNQUFPO1lBQ0ssVUFBUCxRQUFlLElBQUksU0FBUzs7bUJBQW5DOzs7SUFDTixLQUFLLEdBQUcsWUFBWTtTQUNoQixPQUFXOztRQUFQLE1BQU87WUFDRCxVQUFQOztpQ0FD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
