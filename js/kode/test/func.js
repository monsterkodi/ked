var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

import kode from "../kode.js"


function raw (c)
{
    return new kode({header:false}).compile(c)
}
toExport["func"] = async function ()
{
    await section("declaration", async function ()
    {
        compare(kc('add = a b -> a + b'),'\nfunction add (a, b)\n{\n    return a + b\n}')
        compare(kc('load = f ◯-> ◯ g f'),'\nasync function load (f)\n{\n    return await g(f)\n}')
        compare(kc('clamp = a -> a'),'\nfunction clamp (a)\n{\n    return a\n}')
        compare(raw('MAX = 1\nadd = -> MAX'),'var MAX\n\nMAX = 1\n\nfunction add ()\n{\n    return MAX\n}')
        compare(raw('add = -> 1'),'\nfunction add ()\n{\n    return 1\n}')
        compare(ke('x = add 1 2\nadd = a b -> a + b\nx'),3)
        compare(kc('f = => 1'),'\nf = (function ()\n{\n    return 1\n}).bind(this)')
        compare(kc('f ?= -> 1'),'f = (f != null ? f : function ()\n{\n    return 1\n})')
        compare(kc(`f = -> 1
f = -> 2`),`
f = function ()
{
    return 1
}

f = function ()
{
    return 2
}`)
        compare(kc(`f = -> 1
g = -> f = 2`),`
f = function ()
{
    return 1
}

function g ()
{
    return f = 2
}`)
        compare(kc(`if a
    f = -> 1`),`if (a)
{
    f = function ()
    {
        return 1
    }
}`)
    })
    await section("async", async function ()
    {
        compare(kc('◯->'),'async function ()\n{}')
        compare(kc('◯=>'),'async function ()\n{}')
    })
    await section("func", async function ()
    {
        compare(kc('->'),'(function ()\n{})')
        compare(kc('(a) ->'),'(function (a)\n{})')
        compare(kc('(a,b,c) ->'),'(function (a, b, c)\n{})')
        compare(kc('a = (a,b) ->'),'\nfunction a (a, b)\n{}')
        await section("return", async function ()
        {
            compare(kc(`-> return 1`),`(function ()
{
    return 1
})`)
            compare(kc(`->
    1
    2`),`(function ()
{
    1
    return 2
})`)
            compare(kc(`->
    return 1
    2`),`(function ()
{
    return 1
    return 2
})`)
            compare(kc(`->
    1
    return 2`),`(function ()
{
    1
    return 2
})`)
            compare(kc(`a = (a,b,c) -> d`),`
function a (a, b, c)
{
    return d
}`)
            compare(kc(`a.x = (y,z) -> q`),`
a.x = function (y, z)
{
    return q
}`)
            compare(kc(`a = ->
    b = ->`),`
function a ()
{
    var b

    return b = function ()
    {}
}`)
            compare(kc(`a = (b,c) ->
    b = (e, f) -> g
    b`),`
function a (b, c)
{
    b = function (e, f)
    {
        return g
    }
    return b
}`)
            compare(kc(`a = (b,c) ->
    b = (e, f) -> h`),`
function a (b, c)
{
    return b = function (e, f)
    {
        return h
    }
}`)
            compare(kc(`a = (b,c) ->
    (e, f) -> j`),`
function a (b, c)
{
    return function (e, f)
    {
        return j
    }
}`)
            compare(kc(`f = ->
    (a) -> 1`),`
function f ()
{
    return function (a)
    {
        return 1
    }
}`)
            compare(kc(`a = ->
    'a'
1
`),`
function a ()
{
    return 'a'
}
1`)
            kc("a = ( a, b=1 c=2 ) ->","\nfunction a (a, b = 1, c = 2)\n{}")
            compare(kc(`if 1 then return`),`if (1)
{
    return
}`)
            compare(kc(`if x then return
a`),`if (x)
{
    return
}
a`)
        })
        await section("log", async function ()
        {
            compare(kc(`a = ->
    log 'a'

b = ->
    log 'b'`),`
function a ()
{
    console.log('a')
}

function b ()
{
    console.log('b')
}`)
        })
        await section("this", async function ()
        {
            compare(kc("-> @a"),`(function ()
{
    return this.a
})`)
            compare(kc("(@a) -> @a"),`(function (a)
{
    this.a = a

    return this.a
})`)
            compare(kc("(@a,a) -> log @a"),`(function (a1, a)
{
    this.a = a1

    console.log(this.a)
})`)
            compare(kc("(@a a) -> log @a"),`(function (a1, a)
{
    this.a = a1

    console.log(this.a)
})`)
        })
    })
    await section("ellipsis", async function ()
    {
        compare(kc(`f = (a1, args...) -> 2`),`
function f (a1, ...args)
{
    return 2
}`)
        compare(kc(`f = (a2 args...) -> 2`),`
function f (a2, ...args)
{
    return 2
}`)
        compare(kc(`f = a3 args... -> 2`),`
function f (a3, ...args)
{
    return 2
}`)
    })
    await section("return", async function ()
    {
        compare(kc(`ff = ->
    if 232 then return`),`
function ff ()
{
    if (232)
    {
        return
    }
}`)
        compare(kc(`fff = ->
    if 3
        log '42'`),`
function fff ()
{
    if (3)
    {
        console.log('42')
    }
}`)
        compare(kc(`ffff = ->
    if 4
        '42'`),`
function ffff ()
{
    if (4)
    {
        return '42'
    }
}`)
        compare(kc(`->
    if 1 then h
    else if 2
        if 3 then j else k
    else l`),`(function ()
{
    if (1)
    {
        return h
    }
    else if (2)
    {
        if (3)
        {
            return j
        }
        else
        {
            return k
        }
    }
    else
    {
        return l
    }
})`)
        compare(kc(`return 'Q' if t == 'W'`),`if (t === 'W')
{
    return 'Q'
}`)
        compare(kc(`return if not XXX`),`if (!XXX)
{
    return
}`)
        compare(kc(`fffff = ->
    try
        'return me!'
    catch e
        error e`),`
function fffff ()
{
    try
    {
        return 'return me!'
    }
    catch (e)
    {
        console.error(e)
    }
}`)
    })
}
toExport["func"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnVuYy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rb2RlL3Rlc3QvZnVuYy5rb2RlIl0sIm1hcHBpbmdzIjoiO09BQ00sWUFBQTtJQUFRO0lBQUc7O09BQ1YsV0FBQTs7O1NBRVAsS0FBTTs7ZUFBUyxNQUFLLE9BQU8sUUFBTyxRQUFROzs7Ozs7UUFNTixRQUE1QixHQUFJLHNCQUE0QjtRQUNKLFFBQTVCLEdBQUksc0JBQTRCO1FBQ0osUUFBNUIsR0FBSSxrQkFBNEI7UUFFSixRQUE1QixJQUFJLHlCQUE0QjtRQUNKLFFBQTVCLElBQUksY0FBNEI7UUFFVyxRQUEzQyxHQUFJLHNDQUF5QztRQUVqQixRQUE1QixHQUFJLFlBQTRCO1FBQ0osUUFBNUIsR0FBSSxhQUE0QjtRQUt4QixRQUhSLEdBQUk7V0FJQTs7Ozs7Ozs7OztRQWdCSSxRQUhSLEdBQUk7ZUFJQTs7Ozs7Ozs7OztRQWdCSSxRQUhSLEdBQUk7ZUFJQTs7Ozs7Ozs7OztRQVlvQixRQUF4QixHQUFJLE9BQXdCO1FBQ0osUUFBeEIsR0FBSSxPQUF3Qjs7OztRQUlKLFFBQXhCLEdBQUksTUFBd0I7UUFDSixRQUF4QixHQUFJLFVBQXdCO1FBQ0osUUFBeEIsR0FBSSxjQUF3QjtRQUNKLFFBQXhCLEdBQUksZ0JBQXdCOzs7WUFNaEIsUUFGUixHQUFJLGVBR0E7Ozs7WUFXSSxRQUpSLEdBQUk7O1FBS0E7Ozs7O1lBWUksUUFKUixHQUFJOztRQUtBOzs7OztZQVlJLFFBSlIsR0FBSTs7ZUFLQTs7Ozs7WUFVSSxRQUZSLEdBQUksb0JBR0E7Ozs7O1lBVUksUUFGUixHQUFJLG9CQUdBOzs7OztZQVdJLFFBSFIsR0FBSTthQUlBOzs7Ozs7OztZQWVJLFFBSlIsR0FBSTs7UUFLQTs7Ozs7Ozs7O1lBZUksUUFIUixHQUFJO3NCQUlBOzs7Ozs7OztZQWNJLFFBSFIsR0FBSTtrQkFJQTs7Ozs7Ozs7WUFjSSxRQUhSLEdBQUk7ZUFJQTs7Ozs7Ozs7WUFnQkksUUFMUixHQUFJOzs7R0FNQTs7Ozs7O1lBU0osR0FBSSx3QkFBMEI7WUFJdEIsUUFGUixHQUFJLG9CQUdBOzs7O1lBVUksUUFIUixHQUFJO0lBSUE7Ozs7Ozs7O1lBZ0JJLFFBTlIsR0FBSTs7OztjQU9BOzs7Ozs7Ozs7Ozs7O1lBZVEsUUFBWixHQUFJLFNBQ0E7Ozs7WUFPYSxRQUFqQixHQUFJLGNBQ0E7Ozs7OztZQVNtQixRQUF2QixHQUFJLG9CQUNBOzs7Ozs7WUFTbUIsUUFBdkIsR0FBSSxvQkFDQTs7Ozs7Ozs7OztRQWFBLFFBRlIsR0FBSSwwQkFHQTs7Ozs7UUFVSSxRQUZSLEdBQUkseUJBR0E7Ozs7O1FBVUksUUFGUixHQUFJLHVCQUdBOzs7Ozs7OztRQWFJLFFBSFIsR0FBSTt5QkFJQTs7Ozs7Ozs7UUFlSSxRQUpSLEdBQUk7O21CQUtBOzs7Ozs7OztRQWVJLFFBSlIsR0FBSTs7ZUFLQTs7Ozs7Ozs7UUFpQkksUUFOUixHQUFJOzs7O2FBT0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUEyQkksUUFGUixHQUFJLDBCQUdBOzs7O1FBU0ksUUFGUixHQUFJLHFCQUdBOzs7O1FBYUksUUFOUixHQUFJOzs7O2tCQU9BIn0=
