var toExport = {}
var o, x

import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["object"] = async function ()
{
    await section("a string after key:value pairs ends the object", async function ()
    {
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib2JqZWN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9vYmplY3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ00sWUFBQTtJQUFRO0lBQUc7Ozs7Ozs7OztRQVdlLFFBQXhCLEdBQUksT0FBd0I7UUFDSixRQUF4QixHQUFJLFNBQXdCO1FBQ0osUUFBeEIsR0FBSSxXQUF3QjtRQUNKLFFBQXhCLEdBQUksYUFBd0I7UUFDSixRQUF4QixHQUFJLFNBQXdCO1FBQ0osUUFBeEIsR0FBSSxlQUF3QjtRQUNKLFFBQXhCLEdBQUksVUFBd0I7UUFDSixRQUF4QixHQUFJLGVBQXdCO1FBQ0gsUUFBekIsR0FBSSxnQkFBeUI7UUFFSSxRQUFqQyxHQUFJLDhCQUErQjtRQUVYLFFBQXhCLEdBQUksY0FBd0I7UUFLcEIsUUFKUixHQUFJOzthQUlNO1FBY0YsUUFaUixHQUFJOzs7Ozs7Ozs7O2VBYUE7UUFTSSxRQUxSLEdBQUk7OztRQU1BO1FBU0ksUUFMUixHQUFJOzs7UUFNQTtRQU9JLFFBSFIsR0FBSTtRQUlBOztRQVFJLFFBSFIsR0FBSTtRQUlBOztRQVFJLFFBSFIsR0FBSTtRQUlBOztRQVFJLFFBSFIsR0FBSTtRQUlBOztRQU9JLFFBRlIsR0FBSSxzQkFHQTs7UUFRSSxRQUhSLEdBQUk7UUFJQTs7O1FBVUksUUFKUixHQUFJOzthQUtBO1FBUUksUUFKUixHQUFJOzthQUtBO1FBT0ksUUFIUixHQUFJO2NBSUE7UUFPSSxRQUhSLEdBQUk7ZUFJQTtRQU9JLFFBSFIsR0FBSTthQUlBO1FBT0ksUUFIUixHQUFJO2VBSUE7UUFPSSxRQUhSLEdBQUk7aUJBSUE7UUFRSSxRQUpSLEdBQUk7O2lCQUtBO1FBT0ksUUFIUixHQUFJO2lCQUlBO1FBWUksUUFSUixHQUFJOzs7Ozs7WUFTQTs7OztRQVNJLFFBSFIsR0FBSTtTQUlBOzs7OztRQVdJLFFBSFIsR0FBSTtRQUlBOzs7OztRQVdJLFFBSFIsR0FBSTtRQUlBOzs7OztRQVdJLFFBSFIsR0FBSTtRQUlBOzs7OztRQVdJLFFBSFIsR0FBSTtRQUlBOzs7OztRQVVJLFFBRlIsR0FBSSxzQkFHQTs7OztRQVNJLFFBRlIsR0FBSSxjQUdBOzs7O1FBU0ksUUFGUixHQUFJLGlCQUdBOzs7O1FBV0ksUUFKUixHQUFJOztRQUtBOzs7Ozs7Ozs7OztRQWlCSSxRQUhSLEdBQUk7UUFJQTs7Ozs7O1FBU0osS0FBSSxFQUFFLEVBQUU7O21CQUFRLEtBQUM7O1FBQ2pCLElBQUk7UUFDSSxRQUFSLEVBQUUsTUFBUTtRQUNSLFFBQUYsRUFBSTs7OztRQUlZLFFBQWhCLEdBQUksU0FBZ0I7UUFDSixRQUFoQixHQUFJLE9BQWdCO1FBQ0osUUFBaEIsR0FBSSxRQUFnQjtRQUNKLFFBQWhCLEdBQUksUUFBZ0I7UUFDSixRQUFoQixHQUFJLFFBQWdCO1FBQ0osUUFBaEIsR0FBSSxRQUFnQjtRQUNKLFFBQWhCLEdBQUksT0FBZ0I7UUFDSixRQUFoQixHQUFJLE9BQWdCO1FBQ0osUUFBaEIsR0FBSSxPQUFnQjtRQUNKLFFBQWhCLEdBQUksT0FBZ0I7UUFDSixRQUFoQixHQUFJLE9BQWdCO1FBQ0osUUFBaEIsR0FBSSxPQUFnQjtRQUNKLFFBQWhCLEdBQUksT0FBZ0I7Ozs7UUFJWSxRQUFoQyxHQUFJLFdBQWdDO1FBQ0osUUFBaEMsR0FBSSxhQUFnQztRQUNKLFFBQWhDLEdBQUksMEJBQWdDO1FBQ0osUUFBaEMsR0FBSSxhQUFnQztRQUNKLFFBQWhDLEdBQUksY0FBZ0M7UUFDSixRQUFoQyxHQUFJLGVBQWdDO1FBQ0osUUFBaEMsR0FBSSxpQkFBZ0M7UUFDSixRQUFoQyxHQUFJLG9CQUFnQztRQUUyQixRQUEvRCxHQUFJLG9EQUE2RDtRQUNqQyxRQUFoQyxHQUFJLHNCQUFnQztRQUV5QixRQUE3RCxHQUFJLHlEQUE0RCxFQUFFLEVBQUU7UUFFcEMsUUFBaEMsR0FBSSxhQUFnQztRQUNKLFFBQWhDLEdBQUksa0JBQWdDIn0=
