var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke
let codemsg = utils.codemsg

import kxk from "../../kxk.js"
let sleep = kxk.sleep


async function delayed (value)
{
    await sleep(1)
    return value
}
toExport["await"] = async function ()
{
    compare(kc('await someFunctionCall()'),'await someFunctionCall()')
    compare(kc('await call(); await again()'),'await call()\nawait again()')
    compare(kc('await call 1; await again 2'),'await call(1)\nawait again(2)')
    compare(kc('d = { await:1 }'),'d = {await:1}')
    compare(kc("d = { '◯':2 }"),"d = {'◯':2}")
    compare(kc('d = await someFunc()'),'d = await someFunc()')
    compare(kc('◯ async 1'),'await async(1)')
    compare(kc('    ◯ async 2'),'await async(2)')
    compare(kc('    ◯async 3'),'await async(3)')
    compare(kc('list = list.concat ◯ fs.list(dir)'),`list = list.concat(await fs.list(dir))`)
    compare(kc("if ◯ fs.remove 'blah' ➜ 2"),`if (await fs.remove('blah'))
{
    2
}`)
    compare(kc('d = ◯ someFunc()'),'d = await someFunc()')
    compare(kc('d =◯ someFunc()'),'d = await someFunc()')
    compare(kc('d = ◯someFunc()'),'d = await someFunc()')
    compare(kc('if test ➜ ◯ info()'),`if (test)
{
    await info()
}`)
    compare(kc('if test ➜ ◯info()'),`if (test)
{
    await info()
}`)
    compare(kc('if test ➜◯ info()'),`if (test)
{
    await info()
}`)
    await section("await binds like not", async function ()
    {
        compare(kc('x = ◯ a ? 1 : 2'),'x = (await a ? 1 : 2)')
        compare(kc('x = ◯ a < b < c'),'x = (await a < b && b < c)')
        compare(kc('if ◯ a ? 1 : 2 ➜ 3'),'if ((await a ? 1 : 2))\n{\n    3\n}')
        compare(kc('x = a ? ◯ b : ◯ c'),'x = (a ? await b : await c)')
        compare(kc('x = ◯ a and ◯ b'),'x = await a && await b')
        compare(kc('x = ◯ a + b * c'),'x = await a + b * c')
        compare(kc('x = ◯ f a'),'x = await f(a)')
        compare(kc('x = not ◯ a'),'x = !await a')
        compare(kc('x = ◯ not a'),'x = await !a')
        compare(kc('x =◯ a ? 1 : 2'),'x = (await a ? 1 : 2)')
        compare(await (ke('f = (v) ◯-> v\ng = ◯-> ◯ f(false) ? 1 : 2\ng()')),await (2))
    })
    await section("the async comparison", async function ()
    {
        compare(kc('x ◯▸ y'),'compare(await (x),await (y))')
        compare(kc('x ▸ y'),'compare(x,y)')
    })
    await section("an async comparison waits for both sides", async function ()
    {
        compare(await (delayed(42)),await (42))
    })
    await section("for ◯ waits for each item", async function ()
    {
        compare(kc('f = ◯->\n    for ◯ c in g()\n        log c'),'\nasync function f ()\n{\n    var c\n\n    for await (c of g())\n    {\n        console.log(c)\n    }\n}')
        compare(kc('f = ◯->\n    for ◯ c in g()\n        yield c'),'\nasync function* f ()\n{\n    var c\n\n    for await (c of g())\n    {\n        yield c\n    }\n}')
        compare(kc('f = ◯->\n    for ◯ [a b] in g()\n        log a b'),'\nasync function f ()\n{\n    var a, b\n\n    for await ([a, b] of g())\n    {\n        console.log(a,b)\n    }\n}')
        compare(kc('f = ◯->\n    for ◯ c in g() ➜ log c'),'\nasync function f ()\n{\n    var c\n\n    for await (c of g())\n    {\n        console.log(c)\n    }\n}')
    })
    await section("for ◯ needs an async function and in", async function ()
    {
        codemsg('f = ->\n    for ◯ c in g() ➜ log c','for ◯ needs a ◯-> function')
        codemsg('for ◯ c in g() ➜ log c','for ◯ needs a ◯-> function')
        codemsg('f = ◯->\n    for ◯ k,v of o ➜ log k',"for ◯ iterates with 'in'")
    })
    await section("for ◯ runs", async function ()
    {
        compare(await (ke(`src = ◯->
    yield 1
    yield 2
collect = ◯->
    r = []
    for ◯ v in src()
        r.push v*10
    r
collect()`)),await ([10,20]))
    })
}
toExport["await"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXdhaXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29kZS90ZXN0L2F3YWl0LmtvZGUiXSwibWFwcGluZ3MiOiI7T0FDTSxZQUFBO0lBQVE7SUFBRztJQUFHOztPQUNWLFVBQUE7SUFBTTs7O2VBRWhCLFNBQVU7O1VBQ0osTUFBTTtXQUNSOzs7O0lBSW1DLFFBQW5DLEdBQUcsNEJBQWtDO0lBQ0YsUUFBbkMsR0FBRywrQkFBa0M7SUFDRixRQUFuQyxHQUFHLCtCQUFrQztJQUVoQixRQUFyQixHQUFHLG1CQUFvQjtJQUNKLFFBQW5CLEdBQUcsaUJBQWtCO0lBRUssUUFBMUIsR0FBRyx3QkFBeUI7SUFFYixRQUFmLEdBQUcsYUFBYztJQUNFLFFBQW5CLEdBQUcsaUJBQWtCO0lBQ0gsUUFBbEIsR0FBRyxnQkFBaUI7SUFNbUIsUUFBdkMsR0FBRyxxQ0FBc0M7SUFJVixRQUEvQixHQUFHLDZCQUE4Qjs7OztJQU9YLFFBQXRCLEdBQUcsb0JBQXFCO0lBQ0gsUUFBckIsR0FBRyxtQkFBb0I7SUFDRixRQUFyQixHQUFHLG1CQUFvQjtJQUVDLFFBQXhCLEdBQUcsc0JBQXVCOzs7O0lBTUgsUUFBdkIsR0FBRyxxQkFBc0I7Ozs7SUFNRixRQUF2QixHQUFHLHFCQUFzQjs7Ozs7O1FBU00sUUFBM0IsR0FBRyxtQkFBMEI7UUFDRixRQUEzQixHQUFHLG1CQUEwQjtRQUNGLFFBQTNCLEdBQUcsc0JBQTBCO1FBQ0YsUUFBM0IsR0FBRyxxQkFBMEI7UUFDRixRQUEzQixHQUFHLG1CQUEwQjtRQUNGLFFBQTNCLEdBQUcsbUJBQTBCO1FBQ0YsUUFBM0IsR0FBRyxhQUEwQjtRQUNGLFFBQTNCLEdBQUcsZUFBMEI7UUFDRixRQUEzQixHQUFHLGVBQTBCO1FBQ0YsUUFBM0IsR0FBRyxrQkFBMEI7UUFDdUIsZUFBcEQsR0FBRywwREFBb0Q7Ozs7UUFJM0MsUUFBWixHQUFHLFVBQVc7UUFDRCxRQUFiLEdBQUcsU0FBWTs7OztRQUlKLGVBQVgsUUFBUSxZQUFNOzs7O1FBSWtDLFFBQWhELEdBQUcsOENBQStDO1FBQ0EsUUFBbEQsR0FBRyxnREFBaUQ7UUFDRSxRQUF0RCxHQUFHLG9EQUFxRDtRQUNmLFFBQXpDLEdBQUcsdUNBQXdDOzs7O1FBSTNDLFFBQVEscUNBQXVDO1FBQy9DLFFBQVEseUJBQXFDO1FBQzdDLFFBQVEsc0NBQXNDOzs7O1FBY3RDLGVBVlIsR0FBSTs7Ozs7Ozs7cUJBVVEsR0FBRyJ9
