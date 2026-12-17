var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke
let codemsg = utils.codemsg

toExport["yield"] = async function ()
{
    await section("a yield makes its function a generator", async function ()
    {
        compare(kc('f = -> yield 1'),'\nfunction* f ()\n{\n    return yield 1\n}')
        compare(kc('f = -> x = yield 1'),'\nfunction* f ()\n{\n    var x\n\n    return x = yield 1\n}')
        compare(kc('f = (a) ◯-> yield* g(a)'),'\nasync function* f (a)\n{\n    return yield* g(a)\n}')
        compare(kc('f = ◯-> r = yield* g()'),'\nasync function* f ()\n{\n    var r\n\n    return r = yield* g()\n}')
        compare(kc('-> yield 1'),'(function* ()\n{\n    return yield 1\n})')
    })
    await section("a yield on its own", async function ()
    {
        compare(kc('f = ->\n    yield\n    1'),'\nfunction* f ()\n{\n    yield\n    return 1\n}')
    })
    await section("only the innermost function", async function ()
    {
        compare(kc('f = -> g = -> yield 1'),'\nfunction f ()\n{\n    var g\n\n    return g = function* ()\n    {\n        return yield 1\n    }\n}')
        compare(kc('f = -> 1'),'\nfunction f ()\n{\n    return 1\n}')
    })
    await section("bound", async function ()
    {
        compare(kc('f = => yield 1'),'\nf = (function* ()\n{\n    return yield 1\n}).bind(this)')
        compare(kc('g = -> h => yield 1'),'\nfunction g ()\n{\n    return h((function* ()\n    {\n        return yield 1\n    }).bind(this))\n}')
    })
    await section("methods", async function ()
    {
        compare(kc(`class C
    a: -> yield 1
    @b: -> yield 2
    c: ◯-> yield* d()
    @e: ◯-> yield 3`),`class C
{
    *a ()
    {
        return yield 1
    }

    static *b ()
    {
        return yield 2
    }

    async *c ()
    {
        return yield* d()
    }

    static async *e ()
    {
        return yield 3
    }
}
`)
        compare(kc(`■C
    a: -> yield 1
    @b: ◯-> yield 2`),`
C = (function ()
{
    function C ()
    {}

    C.prototype["a"] = function* ()
    {
        return yield 1
    }

    C["b"] = async function* ()
    {
        return yield 2
    }

    return C
})()
`)
    })
    await section("yield is no name", async function ()
    {
        codemsg('yield = 1',"can't assign to yield")
    })
    await section("yield outside of a function", async function ()
    {
        codemsg('yield','yield is only allowed inside a function')
        codemsg('x = yield 1','yield is only allowed inside a function')
    })
    await section("generators run", async function ()
    {
        compare(ke(`count = n ->
    for i in 1..n
        yield i
    'done'
Array.from count(3)`),[1,2,3])
        compare(ke(`inner = ->
    yield 'a'
    yield 'b'
    'inner done'
outer = ->
    r = yield* inner()
    yield r
Array.from outer()`),['a','b','inner done'])
    })
}
toExport["yield"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoieWllbGQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29kZS90ZXN0L3lpZWxkLmtvZGUiXSwibWFwcGluZ3MiOiI7T0FBTSxZQUFBO0lBQVE7SUFBRztJQUFHOzs7Ozs7UUFNaUIsUUFBN0IsR0FBRyxrQkFBNEI7UUFDRixRQUE3QixHQUFHLHNCQUE0QjtRQUNGLFFBQTdCLEdBQUcsMkJBQTRCO1FBQ0YsUUFBN0IsR0FBRywwQkFBNEI7UUFDRixRQUE3QixHQUFHLGNBQTRCOzs7O1FBSUQsUUFBOUIsR0FBRyw0QkFBNkI7Ozs7UUFJTCxRQUEzQixHQUFHLHlCQUEwQjtRQUNGLFFBQTNCLEdBQUcsWUFBMEI7Ozs7UUFJVCxRQUFwQixHQUFHLGtCQUFtQjtRQUNHLFFBQXpCLEdBQUcsdUJBQXdCOzs7O1FBVW5CLFFBTlIsR0FBSTs7OztzQkFPQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUE4QkksUUFKUixHQUFJOztzQkFLQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQXdCSixRQUFRLFlBQVk7Ozs7UUFJcEIsUUFBUSxRQUFjO1FBQ3RCLFFBQVEsY0FBYzs7OztRQVVkLFFBTlIsR0FBSTs7Ozt1QkFNTyxFQUFFLEVBQUU7UUFXUCxRQVRSLEdBQUk7Ozs7Ozs7c0JBU08sSUFBSSxJQUFJIn0=
