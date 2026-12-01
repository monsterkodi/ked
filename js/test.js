var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, k: {f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m',F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m',RGB:(r,g,b)=>'[48;2;'+r.toString(16)+';'+g.toString(16)+';'+b.toString(16)+'m',r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5),R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5),g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5),G:(i)=>_k_.k.RGB(0,i*3,0),b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5),B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5),y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5),Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5),m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5),M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5),c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5),C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5),w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m',W:(i)=>'\x1b[48;5;'+(232+(i-1)*1)+'m',wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }};_k_.b7=_k_.k.F256(_k_.k.b(7));_k_.W1=_k_.k.B256(_k_.k.W(1))

var arg, args, columns, f, fail, file, files, hdr, list, m, mod, mods, moduleTimes, result, selected, setup, start, test, tests

import kxk from "./kxk.js"
let karg = kxk.karg

import nfs from "./kxk/nfs.js"
import slash from "./kxk/slash.js"
import kstr from "./kxk/kstr.js"

import tester from "./kode/tester.js"

mods = ['kxk','kode','kolor','ked','konrad']
columns = 60
args = karg(`test
    files   a module (${mods.join(' ')}), a js|kode file, or section terms  **

    brief   hide the section names              = false -B
    silent  hide the section and module names   = false -S
    plain   only failures, no colors            = false -P
    all     include the slow tests              = false -A
    time    show the time of each section       = false -T
    prof    cpu profile of top-level sections   = false`)
if (args.all)
{
    tester.all = true
}
if (args.time)
{
    tester.time = true
}
if (args.prof)
{
    tester.prof = true
}
if (args.brief || args.silent || args.plain)
{
    tester.logSections = false
}
if (args.silent || args.plain)
{
    tester.logModules = false
}
if (args.plain)
{
    tester.plain = true
}
selected = []
files = []
var list1 = _k_.list(args.files)
for (var _a_ = 0; _a_ < list1.length; _a_++)
{
    arg = list1[_a_]
    if (_k_.in(arg,mods))
    {
        selected.push(arg)
    }
    else if (slash.ext(arg) === 'js')
    {
        files.push(arg)
    }
    else if (slash.ext(arg) === 'kode')
    {
        files.push(arg.replace(/^kode\//,'js/').replace(/\.kode$/,'.js'))
    }
    else
    {
        tester.setFilter(arg)
    }
}
tests = {}
var list2 = _k_.list(mods)
for (var _b_ = 0; _b_ < list2.length; _b_++)
{
    m = list2[_b_]
    tests[m] = _k_.empty((files)) && (_k_.empty((selected)) || _k_.in(m,selected))
}
moduleTimes = []
fail = false

hdr = function (h)
{
    var text

    if (tester.plain)
    {
        return
    }
    if (args.silent)
    {
        console.log(_k_.W1(_k_.b7(' ' + kstr.crop(h,columns) + ' ')))
    }
    else
    {
        text = kstr.crop(h,columns / 2) + ' '
        console.log(_k_.W1(_k_.b7('\x1b]66;s=2;' + text + '\x07')) + '\n')
    }
}

setup = async function (mod)
{
    var harness

    if (mod === 'ked')
    {
        harness = await import(slash.path(_k_.dir(),'ked','util','harness.js'))
        return await harness.default.ked()
    }
}
var list3 = _k_.list(files)
for (var _c_ = 0; _c_ < list3.length; _c_++)
{
    f = list3[_c_]
    await setup(f.split('/')[1])
    hdr(f)
    test = await import(slash.path(_k_.dir(),'..',f))
    result = await tester.test(test.default)
    fail = fail || !((result != null ? result : true))
}
var list4 = _k_.list(mods)
for (var _d_ = 0; _d_ < list4.length; _d_++)
{
    mod = list4[_d_]
    if (tests[mod])
    {
        await setup(mod)
        start = Date.now()
        hdr(mod)
        list = await nfs.list(slash.path(_k_.dir(),mod,'test'))
        var list5 = _k_.list(list)
        for (var _e_ = 0; _e_ < list5.length; _e_++)
        {
            file = list5[_e_]
            if (file.type === 'dir')
            {
                continue
            }
            test = await import(file.path)
            result = await tester.test(test.default)
            fail = fail || !((result != null ? result : true))
        }
        moduleTimes.push({name:mod,ms:Date.now() - start})
    }
}
tester.teardown()
tester.summarize(moduleTimes)
if (fail)
{
    process.exitCode = 1
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdC5qcyIsInNvdXJjZXMiOlsiLi4va29kZS90ZXN0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxVQUFBO0lBQU87O09BQ0EsVUFBUDtPQUFXLFlBQVg7T0FBaUIsV0FBakI7O09BQ08sYUFBUDs7QUFHTixRQUFRLE1BQU0sT0FBTyxRQUFRLE1BQU07QUFFbkMsVUFBVTtBQUVWLE9BQU87d0JBRXFCLEtBQUssS0FBSzs7Ozs7Ozs7SUFVaEIsS0FBSzs7SUFBM0IsT0FBTyxNQUFPOztJQUNRLEtBQUs7O0lBQTNCLE9BQU8sT0FBTzs7SUFDUSxLQUFLOztJQUEzQixPQUFPLE9BQU87O0lBRWdCLEtBQUssU0FBUyxLQUFLLFVBQVUsS0FBSzs7SUFBaEUsT0FBTyxjQUFjOztJQUNTLEtBQUssVUFBVSxLQUFLOztJQUFsRCxPQUFPLGFBQWM7O0lBQ1MsS0FBSzs7SUFBbkMsT0FBTyxRQUFjOztBQUVyQjtBQUNBO3FCQUVXLEtBQUs7OztJQUFaO2VBRUksSUFBTzs7UUFBb0IsU0FBUyxLQUFLOzthQUN6QyxNQUFNLElBQUksU0FBUTs7UUFBUyxNQUFNLEtBQUs7O2FBQ3RDLE1BQU0sSUFBSSxTQUFROztRQUFTLE1BQU0sS0FBSyxJQUFJLFFBQVEsVUFBVyxPQUFPLFFBQVEsVUFBVzs7OztRQUM1RCxPQUFPLFVBQVU7OztBQUVwRDtxQkFBcUI7OztJQUFMO0lBQVksTUFBTSxnQkFBVyx1QkFBa0IscUJBQWEsRUFBSzs7QUFDakY7QUFFQSxPQUFPOztBQUVQLGdCQUFNOzs7O1FBQ0csT0FBTzs7OztRQUNULEtBQUs7O1FBQ0osWUFBSSxPQUFHLE9BQUcsTUFBTSxLQUFLLEtBQUssRUFBRyxXQUFXOzs7O1FBRXhDLE9BQU8sS0FBSyxLQUFLLEVBQUcsVUFBUSxLQUFLO1FBQ2pDLFlBQUksT0FBRyxPQUFHLGlCQUFpQixPQUFPLFdBQVc7Ozs7QUFFckQsd0JBQVE7Ozs7UUFFRCxRQUFPOztRQUNOLGdCQUFXLE9BQU8sTUFBTSxLQUFNLFVBQUksTUFBTSxPQUFPO3FCQUM3QyxRQUFRLFFBQVE7OztxQkFFakI7OztJQUFMO1VBRUUsTUFBTSxFQUFFLE1BQU0sS0FBSztJQUVyQixJQUFJO0lBRUosYUFBVSxPQUFPLE1BQU0sS0FBTSxVQUFJLEtBQUs7SUFDdEMsZUFBVSxPQUFPLEtBQUssS0FBSztJQUMzQixPQUFPLFdBQWEsaUJBQUEsU0FBUzs7cUJBRXRCOzs7SUFBUDtRQUVHLE1BQU07O2NBQ0gsTUFBTTtRQUNSLFFBQVEsS0FBSztRQUNiLElBQUk7UUFDSixhQUFRLElBQUksS0FBSyxNQUFNLEtBQU0sVUFBSSxJQUFJOzZCQUN6Qjs7O1lBQVI7Z0JBQ1ksS0FBSyxTQUFROztnQkFBekI7O1lBQ0EsYUFBVSxPQUFPLEtBQUs7WUFDdEIsZUFBVSxPQUFPLEtBQUssS0FBSztZQUMzQixPQUFPLFdBQWEsaUJBQUEsU0FBUzs7UUFDakMsWUFBWSxNQUFNLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUTs7O0FBRW5ELE9BQU87QUFFUCxPQUFPLFVBQVU7SUFFZDs7SUFDQyxRQUFRLFdBQVcifQ==
//# sourceURL=../kode/test.kode
