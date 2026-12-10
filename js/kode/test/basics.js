var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["basics"] = async function ()
{
    await section("compchain with an expression on the left in a condition", async function ()
    {
        compare(kc('x = a - b <= c < d and e'),'x = (a - b <= c && c < d) && e')
        compare(kc(`if a - b <= c < d and e ➜ 1`),`if ((a - b <= c && c < d) && e)
{
    1
}`)
        compare(kc(`1 if a - b <= c < d and e`),`if ((a - b <= c && c < d) && e)
{
    1
}`)
        compare(kc(`while a - b <= c < d and e ➜ 1`),`while ((a - b <= c && c < d) && e)
{
    1
}`)
        compare(kc(`if a - b <= c < d or e ➜ 1`),`if ((a - b <= c && c < d) || e)
{
    1
}`)
        compare(kc(`if 1 + a <= c < d and e and f ➜ 1`),`if ((1 + a <= c && c < d) && e && f)
{
    1
}`)
        compare(kc('f = -> ⮐ a == 0 and b == c ? 1 : 0'),'\nf = function ()\n{\n    return (a === 0 && b === c ? 1 : 0)\n}')
        compare(kc('t = o ? (l == 1 and not b ? 4 : 0)'),'t = (o != null ? o : ((l === 1 && !b ? 4 : 0)))')
        compare(kc(`if a - b eql c and d ➜ 1`),`if (_k_.eql(a - b, c) && d)
{
    1
}`)
    })
    await section("regex with spaces", async function ()
    {
        compare(kc('/^a b/'),'/^a b/')
        compare(kc('/a b/'),'/a b/')
        compare(kc('x = /a b/'),'x = /a b/')
        compare(kc('x = /a b/g'),'x = /a b/g')
        compare(kc('x = (/a b/)'),'x = (/a b/)')
        compare(kc('return /a b/'),'return /a b/')
        compare(kc('[/a b/]'),';[/a b/]')
        compare(kc('x = [/a b/ /c d/]'),'x = [/a b/,/c d/]')
        compare(kc('x = {r:/a b/}'),'x = {r:/a b/}')
        compare(kc('f(/a b/)'),'f(/a b/)')
        compare(kc('if /a b/.test s ➜ 1'),'if (/a b/.test(s))\n{\n    1\n}')
    })
    await section("regex variations", async function ()
    {
        compare(kc('/ a/'),'/ a/')
        compare(kc('/a /'),'/a /')
        compare(kc('/ /'),'/ /')
        compare(kc('/  /'),'/  /')
        compare(kc('/a  b/'),'/a  b/')
        compare(kc('/^ /'),'/^ /')
        compare(kc('/ $/'),'/ $/')
        compare(kc('/^ *$/'),'/^ *$/')
        compare(kc('/\\s /'),'/\\s /')
        compare(kc('/ \\s/'),'/ \\s/')
        compare(kc('/a b c d/'),'/a b c d/')
        compare(kc('/a b|c d/'),'/a b|c d/')
        compare(kc('/(a b)/'),'/(a b)/')
        compare(kc('/a b+/'),'/a b+/')
        compare(kc('/a b*/gi'),'/a b*/gi')
        compare(kc('/a, b/'),'/a, b/')
        compare(kc('/a = b/'),'/a = b/')
        compare(kc('/a - b/'),'/a - b/')
        compare(kc('/a # b/'),'/a # b/')
        compare(kc('/a\\/ b/'),'/a\\/ b/')
    })
    await section("literals", async function ()
    {
        compare(kc(''),'')
        compare(kc(' '),'')
        compare(kc('a'),'a')
        compare(kc('1'),'1')
        compare(kc('2.2'),'2.2')
        compare(kc('0xfff'),'0xfff')
        compare(kc('0o666'),'0o666')
        compare(kc('""'),'""')
        compare(kc("''"),"''")
        compare(kc('[]'),';[]')
        compare(kc('()'),';()')
        compare(kc('{}'),'{}')
        compare(kc('true'),'true')
        compare(kc('false'),'false')
        compare(kc('yes'),'true')
        compare(kc('no'),'false')
        compare(kc('Infinity'),'Infinity')
        compare(kc('NaN'),'NaN')
        compare(kc('null'),'null')
        compare(kc('undefined'),'undefined')
    })
    await section("prop", async function ()
    {
        compare(kc('a.a'),'a.a')
        compare(kc('{a:b}.a'),'{a:b}.a')
        compare(kc('a.b.c d'),'a.b.c(d)')
        compare(kc('a.b.c[d]'),'a.b.c[d]')
        compare(kc('[a.b*c[d]]'),';[a.b * c[d]]')
    })
    await section("regex", async function ()
    {
        compare(kc('/a/'),'/a/')
        compare(kc('/a|b/'),'/a|b/')
        compare(kc('/(a|b)/'),'/(a|b)/')
        compare(kc('/(a|b)/g'),'/(a|b)/g')
        compare(kc('/\\//gimsuy'),'/\\//gimsuy')
        compare(kc('ESCAPEREGEXP = /[-\\^$*+?.()|[\\]{}\\/]/g'),'ESCAPEREGEXP = /[-\\^$*+?.()|[\\]{}\\/]/g')
        compare(kc('ESCAPEREGEXP = /[\-\\\^\$\*\+\?\.\(\)\|\[\]\{\}\/]/g'),'ESCAPEREGEXP = /[\-\\\^\$\*\+\?\.\(\)\|\[\]\{\}\/]/g')
        compare(kc('f c(@x/v)*v, d(@y/v)*v'),'f(c(this.x / v) * v,d(this.y / v) * v)')
        await section("regex vs division", async function ()
        {
            compare(kc('a / b / c'),'a / b / c')
            compare(kc('a = b /c'),'a = b / c')
            compare(kc('x = a.b /c'),'x = a.b / c')
            compare(kc('x = a / 2 + b / 3'),'x = a / 2 + b / 3')
            compare(kc('f a / 2'),'f(a / 2)')
            compare(kc('f a /2'),'f(a / 2)')
            compare(kc('n = a /b/ 2'),'n = a / b / 2')
            compare(kc('x = 1 /2/ 3'),'x = 1 / 2 / 3')
        })
        await section("regex in argument and value position", async function ()
        {
            compare(kc('f /a/'),'f(/a/)')
            compare(kc('f /a/, 1'),'f(/a/,1)')
            compare(kc('"a".split /,/'),'"a".split(/,/)')
            compare(kc('x = s.match /^\\s+/'),'x = s.match(/^\\s+/)')
            compare(kc('x = /=/'),'x = /=/')
            compare(kc('x = /[/]/'),'x = /[/]/')
            compare(kc('x = /a#b/'),'x = /a#b/')
            compare(kc('x = /\\s/.test y'),'x = /\\s/.test(y)')
            compare(kc('x = y ? /a/ : /b/'),'x = (y ? /a/ : /b/)')
        })
    })
    await section("op", async function ()
    {
        await section("eql", async function ()
        {
            compare(kc('a == b'),'a === b')
            compare(kc('a != b'),'a !== b')
        })
        await section("brackets", async function ()
        {
            compare(kc('(1/7)'),';(1 / 7)')
            compare(kc('n/7'),'n / 7')
            compare(kc('n/2/7'),'n / 2 / 7')
            compare(kc('n/(3/7)'),'n / (3 / 7)')
            compare(kc('f n/(4/7)'),'f(n / (4 / 7))')
        })
        await section("logigal", async function ()
        {
            compare(kc('a and b'),'a && b')
            compare(kc('1 and 2 and 3'),'1 && 2 && 3')
            compare(kc('e and (f or g)'),'e && (f || g)')
            compare(kc('(e and f) or g'),';(e && f) || g')
            compare(kc(`a and \
b or \
c`),`a && b || c`)
            compare(kc(`d and
    e or f and
        g or h`),`d && e || f && g || h`)
            compare(kc(`d and
e or f and
g or h`),`d && e || f && g || h`)
            compare(kc(`a = d and
    e or f and
    g or h`),`a = d && e || f && g || h`)
        })
        await section("compchain", async function ()
        {
            compare(kc(`b = 1 <= a < c`),`b = (1 <= a && a < c)`)
            compare(kc(`x = y > z >= 1`),`x = (y > z && z >= 1)`)
            compare(kc(`a = b == c == d`),`a = (b === c && c === d)`)
            compare(kc('a = 0 <= b == c < d'),'a = (0 <= b && (b === c && c < d))')
            compare(kc('a = (0 <= b == c < d) and e'),'a = ((0 <= b && (b === c && c < d))) && e')
            compare(kc('a = e and (0 <= b == c < d)'),'a = e && ((0 <= b && (b === c && c < d)))')
            compare(kc(`a = b != c != d`),`a = (b !== c && c !== d)`)
            compare(kc(`if 1 and (opt.text is str or 2)`),`if (1 && (_k_.isStr(opt.text) || 2))
{
}`)
        })
        await section("binary", async function ()
        {
            compare(kc("f a|b, x | y, c|d | e| f"),'f(a | b,x | y,c | d | e | f)')
            compare(kc("f a|b x | y c|d | e| f"),'f(a | b,x | y,c | d | e | f)')
            compare(kc("f a&b, x & y, c&d & e& f"),'f(a & b,x & y,c & d & e & f)')
            compare(kc("f a&b x & y c&d & e& f"),'f(a & b,x & y,c & d & e & f)')
            kc('a ^= b','a ^= b')
        })
        await section("not", async function ()
        {
            compare(kc('not true'),'!true')
            compare(kc('not c1 or c2'),'!c1 || c2')
            compare(kc('not (x > 0)'),'!(x > 0)')
            compare(kc('not x == 0'),'!x === 0')
            compare(kc('if not m = t'),'if (!(m = t))\n{\n}')
            compare(kc('not not b'),'!!b')
            compare(kc('a and not not b'),'a && !!b')
        })
        await section("unary", async function ()
        {
            compare(kc('- b'),'-b')
            compare(kc('a * - b'),'a * -b')
            compare(kc('a - - b'),'a - -b')
            compare(kc('a - - - b'),'a - - -b')
            compare(kc('- -b'),'- -b')
            compare(kc('+ +b'),'+ +b')
            compare(kc('~b'),'~b')
            compare(kc('~ b'),'~b')
            compare(kc('a * ~b'),'a * ~b')
            compare(kc('a * -~b'),'a * -~b')
            compare(kc('~~b'),'~~b')
            compare(kc('a * -b + c'),'a * -b + c')
            compare(kc('a * - b + c'),'a * -b + c')
            compare(kc('-a * b'),'-a * b')
            compare(kc('a - -b * c'),'a - -b * c')
            compare(kc('~a & b'),'~a & b')
            compare(kc('f = -> ~b'),'\nf = function ()\n{\n    return ~b\n}')
            compare(kc('f = -> - b'),'\nf = function ()\n{\n    return -b\n}')
        })
    })
    await section("assign", async function ()
    {
        compare(kc('a = b'),'a = b')
        compare(kc('a = b = c = 1'),'a = b = c = 1')
        compare(kc(`module.exports = sthg
log 'ok'`),`module.exports = sthg
console.log('ok')`)
        compare(kc(`a = b = c = sthg == othr
log 'ok'`),`a = b = c = sthg === othr
console.log('ok')`)
        compare(kc(`d = a and
b or
    c`),`d = a && b || c`)
        compare(kc(`d = a and
    b or
        c`),`d = a && b || c`)
        compare(kc(`d = a and
    b or
    c`),`d = a && b || c`)
        compare(kc(`r = 1 + p = 2 + 3`),`r = 1 + (p = 2 + 3)`)
        compare(kc(`q = ((r) +
     (x))`),`q = ((r) + (x))`)
    })
    await section("math", async function ()
    {
        compare(kc('a + b'),'a + b')
        compare(kc('a - b + c - 1'),'a - b + c - 1')
        compare(kc('-a+-b'),'-a + -b')
        compare(kc('+a+-b'),'+a + -b')
        compare(kc('a + -b'),'a + -b')
        compare(kc('a+ -b'),'a + -b')
        compare(kc('a + -(b-c)'),'a + -(b - c)')
        compare(kc('b --c'),'b(--c)')
        compare(kc('a + -b --c'),'a + -b(--c)')
        compare(kc('a -b'),'a(-b)')
        compare(kc('-a -b'),'-a(-b)')
        compare(kc('-a +b'),'-a(+b)')
        compare(kc('+a -b'),'+a(-b)')
    })
    await section("increment", async function ()
    {
        compare(kc('a++'),'a++')
        compare(kc('a--'),'a--')
        compare(kc('++a'),'++a')
        compare(kc('--a'),'--a')
        compare(kc('--a,++b'),'--a\n++b')
        compare(kc('a[1]++'),'a[1]++')
        compare(kc('a[1]--'),'a[1]--')
        compare(kc('--a[1]'),'--a[1]')
        compare(kc('++a[1]'),'++a[1]')
        compare(kc('a.b.c++'),'a.b.c++')
        compare(kc('a.b.c--'),'a.b.c--')
        compare(kc('a(b).c++'),'a(b).c++')
        compare(kc('a(b).c--'),'a(b).c--')
        compare(kc('(--b)'),';(--b)')
        compare(kc('(++b)'),';(++b)')
        compare(kc('(b--)'),';(b--)')
        compare(kc('(b++)'),';(b++)')
        compare(kc('log(++b)'),'console.log(++b)')
        compare(kc('log(++{b:1}.b)'),'console.log(++{b:1}.b)')
        if (false)
        {
            compare(kc(('--a++')),'')
            compare(kc(('--a--')),'')
            compare(kc(('++a++')),'')
            compare(kc(('++a--')),'')
            compare(kc(('++--')),'')
            compare(kc(('++1')),'')
            compare(kc(('1--')),'')
            compare(kc(('""++')),'')
        }
    })
}
toExport["basics"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9iYXNpY3Mua29kZSJdLCJtYXBwaW5ncyI6IjtPQUNNLFlBQUE7SUFBUTtJQUFHOzs7Ozs7UUFNdUIsUUFBaEMsR0FBSSw0QkFBOEI7UUFJMUIsUUFGUixHQUFJLCtCQUdBOzs7O1FBU0ksUUFGUixHQUFJLDZCQUdBOzs7O1FBU0ksUUFGUixHQUFJLGtDQUdBOzs7O1FBU0ksUUFGUixHQUFJLDhCQUdBOzs7O1FBU0ksUUFGUixHQUFJLHFDQUdBOzs7O1FBT3FDLFFBQXpDLEdBQUksc0NBQXVDO1FBQ0YsUUFBekMsR0FBSSxzQ0FBdUM7UUFJbkMsUUFGUixHQUFJLDRCQUdBOzs7Ozs7O1FBVzBCLFFBQTlCLEdBQUksVUFBNEI7UUFDRixRQUE5QixHQUFJLFNBQTRCO1FBQ0YsUUFBOUIsR0FBSSxhQUE0QjtRQUNGLFFBQTlCLEdBQUksY0FBNEI7UUFDRixRQUE5QixHQUFJLGVBQTRCO1FBQ0YsUUFBOUIsR0FBSSxnQkFBNEI7UUFDRixRQUE5QixHQUFJLFdBQTRCO1FBQ0YsUUFBOUIsR0FBSSxxQkFBNEI7UUFDRixRQUE5QixHQUFJLGlCQUE0QjtRQUNGLFFBQTlCLEdBQUksWUFBNEI7UUFDRixRQUE5QixHQUFJLHVCQUE0Qjs7OztRQUlGLFFBQTlCLEdBQUksUUFBNEI7UUFDRixRQUE5QixHQUFJLFFBQTRCO1FBQ0YsUUFBOUIsR0FBSSxPQUE0QjtRQUNGLFFBQTlCLEdBQUksUUFBNEI7UUFDRixRQUE5QixHQUFJLFVBQTRCO1FBQ0YsUUFBOUIsR0FBSSxRQUE0QjtRQUNGLFFBQTlCLEdBQUksUUFBNEI7UUFDRixRQUE5QixHQUFJLFVBQTRCO1FBQ0YsUUFBOUIsR0FBSSxVQUE0QjtRQUNGLFFBQTlCLEdBQUksVUFBNEI7UUFDRixRQUE5QixHQUFJLGFBQTRCO1FBQ0YsUUFBOUIsR0FBSSxhQUE0QjtRQUNGLFFBQTlCLEdBQUksV0FBNEI7UUFDRixRQUE5QixHQUFJLFVBQTRCO1FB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
