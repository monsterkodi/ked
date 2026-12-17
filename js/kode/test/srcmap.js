var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var again, B64, back, c, code, cols, dir, eq, file, files, gen, gl, got, has, js, JS_FILE, json, k, keys, lines, mapped, missed, ms, n, name, names, once, out, plain, pos, prev, report, rewrites, sl, smap, snips, sorted, src, SRCFILE, t, text, tgt, unmap, url, version, VLQ, wrong, zero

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

function kmap (c, s = SRCFILE)
{
    return (new kode({header:false,map:true})).compile(c,s)
}

function kplain (c)
{
    return (new kode({header:false})).compile(c,SRCFILE)
}

function body (code)
{
    var i

    i = code.indexOf('\n//# source')
    if (i >= 0)
    {
        code = code.slice(0, typeof i === 'number' ? i : -1)
    }
    return code.trimEnd()
}

function linesOf (code)
{
    return body(code).split('\n')
}
VLQ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

function decodeSegment (s)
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

function decode (code)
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
        var list1 = _k_.list(line.split(','))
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

function mapsOf (code)
{
    var r

    r = decode(code)
    return (r ? r[1] : [])
}

function jsonOf (code)
{
    var r

    r = decode(code)
    return (r ? r[0] : {})
}

function tokAt (lines, line, col)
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

function same (st, gt)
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

function pairs (c)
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

function kodfiles (dir, out = [])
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

