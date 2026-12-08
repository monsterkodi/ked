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
    var adv, after, before, lng, n, opens, prev, prv, stuck, ticks, two, type, under, _1566_58_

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
            if ((((_1566_58_=stackTop.ticks) != null ? _1566_58_ : 1)) !== ticks)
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
    var _1747_34_

    return ((_1747_34_=(getChunk(d) != null ? getChunk(d).clss : undefined)) != null ? _1747_34_ : '')
}

getmatch = function (d)
{
    var _1748_35_

    return ((_1748_35_=(getChunk(d) != null ? getChunk(d).match : undefined)) != null ? _1748_35_ : '')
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
    var advance, beforeIndex, c, mightBeHeader, mtch, turdChunk, _1941_61_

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
                            if (mtch.turd === (((_1941_61_=(turdChunk != null ? turdChunk.turd : undefined)) != null ? _1941_61_ : (turdChunk != null ? turdChunk.match : undefined))))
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
    var cn, cr, txt, v, _1960_21_

    txt = ((_1960_21_=chunk.text) != null ? _1960_21_ : chunk.match)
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
    var clines, index, lines, rngs, text, _2002_19_

    arg = (arg != null ? arg : {})
    text = arg.text
    ext = ((_2002_19_=arg.ext) != null ? _2002_19_ : 'coffee')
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
