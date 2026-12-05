var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var again, B64, body, c, code, decode, decodeSegment, dir, eq, file, files, got, has, js, JS_FILE, json, jsonOf, k, keys, kmap, kodfiles, kplain, lines, linesOf, mapped, mapsOf, missed, ms, n, name, names, once, out, pairs, plain, pos, prev, report, rewrites, same, smap, snips, sorted, src, SRCFILE, t, text, tokAt, unmap, url, version, VLQ, writeJs, wrong

import kode from "../kode.js"

import srcmap from "../srcmap.js"

import kxk from "../../kxk.js"
let slash = kxk.slash
let nfs = kxk.nfs
let testPath = kxk.testPath

import buffer from "buffer"
import fs from "fs"

B64 = buffer.Buffer
JS_FILE = testPath('probe.js')
SRCFILE = testPath('probe.kode')
smap = new srcmap

kmap = function (c, s = SRCFILE)
{
    return (new kode({header:false,map:true})).compile(c,s)
}

kplain = function (c)
{
    return (new kode({header:false})).compile(c,SRCFILE)
}

body = function (code)
{
    var i

    i = code.indexOf('\n//# source')
    if (i >= 0)
    {
        code = code.slice(0, typeof i === 'number' ? i : -1)
    }
    return code.trimEnd()
}

linesOf = function (code)
{
    return body(code).split('\n')
}
VLQ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

decodeSegment = function (s)
{
    var c, d, n, sh, v, vals

    vals = []
    v = 0
    sh = 0
    var list = _k_.list(s)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        c = list[_a_]
        d = VLQ.indexOf(c)
        v += (d & 31) << sh
        sh += 5
        if (!(d & 32))
        {
            n = v & 1
            v = Math.floor(v / 2)
            vals.push(n ? -v : v)
            v = 0
            sh = 0
        }
    }
    return vals
}

decode = function (code)
{
    var at, b64, c, f, gc, i, li, line, mark, out, sc, seg, sl, sm

    mark = 'sourceMappingURL=data:application/json;base64,'
    at = code.lastIndexOf(mark)
    if (at < 0)
    {
        return
    }
    b64 = ''
    i = at + mark.length
    while (i < code.length)
    {
        c = code[i]
        if (!(_k_.in(c,'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=')))
        {
            break
        }
        b64 += c
        i++
    }
    sm = JSON.parse(B64.from(b64,'base64').toString())
    out = []
    sl = 0
    sc = 0
    var list = _k_.list(sm.mappings.split(';'))
    for (li = 0; li < list.length; li++)
    {
        line = list[li]
        gc = 0
        var list1 = _k_.list(line.split(''))
        for (var _c_ = 0; _c_ < list1.length; _c_++)
        {
            seg = list1[_c_]
            if (!seg)
            {
                continue
            }
            f = decodeSegment(seg)
            gc += f[0]
            if (f.length >= 4)
            {
                sl += f[2]
                sc += f[3]
                out.push([li + 1,gc,sl + 1,sc])
            }
        }
    }
    return [sm,out]
}

mapsOf = function (code)
{
    var r

    r = decode(code)
    return (r ? r[1] : [])
}

jsonOf = function (code)
{
    var r

    r = decode(code)
    return (r ? r[0] : {})
}

tokAt = function (lines, line, col)
{
    var l, m

    l = lines[line - 1]
    if (!(l != null))
    {
        return ''
    }
    m = /^[\w$]+/.exec(l.slice(col))
    return (m ? m[0] : l[col])
}
rewrites = {log:'console.',warn:'console.',error:'console.',yes:'true',no:'false','@':'this','"':'`','●':'_k_.profile','●▸':'_k_.profile','●▪':'_k_.profilend',in:'_k_.in',valid:'!_k_.empty',empty:'_k_.empty',eql:'_k_.eql'}

same = function (st, gt)
{
    if (gt.startsWith(st))
    {
        return true
    }
    if (!(rewrites[st] != null))
    {
        return false
    }
    return gt.startsWith(rewrites[st])
}

