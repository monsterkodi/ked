var toExport = {}
var o, x

import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["object"] = async function ()
{
    await section("a string after key:value pairs ends the object", async function ()
    {
        compare(kc("new state cols:80 rows:20 'fishy'"),"new state({cols:80,rows:20},'fishy')")
        compare(kc("a = b:[ c:2 'd' 3 ]"),"a = {b:[{c:2},'d',3]}")
        compare(kc("f a:1 'x'"),"f({a:1},'x')")
        compare(kc("f a:1 [2]"),"f({a:1},[2])")
        compare(kc("f a:1 (2)"),"f({a:1},(2))")
        compare(kc("f a:1 {b:2}"),"f({a:1},{b:2})")
        compare(kc("f a:1 [2] 3"),"f({a:1},[2],3)")
        compare(kc("f a:1, [2]"),"f({a:1},[2])")
        compare(kc("f a:1 b:2 [3]"),"f({a:1,b:2},[3])")
        compare(kc("f a:[1] [2]"),"f({a:[1]},[2])")
        compare(kc("f a:{b:1} [2]"),"f({a:{b:1}},[2])")
        compare(kc('f a:"s" (2)'),'f({a:"s"},(2))')
        compare(kc("x = [a:1 [2]]"),"x = [{a:1},[2]]")
        compare(kc("f a:1 3"),"f({a:1},3)")
        compare(kc('f a:1 "x" 3 b:2'),'f({a:1},"x",3,{b:2})')
        compare(kc("f 'k':1 'x'"),"f({'k':1},'x')")
        compare(kc("x = [a:1 'b']"),"x = [{a:1},'b']")
        compare(kc("x = [ 'a' c:2 'b' ]"),"x = ['a',{c:2},'b']")
        compare(kc("x = b:[ c:2 d ]"),"x = {b:[{c:2,d:d}]}")
        compare(kc("x = {a:1, 'b':2}"),"x = {a:1,'b':2}")
    })
    await section("new with a callback is a call", async function ()
    {
        compare(kc('x = new P a b () -> a'),`x = new P(a,b,function ()
{
    return a
})`)
        compare(kc('x = new P a b -> a'),`x = new P(a,b,function ()
{
    return a
})`)
        compare(kc('f = new P -> 1'),'f = new P(function ()\n{\n    return 1\n})')
        compare(kc('f new P a b -> a'),'f(new P(a,b,function ()\n{\n    return a\n}))')
        compare(kc('o = k: new P a b -> a'),'o = {k:new P(a,b,function ()\n{\n    return a\n})}')
    })
    await section("a default call is followed by more parameters", async function ()
    {
        compare(kc('f = (a=g(1) b) -> a'),`
f = function (a = g(1), b)
{
    return a
}`)
        compare(kc('f = a=g b=c -> a'),`
f = function (a = g, b = c)
{
    return a
}`)
        compare(kc('f = (a=g(1) b=2) -> a'),`
f = function (a = g(1), b = 2)
{
    return a
}`)
        compare(kc('f = (a b=g(1) c) -> a'),'\nf = function (a, b = g(1), c)\n{\n    return a\n}')
        compare(kc('f = (a=g(h(1) c) b) -> a'),'\nf = function (a = g(h(1),c), b)\n{\n    return a\n}')
        compare(kc('f = (a=g.h(1) b) -> a'),'\nf = function (a = g.h(1), b)\n{\n    return a\n}')
        compare(kc('f = (a=g(1).x b) -> a'),'\nf = function (a = g(1).x, b)\n{\n    return a\n}')
        compare(kc('x = g(1) b'),'x = g(1)(b)')
    })
    await section("object", async function ()
    {
        compare(kc('a:1'),'{a:1}')
        compare(kc('{a:1}'),'{a:1}')
        compare(kc('a:1 b:2'),'{a:1,b:2}')
        compare(kc('{a:3 b:4}'),'{a:3,b:4}')
        compare(kc('a:b:c'),'{a:{b:c}}')
        compare(kc('a:b:c,d:e:f'),'{a:{b:c,d:{e:f}}}')
        compare(kc('a:b(c)'),'{a:b(c)}')
        compare(kc('a:b:c d:e:f'),'{a:{b:c,d:{e:f}}}')
        compare(kc('a:b:c(d:e:f)'),'{a:{b:c({d:{e:f}})}}')
        compare(kc('o = { a:1 b:2 c: d:4 e:5 }'),'o = {a:1,b:2,c:{d:4,e:5}}')
        compare(kc('o = noon:1'),'o = {noon:1}')
        compare(kc(`o = 
    a:[1 2 3]
    noon:1`),'o = {a:[1,2,3],noon:1}')
        compare(kc(`o = 
    try: 
        catch:1
    noon: 
        new:2
    switch:
        when:3
    delete:
        typeof:4
    instanceof:
        is:5`),`o = {try:{catch:1},noon:{new:2},switch:{when:3},delete:{typeof:4},instanceof:{is:5}}`)
        compare(kc(`a
    {
        a:1
    }`),`a({a:1})`)
        compare(kc(`a =
    {
        a:1
    }`),`a = {a:1}`)
        compare(kc(`{a:1}
log 3`),`{a:1}
console.log(3)`)
        compare(kc(`o={a:1}
log o`),`o = {a:1}
console.log(o)`)
        compare(kc(`i = y:1
log i`),`i = {y:1}
console.log(i)`)
        compare(kc(`i = y:1 z:2
log i`),`i = {y:1,z:2}
console.log(i)`)
        compare(kc(`u = v:0 w:1; x=y:2`),`u = {v:0,w:1}
x = {y:2}`)
        compare(kc(`i = y:1 z:2; z=a:1
log i`),`i = {y:1,z:2}
z = {a:1}
console.log(i)`)
        compare(kc(`d = 
    a: b:1
    c: d:2`),`d = {a:{b:1},c:{d:2}}`)
        compare(kc(`d = 
    a: b:1
       d:2`),`d = {a:{b:1,d:2}}`)
        compare(kc(`d = a: b:11
    c: d:22`),`d = {a:{b:11},c:{d:22}}`)
        compare(kc(`d = a: b:11
       d:222`),`d = {a:{b:11,d:222}}`)
        compare(kc(`d = a: b:c:d:1
       d:2`),`d = {a:{b:{c:{d:1}},d:2}}`)
        compare(kc(`d = a: b:c:d:1
         d:2`),`d = {a:{b:{c:{d:1},d:2}}}`)
        compare(kc(`d = a: b:c:d:1
           e:2`),`d = {a:{b:{c:{d:1,e:2}}}}`)
        compare(kc(`h =
    j: p:1 w:2
    t: q:3 r:4`),`h = {j:{p:1,w:2},t:{q:3,r:4}}`)
        compare(kc(`h = j: p:1 w:2
    t: q:3 r:4`),`h = {j:{p:1,w:2},t:{q:3,r:4}}`)
        compare(kc(`d =
    delete:delete
    empty:empty
    valid:valid
    noon:noon
    new:new
    is:is`),`d = {delete:delete,empty:empty,valid:valid,noon:noon,new:new,is:is}`)
    })
    await section("function values", async function ()
    {
        compare(kc(`o = get: -> 1
emit o`),`o = {get:function ()
{
    return 1
}}
emit(o)`)
        compare(kc(`o = a:1 get: => @v
x = 1`),`o = {a:1,get:(function ()
{
    return this.v
}).bind(this)}
x = 1`)
        compare(kc(`o = get: ms -> ms
x = 1`),`o = {get:function (ms)
{
    return ms
}}
x = 1`)
        compare(kc(`o = {get: -> 1}
x = 1`),`o = {get:function ()
{
    return 1
}}
x = 1`)
        compare(kc(`o = {a:1, get: -> 1}
x = 1`),`o = {a:1,get:function ()
{
    return 1
}}
x = 1`)
        compare(kc(`o = {a: -> 1, b:2}`),`o = {a:function ()
{
    return 1
},b:2}`)
        compare(kc(`x = [-> 1]`),`x = [function ()
{
    return 1
}]`)
        compare(kc(`x = [1, -> 2]`),`x = [1,function ()
{
    return 2
}]`)
        compare(kc(`f = ->
    o = get: -> 1
    o`),`
f = function ()
{
    var o

    o = {get:function ()
    {
        return 1
    }}
    return o
}`)
        compare(kc(`d = r opt=join:false -> opt
x = 1`),`
d = function (r, opt = {join:false})
{
    return opt
}
x = 1`)
        o = {v:7,get:function ()
        {
            return this.v
        }}
        x = 1
        compare(o.get(),7)
        compare(x,1)
    })
    await section("stringify", async function ()
    {
        compare(kc("a.b:1"),"{'a.b':1}")
        compare(kc("|:1"),"{'|':1}")
        compare(kc("==:1"),"{'==':1}")
        compare(kc(">=:1"),"{'>=':1}")
        compare(kc("<=:1"),"{'<=':1}")
        compare(kc("!=:1"),"{'!=':1}")
        compare(kc(".:1"),"{'.':1}")
        compare(kc(",:1"),"{',':1}")
        compare(kc(";:1"),"{';':1}")
        compare(kc("*:1"),"{'*':1}")
        compare(kc("+:1"),"{'+':1}")
        compare(kc("-:1"),"{'-':1}")
        compare(kc("/:1"),"{'/':1}")
    })
    await section("assign", async function ()
    {
        compare(kc("{x} = o"),";({x} = o)")
        compare(kc("{x,y} = o"),";({x, y} = o)")
        compare(kc("{x,y} = require 'sthg'"),";({x, y} = require('sthg'))")
        compare(kc("{a b} = o"),";({a, b} = o)")
        compare(kc("{a, b} = o"),";({a, b} = o)")
        compare(kc("{a:x b} = o"),";({a: x, b} = o)")
        compare(kc("{from to} = r"),";({from, to} = r)")
        compare(kc("x = 1\n{a b} = o"),"x = 1\n;({a, b} = o)")
        compare(ke("o = a:1 b:2\ng = ->\n    {a b} = o\n    a+b\ng()"),3)
        compare(kc("{empty noon} = kxk"),";({empty, noon} = kxk)")
        compare(ke("n = 0\nf = -> n++; {a:1 b:2}\n{a b:c} = f()\n[a c n]"),[1,2,1])
        compare(kc("x = {a:1}"),"x = {a:1}")
        compare(kc("x = {a:1}['a']"),"x = {a:1}['a']")
    })
    await section("silent miscompiles", async function ()
    {
        compare(ke(`a =
    i:1 p:2
    px:3 py:4
a`),{i:1,p:2,px:3,py:4})
        compare(ke(`a =
    x:0
    i:1, p:2
    px:3 py:4
a`),{x:0,i:1,p:2,px:3,py:4})
        compare(ke(`f = (o) -> o
f
    x:0
    i:1 p:2
    q:3`),{x:0,i:1,p:2,q:3})
        compare(ke(`[
    i:1 p:2
    q:3
]`),[{i:1,p:2},{q:3}])
    })
}
toExport["object"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib2JqZWN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9vYmplY3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ00sWUFBQTtJQUFRO0lBQUc7Ozs7OztRQU1nQyxRQUF6QyxHQUFJLHFDQUF3QztRQUNILFFBQXpDLEdBQUksdUJBQXdDO1FBQ0gsUUFBekMsR0FBSSxhQUF3QztRQUNILFFBQXpDLEdBQUksYUFBd0M7UUFDSCxRQUF6QyxHQUFJLGFBQXdDO1FBQ0gsUUFBekMsR0FBSSxlQUF3QztRQUNILFFBQXpDLEdBQUksZUFBd0M7UUFDSCxRQUF6QyxHQUFJLGNBQXdDO1FBQ0gsUUFBekMsR0FBSSxpQkFBd0M7UUFDSCxRQUF6QyxHQUFJLGVBQXdDO1FBQ0gsUUFBekMsR0FBSSxpQkFBd0M7UUFDSCxRQUF6QyxHQUFJLGVBQXdDO1FBQ0gsUUFBekMsR0FBSSxpQkFBd0M7UUFDSCxRQUF6QyxHQUFJLFdBQXdDO1FBQ0gsUUFBekMsR0FBSSxtQkFBd0M7UUFDSCxRQUF6QyxHQUFJLGVBQXdDO1FBQ0gsUUFBekMsR0FBSSxpQkFBd0M7UUFDSCxRQUF6QyxHQUFJLHVCQUF3QztRQUNILFFBQXpDLEdBQUksbUJBQXdDO1FBQ0gsUUFBekMsR0FBSSxvQkFBd0M7Ozs7UUFJZixRQUE3QixHQUFJLHlCQUNBOzs7O1FBT3NCLFFBQTFCLEdBQUksc0JBQ0E7Ozs7UUFPMEIsUUFBOUIsR0FBSSxrQkFBNEI7UUFDRixRQUE5QixHQUFJLG9CQUE0QjtRQUNGLFFBQTlCLEdBQUkseUJBQTRCOzs7O1FBSUwsUUFBM0IsR0FBSSx1QkFDQTs7Ozs7UUFRb0IsUUFBeEIsR0FBSSxvQkFDQTs7Ozs7UUFReUIsUUFBN0IsR0FBSSx5QkFDQTs7Ozs7UUFRaUMsUUFBckMsR0FBSSx5QkFBbUM7UUFDRixRQUFyQyxHQUFJLDRCQUFtQztRQUNGLFFBQXJDLEdBQUkseUJBQW1DO1FBQ0YsUUFBckMsR0FBSSx5QkFBbUM7UUFDRixRQUFyQyxHQUFJLGNBQW1DOzs7O1FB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
