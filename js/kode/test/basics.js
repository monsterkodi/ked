var toExport = {}
import utils from "./utils.js"
let kc = utils.kc
let ke = utils.ke

toExport["basics"] = async function ()
{
    compare(kc('/*/'),'/*/')
    compare(kc('/.*/'),'/.*/')
}
toExport["basics"]._section_ = true
toExport["literals"] = async function ()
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
}
toExport["literals"]._section_ = true
toExport["prop"] = async function ()
{
    compare(kc('a.a'),'a.a')
    compare(kc('{a:b}.a'),'{a:b}.a')
    compare(kc('a.b.c d'),'a.b.c(d)')
    compare(kc('a.b.c[d]'),'a.b.c[d]')
    compare(kc('[a.b*c[d]]'),';[a.b * c[d]]')
}
toExport["prop"]._section_ = true
toExport["regex"] = async function ()
{
    compare(kc('/a/'),'/a/')
    compare(kc('/a|b/'),'/a|b/')
    compare(kc('/(a|b)/'),'/(a|b)/')
    compare(kc('/(a|b)/g'),'/(a|b)/g')
    compare(kc('/\\//gimsuy'),'/\\//gimsuy')
    compare(kc('ESCAPEREGEXP = /[-\\^$*+?.()|[\\]{}\\/]/g'),'ESCAPEREGEXP = /[-\\^$*+?.()|[\\]{}\\/]/g')
    compare(kc('ESCAPEREGEXP = /[\-\\\^\$\*\+\?\.\(\)\|\[\]\{\}\/]/g'),'ESCAPEREGEXP = /[\-\\\^\$\*\+\?\.\(\)\|\[\]\{\}\/]/g')
    compare(kc('f c(@x/v)*v, d(@y/v)*v'),'f(c(this.x / v) * v,d(this.y / v) * v)')
}
toExport["regex"]._section_ = true
toExport["op"] = async function ()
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
}
toExport["op"]._section_ = true
toExport["assign"] = async function ()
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
}
toExport["assign"]._section_ = true
toExport["math"] = async function ()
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
}
toExport["math"]._section_ = true
toExport["increment"] = async function ()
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
}
toExport["increment"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFzaWNzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tvZGUvdGVzdC9iYXNpY3Mua29kZSJdLCJtYXBwaW5ncyI6IjtPQUNNLFlBQUE7SUFBUTtJQUFHOzs7O0lBd0NtQixRQUE1QixHQUFJLE9BQTBCO0lBQ0YsUUFBNUIsR0FBSSxRQUEwQjs7Ozs7SUFLUixRQUF0QixHQUFJLElBQW9CO0lBQ0YsUUFBdEIsR0FBSSxLQUFvQjtJQUNGLFFBQXRCLEdBQUksS0FBb0I7SUFDRixRQUF0QixHQUFJLEtBQW9CO0lBQ0YsUUFBdEIsR0FBSSxPQUFvQjtJQUNGLFFBQXRCLEdBQUksU0FBb0I7SUFDRixRQUF0QixHQUFJLFNBQW9CO0lBQ0YsUUFBdEIsR0FBSSxNQUFvQjtJQUNGLFFBQXRCLEdBQUksTUFBb0I7SUFDRixRQUF0QixHQUFJLE1BQW9CO0lBQ0YsUUFBdEIsR0FBSSxNQUFvQjtJQUNGLFFBQXRCLEdBQUksTUFBb0I7SUFDRixRQUF0QixHQUFJLFFBQW9CO0lBQ0YsUUFBdEIsR0FBSSxTQUFvQjtJQUNGLFFBQXRCLEdBQUksT0FBb0I7SUFDRixRQUF0QixHQUFJLE1BQW9CO0lBQ0YsUUFBdEIsR0FBSSxZQUFvQjtJQUNGLFFBQXRCLEdBQUksT0FBb0I7SUFDRixRQUF0QixHQUFJLFFBQW9CO0lBQ0YsUUFBdEIsR0FBSSxhQUFvQjs7Ozs7SUFJRixRQUF0QixHQUFJLE9BQW9CO0lBQ0YsUUFBdEIsR0FBSSxXQUFvQjtJQUNGLFFBQXRCLEdBQUksV0FBb0I7SUFDRixRQUF0QixHQUFJLFlBQW9CO0lBQ0YsUUFBdEIsR0FBSSxjQUFvQjs7Ozs7SUFJSSxRQUE1QixHQUFJLE9BQTBCO0lBQ0YsUUFBNUIsR0FBSSxTQUEwQjtJQUNGLFFBQTVCLEdBQUksV0FBMEI7SUFDRixRQUE1QixHQUFJLFlBQTBCO0lBQ0YsUUFBNUIsR0FBSSxlQUEwQjtJQUNrQixRQUFoRCxHQUFJLDZDQUE4QztJQUNTLFFBQTNELEdBQUksd0RBQXlEO0lBSWhDLFFBQTdCLEdBQUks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
