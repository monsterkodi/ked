var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, decorated, js, l, lx, n, pair, plain, s, tag, text

import slash from "../../kxk/slash.js"

import kode from "../kode.js"
import lexer from "../lexer.js"

import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["misc"] = async function ()
{
    await section("dir", async function ()
    {
        compare(kc('◆dir',import.meta.url.slice(7)),'_k_.dir()')
    })
    await section("file", async function ()
    {
        compare(kc('◆file',import.meta.url.slice(7)),'_k_.file()')
    })
    await section("main", async function ()
    {
        compare(kc(`◆main
    log 'hello'
    log 'main'`),`if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    console.log('hello')
    console.log('main')
}`)
    })
    await section("this", async function ()
    {
        compare(kc('@'),'this')
        compare(kc('@a'),'this.a')
        compare(kc('@a.b'),'this.a.b')
        compare(kc('@a.b()'),'this.a.b()')
        compare(kc('t = @'),'t = this')
        compare(kc('f(1,@)'),'f(1,this)')
        compare(kc('@[1]'),'this[1]')
        compare(kc('@[2]()'),'this[2]()')
        compare(kc('@[3](4)'),'this[3](4)')
        compare(kc('@[5] 6'),'this[5](6)')
        compare(kc('return @ if a'),`if (a)
{
    return this
}`)
        compare(kc("a.on 'b' @c"),"a.on('b',this.c)")
        compare(kc("a.on 'b' @c"),"a.on('b',this.c)")
        compare(kc(`if @
    1`),`if (this)
{
    1
}`)
        compare(kc(`if @ then 1`),`if (this)
{
    1
}`)
        compare(kc(`a @, file`),`a(this,file)`)
        compare(kc(`a = @ == b`),`a = this === b`)
    })
    await section("try", async function ()
    {
        compare(kc(`try 
    somethg
catch
    blark`),`try
{
    somethg
}
catch (err)
{
    blark
}`)
        compare(kc(`try 
    something
catch err
    error err`),`try
{
    something
}
catch (err)
{
    console.error(err)
}`)
        compare(kc(`try 
    sthelse
catch err
    error err
finally
    cleanup`),`try
{
    sthelse
}
catch (err)
{
    console.error(err)
}
finally
{
    cleanup
}`)
        await section("try returns", async function ()
        {
            compare(kc(`a = ->
    try
        p
    catch err
       err`),`
a = function ()
{
    try
    {
        return p
    }
    catch (err)
    {
        return err
    }
}`)
        })
        await section("if try returns", async function ()
        {
            compare(kc(`a = ->
    if 1
        try
            p
        catch err
           err`),`
a = function ()
{
    if (1)
    {
        try
        {
            return p
        }
        catch (err)
        {
            return err
        }
    }
}`)
        })
    })
    await section("throw", async function ()
    {
        compare(kc("throw 'msg'"),"throw 'msg'")
    })
    await section("delete", async function ()
    {
        compare(kc("delete a"),"delete a")
        compare(kc("delete @a"),"delete this.a")
        compare(kc("delete a.b"),"delete a.b")
        compare(kc('[delete a, b]'),';[delete a,b]')
        compare(kc('delete a.b.c'),'delete a.b.c')
        compare(kc('[delete a.b, a:b]'),';[delete a.b,{a:b}]')
        compare(kc('delete a.b == false'),'delete a.b === false')
        compare(kc('f delete b'),'f(delete b)')
        compare(kc('log delete a.b'),'console.log(delete a.b)')
    })
    await section("require", async function ()
    {
        compare(kc("noon  = require 'noon'"),"noon = require('noon')")
        compare(kc(`slash = require 'kslash'
kstr  = require 'kstr'`),`slash = require('kslash')
kstr = require('kstr')`)
        compare(kc(`if true
    {m,n} = require 'bla'`),`if (true)
{
    ;({m, n} = require('bla'))
}`)
        compare(kc(`{ empty, noon, valid } = kxk`),`;({empty, noon, valid} = kxk)`)
    })
    await section("in condition", async function ()
    {
        compare(kc("a in l"),"_k_.in(a,l)")
        compare(kc("a in 'xyz'"),"_k_.in(a,'xyz')")
        compare(kc("a in [1,2,3]"),"_k_.in(a,[1,2,3])")
        compare(kc("a not in b"),"!(_k_.in(a,b))")
        compare(kc("a not in [3,4]"),"!(_k_.in(a,[3,4]))")
        compare(kc(`if a in l then 1`),`if (_k_.in(a,l))
{
    1
}`)
        compare(kc(`if not a in l then 2`),`if (!(_k_.in(a,l)))
{
    2
}`)
        compare(kc(`if a in l
    2`),`if (_k_.in(a,l))
{
    2
}`)
    })
    await section("math", async function ()
    {
        compare(ke("2 * 2"),4)
        compare(ke("2 + 2"),4)
        compare(ke("4 ** 2"),16)
    })
    await section("primes", async function ()
    {
        compare(ke(`eratosthenes = (n) ->
    
    prime = [x < 2 and 1 or 0 for x in 0..n]
    
    for i in 0..Math.sqrt n
        
        if prime[i] == 0
            
            l = 2

            while true
                
                break if n < j = i * l++

                prime[j] = 1

    prime = prime each (i, p) -> [i parseInt(p ? 0 : i)]
    prime = prime.filter (p) -> p
                
eratosthenes 100`),[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97])
    })
    await section("color", async function ()
    {
        compare(kc("R1 'Red' + g1(' green')"),"_k_.R1('Red' + _k_.g1(' green'))")
        return
        for (c = 8; c >= 1; c--)
        {
            s = ''
            var list = _k_.list('RGBCMYW')
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                n = list[_a_]
                l = n.toLowerCase()
                s += ke(`${n}${l}${c}(' ${n}${l}${c} ')`)
            }
            console.log(s)
        }
    })
    await section("commonDir", async function ()
    {
        compare(kode.commonDir(['/r/a.kode','/r/b.kode']),'/r')
        compare(kode.commonDir(['/r/kode/a.kode','/r/kol/b.kode']),'/r')
        compare(kode.commonDir(['/r/a.kode']),'/r')
        compare(kode.commonDir(['/r/a.kode','/s/b.kode']),'/')
        compare(kode.commonDir([]),'/')
        compare(kode.commonDir(['kode/kode/parse.kode','kode/kode/test/error.kode']),'kode/kode')
        compare(kode.commonDir(['kode/kode/parse.kode','kode/kode/lexer.kode']),'kode/kode')
    })
    await section("outPath", async function ()
    {
        compare(kode.outPath('/r/a.kode','/out','/r'),'/out/a.js')
        compare(kode.outPath('/r/test/b.kode','/out','/r'),'/out/test/b.js')
        compare(kode.outPath('/r/a/b/c.kode','/out','/r'),'/out/a/b/c.js')
        compare(kode.outPath('/r/test/c.noon','/out','/r'),'/out/test/c.js')
        compare(kode.outPath('/s/b.kode','/out','/r'),'/out/b.js')
        compare(kode.outPath('/rb.kode','/out','/r'),'/out/rb.js')
    })
    await section("source", async function ()
    {
        tag = String.fromCodePoint(0xE0041)
        await section("tag characters are stripped before compiling", async function ()
        {
            plain = 'x = 1\n'
            decorated = "x" + tag + " = 1\n"
            compare(kc(plain,'x.kode'),kc(decorated,'x.kode'))
        })
        await section("tag characters do not reach the output", async function ()
        {
            text = "s = 'a" + tag + "b'\n"
            js = kc(text,'x.kode')
            compare(js.includes(tag),false)
        })
    })
    await section("lexer", async function ()
    {
        await section("anchored", async function ()
        {
            lx = new lexer(new kode({header:false}))
            var list1 = _k_.list(lx.regs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                pair = list1[_b_]
                compare(pair[1].sticky,true)
            }
        })
        await section("lookarounds", async function ()
        {
            compare(kc('7/7'),'7 / 7')
            compare(kc('n/2/7'),'n / 2 / 7')
            compare(kc('a = /re/ b'),'a = /re/\nb')
            compare(kc('[1..2]'),';[1,2]')
            compare(kc('[1...2]'),';[1]')
            compare(kc('●▸ foo\nbar'),"_k_.profile('foo')\nbar")
            compare(kc('●▸ \\'),"_k_.profile('\\\\')")
            compare(kc('●▸ a\\b'),"_k_.profile('a\\\\b')")
            compare(kc("●▸ it's"),"_k_.profile('it\\'s')")
            compare(kc("●▪ it's"),"_k_.profilend('it\\'s')")
        })
    })
}
toExport["misc"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlzYy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rb2RlL3Rlc3QvbWlzYy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUNnQixZQUFOOztPQUNNLFdBQUE7T0FBSyxZQUFBOztPQUNmLFlBQUE7SUFBVTtJQUFHOzs7Ozs7UUFNcUIsUUFBaEMsR0FBRyxPQUFRLE9BQU8sS0FBSyxVQUFJLElBQU87Ozs7UUFJRixRQUFoQyxHQUFHLFFBQVEsT0FBTyxLQUFLLFVBQUksSUFBTzs7OztRQVExQixRQUpSLEdBQUk7O2lCQUlNOzs7Ozs7OztRQVVVLFFBQXBCLEdBQUksS0FBb0I7UUFDSixRQUFwQixHQUFJLE1BQW9CO1FBQ0osUUFBcEIsR0FBSSxRQUFvQjtRQUNKLFFBQXBCLEdBQUksVUFBb0I7UUFDSixRQUFwQixHQUFJLFNBQW9CO1FBQ0osUUFBcEIsR0FBSSxVQUFvQjtRQUNKLFFBQXBCLEdBQUksUUFBb0I7UUFDSixRQUFwQixHQUFJLFVBQW9CO1FBQ0osUUFBcEIsR0FBSSxXQUFvQjtRQUNKLFFBQXBCLEdBQUksVUFBb0I7UUFFSixRQUFwQixHQUFJLGlCQUNBOzs7O1FBT2dCLFFBQXBCLEdBQUksZUFBb0I7UUFDSixRQUFwQixHQUFJLGVBQW9CO1FBS2hCLFFBSFIsR0FBSTtRQUlBOzs7O1FBU0ksUUFGUixHQUFJLGVBR0E7Ozs7UUFTSSxRQUZSLEdBQUksYUFHQTtRQU1JLFFBRlIsR0FBSSxjQUdBOzs7O1FBV0ksUUFMUixHQUFJOzs7WUFNQTs7Ozs7Ozs7UUFnQkksUUFMUixHQUFJOzs7Z0JBTUE7Ozs7Ozs7O1FBa0JJLFFBUFIsR0FBSTs7Ozs7Y0FRQTs7Ozs7Ozs7Ozs7Ozs7WUF1QlEsUUFOUixHQUFJOzs7O2FBT0E7Ozs7Ozs7Ozs7Ozs7OztZQXdCSSxRQVBSLEdBQUk7Ozs7O2lCQVFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBb0JZLFFBQXBCLEdBQUksZUFBa0I7Ozs7UUFJVSxRQUFoQyxHQUFJLFlBQWdDO1FBQ0osUUFBaEMsR0FBSSxhQUFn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
//# sourceURL=../../../kode/kode/test/misc.kode
