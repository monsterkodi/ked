var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }};_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w8=_k_.k.F256(_k_.k.w(8))

var allLines, chunk, chunkIndex, codeTypes, commentStyles, ext, extStack, extTop, file, FILEXT, FLOAT, handl, handler, handlers, HEADER, HEX, HEXNUM, hnd, KODESYMS, LI, line, MDSPAN, NEWLINE, noonIndexClass, notCode, NUMBER, obj, punct, PUNCT, RULES, SPACE, spaced, stack, stackTop, swtch, topType, TYPEMARKS, TYPEWORDS, UNICODE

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

function unicodeKey (ch)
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

function wordKey (segs)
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

function unicodeDoc ()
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

function base (s)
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

function chunked (segls, ext)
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
        segs = kseg.detab(segs)
        chunks = kseg.chunks(segs)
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

function fillComment (n)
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

function bangComment (n, name)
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

function hashComment ()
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

function fillBangComment ()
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

function noonComment ()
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

function slashComment ()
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

function blockComment ()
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

function nimComment ()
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

function luaComment ()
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

function starComment ()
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

function funcArgs ()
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

function dashArrow ()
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

function cppPointer ()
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

function commentHeader ()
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

function kolorPunct ()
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

function kodePunct ()
{
    var next, prev, prevEnd, _560_50_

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
                if (chunkIndex === 1 || _k_.in(((_560_50_=getChunk(-2)) != null ? _560_50_.match : undefined),['⮐','=','return']))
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

function kodeWord ()
{
    var c, clss, first, prev, slow, _573_22_, _580_66_, _587_52_, _600_32_, _640_46_

    if (notCode)
    {
        return
    }
    if (chunk.match === 'use')
    {
        if (((_573_22_=getChunk(1)) != null ? _573_22_.start : undefined) > chunk.start + chunk.length)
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
    if (chunk.match === 'export' && chunkIndex === 0 && ((_580_66_=getChunk(1)) != null ? _580_66_.match : undefined) === '▪')
    {
        setValue(0,'keyword require')
        setValue(1,'punct require')
        var list1 = _k_.list(line.chunks.slice(2))
        for (var _17_ = 0; _17_ < list1.length; _17_++)
        {
            c = list1[_17_]
            c.clss = 'text require string'
        }
        return line.chunks.length
    }
    if (chunk.match === 'by' && ((_587_52_=getChunk(-chunkIndex)) != null ? _587_52_.match : undefined) === 'for')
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
            first = prev
            slow = ((_600_32_=getChunk(-2)) != null ? _600_32_.match : undefined) === '▸' && getChunk(-2).start === prev.start - 1
            if (slow)
            {
                first = getChunk(-2)
            }
            if (_k_.empty(getChunk((slow ? -3 : -2))))
            {
                clss = 'section' + ((first.start === 0 ? ' top' : '')) + ((slow ? ' slow' : ''))
                var list2 = _k_.list(line.chunks.slice(chunkIndex))
                for (var _18_ = 0; _18_ < list2.length; _18_++)
                {
                    c = list2[_18_]
                    c.clss = clss
                }
                prev.clss = 'punct ' + clss
                first.clss = 'punct ' + clss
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
            if (chunkIndex === 1 || _k_.in(((_640_46_=getChunk(-2)) != null ? _640_46_.match : undefined),['return','=','⮐']))
            {
                return thisCall()
            }
        }
    }
}

function thisCall ()
{
    setValue(-1,'function call')
    if (getmatch(-2) === '@')
    {
        setValue(-2,'punct function call')
    }
    return 0
}

function coffeePunct ()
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

function coffeeWord ()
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

function property ()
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

function cppWord ()
{
    var p, prevPrev, _730_19_

    if (notCode)
    {
        return
    }
    if (p = property())
    {
        return p
    }
    if (((_730_19_=getChunk(-2)) != null ? _730_19_.turd : undefined) === '::')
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

function noonKey ()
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

function noonProp ()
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

function noonPunct ()
{
    return noonProp()
}
noonIndexClass = false

function noonWord ()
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

function noonIndexStart (chunks, ci)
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

function noonIndex ()
{
    var chunks, ci, si, starts, _845_55_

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
        noonIndexEntry(chunks,starts[si],(((_845_55_=starts[si + 1]) != null ? _845_55_ : chunks.length)))
    }
    return chunks.length
}

function argClass (mark, c)
{
    if (mark === '✉')
    {
        return 'function argument index'
    }
    return (Object.hasOwn(TYPEWORDS,c.match) ? TYPEWORDS[c.match] : 'type value index')
}

function noonIndexEntry (chunks, s, e)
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

function urlPunct ()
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

function urlWord ()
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

function jsPunct ()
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

function jsWord ()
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

function dict ()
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

function jsonPunct ()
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

function jsonWord ()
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

function escape ()
{
    var _1068_46_, _1069_26_, _1073_61_, _1076_61_

    if (chunk.match === '\\' && ((topType != null ? topType.startsWith('regexp') : undefined) || (topType != null ? topType.startsWith('string') : undefined)))
    {
        if (chunkIndex === 0 || !((_1068_46_=getChunk(-1)) != null ? _1068_46_.escape : undefined))
        {
            if (((_1069_26_=getChunk(1)) != null ? _1069_26_.start : undefined) === chunk.start + 1)
            {
                chunk.escape = true
                addValue(0,'escape')
                if (topType === 'string single' && ((_1073_61_=getChunk(1)) != null ? _1073_61_.match : undefined) === "'")
                {
                    setValue(0,topType)
                    return 1
                }
                if (topType === 'string double' && ((_1076_61_=getChunk(1)) != null ? _1076_61_.match : undefined) === '"')
                {
                    setValue(0,topType)
                    return 1
                }
                return stacked()
            }
        }
    }
}

function regexp ()
{
    var next, prev, _1087_19_

    if ((topType != null ? topType.startsWith('string') : undefined))
    {
        return
    }
    if ((topType != null ? topType.startsWith('comment') : undefined))
    {
        return
    }
    if (((_1087_19_=getChunk(-1)) != null ? _1087_19_.escape : undefined))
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

function tripleRegexp ()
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

function simpleString ()
{
    var next, scnd, type, _1131_19_

    if (topType === 'regexp')
    {
        return
    }
    if (((_1131_19_=getChunk(-1)) != null ? _1131_19_.escape : undefined))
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

function afterWord ()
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

function tripleString ()
{
    var type, _1185_19_

    if (!chunk.turd || chunk.turd.length < 3)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if (((_1185_19_=getChunk(-1)) != null ? _1185_19_.escape : undefined))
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

function luaString ()
{
    var type, _1208_19_

    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if (((_1208_19_=getChunk(-1)) != null ? _1208_19_.escape : undefined))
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

function number ()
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

function hashed ()
{
    var prv

    prv = getChunk(-1)
    return (prv != null ? prv.match : undefined) === '#' && prv.start + prv.length === chunk.start
}

function float ()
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

function cssWord ()
{
    var prev, prevPrev, _1304_45_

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
        if (prev.match === '.' && ((_1304_45_=getChunk(-2)) != null ? _1304_45_.clss : undefined) !== 'number' && _k_.empty(topType))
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

function mdString ()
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

function mdOrdered ()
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

function todoBox (i)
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

function mdUnderscore ()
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

        return (function () { var r_19_ = []; for (i = 0; i < n; i++)  { r_19_.push({start:start + i,length:1,match:'_',text:'_',turd:'_'.repeat(n - i),clss:'punct'})  } return r_19_ }).bind(this)()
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
    for (var _1a_ = 0; _1a_ < list1.length; _1a_++)
    {
        kind = list1[_1a_]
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

function mdRule ()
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
    for (var _1b_ = 0; _1b_ < list1.length; _1b_++)
    {
        c = list1[_1b_]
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
    for (var _1c_ = 0; _1c_ < list2.length; _1c_++)
    {
        c = list2[_1c_]
        c.clss = 'punct rule ' + kind
    }
    return chunks.length
}

function mdCloses (n, exact = false)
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

function mdPunct ()
{
    var adv, after, before, lng, n, opens, prev, prv, stuck, ticks, two, type, under, _1475_74_, _1560_22_, _1581_40_, _1585_58_

    adv = mdRule()
    if (adv)
    {
        return adv
    }
    if (chunkIndex === 0)
    {
        if (chunk.turd.length <= 1 && _k_.in(chunk.match,'-*+') && ((_1475_74_=getChunk(1)) != null ? _1475_74_.start : undefined) > chunk.start + 1)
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
            var _1521_43_

            return opens && ((_1521_43_=getChunk(n)) != null ? _1521_43_.start : undefined) === chunk.start + n && (under !== '' || mdCloses(n))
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
        if (((_1560_22_=getChunk(2)) != null ? _1560_22_.start : undefined) === chunk.start + 2 && mdCloses(2))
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
        while (((_1581_40_=getChunk(ticks)) != null ? _1581_40_.match : undefined) === '`' && getChunk(ticks).start === chunk.start + ticks)
        {
            ticks += 1
        }
        type = 'code'
        if ((topType != null ? topType.endsWith(type) : undefined))
        {
            if ((((_1585_58_=stackTop.ticks) != null ? _1585_58_ : 1)) !== ticks)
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

function interpolation ()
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

function keyword ()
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

function mdTag ()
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

function xmlPunct ()
{
    if (topType === 'comment triple')
    {
        return
    }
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
    if (_k_.in((chunk.turd != null ? chunk.turd.slice(0, 2) : undefined),['<?','?>','<!']))
    {
        return addValues(2,'keyword')
    }
    if (_k_.in(chunk.match,['<','>']))
    {
        return addValue(0,'keyword')
    }
}

function xmlComment ()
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
    if (chunk.turd.startsWith('<!--') && !topType)
    {
        pushStack({type:type,strong:true})
        return addValues(4,type)
    }
    if (chunk.turd.startsWith('-->') && topType === type)
    {
        popStack()
        return addValues(3,type)
    }
}

function xmlWord ()
{
    var chunks, e, glued, k, prev, type

    if (notCode)
    {
        return
    }
    chunks = line.chunks
    glued = function (k)
    {
        return chunks[k] && chunks[k - 1].start + chunks[k - 1].length === chunks[k].start
    }
    e = chunkIndex + 1
    while (glued(e) && glued(e + 1) && _k_.in(chunks[e].match,[':','-','.','_']) && !chunks[e + 1].clss.startsWith('punct'))
    {
        e += 2
    }
    prev = getChunk(-1)
    type = prev && glued(chunkIndex) && _k_.in(prev.match,['<','/','?','!']) && prev.clss.endsWith('keyword') ? 'keyword' : (chunks[e] != null ? chunks[e].match : undefined) === '=' ? 'property' : undefined
    if (!type)
    {
        return
    }
    for (k = chunkIndex; k < e; k++)
    {
        chunks[k].clss = chunks[k].clss.startsWith('punct') ? `punct ${type}` : type
    }
    return e - chunkIndex
}

function cppMacro ()
{
    if (chunk.match === "#")
    {
        addValue(0,'define')
        setValue(1,'define')
        return 2
    }
}

function mmMacro ()
{
    if (chunk.match === "@")
    {
        addValue(0,'define')
        setValue(1,'define')
        return 2
    }
}

function mmString ()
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

function shPunct ()
{
    var _1742_42_, _1742_64_, _1745_102_, _1745_41_, _1745_82_, _1751_102_, _1751_41_, _1751_82_

    if (notCode)
    {
        return
    }
    if (chunk.match === '/' && ((_1742_42_=getChunk(-1)) != null ? _1742_42_.start : undefined) + ((_1742_64_=getChunk(-1)) != null ? _1742_64_.length : undefined) === chunk.start)
    {
        return addValue(-1,'dir')
    }
    if (chunk.turd === '--' && ((_1745_41_=getChunk(2)) != null ? _1745_41_.start : undefined) === chunk.start + 2 && ((_1745_82_=getChunk(-1)) != null ? _1745_82_.start : undefined) + ((_1745_102_=getChunk(-1)) != null ? _1745_102_.length : undefined) < chunk.start)
    {
        addValue(0,'argument')
        addValue(1,'argument')
        setValue(2,'argument')
        return 3
    }
    if (chunk.match === '-' && ((_1751_41_=getChunk(1)) != null ? _1751_41_.start : undefined) === chunk.start + 1 && ((_1751_82_=getChunk(-1)) != null ? _1751_82_.start : undefined) + ((_1751_102_=getChunk(-1)) != null ? _1751_102_.length : undefined) < chunk.start)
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

function stacked ()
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

function pushExt (mtch)
{
    extTop = {switch:mtch,start:line,stack:stack}
    return extStack.push(extTop)
}

function actExt ()
{
    stack = []
    stackTop = null
    topType = ''
    return notCode = false
}

function popExt ()
{
    stack = extTop.stack
    line.ext = extTop.start.ext
    extStack.pop()
    extTop = extStack.slice(-1)[0]
    stackTop = stack.slice(-1)[0]
    topType = (stackTop != null ? stackTop.type : undefined)
    return notCode = stackTop && !(_k_.in(topType,codeTypes))
}

function pushStack (o)
{
    stack.push(o)
    stackTop = o
    topType = o.type
    return notCode = !(_k_.in(topType,codeTypes))
}

function popStack ()
{
    stack.pop()
    stackTop = stack.slice(-1)[0]
    topType = (stackTop != null ? stackTop.type : undefined)
    return notCode = stackTop && !(_k_.in(topType,codeTypes))
}

function getChunk (d)
{
    return line.chunks[chunkIndex + d]
}

function setValue (d, value)
{
    if ((0 <= chunkIndex + d && chunkIndex + d < line.chunks.length))
    {
        return line.chunks[chunkIndex + d].clss = value
    }
}

function getValue (d)
{
    var _1807_27_, _1807_34_

    return ((_1807_34_=((_1807_27_=getChunk(d)) != null ? _1807_27_.clss : undefined)) != null ? _1807_34_ : '')
}

function getmatch (d)
{
    var _1808_27_, _1808_35_

    return ((_1808_35_=((_1808_27_=getChunk(d)) != null ? _1808_27_.match : undefined)) != null ? _1808_35_ : '')
}

function addValue (d, value)
{
    if ((0 <= chunkIndex + d && chunkIndex + d < line.chunks.length))
    {
        line.chunks[chunkIndex + d].clss += ' ' + value
    }
    return 1
}

function addValues (n, value)
{
    var i

    for (i = 0; i < n; i++)
    {
        addValue(i,value)
    }
    return n
}

function addAndJoinValues (n, value)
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
handlers = {coffee:{punct:[blockComment,hashComment,tripleRegexp,coffeePunct,tripleString,simpleString,interpolation,dashArrow,regexp,dict],word:[keyword,coffeeWord,number,property]},kode:{punct:[blockComment,hashComment,tripleRegexp,kodePunct,tripleString,simpleString,interpolation,funcArgs,dashArrow,regexp,dict],word:[keyword,kodeWord,number,property]},kim:{punct:[blockComment,hashComment,kodePunct,tripleString,interpolation,simpleString,funcArgs,dashArrow,dict],word:[keyword,kodeWord,number,property]},kua:{punct:[blockComment,hashComment,kodePunct,kolorPunct,tripleString,interpolation,simpleString,funcArgs,dashArrow,dict],word:[keyword,kodeWord,number,property]},nim:{punct:[nimComment,hashComment,simpleString,funcArgs,dashArrow],word:[keyword,number,property]},lua:{punct:[luaComment,simpleString,luaString,funcArgs,dashArrow],word:[keyword,number,property]},conf:{punct:[noonComment,noonPunct,urlPunct],word:[noonWord,urlWord,number]},noon:{punct:[noonComment,noonPunct,urlPunct],word:[noonIndex,noonWord,urlWord,number]},js:{punct:[starComment,slashComment,jsPunct,simpleString,dashArrow,regexp,dict],word:[keyword,jsWord,number,property]},ts:{punct:[starComment,slashComment,jsPunct,simpleString,dashArrow,regexp,dict],word:[keyword,jsWord,number,property]},iss:{punct:[starComment,slashComment,simpleString],word:[keyword,number]},ini:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[number]},cpp:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},mm:{punct:[starComment,slashComment,simpleString,cppPointer],word:[keyword,number,float,cppWord]},zig:{punct:[starComment,slashComment,simpleString],word:[keyword,number,float,cppWord]},frag:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},vert:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},hpp:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},c:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},h:{punct:[starComment,slashComment,simpleString,cppMacro,cppPointer],word:[keyword,number,float,cppWord]},cs:{punct:[starComment,slashComment,simpleString],word:[keyword,number]},pug:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},styl:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},css:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},sass:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},scss:{punct:[starComment,slashComment,simpleString],word:[keyword,cssWord,number]},swift:{punct:[starComment,slashComment,simpleString,dict],word:[keyword,number,property]},svg:{punct:[simpleString,xmlPunct],word:[keyword,number]},html:{punct:[simpleString,xmlPunct],word:[keyword,number]},htm:{punct:[simpleString,xmlPunct],word:[keyword,number]},xml:{punct:[xmlComment,simpleString,xmlPunct],word:[xmlWord,number]},plist:{punct:[xmlComment,simpleString,xmlPunct],word:[xmlWord,number]},sh:{punct:[hashComment,simpleString,urlPunct,shPunct],word:[keyword,urlWord,number]},json:{punct:[simpleString,jsonPunct,urlPunct],word:[keyword,jsonWord,urlWord,number]},yml:{punct:[hashComment,simpleString,urlPunct,shPunct,dict],word:[keyword,jsonWord,urlWord,number,property]},yaml:{punct:[hashComment,simpleString,urlPunct,shPunct,dict],word:[keyword,jsonWord,urlWord,number,property]},log:{punct:[simpleString,urlPunct,dict],word:[urlWord,number]},md:{punct:[mdPunct,urlPunct,xmlPunct],word:[mdRule,mdUnderscore,mdOrdered,urlWord,number]},fish:{punct:[hashComment,simpleString],word:[keyword,number]},py:{punct:[hashComment,simpleString],word:[keyword,number]}}
var list1 = _k_.list(exts)
for (var _1d_ = 0; _1d_ < list1.length; _1d_++)
{
    ext = list1[_1d_]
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
var list2 = ['html','htm','xml','plist','svg','md']
for (var _1e_ = 0; _1e_ < list2.length; _1e_++)
{
    ext = list2[_1e_]
    commentStyles[ext] = {start:'<!--',end:'-->'}
}
KODESYMS = []
for (ext in handlers)
{
    handler = handlers[ext]
    var list3 = [kodePunct,coffeePunct,dashArrow]
    for (var _1f_ = 0; _1f_ < list3.length; _1f_++)
    {
        hnd = list3[_1f_]
        if (_k_.in(hnd,handler.punct))
        {
            KODESYMS.push(ext)
            break
        }
    }
}

function commentStyle (ext)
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

function blocked (lines)
{
    var advance, beforeIndex, c, mightBeHeader, mtch, turdChunk, _2002_61_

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
    for (var _20_ = 0; _20_ < list4.length; _20_++)
    {
        line = list4[_20_]
        if (stackTop)
        {
            if (stackTop.type === 'comment triple')
            {
                mightBeHeader = true
                var list5 = _k_.list(line.chunks)
                for (var _21_ = 0; _21_ < list5.length; _21_++)
                {
                    chunk = list5[_21_]
                    if (!HEADER.test(chunk.match))
                    {
                        mightBeHeader = false
                        break
                    }
                }
                if (mightBeHeader)
                {
                    var list6 = _k_.list(line.chunks)
                    for (var _22_ = 0; _22_ < list6.length; _22_++)
                    {
                        chunk = list6[_22_]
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
            for (var _23_ = 0; _23_ < list7.length; _23_++)
            {
                c = list7[_23_]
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
                for (var _24_ = 0; _24_ < list8.length; _24_++)
                {
                    hnd = list8[_24_]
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
                            if (mtch.turd === (((_2002_61_=(turdChunk != null ? turdChunk.turd : undefined)) != null ? _2002_61_ : (turdChunk != null ? turdChunk.match : undefined))))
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
                for (var _25_ = 0; _25_ < list9.length; _25_++)
                {
                    hnd = list9[_25_]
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

function parse (segls, ext = 'kode')
{
    return blocked(chunked(segls,ext))
}

function kolorize (chunk)
{
    var cn, cr, txt, v, _2021_21_

    txt = ((_2021_21_=chunk.text) != null ? _2021_21_ : chunk.match)
    if (cn = klor.map[chunk.clss])
    {
        if (cn instanceof Array)
        {
            v = txt
            var list4 = _k_.list(cn)
            for (var _26_ = 0; _26_ < list4.length; _26_++)
            {
                cr = list4[_26_]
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

function kolorizeChunks (chunks = [])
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

function syntax (arg)
{
    var clines, index, lines, rngs, text, _2063_19_

    arg = (arg != null ? arg : {})
    text = arg.text
    ext = ((_2063_19_=arg.ext) != null ? _2063_19_ : 'coffee')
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

function dissect (segls, ext = 'kode')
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

function ranges (str, ext = 'kode')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia3VsdXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29sb3Iva3VsdXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLFNBQUE7T0FBRyxXQUFBOztPQUNJLFdBQUE7O09BQ0EsV0FBQTs7T0FDTCxjQUFBO0lBQVU7SUFBSzs7QUFNckIsU0FDSSxLQUNJLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxPQUFPLElBQ3BDLElBQ0ksY0FBYyxLQUFLLE1BQU0sR0FBRyxTQUFTLElBQUksTUFBTSxJQUFJLGVBQ25ELFlBQWMsS0FBSyxNQUFNLEdBQUcsS0FBUyxJQUFJLE1BQU0sSUFBSTtvQkFFaEQ7OztJQUFQO0lBQ0EsTUFBTSxHQUFHLFFBQU8sS0FBSyxNQUFNLEdBQUcsSUFBSSxJQUFJLE1BQU0sSUFBSTs7QUFFcEQsUUFBVTtBQUNWLFNBQVU7QUFFVixRQUFVO0FBQ1YsU0FBVTtBQUNWLFFBQVU7QUFDVixTQUFVO0FBQ1YsTUFBVTtBQUNWLFVBQVU7QUFDVixLQUFVO0FBT1YsV0FFSSxLQUFhLGFBQ2IsUUFBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPLFNBQ3RFLFFBQWUsT0FBTyxTQUFTLE9BQU8sU0FDdEMsV0FBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FDdEQsU0FBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FDdEQsUUFBZSxPQUFPLFNBQ3RCLFFBQWUsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPLFNBQVMsT0FBTyxTQUN0RSxPQUFlLE9BQU8sU0FBUyxPQUFPLFNBQ3RDLE1BQWUsT0FBTyxTQUN0QixZQUFlLE9BQU8sU0FDdEIsTUFBZSxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU87O1NBRTFELFlBQWE7Ozs7U0FFTCxPQUFXOztRQUFQLE1BQU87WUFDSyxVQUFQLFFBQWUsSUFBSSxTQUFTOzttQkFBbkM7OztJQUNOLEtBQUssR0FBRyxZQUFZO1NBQ2hCLE9BQVc7O1FBQVAsTUFBTztZQUNELFVBQVA7O2lDQUNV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
