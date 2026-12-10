var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["basics"] = async function ()
{
    await section("regex with spaces (failing)", async function ()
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
        compare(kc('f /a b/'),'f(/a b/)')
        compare(kc('x = s.replace /a b/g ""'),'x = s.replace(/a b/g,"")')
        compare(kc('if /a b/.test s ➜ 1'),'if (/a b/.test(s))\n{\n    1\n}')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9iYXNpY3Mua29kZSJdLCJtYXBwaW5ncyI6IjtPQUNNLFlBQUE7SUFBUTtJQUFHOzs7Ozs7UUEwQ3FCLFFBQTlCLEdBQUksVUFBNEI7UUFDRixRQUE5QixHQUFJLFNBQTRCO1FBQ0YsUUFBOUIsR0FBSSxhQUE0QjtRQUNGLFFBQTlCLEdBQUksY0FBNEI7UUFDRixRQUE5QixHQUFJLGVBQTRCO1FBQ0YsUUFBOUIsR0FBSSxnQkFBNEI7UUFDRixRQUE5QixHQUFJLFdBQTRCO1FBQ0YsUUFBOUIsR0FBSSxxQkFBNEI7UUFDRixRQUE5QixHQUFJLGlCQUE0QjtRQUNGLFFBQTlCLEdBQUksWUFBNEI7UUFDRixRQUE5QixHQUFJLFdBQTRCO1FBQ0YsUUFBOUIsR0FBSSwyQkFBNEI7UUFDRixRQUE5QixHQUFJLHVCQUE0Qjs7OztRQUlWLFFBQXRCLEdBQUksSUFBb0I7UUFDRixRQUF0QixHQUFJLEtBQW9CO1FBQ0YsUUFBdEIsR0FBSSxLQUFvQjtRQUNGLFFBQXRCLEdBQUksS0FBb0I7UUFDRixRQUF0QixHQUFJLE9BQW9CO1FBQ0YsUUFBdEIsR0FBSSxTQUFvQjtRQUNGLFFBQXRCLEdBQUksU0FBb0I7UUFDRixRQUF0QixHQUFJLE1BQW9CO1FBQ0YsUUFBdEIsR0FBSSxNQUFvQjtRQUNGLFFBQXRCLEdBQUksTUFBb0I7UUFDRixRQUF0QixHQUFJLE1BQW9CO1FBQ0YsUUFBdEIsR0FBSSxNQUFvQjtRQUNGLFFBQXRCLEdBQUksUUFBb0I7UUFDRixRQUF0QixHQUFJLFNBQW9CO1FBQ0YsUUFBdEIsR0FBSSxPQUFvQjtRQUNGLFFBQXRCLEdBQUksTUFBb0I7UUFDRixRQUF0QixHQUFJLFlBQW9CO1FBQ0YsUUFBdEIsR0FBSSxPQUFvQjtRQUNGLFFBQXRCLEdBQUksUUFBb0I7UUFDRixRQUF0QixHQUFJLGFBQW9COzs7O1FBSUYsUUFBdEIsR0FBSSxPQUFvQjtRQUNGLFFBQXRCLEdBQUksV0FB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
