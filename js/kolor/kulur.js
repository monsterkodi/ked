var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }};_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w8=_k_.k.F256(_k_.k.w(8))

var actExt, addAndJoinValues, addValue, addValues, afterWord, allLines, argClass, bangComment, base, blockComment, blocked, chunk, chunked, chunkIndex, codeTypes, coffeePunct, coffeeWord, commentHeader, commentStyle, commentStyles, cppMacro, cppPointer, cppWord, cssWord, dashArrow, dict, dissect, escape, ext, extStack, extTop, file, FILEXT, fillBangComment, fillComment, float, FLOAT, funcArgs, getChunk, getmatch, getValue, handl, handler, handlers, hashComment, hashed, HEADER, HEX, HEXNUM, hnd, interpolation, jsonPunct, jsonWord, jsPunct, jsWord, keyword, kodePunct, KODESYMS, kodeWord, kolorize, kolorizeChunks, kolorPunct, LI, line, luaComment, luaString, mdCloses, mdOrdered, mdPunct, mdRule, MDSPAN, mdString, mdTag, mdUnderscore, mmMacro, mmString, NEWLINE, nimComment, noonComment, noonIndex, noonIndexClass, noonIndexEntry, noonIndexStart, noonKey, noonProp, noonPunct, noonWord, notCode, number, NUMBER, obj, parse, popExt, popStack, property, punct, PUNCT, pushExt, pushStack, ranges, regexp, RULES, setValue, shPunct, simpleString, slashComment, SPACE, spaced, stack, stacked, stackTop, starComment, swtch, syntax, thisCall, todoBox, topType, tripleRegexp, tripleString, TYPEMARKS, TYPEWORDS, UNICODE, unicodeDoc, unicodeKey, urlPunct, urlWord, wordKey, xmlPunct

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
    var next, prev, prevEnd, _559_50_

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
                if (chunkIndex === 1 || _k_.in(((_559_50_=getChunk(-2)) != null ? _559_50_.match : undefined),['⮐','=','return']))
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
    var c, prev, _572_22_, _579_52_, _626_46_

    if (notCode)
    {
        return
    }
    if (chunk.match === 'use')
    {
        if (((_572_22_=getChunk(1)) != null ? _572_22_.start : undefined) > chunk.start + chunk.length)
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
    if (chunk.match === 'by' && ((_579_52_=getChunk(-chunkIndex)) != null ? _579_52_.match : undefined) === 'for')
    {
        if (line.chunks.slice(0,chunkIndex).some(function (c)
            {
                return c.clss.endsWith('range')
            }))
        {
            setValue(0,'keyword')
            return 1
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
        if (_k_.in(prev.match,['class','extends','function','■','□']) && prev.clss !== 'property')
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
            if (chunkIndex === 1 || _k_.in(((_626_46_=getChunk(-2)) != null ? _626_46_.match : undefined),['return','=','⮐']))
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
        if (_k_.in(prev.match,['class','extends']) && prev.clss !== 'property')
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
    var p, prevPrev, _716_19_

    if (notCode)
    {
        return
    }
    if (p = property())
    {
        return p
    }
    if (((_716_19_=getChunk(-2)) != null ? _716_19_.turd : undefined) === '::')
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
    var chunks, ci, si, starts, _831_55_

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
        noonIndexEntry(chunks,starts[si],(((_831_55_=starts[si + 1]) != null ? _831_55_ : chunks.length)))
    }
    return chunks.length
}

argClass = function (mark, c)
{
    if (mark === '✉')
    {
        return 'function argument index'
    }
    return (Object.hasOwn(TYPEWORDS,c.match) ? TYPEWORDS[c.match] : 'type value index')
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
                c.clss = argClass(mark,c)
            }
            else if (mark === '✉' && c.match === '…')
            {
                c.clss = 'punct function argument index'
            }
            else if ((c.match === '@' || c.match === '.') && i + 1 < e && chunks[i + 1].clss === 'text' && chunks[i + 1].start === c.start + 1)
            {
                c.clss = 'punct ' + argClass(mark,chunks[i + 1])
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
                        if (!next.clss.startsWith('punct') && _k_.in(fileext,FILEXT))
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
    var _1054_46_, _1055_26_, _1059_61_, _1062_61_

    if (chunk.match === '\\' && ((topType != null ? topType.startsWith('regexp') : undefined) || (topType != null ? topType.startsWith('string') : undefined)))
    {
        if (chunkIndex === 0 || !((_1054_46_=getChunk(-1)) != null ? _1054_46_.escape : undefined))
        {
            if (((_1055_26_=getChunk(1)) != null ? _1055_26_.start : undefined) === chunk.start + 1)
            {
                chunk.escape = true
                addValue(0,'escape')
                if (topType === 'string single' && ((_1059_61_=getChunk(1)) != null ? _1059_61_.match : undefined) === "'")
                {
                    setValue(0,topType)
                    return 1
                }
                if (topType === 'string double' && ((_1062_61_=getChunk(1)) != null ? _1062_61_.match : undefined) === '"')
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
    var next, prev, _1073_19_

    if ((topType != null ? topType.startsWith('string') : undefined))
    {
        return
    }
    if ((topType != null ? topType.startsWith('comment') : undefined))
    {
        return
    }
    if (((_1073_19_=getChunk(-1)) != null ? _1073_19_.escape : undefined))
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
    var next, scnd, type, _1117_19_

    if (topType === 'regexp')
    {
        return
    }
    if (((_1117_19_=getChunk(-1)) != null ? _1117_19_.escape : undefined))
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
    var type, _1171_19_

    if (!chunk.turd || chunk.turd.length < 3)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if (((_1171_19_=getChunk(-1)) != null ? _1171_19_.escape : undefined))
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
    var type, _1194_19_

    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if (((_1194_19_=getChunk(-1)) != null ? _1194_19_.escape : undefined))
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
    var prev, prevPrev, _1290_45_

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
        if (prev.match === '.' && ((_1290_45_=getChunk(-2)) != null ? _1290_45_.clss : undefined) !== 'number' && _k_.empty(topType))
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
    var adv, after, before, lng, n, opens, prev, prv, stuck, ticks, two, type, under, _1461_74_, _1546_22_, _1567_40_, _1571_58_

    adv = mdRule()
    if (adv)
    {
        return adv
    }
    if (chunkIndex === 0)
    {
        if (chunk.turd.length <= 1 && _k_.in(chunk.match,'-*+') && ((_1461_74_=getChunk(1)) != null ? _1461_74_.start : undefined) > chunk.start + 1)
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
            var _1507_43_

            return opens && ((_1507_43_=getChunk(n)) != null ? _1507_43_.start : undefined) === chunk.start + n && (under !== '' || mdCloses(n))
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
        if (((_1546_22_=getChunk(2)) != null ? _1546_22_.start : undefined) === chunk.start + 2 && mdCloses(2))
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
        while (((_1567_40_=getChunk(ticks)) != null ? _1567_40_.match : undefined) === '`' && getChunk(ticks).start === chunk.start + ticks)
        {
            ticks += 1
        }
        type = 'code'
        if ((topType != null ? topType.endsWith(type) : undefined))
        {
            if ((((_1571_58_=stackTop.ticks) != null ? _1571_58_ : 1)) !== ticks)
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
    var _1687_42_, _1687_64_, _1690_102_, _1690_41_, _1690_82_, _1696_102_, _1696_41_, _1696_82_

    if (notCode)
    {
        return
    }
    if (chunk.match === '/' && ((_1687_42_=getChunk(-1)) != null ? _1687_42_.start : undefined) + ((_1687_64_=getChunk(-1)) != null ? _1687_64_.length : undefined) === chunk.start)
    {
        return addValue(-1,'dir')
    }
    if (chunk.turd === '--' && ((_1690_41_=getChunk(2)) != null ? _1690_41_.start : undefined) === chunk.start + 2 && ((_1690_82_=getChunk(-1)) != null ? _1690_82_.start : undefined) + ((_1690_102_=getChunk(-1)) != null ? _1690_102_.length : undefined) < chunk.start)
    {
        addValue(0,'argument')
        addValue(1,'argument')
        setValue(2,'argument')
        return 3
    }
    if (chunk.match === '-' && ((_1696_41_=getChunk(1)) != null ? _1696_41_.start : undefined) === chunk.start + 1 && ((_1696_82_=getChunk(-1)) != null ? _1696_82_.start : undefined) + ((_1696_102_=getChunk(-1)) != null ? _1696_102_.length : undefined) < chunk.start)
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
    var _1752_27_, _1752_34_

    return ((_1752_34_=((_1752_27_=getChunk(d)) != null ? _1752_27_.clss : undefined)) != null ? _1752_34_ : '')
}

getmatch = function (d)
{
    var _1753_27_, _1753_35_

    return ((_1753_35_=((_1753_27_=getChunk(d)) != null ? _1753_27_.match : undefined)) != null ? _1753_35_ : '')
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
    var advance, beforeIndex, c, mightBeHeader, mtch, turdChunk, _1946_61_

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
                            if (mtch.turd === (((_1946_61_=(turdChunk != null ? turdChunk.turd : undefined)) != null ? _1946_61_ : (turdChunk != null ? turdChunk.match : undefined))))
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
    var cn, cr, txt, v, _1965_21_

    txt = ((_1965_21_=chunk.text) != null ? _1965_21_ : chunk.match)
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
    var clines, index, lines, rngs, text, _2007_19_

    arg = (arg != null ? arg : {})
    text = arg.text
    ext = ((_2007_19_=arg.ext) != null ? _2007_19_ : 'coffee')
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