async function writeJs (c, file = JS_FILE)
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
    await section("names its source from where it is written", async function ()
    {
        dir = slash.path(_k_.dir(),'..','..')
        tgt = slash.path(dir,'probe.js')
        out = (new kode({header:false,map:true})).compile('a = 1',SRCFILE,tgt)
        name = jsonOf(out).sources[0]
        back = slash.absolute(name,slash.dir(tgt))
        compare(back,SRCFILE)
    })
    await section("and the sourceURL is relative to where it is written", async function ()
    {
        dir = slash.path(_k_.dir(),'..','..')
        tgt = slash.path(dir,'probe.js')
        out = (new kode({header:false})).compile('a = 1',SRCFILE,tgt)
        url = out.split('\n').find(function (l)
        {
            return l.startsWith('//# sourceURL=')
        })
        url = url.replace('//# sourceURL=','')
        compare(slash.isAbsolute(url),false)
        compare(slash.absolute(url,slash.dir(tgt)),SRCFILE)
    })
    await section("asserts name their source relative to the cwd", async function ()
    {
        src = slash.path(process.cwd(),'kode','probe.kode')
        out = (new kode({header:false})).compile('▴ a',src,slash.path(process.cwd(),'js','probe.js'))
        compare(out.includes('_k_.assert("kode/probe.kode", 1, 0,'),true)
    })
    await section("assert messages keep no markers", async function ()
    {
        src = slash.path(process.cwd(),'kode','probe.kode')
        out = (new kode({header:false,map:true})).compile('▴ @a.b == "x"',src,slash.path(process.cwd(),'js','probe.js'))
        compare(out.includes('"assert failed!" + " this.a.b === \\"x\\""'),true)
        compare(out.includes('\u0001'),false)
        compare(out.includes('\\u0001'),false)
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
    await section("maps every line it can", async function ()
    {
        snips = ['a = 1\nb = a + 2\nc = b + 3\nlog c\n','f = ->\n    a = 1\n    b = a + 2\n    log b\nf()\n']
        var list1 = _k_.list(snips)
        for (var _10_ = 0; _10_ < list1.length; _10_++)
        {
            c = list1[_10_]
            sl = c.split('\n').map(function (l, i)
            {
                if (_k_.trim(l))
                {
                    return i + 1
                }
                else
                {
                    return 0
                }
            }).filter(function (l)
            {
                return l
            })
            ms = mapsOf(kmap(c))
            got = ms.map(function (t)
            {
                return t[2]
            })
            missed = sl.filter(function (l)
            {
                return !(_k_.in(l,got))
            })
            compare(missed,[])
        }
    })
    await section("maps every name", async function ()
    {
        snips = ['a = 1\nb = a + 2\nlog b\n','f = (a, b) -> a + b\nf 1 2\n','g = (x) -> x * 2\n','class Foo\n    @: (a) ->\n        @a = a\n    mthd: (b) -> @a + b\n','function Bar\n    @: (x) ->\n        @x = x\n    mthd: (y) -> @x + y\n','class Members\n    @value: 1\n    @method: (x) -> @value + x\n','function Old\n    @value: 1\n','for i in 0...10 ➜ log i\n','for a,b in [1 2] ➜ log a b\n','for a,b of {x:1} ➜ log a b\n','[a b] = f()\n','a = 1\nb = a is num\n','f = (@x) -> @x\n','f = (@x=1) -> @x\n','f = (c=klor.y5, d=@dir) -> c\n','f = ([l,c]) -> l + c\n','x = ◆dir\ny = ◆file\n','◆main\n    log "hi"\n','log r5("red")\nlog R3(y5("x"))\n','use ./snippet ▪ alpha beta\n','l = [1 2 3]\nl.map (i) -> i * 2\n','try\n    f()\ncatch e\n    log e\n','switch a\n    when 1 ➜ log "one"\n    else ➜ log "other"\n']
        var list2 = _k_.list(snips)
        for (var _11_ = 0; _11_ < list2.length; _11_++)
        {
            c = list2[_11_]
            names = (new kode({header:false})).lexer.tokenize(c).filter(function (t)
            {
                return _k_.in(t.type,['var','this'])
            })
            got = mapsOf(kmap(c)).map(function (t)
            {
                return `${t[2]}:${t[3]}`
            })
            missed = names.filter(function (t)
            {
                return !(_k_.in(`${t.line}:${t.col}`,got))
            })
            report = missed.map(function (t)
            {
                return `${t.text} at ${t.line}:${t.col}`
            }).join(' ')
            compare(report,'')
        }
    })
    await section("a class maps its head and its body", async function ()
    {
        code = kmap('class Foo\n    @: ->\n        @a = 1\n    mthd: -> @a\n')
        out = mapsOf(code)
        lines = out.map(function (t)
        {
            return t[2]
        })
        compare(lines,[1,1,2,3,3,3,4,4,4])
    })
    await section("finds column zero", async function ()
    {
        out = mapsOf(kmap('a = 1\nb = a + 2\nlog b\n'))
        zero = out.filter(function (t)
        {
            return t[1] === 0
        }).map(function (t)
        {
            return t[0]
        })
        compare(zero,[3,4,5])
    })
    await section("maps a call", async function ()
    {
        out = mapsOf(kmap('log b\n'))
        compare(out[0],[1,0,1,0])
        compare(out[1],[1,12,1,4])
    })
    await section("maps a nested body", async function ()
    {
        c = 'f = ->\n    a = 1\n    b = a + 2\nf()\n'
        out = mapsOf(kmap(c))
        gl = linesOf(kmap(c))
        gen = out.map(function (t)
        {
            return t[0]
        })
        compare(gen,[2,6,6,7,7,7,9])
        src = out.map(function (t)
        {
            return t[2]
        })
        compare(src,[1,2,2,3,3,3,4])
        cols = out.filter(function (t)
        {
            return t[2] === 3
        }).map(function (t)
        {
            return t[1]
        })
        compare(cols,[11,15,19])
        text = gl[6].slice(11)
        compare(text,'b = a + 2')
    })
    await section("maps a triple string", async function ()
    {
        out = mapsOf(kmap('x = """\n    abc\n    def\n    """\n'))
        compare(out[0],[3,0,1,0])
        compare(out[1],[3,4,1,4])
    })
    await section("maps an interpolation", async function ()
    {
        out = mapsOf(kmap('x = "a #{b + 1} c"\n'))
        compare(out[0],[3,0,1,0])
        compare(out[1],[3,9,1,9])
        compare(out[2],[3,13,1,13])
    })
    await section("ordered and monotonic", async function ()
    {
        snips = ['a = 1\nb = a + 2\nlog b\n','class Foo\n    @: ->\n        @a = [1 2 3]\n        for i in @a ➜ log i\n','f = (a, b) ->\n    g = -> a + b\n    g()\n']
        var list3 = _k_.list(snips)
        for (var _12_ = 0; _12_ < list3.length; _12_++)
        {
            c = list3[_12_]
            sorted = true
            prev = [-1,-1]
            var list4 = _k_.list(mapsOf(kmap(c)))
            for (var _13_ = 0; _13_ < list4.length; _13_++)
            {
                t = list4[_13_]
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
        var list5 = _k_.list(snips)
        for (var _14_ = 0; _14_ < list5.length; _14_++)
        {
            c = list5[_14_]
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
    await section("sourcePosition names the source from the map", async function ()
    {
        out = (new kode({header:false,map:true})).compile('a = 1\n',SRCFILE,JS_FILE)
        await nfs.write(JS_FILE,out)
        pos = await smap.sourcePosition(JS_FILE,3,0)
        compare(pos.file,SRCFILE)
        compare(pos.line,1)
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
    var list6 = _k_.list(files)
    for (var _15_ = 0; _15_ < list6.length; _15_++)
    {
        file = list6[_15_]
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
        var list7 = _k_.list(names)
        for (var _16_ = 0; _16_ < list7.length; _16_++)
        {
            name = list7[_16_]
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3JjbWFwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9zcmNtYXAua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDTyxXQUFBOztPQUNBLGFBQUE7O09BQ0csVUFBQTtJQUFNO0lBQU07SUFBSTs7T0FDdEIsYUFBQTtPQUFPLFNBQUE7O0FBRVgsTUFBTSxPQUFPO0FBRWIsVUFBVSxTQUFTO0FBQ25CLFVBQVUsU0FBUztBQUVuQixXQUFXOztTQUVYLE1BQVUsR0FBRSxJQUFFOztnQkFBaUIsTUFBSyxPQUFPLE1BQU8sSUFBSSxRQUFNLFFBQVEsRUFBRzs7O1NBQ3ZFLFFBQVU7O2dCQUFXLE1BQUssT0FBTyxTQUFPLFFBQVEsRUFBRzs7O1NBRW5ELE1BQVE7Ozs7SUFFSixJQUFJLEtBQUssUUFBUTtRQUNkLEtBQUs7O1FBQU8sT0FBTyxxQkFBUSxpQkFBQTs7V0FFOUIsS0FBSzs7O1NBRVQsU0FBVzs7V0FBUyxLQUFLLE1BQU0sTUFBTTs7QUFFckMsTUFBTTs7U0FFTixlQUFpQjs7OztJQUViO0lBQ0EsSUFBSTtJQUNKLEtBQUs7d0JBRUk7OztRQUFMO1FBQ0EsSUFBSSxJQUFJLFFBQVE7UUFDaEIsTUFBTSxJQUFJLE9BQU87UUFDakIsTUFBTTtjQUNFLElBQUk7O1lBQ1IsSUFBSSxJQUFJO1lBQ1IsSUFBSSxLQUFLLE1BQU0sSUFBSTtZQUNuQixLQUFLLEtBQVEsS0FBUSxJQUFPO1lBQzVCLElBQUk7WUFDSixLQUFLOzs7V0FFYjs7O1NBRUosUUFBVTs7OztJQUVOLE9BQU87SUFDUCxLQUFLLEtBQUssWUFBWTtRQUNqQixLQUFLOzs7O0lBRVYsTUFBTTtJQUNOLElBQUksS0FBSyxLQUFLO1dBRVIsSUFBSSxLQUFLOztRQUNYLElBQUksS0FBSztxQkFDQSxFQUFTOztZQUFsQjs7UUFDQSxPQUFPO1FBQ1A7O0lBRUosS0FBSyxLQUFLLE1BQU0sSUFBSSxLQUFLLElBQUssVUFBVTtJQUN4QztJQUNBLEtBQUs7SUFDTCxLQUFLO3dCQUVXLEdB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