pairs = function (c)
{
    var code, gl, gt, out, sl, st, t

    code = kmap(c)
    gl = linesOf(code)
    sl = c.split('\n')
    out = []
    var list = _k_.list(mapsOf(code))
    for (var _d_ = 0; _d_ < list.length; _d_++)
    {
        t = list[_d_]
        st = tokAt(sl,t[2],t[3])
        gt = (gl[t[0] - 1] != null ? gl[t[0] - 1].slice(t[1]) : undefined) || ''
        out.push([t,st,gt])
    }
    return out
}

kodfiles = function (dir, out = [])
{
    var name, p

    var list = _k_.list(fs.readdirSync(dir))
    for (var _e_ = 0; _e_ < list.length; _e_++)
    {
        name = list[_e_]
        p = slash.path(dir,name)
        if (fs.statSync(p).isDirectory())
        {
            kodfiles(p,out)
        }
        else if (p.endsWith('.kode'))
        {
            out.push(p)
        }
    }
    return out
}

writeJs = async function (c, file = JS_FILE)
{
    var js, s

    s = slash.swapExt(file,'kode')
    js = kmap(c,s)
    await nfs.write(file,js)
    return file
}
toExport["srcmap"] = async function ()
{
    await section("the map is only written when asked for", async function ()
    {
        has = _k_.in('sourceMappingURL',kmap('a = 1'))
        compare(has,true)
        has = _k_.in('sourceMappingURL',kplain('a = 1'))
        compare(has,false)
    })
    await section("only a file without a map gets a sourceURL", async function ()
    {
        has = _k_.in('sourceURL',kmap('a = 1'))
        compare(has,false)
        has = _k_.in('sourceURL',kplain('a = 1'))
        compare(has,true)
    })
    await section("the sourceURL without a map still names the source", async function ()
    {
        url = kplain('a = 1')
        lines = url.split('\n')
        url = lines.find(function (l)
        {
            return l.startsWith('//# sourceURL=')
        })
        compare(url,`//# sourceURL=file://${SRCFILE}`)
    })
    await section("and it names the file by its own path", async function ()
    {
        url = kplain('a = 1')
        lines = url.split('\n')
        url = lines.find(function (l)
        {
            return l.startsWith('//# sourceURL=')
        })
        url = url.replace('//# sourceURL=file://','')
        compare(slash.isAbsolute(url),true)
        compare(url,SRCFILE)
    })
    await section("and the js it wraps is untouched", async function ()
    {
        mapped = kmap('a = 1')
        plain = kplain('a = 1')
        mapped = body(mapped)
        plain = body(plain)
        compare(mapped,plain)
    })
    await section("names the file it was made from", async function ()
    {
        json = jsonOf(kmap('a = 1'))
        src = json.sources
        compare(src.length,1)
        names = src[0].endsWith('probe.kode')
        compare(names,true)
        version = json.version
        compare(version,3)
    })
    await section("writes the same js either way", async function ()
    {
        snips = ['a = 1','a = 1\nb = a + 2\nlog b','f = (a, b) -> a + b','class Foo\n    @: (a) ->\n        @a ?= a\n    mthd: -> @a + 1\n','x = if a ➜ 1 else 2','for i in 0...10 ➜ log i','x = "a #{b} c"','try\n    f()\ncatch e\n    log e','x = """\n    a #{b}\n    """','l = [1 2 3]\nl.map (i) -> i * 2','log b4 "hi" a','switch a\n    when 1 ➜ log "one"\n    else ➜ log "other"','x = int "42" + min 1 2 + trim " a "']
        var list = _k_.list(snips)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            c = list[_f_]
            mapped = kmap(c)
            unmap = kplain(c)
            mapped = body(mapped)
            unmap = body(unmap)
            eq = mapped === unmap
            compare(eq,true)
        }
    })
    await section("twice over", async function ()
    {
        c = 'class Foo\n    @bar: 1\n    mthd: -> @bar\n'
        k = new kode({header:false,map:true})
        once = k.compile(c,SRCFILE)
        again = k.compile(c,SRCFILE)
        eq = body(once) === body(again)
        compare(eq,true)
    })
    await section("points at the token it maps", async function ()
    {
        out = pairs('a = 1\nb = a + 2\nc = b + 3\nlog c\n')
        wrong = out.filter(function (t)
        {
            var ok

            ok = same(t[1],t[2])
            return ok === false
        })
        report = wrong.map(function (t)
        {
            return `${t[0]} ${t[1]} ${t[2].slice(0, 13)}`
        }).join(' ')
        compare(report,'')
    })
    await section("ordered and monotonic", async function ()
    {
        snips = ['a = 1\nb = a + 2\nlog b\n','class Foo\n    @: ->\n        @a = [1 2 3]\n        for i in @a ➜ log i\n','f = (a, b) ->\n    g = -> a + b\n    g()\n']
        var list1 = _k_.list(snips)
        for (var _10_ = 0; _10_ < list1.length; _10_++)
        {
            c = list1[_10_]
            sorted = true
            prev = [-1,-1]
            var list2 = _k_.list(mapsOf(kmap(c)))
            for (var _11_ = 0; _11_ < list2.length; _11_++)
            {
                t = list2[_11_]
                if (t[0] < prev[0] || (t[0] === prev[0] && t[1] <= prev[1]))
                {
                    sorted = false
                }
                prev = [t[0],t[1]]
            }
            compare(sorted,true)
        }
    })
    await section("no column twice", async function ()
    {
        snips = ['a = 1\nb = a + 2\nlog b\n','f = (a, b) -> if a then a + b else b - a\n']
        var list3 = _k_.list(snips)
        for (var _12_ = 0; _12_ < list3.length; _12_++)
        {
            c = list3[_12_]
            ms = mapsOf(kmap(c))
            keys = ms.map(function (t)
            {
                return `${t[0]}:${t[1]}`
            })
            n = keys.filter(function (k, i)
            {
                return keys.indexOf(k) !== i
            }).length
            compare(n,0)
        }
    })
    await section("sourcePosition finds where a position came from", async function ()
    {
        file = await writeJs('log b\n')
        pos = await smap.sourcePosition(file,1,12)
        compare(pos.file,SRCFILE)
        compare(pos.line,1)
        compare(pos.col,4)
    })
    await section("sourcePosition takes columns from zero", async function ()
    {
        file = await writeJs('log b\n')
        pos = await smap.sourcePosition(file,1)
        compare(pos.line,1)
        compare(pos.col,0)
    })
    await section("sourcePosition takes lines from one", async function ()
    {
        file = await writeJs('a = 1\n')
        pos = await smap.sourcePosition(file,3,0)
        compare(pos.file,SRCFILE)
        compare(pos.line,1)
        compare(pos.col,0)
    })
    await section("sourcePosition says nothing before the first mapping", async function ()
    {
        file = await writeJs('a = 1\n')
        pos = await smap.sourcePosition(file,1,0)
        compare(pos,undefined)
    })
    await section("sourcePosition says nothing for a file with no map", async function ()
    {
        js = kplain('a = 1\n')
        await nfs.write(JS_FILE,js)
        pos = await smap.sourcePosition(JS_FILE,1,0)
        compare(pos,undefined)
    })
    await section("sourcePosition says nothing for a missing file", async function ()
    {
        pos = await smap.sourcePosition(testPath('gone.js'),1,0)
        compare(pos,undefined)
    })
    await section("sourcePosition reads the map at the foot", async function ()
    {
        c = 'x = "//# sourceMappingURL=data:application/json;base64,"\nlog x\n'
        file = await writeJs(c)
        pos = await smap.sourcePosition(file,4,0)
        compare(pos.file,SRCFILE)
        compare(pos.line,2)
        compare(pos.col,0)
    })
}
toExport["srcmap"]._section_ = true
toExport["the whole compiler"] = async function ()
{
    dir = slash.path(_k_.dir(),'..','..','..','kode','kode')
    files = kodfiles(dir)
    compare(files.length > 20,true)
    missed = []
    wrong = []
    var list4 = _k_.list(files)
    for (var _13_ = 0; _13_ < list4.length; _13_++)
    {
        file = list4[_13_]
        if (file.endsWith('srcmap-probe.kode'))
        {
            continue
        }
        text = fs.readFileSync(file,'utf8')
        code = (new kode({header:false,map:true})).compile(text,file)
        if (!(code != null))
        {
            continue
        }
        unmap = (new kode({header:false})).compile(text,file)
        eq = body(code) === body(unmap)
        if (eq === false)
        {
            wrong.push(file)
        }
        got = mapsOf(code).map(function (t)
        {
            return `${t[2]}:${t[3]}`
        })
        names = (new kode({header:false})).lexer.tokenize(text).filter(function (t)
        {
            return _k_.in(t.type,['var','this'])
        })
        var list5 = _k_.list(names)
        for (var _14_ = 0; _14_ < list5.length; _14_++)
        {
            name = list5[_14_]
            if (!(_k_.in(`${name.line}:${name.col}`,got)))
            {
                missed.push(`${slash.relative(file,dir)}:${name.line}:${name.col} ${name.text}`)
            }
        }
    }
    compare(wrong.join(' '),'')
    compare(missed.join(' '),'')
}
toExport["the whole compiler"]._section_ = true
toExport["the whole compiler"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3JjbWFwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9zcmNtYXAua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDTyxXQUFBOztPQUNBLGFBQUE7O09BQ0csVUFBQTtJQUFNO0lBQU07SUFBSTs7T0FDdEIsYUFBQTtPQUFPLFNBQUE7O0FBRVgsTUFBTSxPQUFPO0FBRWIsVUFBVSxTQUFTO0FBQ25CLFVBQVUsU0FBUztBQUVuQixXQUFXOztBQUVYLGlCQUFVLEdBQUUsSUFBRTs7Z0JBQWlCLE1BQUssT0FBTyxNQUFPLElBQUksUUFBTSxRQUFRLEVBQUc7OztBQUN2RSxtQkFBVTs7Z0JBQVcsTUFBSyxPQUFPLFNBQU8sUUFBUSxFQUFHOzs7QUFFbkQsaUJBQVE7Ozs7SUFFSixJQUFJLEtBQUssUUFBUTtRQUNkLEtBQUs7O1FBQU8sT0FBTyxxQkFBUSxpQkFBQTs7V0FFOUIsS0FBSzs7O0FBRVQsb0JBQVc7O1dBQVMsS0FBSyxNQUFNLE1BQU07O0FBRXJDLE1BQU07O0FBRU4sMEJBQWlCOzs7O0lBRWI7SUFDQSxJQUFJO0lBQ0osS0FBSzt3QkFFSTs7O1FBQUw7UUFDQSxJQUFJLElBQUksUUFBUTtRQUNoQixNQUFNLElBQUksT0FBTztRQUNqQixNQUFNO2NBQ0UsSUFBSTs7WUFDUixJQUFJLElBQUk7WUFDUixJQUFJLEtBQUssTUFBTSxJQUFJO1lBQ25CLEtBQUssS0FBUSxLQUFRLElBQU87WUFDNUIsSUFBSTtZQUNKLEtBQUs7OztXQUViOzs7QUFFSixtQkFBVTs7OztJQUVOLE9BQU87SUFDUCxLQUFLLEtBQUssWUFBWTtRQUNqQixLQUFLOzs7O0lBRVYsTUFBTTtJQUNOLElBQUksS0FBSyxLQUFLO1dBRVIsSUFBSSxLQUFLOztRQUNYLElBQUksS0FBSztxQkFDQSxFQUFTOztZQUFsQjs7UUFDQSxPQUFPO1FBQ1A7O0lBRUosS0FBSyxLQUFLLE1BQU0sSUFBSSxLQUFLLElBQUssVUFBVTtJQUN4QztJQUNBLEtBQUs7SUFDTCxLQUFLO3dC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
