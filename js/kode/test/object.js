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
}
toExport["object"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib2JqZWN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9vYmplY3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ00sWUFBQTtJQUFRO0lBQUc7Ozs7OztRQU1nQyxRQUF6QyxHQUFJLHFDQUF3QztRQUNILFFBQXpDLEdBQUksdUJBQXdDO1FBQ0gsUUFBekMsR0FBSSxhQUF3QztRQUNILFFBQXpDLEdBQUksV0FBd0M7UUFDSCxRQUF6QyxHQUFJLG1CQUF3QztRQUNILFFBQXpDLEdBQUksZUFBd0M7UUFDSCxRQUF6QyxHQUFJLGlCQUF3QztRQUNILFFBQXpDLEdBQUksdUJBQXdDO1FBQ0gsUUFBekMsR0FBSSxtQkFBd0M7UUFDSCxRQUF6QyxHQUFJLG9CQUF3Qzs7OztRQUlmLFFBQTdCLEdBQUkseUJBQ0E7Ozs7UUFPc0IsUUFBMUIsR0FBSSxzQkFDQTs7OztRQU8wQixRQUE5QixHQUFJLGtCQUE0QjtRQUNGLFFBQTlCLEdBQUksb0JBQTRCO1FBQ0YsUUFBOUIsR0FBSSx5QkFBNEI7Ozs7UUFJTCxRQUEzQixHQUFJLHVCQUNBOzs7OztRQVFvQixRQUF4QixHQUFJLG9CQUNBOzs7OztRQVF5QixRQUE3QixHQUFJLHlCQUNBOzs7OztRQVFpQyxRQUFyQyxHQUFJLHlCQUFtQztRQUNGLFFBQXJDLEdBQUksNEJBQW1DO1FBQ0YsUUFBckMsR0FBSSx5QkFBbUM7UUFDRixRQUFyQyxHQUFJLHlCQUFtQztRQUNGLFFBQXJDLEdBQUksY0FBbUM7Ozs7UUFJZixRQUF4QixHQUFJLE9BQXdCO1FBQ0osUUFBeEIsR0FBSSxTQUF3QjtRQUNKLFFBQXhCLEdBQUksV0FBd0I7UUFDSixRQUF4QixHQUFJLGFBQXdCO1FBQ0osUUFBeEIsR0FBSSxTQUF3QjtRQUNKLFFBQXhCLEdBQUksZUFBd0I7UUFDSixRQUF4QixHQUFJLFVBQXdCO1FBQ0osUUFBeEIsR0FBSSxlQUF3QjtRQUNILFFBQXpCLEdBQUksZ0JBQXlCO1FBRUksUUFBakMsR0FBSSw4QkFBK0I7UUFFWCxRQUF4QixHQUFJLGNBQXdCO1FBS3BCLFFBSlIsR0FBSTs7YUFJTTtRQWNGLFFBWlIsR0FBSTs7Ozs7Ozs7OztlQWFBO1FBU0ksUUFMUixHQUFJOzs7UUFNQTtRQVNJLFFBTFIsR0FBSTs7O1FBTUE7UUFPSSxRQUhSLEdBQUk7UUFJQTs7UUFRSSxRQUhSLEdBQUk7UUFJQTs7UUFRSSxRQUhSLEdBQUk7UUFJQTs7UUFRSSxRQUhSLEdBQUk7UUFJQTs7UUFPSSxRQUZSLEdBQUksc0JBR0E7O1FBUUksUUFIUixHQUFJO1FBSUE7OztRQVVJLFFBSlIsR0FBSTs7YUFLQTtRQVFJLFFBSlIsR0FBSTs7YUFLQTtRQU9JLFFBSFIsR0FBSTtjQUlBO1FBT0ksUUFIUixHQUFJO2VBSUE7UUFPSSxRQUhSLEdBQUk7YUFJQTtRQU9JLFFBSFIsR0FBSTtlQUlBO1FBT0ksUUFIUixHQUFJO2lCQUlBO1FBUUksUUFKUixHQUFJOztpQkFLQTtRQU9JLFFBSFIsR0FBSTtpQkFJQTtRQVlJLFFBUlIsR0FBSTs7Ozs7O1lBU0E7Ozs7UUFTSSxRQUhSLEdBQUk7U0FJQTs7Ozs7UUFXSSxRQUhSLEdBQUk7UUFJQTs7Ozs7UUFXSSxRQUhSLEdBQUk7UUFJQTs7Ozs7UUFXSSxRQUhSLEdBQUk7UUFJQTs7Ozs7UUFXSSxRQUhSLEdBQUk7UUFJQTs7Ozs7UUFVSSxRQUZSLEdBQUksc0JBR0E7Ozs7UUFTSSxRQUZSLEdBQUksY0FHQTs7OztRQVNJLFFBRlIsR0FBSSxpQkFHQTs7OztRQVdJLFFBSlIsR0FBSTs7UUFLQTs7Ozs7Ozs7Ozs7UUFpQkksUUFIUixHQUFJO1FBSUE7Ozs7OztRQVNKLEtBQUksRUFBRSxFQUFFOzttQkFBUSxLQUFDOztRQUNqQixJQUFJO1FBQ0ksUUFBUixFQUFFLE1BQVE7UUFDUixRQUFGLEVBQUk7Ozs7UUFJWSxRQUFoQixHQUFJLFNBQWdCO1FBQ0osUUFBaEIsR0FBSSxPQUFnQjtRQUNKLFFBQWhCLEdBQUksUUFBZ0I7UUFDSixRQUFoQixHQUFJLFFBQWdCO1FBQ0osUUFBaEIsR0FBSSxRQUFnQjtRQUNKLFFBQWhCLEdBQUksUUFBZ0I7UUFDSixRQUFoQixHQUFJLE9BQWdCO1FBQ0osUUFBaEIsR0FBSSxPQUFnQjtRQUNKLFFBQWhCLEdBQUksT0FBZ0I7UUFDSixRQUFoQixHQUFJLE9BQWdCO1FBQ0osUUFBaEIsR0FBSSxPQUFnQjtRQUNKLFFBQWhCLEdBQUksT0FBZ0I7UUFDSixRQUFoQixHQUFJLE9BQWdCOzs7O1FBSVksUUFBaEMsR0FBSSxXQUFnQztRQUNKLFFBQWhDLEdBQUksYUFBZ0M7UUFDSixRQUFoQyxHQUFJLDBCQUFnQztRQUNKLFFBQWhDLEdBQUksYUFBZ0M7UUFDSixRQUFoQyxHQUFJLGNBQWdDO1FBQ0osUUFBaEMsR0FBSSxlQUFnQztRQUNKLFFBQWhDLEdBQUksaUJBQWdDO1FBQ0osUUFBaEMsR0FBSSxvQkFBZ0M7UUFFMkIsUUFBL0QsR0FBSSxvREFBNkQ7UUFDakMsUUFBaEMsR0FBSSxzQkFBZ0M7UUFFeUIsUUFBN0QsR0FBSSx5REFBNEQsRUFBRSxFQUFFO1FBRXBDLFFBQWhDLEdBQUksYUFBZ0M7UUFDSixRQUFoQyxHQUFJLGtCQUFnQyJ9
