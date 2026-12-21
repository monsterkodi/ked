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
    var c, first, prev, slow, _573_22_, _580_66_, _587_52_, _600_32_, _637_46_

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
                var list2 = _k_.list(line.chunks.slice(chunkIndex))
                for (var _18_ = 0; _18_ < list2.length; _18_++)
                {
                    c = list2[_18_]
                    c.clss = 'section' + ((first.start === 0 ? ' top' : '')) + ((slow ? ' slow' : ''))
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
            if (chunkIndex === 1 || _k_.in(((_637_46_=getChunk(-2)) != null ? _637_46_.match : undefined),['return','=','⮐']))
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
    var p, prevPrev, _727_19_

    if (notCode)
    {
        return
    }
    if (p = property())
    {
        return p
    }
    if (((_727_19_=getChunk(-2)) != null ? _727_19_.turd : undefined) === '::')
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
    var chunks, ci, si, starts, _842_55_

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
        noonIndexEntry(chunks,starts[si],(((_842_55_=starts[si + 1]) != null ? _842_55_ : chunks.length)))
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
    var _1065_46_, _1066_26_, _1070_61_, _1073_61_

    if (chunk.match === '\\' && ((topType != null ? topType.startsWith('regexp') : undefined) || (topType != null ? topType.startsWith('string') : undefined)))
    {
        if (chunkIndex === 0 || !((_1065_46_=getChunk(-1)) != null ? _1065_46_.escape : undefined))
        {
            if (((_1066_26_=getChunk(1)) != null ? _1066_26_.start : undefined) === chunk.start + 1)
            {
                chunk.escape = true
                addValue(0,'escape')
                if (topType === 'string single' && ((_1070_61_=getChunk(1)) != null ? _1070_61_.match : undefined) === "'")
                {
                    setValue(0,topType)
                    return 1
                }
                if (topType === 'string double' && ((_1073_61_=getChunk(1)) != null ? _1073_61_.match : undefined) === '"')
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
    var next, prev, _1084_19_

    if ((topType != null ? topType.startsWith('string') : undefined))
    {
        return
    }
    if ((topType != null ? topType.startsWith('comment') : undefined))
    {
        return
    }
    if (((_1084_19_=getChunk(-1)) != null ? _1084_19_.escape : undefined))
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
    var next, scnd, type, _1128_19_

    if (topType === 'regexp')
    {
        return
    }
    if (((_1128_19_=getChunk(-1)) != null ? _1128_19_.escape : undefined))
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
    var type, _1182_19_

    if (!chunk.turd || chunk.turd.length < 3)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if (((_1182_19_=getChunk(-1)) != null ? _1182_19_.escape : undefined))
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
    var type, _1205_19_

    if (!chunk.turd || chunk.turd.length < 2)
    {
        return
    }
    if (_k_.in(topType,['regexp','string single','string double']))
    {
        return
    }
    if (((_1205_19_=getChunk(-1)) != null ? _1205_19_.escape : undefined))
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
    var prev, prevPrev, _1301_45_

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
        if (prev.match === '.' && ((_1301_45_=getChunk(-2)) != null ? _1301_45_.clss : undefined) !== 'number' && _k_.empty(topType))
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
    var adv, after, before, lng, n, opens, prev, prv, stuck, ticks, two, type, under, _1472_74_, _1557_22_, _1578_40_, _1582_58_

    adv = mdRule()
    if (adv)
    {
        return adv
    }
    if (chunkIndex === 0)
    {
        if (chunk.turd.length <= 1 && _k_.in(chunk.match,'-*+') && ((_1472_74_=getChunk(1)) != null ? _1472_74_.start : undefined) > chunk.start + 1)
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
            var _1518_43_

            return opens && ((_1518_43_=getChunk(n)) != null ? _1518_43_.start : undefined) === chunk.start + n && (under !== '' || mdCloses(n))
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
        if (((_1557_22_=getChunk(2)) != null ? _1557_22_.start : undefined) === chunk.start + 2 && mdCloses(2))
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
        while (((_1578_40_=getChunk(ticks)) != null ? _1578_40_.match : undefined) === '`' && getChunk(ticks).start === chunk.start + ticks)
        {
            ticks += 1
        }
        type = 'code'
        if ((topType != null ? topType.endsWith(type) : undefined))
        {
            if ((((_1582_58_=stackTop.ticks) != null ? _1582_58_ : 1)) !== ticks)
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
    var _1739_42_, _1739_64_, _1742_102_, _1742_41_, _1742_82_, _1748_102_, _1748_41_, _1748_82_

    if (notCode)
    {
        return
    }
    if (chunk.match === '/' && ((_1739_42_=getChunk(-1)) != null ? _1739_42_.start : undefined) + ((_1739_64_=getChunk(-1)) != null ? _1739_64_.length : undefined) === chunk.start)
    {
        return addValue(-1,'dir')
    }
    if (chunk.turd === '--' && ((_1742_41_=getChunk(2)) != null ? _1742_41_.start : undefined) === chunk.start + 2 && ((_1742_82_=getChunk(-1)) != null ? _1742_82_.start : undefined) + ((_1742_102_=getChunk(-1)) != null ? _1742_102_.length : undefined) < chunk.start)
    {
        addValue(0,'argument')
        addValue(1,'argument')
        setValue(2,'argument')
        return 3
    }
    if (chunk.match === '-' && ((_1748_41_=getChunk(1)) != null ? _1748_41_.start : undefined) === chunk.start + 1 && ((_1748_82_=getChunk(-1)) != null ? _1748_82_.start : undefined) + ((_1748_102_=getChunk(-1)) != null ? _1748_102_.length : undefined) < chunk.start)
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
    var _1804_27_, _1804_34_

    return ((_1804_34_=((_1804_27_=getChunk(d)) != null ? _1804_27_.clss : undefined)) != null ? _1804_34_ : '')
}

function getmatch (d)
{
    var _1805_27_, _1805_35_

    return ((_1805_35_=((_1805_27_=getChunk(d)) != null ? _1805_27_.match : undefined)) != null ? _1805_35_ : '')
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
    var advance, beforeIndex, c, mightBeHeader, mtch, turdChunk, _1999_61_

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
                            if (mtch.turd === (((_1999_61_=(turdChunk != null ? turdChunk.turd : undefined)) != null ? _1999_61_ : (turdChunk != null ? turdChunk.match : undefined))))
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
    var cn, cr, txt, v, _2018_21_

    txt = ((_2018_21_=chunk.text) != null ? _2018_21_ : chunk.match)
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
    var clines, index, lines, rngs, text, _2060_19_

    arg = (arg != null ? arg : {})
    text = arg.text
    ext = ((_2060_19_=arg.ext) != null ? _2060_19_ : 'coffee')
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
