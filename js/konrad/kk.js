var _k_ = {k: { f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m', F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m', r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5), R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5), g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5), G:(i)=>(i<6)&&_k_.k.F(0,i,0)||_k_.k.F(i-5,5,i-5), b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5), B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5), y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5), Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5), m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5), M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5), c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5), C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5), w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m', W:(i)=>'\x1b[48;5;'+(232+(i-1)*3+2)+'m', wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close, F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')), B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}};_k_.g7=_k_.k.F256(_k_.k.g(7));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.b7=_k_.k.F256(_k_.k.b(7));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

var args, kk

import kxk from "../kxk.js"
let sleep = kxk.sleep
let karg = kxk.karg
let watcher = kxk.watcher
let post = kxk.post
let nfs = kxk.nfs
let util = kxk.util
let slash = kxk.slash
let os = kxk.os

import tester from "../kode/tester.js"
import kode from "../kode/kode.js"

import knrd from "./knrd.js"

import child_process from "child_process"

args = karg(`kk
    files                                     **
    
    info       show build status              = false
    knrd       transpile kode and noon        = false
    build      bootstrap the compiler         = false
    watch      watch for file changes         = false
    index      write index files              = false -I
    test       run tests                      = false
    run        execute kode file              = false
    
    map        write inline source maps       = true
    
    quiet      log nothing                    = false
    debug      log debug                      = false -D
    verbose    log verbose                    = false -V
    version    log version                    = false`)

kk = (function ()
{
    function kk ()
    {}

    kk["run"] = async function ()
    {
        var files, ok

        files = args.files
        if (args.version)
        {
            await console.log(_k_.w4(await knrd.fingerprint()),_k_.g7(slash.name(slash.path(_k_.dir(),'../../'))),_k_.b7(process.cwd()))
        }
        if (args.info)
        {
            await knrd([],util.defaults(args,{dryrun:true}))
        }
        if (args.knrd)
        {
            await knrd(files,args)
        }
        if (args.build)
        {
            await child_process.exec("pnpm build",{shell:true},function (err, stdout, stderr)
            {
                console.log(stdout)
            })
        }
        if (args.test)
        {
            ok = await kk.test(files)
            if (!ok)
            {
                process.exitCode = 1
            }
        }
        if (args.index)
        {
            await knrd.index(files,args)
        }
        if (args.watch)
        {
            await kk.watch()
        }
        if (args.run)
        {
            await kode.run({files:files,run:true})
        }
        if (!_k_.empty(args.__ignored))
        {
            console.log('ignored options',args.__ignored)
        }
    }

    kk["watch"] = async function ()
    {
        console.log('👁 ',_k_.w5(kk.bundleDir()))
        await watcher.watch(kk.bundleDir())
        return post.on('file.change',async function (info)
        {
            if (slash.contains(info.path,'.stash'))
            {
                return
            }
            if (info.change === 'delete')
            {
                return
            }
            if (_k_.in(slash.ext(info.path),['kode','pug','styl','noon']))
            {
                console.log(_k_.b5('🔧'),_k_.w3(info.path))
                await knrd(info.path)
                if (await knrd.compilerMoved())
                {
                    console.log(_k_.y5('⚠ '))
                }
                return await kk.test(args.files,{silent:true})
            }
        })
    }

    kk["test"] = async function (files, opt)
    {
        var cmd, file, ok, result, test

        await knrd([],{quiet:true})
        ok = true
        if (await nfs.exists("js/test.js"))
        {
            cmd = "node --enable-source-maps js/test.js"
            if (!_k_.empty(files))
            {
                cmd += ' ' + files.join(' ')
            }
            if ((opt != null ? opt.silent : undefined))
            {
                cmd += ' silent'
            }
            opt = {shell:true,cwd:kk.bundleDir()}
            ok = await new Promise(function (resolve, reject)
            {
                return child_process.exec(cmd,opt,function (err, stdout, stderr)
                {
                    if (!_k_.empty(stdout))
                    {
                        console.log(stdout)
                    }
                    if (!_k_.empty(stderr))
                    {
                        console.log(stderr)
                    }
                    return resolve(!err)
                })
            })
        }
        else if (await nfs.isDir("js/test"))
        {
            if ((opt != null ? opt.silent : undefined))
            {
                tester.logSections = false
                tester.logModules = false
            }
            files = await nfs.list(slash.path(process.cwd(),'js','test'))
            var list = _k_.list(files)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                file = list[_a_]
                if (file.type === 'dir')
                {
                    continue
                }
                test = await import(file.path)
                result = await tester.test(test.default)
                ok = ok && ((result != null ? result : true))
            }
            tester.summarize()
        }
        return ok
    }

    kk["bundleDir"] = function ()
    {
        return process.cwd()
    }

    return kk
})()

