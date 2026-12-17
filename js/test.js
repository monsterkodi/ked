var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }};_k_.G1=_k_.k.B256(_k_.k.G(1));_k_.B1=_k_.k.B256(_k_.k.B(1));_k_.b7=_k_.k.F256(_k_.k.b(7))

var arg, args, columns, f, fail, file, files, list, m, mod, mods, moduleTimes, result, selected, start, test, tests

import kxk from "./kxk.js"
let karg = kxk.karg

import nfs from "./kxk/nfs.js"
import slash from "./kxk/slash.js"
import kstr from "./kxk/kstr.js"

import tester from "./kode/tester.js"

import knrd from "./konrad/knrd.js"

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

function hdr (h)
{
    var text

    if (tester.plain)
    {
        return
    }
    if (args.silent)
    {
        console.log(_k_.B1(_k_.b7(' ' + kstr.crop(h,columns) + ' ')))
    }
    else
    {
        text = kstr.crop(h,columns / 2) + ' '
        console.log(_k_.G1(_k_.b7('\x1b]66;s=2;' + text + '\x07')) + '\n')
    }
}

async function setup (mod)
{
    var harness

    if (mod === 'ked')
    {
        harness = await import(slash.path(_k_.dir(),'ked','util','harness.js'))
        await harness.default.ked()
    }
    if (mod === 'konrad')
    {
        return await knrd.setupTestFixture()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdC5qcyIsInNvdXJjZXMiOlsiLi4va29kZS90ZXN0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxVQUFBO0lBQVM7O09BQ0EsVUFBVDtPQUFhLFlBQWI7T0FBbUIsV0FBbkI7O09BQ1MsYUFBVDs7T0FDUyxXQUFUOztBQUdOLFFBQVEsTUFBTSxPQUFPLFFBQVEsTUFBTTtBQUVuQyxVQUFVO0FBRVYsT0FBTzt3QkFFcUIsS0FBSyxLQUFLOzs7Ozs7OztJQVVoQixLQUFLOztJQUEzQixPQUFPLE1BQU87O0lBQ1EsS0FBSzs7SUFBM0IsT0FBTyxPQUFPOztJQUNRLEtBQUs7O0lBQTNCLE9BQU8sT0FBTzs7SUFFZ0IsS0FBSyxTQUFTLEtBQUssVUFBVSxLQUFLOztJQUFoRSxPQUFPLGNBQWM7O0lBQ1MsS0FBSyxVQUFVLEtBQUs7O0lBQWxELE9BQU8sYUFBYzs7SUFDUyxLQUFLOztJQUFuQyxPQUFPLFFBQWM7O0FBRXJCO0FBQ0E7cUJBRVcsS0FBSzs7O0lBQVo7ZUFFSSxJQUFPOztRQUFvQixTQUFTLEtBQUs7O2FBQ3pDLE1BQU0sSUFBSSxTQUFROztRQUFTLE1BQU0sS0FBSzs7YUFDdEMsTUFBTSxJQUFJLFNBQVE7O1FBQVMsTUFBTSxLQUFLLElBQUksUUFBUSxVQUFXLE9BQU8sUUFBUSxVQUFXOzs7O1FBQzVELE9BQU8sVUFBVTs7O0FBRXBEO3FCQUFxQjs7O0lBQUw7SUFBWSxNQUFNLGdCQUFXLHVCQUFrQixxQkFBYSxFQUFLOztBQUNqRjtBQUVBLE9BQU87O1NBRVAsS0FBTTs7OztRQUNHLE9BQU87Ozs7UUFDVCxLQUFLOztRQUNKLFlBQUksT0FBRyxPQUFHLE1BQU0sS0FBSyxLQUFLLEVBQUcsV0FBVzs7OztRQUV4QyxPQUFPLEtBQUssS0FBSyxFQUFHLFVBQVEsS0FBSztRQUNqQyxZQUFJLE9BQUcsT0FBRyxpQkFBaUIsT0FBTyxXQUFXOzs7O2VBRXJELE9BQVE7Ozs7UUFFRCxRQUFPOztRQUNOLGdCQUFXLE9BQU8sTUFBTSxLQUFNLFVBQUksTUFBTSxPQUFPO2NBQzdDLFFBQVEsUUFBUTs7UUFDbkIsUUFBTzs7cUJBQ0osS0FBSzs7O3FCQUVOOzs7SUFBTDtVQUVFLE1BQU0sRUFBRSxNQUFNLEtBQUs7SUFFckIsSUFBSTtJQUVKLGFBQVUsT0FBTyxNQUFNLEtBQU0sVUFBSSxLQUFLO0lBQ3RDLGVBQVUsT0FBTyxLQUFLLEtBQUs7SUFDM0IsT0FBTyxXQUFhLGlCQUFBLFNBQVM7O3FCQUV0Qjs7O0lBQVA7UUFFRyxNQUFNOztjQUNILE1BQU07UUFDUixRQUFRLEtBQUs7UUFDYixJQUFJO1FBQ0osYUFBUSxJQUFJLEtBQUssTUFBTSxLQUFNLFVBQUksSUFBSTs2QkFDekI7OztZQUFSO2dCQUNZLEtBQUssU0FBUTs7Z0JBQXpCOztZQUNBLGFBQVUsT0FBTyxLQUFLO1lBQ3RCLGVBQVUsT0FBTyxLQUFLLEtBQUs7WUFDM0IsT0FBTyxXQUFhLGlCQUFBLFNBQVM7O1FBQ2pDLFlBQVksTUFBTSxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVE7OztBQUVuRCxPQUFPO0FBRVAsT0FBTyxVQUFVO0lBRWQ7O0lBQ0MsUUFBUSxXQUFXIn0=
