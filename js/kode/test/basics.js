var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["basics"] = async function ()
{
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9iYXNpY3Mua29kZSJdLCJtYXBwaW5ncyI6IjtPQUNNLFlBQUE7SUFBUTtJQUFHOzs7Ozs7UUEyQ2EsUUFBdEIsR0FBSSxJQUFvQjtRQUNGLFFBQXRCLEdBQUksS0FBb0I7UUFDRixRQUF0QixHQUFJLEtBQW9CO1FBQ0YsUUFBdEIsR0FBSSxLQUFvQjtRQUNGLFFBQXRCLEdBQUksT0FBb0I7UUFDRixRQUF0QixHQUFJLFNBQW9CO1FBQ0YsUUFBdEIsR0FBSSxTQUFvQjtRQUNGLFFBQXRCLEdBQUksTUFBb0I7UUFDRixRQUF0QixHQUFJLE1BQW9CO1FBQ0YsUUFBdEIsR0FBSSxNQUFvQjtRQUNGLFFBQXRCLEdBQUksTUFBb0I7UUFDRixRQUF0QixHQUFJLE1BQW9CO1FBQ0YsUUFBdEIsR0FBSSxRQUFvQjtRQUNGLFFBQXRCLEdBQUksU0FBb0I7UUFDRixRQUF0QixHQUFJLE9BQW9CO1FBQ0YsUUFBdEIsR0FBSSxNQUFvQjtRQUNGLFFBQXRCLEdBQUksWUFBb0I7UUFDRixRQUF0QixHQUFJLE9BQW9CO1FBQ0YsUUFBdEIsR0FBSSxRQUFvQjtRQUNGLFFBQXRCLEdBQUksYUFBb0I7Ozs7UUFJRixRQUF0QixHQUFJLE9BQW9CO1FBQ0YsUUFBdEIsR0FBSSxXQUFvQjtRQUNGLFFBQXRCLEdBQUksV0FBb0I7UUFDRixRQUF0QixHQUFJLFlBQW9CO1FBQ0YsUUFBdEIsR0FBSSxjQUFvQjs7OztRQUlJLFFBQTVCLEdBQUksT0FBMEI7UUFDRixRQUE1QixHQUFJLFNBQTBCO1FBQ0YsUUFBNUIsR0FBSSxXQUEwQjtRQUNGLFFBQTVCLEdBQUksWUFBMEI7UUFDRixRQUE1QixHQUFJLGVBQTBCO1FBQ2tCLFFBQWhELEdBQUksNkNBQThDO1FBQ1MsUUFBM0QsR0FBSSx3REFBeUQ7UUFJaEMsUUFBN0IsR0FBSSwwQkFBMkI7Ozs7OztZQU1ILFFBQXhCLEdBQUksVUFBc0I7WUFDRixRQUF4QixHQUFJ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
