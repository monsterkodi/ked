var toExport = {}
var f, n, o, s

import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["qmark"] = async function ()
{
    await section("nullcmp", async function ()
    {
        compare(kc("a?"),";(a != null)")
        compare(kc("a.b.c?"),";(a.b.c != null)")
        compare(kc("a.b().c?"),";(a.b().c != null)")
        compare(kc("if a.b().c?"),"if ((a.b().c != null))\n{\n}")
        compare(kc("while l?"),"while ((l != null))\n{\n}")
        compare(kc("while l?.a"),"while ((l != null ? l.a : undefined))\n{\n}")
        compare(kc("@m?"),";(this.m != null)")
        compare(kc("-> m?"),`(function ()
{
    return (m != null)
})`)
        compare(kc("r.filter (m) -> m?"),`r.filter(function (m)
{
    return (m != null)
})`)
        compare(kc("matches = matches.filter (m) -> m[1]?"),`matches = matches.filter(function (m)
{
    return (m[1] != null)
})`)
    })
    await section("nullcmp as argument", async function ()
    {
        compare(kc("f a?"),"f((a != null))")
        compare(kc("ceil a"),"Math.ceil(a)")
        compare(kc("last a"),"_k_.last(a)")
    })
    await section("nullcmp in comparison", async function ()
    {
        compare(kc("a? ▸ false"),"compare((a != null),false)")
        compare(kc("a.b? ▸ false"),"compare((a.b != null),false)")
        compare(kc("f(x)? ▸ false"),"compare((f(x) != null),false)")
        compare(kc("true ▸ a?"),"compare(true,(a != null))")
        compare(kc("a?.b ▸ 1"),"compare((a != null ? a.b : undefined),1)")
        n = null
        o = {a:1}
        f = function ()
        {
            return o
        }
        compare((n != null),false)
        compare((o != null),true)
        compare((o.a != null),true)
        compare((o.b != null),false)
        compare((f() != null),true)
        compare((f().b != null),false)
        compare(true,(o.a != null))
        compare((n != null ? n.a : undefined),undefined)
        compare((o != null ? o.a : undefined),1)
        f()
        compare((n != null),false)
    })
    await section("?=", async function ()
    {
        compare(kc("t.a ?= {}"),`t.a = ((_1_4_=t.a) != null ? _1_4_ : {})`)
        compare(kc("x = t.b ?= {}"),`x = t.b = ((_1_8_=t.b) != null ? _1_8_ : {})`)
    })
    await section("qmrkcolon", async function ()
    {
        compare(kc("a ? b : c"),`;(a ? b : c)`)
        compare(kc("x = a ? b : c"),`x = (a ? b : c)`)
        compare(kc("x = a == 1 ? b : c"),`x = (a === 1 ? b : c)`)
        compare(kc("x = a and d ? b or e : not c"),`x = (a && d ? b || e : !c)`)
        compare(kc("x = a() and d.e ? b[1] or e : not c f"),`x = (a() && d.e ? b[1] || e : !c(f))`)
        compare(kc("false ? 1 : 2"),";(false ? 1 : 2)")
        compare(ke("false ? 1 : 2"),2)
        compare(kc("null ? a: 'b'"),";(null != null ? null : {a:'b'})")
        compare(ke("null ? a: 'b'"),{a:'b'})
        compare(kc("true or false ? a:'b' : 666"),`;(true || false ? {a:'b'} : 666)`)
        compare(ke("true or false ? a:'b' : 666"),{a:'b'})
        compare(kc("stop = k+1 < starts.length ? 1 : 3"),"stop = (k + 1 < starts.length ? 1 : 3)")
        compare(kc("e = y+1 < n ? a : b"),'e = (y + 1 < n ? a : b)')
        compare(kc('x = a - b < c and e ? 1 : 0'),'x = (a - b < c && e ? 1 : 0)')
        compare(kc('x = a - b <= c < d and e ? 1 : 0'),'x = ((a - b <= c && c < d) && e ? 1 : 0)')
        compare(kc('x = a and b - c <= d < e ? 1 : 0'),'x = (a && (b - c <= d && d < e) ? 1 : 0)')
        compare(kc('x = a ? b - c <= d < e and f : g'),'x = (a ? (b - c <= d && d < e) && f : g)')
        compare(kc('x = a == 0 and b ? c - d < e < f : 0'),'x = (a === 0 && b ? (c - d < e && e < f) : 0)')
    })
    await section("qmrkcolon calls", async function ()
    {
        compare(kc('x = a ? 1 : f b'),'x = (a ? 1 : f(b))')
        compare(kc('x = a ? 1 : f b c'),'x = (a ? 1 : f(b,c))')
        compare(kc('x = a ? 1 : max 1 b'),'x = (a ? 1 : _k_.max(1,b))')
        compare(kc('x = a ? f b : 2'),'x = (a ? f(b) : 2)')
        compare(kc('x = a ? f b c : g d'),'x = (a ? f(b,c) : g(d))')
        compare(kc('g a ? 1 : f b'),'g((a ? 1 : f(b)))')
        compare(kc('o = k: a ? 1 : f b'),'o = {k:(a ? 1 : f(b))}')
        compare(ke('f = (x) -> x * 2\nt = true ? 1 : f 3\nt'),1)
    })
    await section("assert", async function ()
    {
        compare(kc("e?.d"),";(e != null ? e.d : undefined)")
        compare(kc("e?[1]"),";(e != null ? e[1] : undefined)")
        compare(kc("e?[1].f"),";(e != null ? e[1].f : undefined)")
        compare(kc("e?[1]?.g"),";(e != null ? e[1] != null ? e[1].g : undefined : undefined)")
        compare(kc("e?.f?.d"),";(e != null ? (_1_4_=e.f) != null ? _1_4_.d : undefined : undefined)")
        compare(kc("@m?.n"),";(this.m != null ? this.m.n : undefined)")
        compare(kc("@m? a"),';(typeof this.m === "function" ? this.m(a) : undefined)')
        compare(kc("@m?.f a"),";(this.m != null ? this.m.f(a) : undefined)")
        compare(kc(`->
    s?.c
    r?.d`),`(function ()
{
    ;(s != null ? s.c : undefined)
    return (r != null ? r.d : undefined)
})`)
        compare(ke("e=1;e?[1]?.g"),undefined)
        compare(kc("line.turd?[..1] == 'xxx'"),";(line.turd != null ? line.turd.slice(0, 2) : undefined) === 'xxx'")
    })
    await section("assert evaluates calls once", async function ()
    {
        compare(kc("x = f()?.p"),"x = ((_1_7_=f()) != null ? _1_7_.p : undefined)")
        compare(kc("x = a.b()?.c"),"x = ((_1_9_=a.b()) != null ? _1_9_.c : undefined)")
        compare(kc("x = f()?[0]"),"x = ((_1_7_=f()) != null ? _1_7_[0] : undefined)")
        compare(kc("x = f()?()"),'x = (typeof (_1_7_=f()) === "function" ? _1_7_() : undefined)')
        compare(kc("x = (new X(a))?.p"),"x = ((_1_14_=(new X(a))) != null ? _1_14_.p : undefined)")
        compare(kc("x = f()?.p?.q"),"x = ((_1_7_=f()) != null ? (_1_10_=_1_7_.p) != null ? _1_10_.q : undefined : undefined)")
        compare(kc("x = f()?.p ? 1"),"x = ((_1_11_=((_1_7_=f()) != null ? _1_7_.p : undefined)) != null ? _1_11_ : 1)")
        compare(kc("x = a.b?.c"),"x = (a.b != null ? a.b.c : undefined)")
        compare(kc("x = a.b.c?.d"),"x = (a.b.c != null ? a.b.c.d : undefined)")
        compare(kc("x = a[0]?.b"),"x = (a[0] != null ? a[0].b : undefined)")
        compare(kc("x = (a.b)?.c"),"x = ((a.b) != null ? (a.b).c : undefined)")
    })
    await section("temps", async function ()
    {
        compare(kc(`f = ->
    a.b?`),`
function f ()
{
    return (a.b != null)
}`)
        compare(kc(`f = ->
    x = 1
    o?.g? x`),`
function f ()
{
    var x

    x = 1
    return (o != null ? typeof o.g === "function" ? o.g(x) : undefined : undefined)
}`)
        compare(kc(`f = ->
    a?.b?.c`),`
function f ()
{
    var _2_8_

    return (a != null ? (_2_8_=a.b) != null ? _2_8_.c : undefined : undefined)
}`)
    })
    await section("optional call in a chain", async function ()
    {
        compare(kc("o?.f? 1"),';(o != null ? typeof o.f === "function" ? o.f(1) : undefined : undefined)')
        compare(kc("o?.f?()"),';(o != null ? typeof o.f === "function" ? o.f() : undefined : undefined)')
        compare(kc("o?.b.f? 1"),';(o != null ? typeof o.b.f === "function" ? o.b.f(1) : undefined : undefined)')
        compare(kc("@o?.f? 1"),';((_1_2_=this.o) != null ? typeof _1_2_.f === "function" ? _1_2_.f(1) : undefined : undefined)')
        s = 'opx'
        n = null
        o = {}
        o.v = 7
        o.get = function ()
        {
            return this.v
        }
        compare((s != null ? typeof s.startsWith === "function" ? s.startsWith('op') : undefined : undefined),true)
        compare((s != null ? typeof s.endsWith === "function" ? s.endsWith('x') : undefined : undefined),true)
        compare((n != null ? typeof n.startsWith === "function" ? n.startsWith('op') : undefined : undefined),undefined)
        compare((o != null ? typeof o.get === "function" ? o.get() : undefined : undefined),7)
        compare((o != null ? typeof o.nope === "function" ? o.nope() : undefined : undefined),undefined)
    })
    await section("call", async function ()
    {
        compare(kc("e?()"),';(typeof e === "function" ? e() : undefined)')
        compare(kc(`if 1
    a?()`),`if (1)
{
    ;(typeof a === "function" ? a() : undefined)
}`)
        compare(ke(`r = []
o = set: (v) -> r.push v
for x in [1]
    o.set x
    o.d? x
r`),[1])
        compare(ke(`r = []
o = set: (v) -> r.push v
for k,v of {a:1}
    o.set v
    v.s?.b false
r`),[1])
        compare(ke(`r = []
o = set: (v) -> r.push v
for x in [1..2]
    o.set x
    o.d?.e x
r`),[1,2])
        compare(ke(`r = []
o = set: (v) -> r.push v
f = ->
    o.set 1
    o.d? 2
f()
r`),[1])
    })
    await section("optional chain as index", async function ()
    {
        compare(ke(`a = x:1
b = c:'x'
a?[b?.c]`),1)
        compare(ke(`a = x:1
b = null
a?[b?.c]`),undefined)
        compare(ke(`a = null
b = c:'x'
a?[b?.c]`),undefined)
        compare(ke(`a = x:1
b = c:'x'
a[b?.c]`),1)
        compare(ke(`a = x:1
b = -> 'x'
a[b?()]`),1)
        compare(ke(`a = [1 2 3]
b = c:1
a[b?.c..]`),[2,3])
        compare(ke(`a = [1 2 3]
b = c:1
a[..b?.c]`),[1,2])
        compare(ke(`a = x:1
b = c:'x'
[a?[b?.c] a?[b?.c]]`),[1,1])
    })
    await section("assign", async function ()
    {
        compare(kc(`a? = 1`),`if ((a != null)) { a = 1 }`)
        compare(kc(`a?.b = 1`),`if ((a != null)) { a.b = 1 }`)
        compare(kc(`a?.b? = 1`),`if (((a != null ? a.b : undefined) != null)) { a.b = 1 }`)
        compare(kc(`a?.b.c().d[1].e = 1`),`if ((a != null)) { a.b.c().d[1].e = 1 }`)
    })
    await section("combined", async function ()
    {
        compare(kc("e?.col?"),";((e != null ? e.col : undefined) != null)")
        compare(kc(`(a.b?.c.d?.e == 2)`),`;(((_1_4_=a.b) != null ? (_1_9_=_1_4_.c.d) != null ? _1_9_.e : undefined : undefined) === 2)`)
        compare(kc(`x = a[1]?.b()?.c?().d?.e`),`x = (a[1] != null ? (_1_13_=a[1].b()) != null ? typeof _1_13_.c === "function" ? (_1_21_=_1_13_.c().d) != null ? _1_21_.e : undefined : undefined : undefined : undefined)`)
        compare(kc(`x = a.b?[222]?(333)?.e`),`x = ((_1_7_=a.b) != null ? typeof _1_7_[222] === "function" ? (_1_19_=_1_7_[222](333)) != null ? _1_19_.e : undefined : undefined : undefined)`)
    })
    await section("functions", async function ()
    {
        compare(kc("f c ? '', 4"),"f((c != null ? c : ''),4)")
        compare(kc(`a = ->
    if b?.e?.l
        hua
    oga`),`
function a ()
{
    var _2_11_

    if ((b != null ? (_2_11_=b.e) != null ? _2_11_.l : undefined : undefined))
    {
        hua
    }
    return oga
}`)
    })
}
toExport["qmark"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicW1hcmsuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29kZS90ZXN0L3FtYXJrLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNNLFlBQUE7SUFBUTtJQUFHOzs7Ozs7UUFNbUIsUUFBNUIsR0FBSSxNQUE0QjtRQUNKLFFBQTVCLEdBQUksVUFBNEI7UUFDSixRQUE1QixHQUFJLFlBQTRCO1FBQ0osUUFBNUIsR0FBSSxlQUE0QjtRQUNKLFFBQTVCLEdBQUksWUFBNEI7UUFDSixRQUE1QixHQUFJLGNBQTRCO1FBRUosUUFBNUIsR0FBSSxPQUE0QjtRQUVwQixRQUFaLEdBQUksU0FDQTs7OztRQU1xQixRQUF6QixHQUFJLHNCQUNBOzs7O1FBT3dDLFFBQTVDLEdBQUkseUNBQ0E7Ozs7Ozs7UUFTd0IsUUFBNUIsR0FBSSxRQUE0QjtRQUNKLFFBQTVCLEdBQUksVUFBNEI7UUFDSixRQUE1QixHQUFJLFVBQTRCOzs7O1FBSUosUUFBNUIsR0FBSSxjQUE0QjtRQUNKLFFBQTVCLEdBQUksZ0JBQTRCO1FBQ0osUUFBNUIsR0FBSSxpQkFBNEI7UUFDSixRQUE1QixHQUFJLGFBQTRCO1FBQ0osUUFBNUIsR0FBSSxZQUE0QjtRQUVoQyxJQUFJO1FBQ0osS0FBSyxFQUFFO1FBQ1A7O21CQUFPOztRQUVKLFNBQUgsV0FBSztRQUNGLFNBQUgsV0FBSztRQUNBLFNBQUwsRUFBRSxXQUFLO1FBQ0YsU0FBTCxFQUFFLFdBQUs7UUFDRixTQUFMLGFBQU87UUFDQSxTQUFQLElBQUksV0FBSztRQUNKLFFBQUwsTUFBTyxFQUFFO1FBQ0osU0FBTCxZQUFBLEVBQUcsZUFBSTtRQUNGLFNBQUwsWUFBQSxFQUFHLGVBQUk7UUFDUDtRQUFTLFNBQUgsV0FBSzs7OztRQU1LLFFBQWhCLEdBQUksYUFDQTtRQUlnQixRQUFwQixHQUFJLGlCQUNBOzs7O1FBTVksUUFBaEIsR0FBSSxhQUNBO1FBSWdCLFFBQXBCLEdBQUksaUJBQ0E7UUFJcUIsUUFBekIsR0FBSSxzQkFDQTtRQUkrQixRQUFuQyxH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