global['kk'] = kk
export default kk.run;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2suanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29ucmFkL2trLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTyxVQUFBO0lBQU87SUFBTTtJQUFLO0lBQVE7SUFBSztJQUFJO0lBQUs7SUFBTTs7T0FDdkMsYUFBUDtPQUFjLFdBQWQ7O09BQ08sV0FBQTs7T0FDQSxvQkFBQTs7QUFFZCxPQUFPLEtBQUs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQW9CWCxNQUFEOzs7OztJQUlJLElBQUM7Ozs7UUFFRyxRQUFRLEtBQUs7WUFDVixLQUFLOztrQkFBWSxZQUFJLGFBQUssS0FBSyxlQUFlLE9BQUcsTUFBTSxLQUFLLE1BQU0sS0FBTSxVQUFJLFlBQVksT0FBRyxRQUFROztZQUNuRyxLQUFLOztrQkFBWSxRQUFRLEtBQUssU0FBUyxNQUFLLE9BQU87O1lBQ25ELEtBQUs7O2tCQUFZLEtBQUssTUFBTTs7WUFDNUIsS0FBSzs7a0JBQVksY0FBYyxLQUFLLGNBQWMsTUFBTSxnQkFBTyxLQUFJLFFBQU87O2dCQUFXLFlBQUk7OztZQUN6RixLQUFLOztZQUNKLFdBQU8sR0FBRyxLQUFLO2lCQUNSOztnQkFDSCxRQUFRLFdBQVc7OztZQUN4QixLQUFLOztrQkFBWSxLQUFLLE1BQU0sTUFBTTs7WUFDbEMsS0FBSzs7a0JBQVksR0FBRzs7WUFDcEIsS0FBSzs7a0JBQVksS0FBSyxLQUFJLE1BQU0sTUFBTSxJQUFJOzt1QkFFcEMsS0FBSzs7WUFDVixZQUFJLGtCQUFrQixLQUFLOzs7O0lBSW5DLElBQUM7O1FBRUcsWUFBSSxNQUFNLE9BQUcsR0FBRztjQUVkLFFBQVEsTUFBTSxHQUFHO2VBRW5CLEtBQUssR0FBRyw4QkFBZTs7Z0JBRWQsTUFBTSxTQUFTLEtBQUssS0FBSzs7OztnQkFDekIsS0FBSyxXQUFVOzs7O3VCQUVqQixNQUFNLElBQUksS0FBSyxPQUFVLE9BQU8sTUFBTSxPQUFPOztnQkFDNUMsWUFBSSxPQUFHLE1BQU0sT0FBRyxLQUFLO3NCQUNuQixLQUFLLEtBQUs7MEJBQ1AsS0FBSzs7b0JBQ04sWUFBSSxPQUFHOzs2QkFDVCxHQUFHLEtBQUssS0FBSyxPQUFNLE9BQU87Ozs7O0lBSXhDLElBQUMseUJBQU0sT0FBTTs7OztjQUlQLFNBQVEsTUFBTTtRQUVoQixLQUFLO2tCQUdDLElBQUksT0FBTzs7WUFFVCxNQUFNOzJCQUNnQzs7Z0JBQXRDLE9BQU8sTUFBTSxNQUFNLEtBQUs7O2lCQUNKLGNBQUEsSUFBSzs7Z0JBQXpCLE9BQU87O1lBQ1AsT0FBTSxNQUFNLEtBQUssSUFBSSxHQUFHO1lBRXhCLGVBQVcsa0JBQVMsU0FBUTs7dUJBRXhCLGNBQWMsS0FBSyxJQUFJLGNBQUssS0FBSSxRQUFPOzttQ0FFZjs7d0JBQXBCLFlBQUk7O21DQUNnQjs7d0JBQXBCLFlBQUk7OzJCQUVKLFNBQVk7Ozs7dUJBRXRCLElBQUksTUFBTTs7aUJBRUwsY0FBQSxJQUFLOztnQkFDSixPQUFPLGNBQWM7Z0JBQ3JCLE9BQU8sYUFBYzs7WUFFekIsY0FBUyxJQUFJLEtBQUssTUFBTSxLQUFLLFFBQVEsTUFBTSxLQUFLO2dDQUVwQzs7O2dCQUFSO29CQUNZLEtBQUssU0FBUTs7b0JBQXpCOztnQkFDQSxhQUFRLE9BQU8sS0FBSztnQkFDcEIsZUFBVSxPQUFPLEtBQUssS0FBSztnQkFDM0IsS0FBSyxRQUFRLGlCQUFBLFNBQVM7O1lBRTFCLE9BQU87O2VBQ2Y7OztJQUVKLElBQUM7O2VBQWMsUUFBUTs7O1dBdEYxQjs7O0FBd0ZELE9BQU8sUUFBUTtlQUVSLEdBQUcifQ==
//# sourceURL=../../kode/konrad/kk.kode
