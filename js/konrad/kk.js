var _k_ = {k: {f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m',F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m',RGB:(r,g,b)=>'[48;2;'+r.toString(16)+';'+g.toString(16)+';'+b.toString(16)+'m',r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5),R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5),g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5),G:(i)=>_k_.k.RGB(0,i*3,0),b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5),B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5),y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5),Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5),m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5),M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5),c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5),C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5),w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m',W:(i)=>'\x1b[48;5;'+(232+(i-1)*1)+'m',wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}};_k_.g7=_k_.k.F256(_k_.k.g(7));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.b7=_k_.k.F256(_k_.k.b(7));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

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
    map        write inline source maps       = true
    run        execute kode file              = false
    test       run tests                      = false
    brief      tests: hide section names      = false -B
    silent     tests: hide module names too   = false -S
    plain      tests: only failures           = false -P
    all        tests: include slow tests      = false -A
    time       tests: time of each section    = false -T
    prof       tests: cpu profile sections    = false
    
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
        var files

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
            await kk.build()
        }
        if (args.test)
        {
            await kk.test(files)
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

    kk["build"] = async function ()
    {
        var code

        code = await new Promise(function (resolve)
        {
            return child_process.exec("pnpm build",{shell:true,cwd:kk.bundleDir()},function (err, stdout, stderr)
            {
                var _61_34_

                if (!_k_.empty(stdout))
                {
                    console.log(stdout)
                }
                if (!_k_.empty(stderr))
                {
                    console.error(stderr)
                }
                return resolve(((_61_34_=(err != null ? err.code : undefined)) != null ? _61_34_ : 0))
            })
        })
        console.log(((code ? r5 : g5))(`exit ${code}`))
        return process.exitCode = code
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
            if (args.brief)
            {
                cmd += ' --brief'
            }
            if ((opt != null ? opt.silent : undefined) || args.silent)
            {
                cmd += ' --silent'
            }
            if (args.plain)
            {
                cmd += ' --plain'
            }
            if (args.all)
            {
                cmd += ' --all'
            }
            if (args.time)
            {
                cmd += ' --time'
            }
            if (args.prof)
            {
                cmd += ' --prof'
            }
            if (!_k_.empty(files))
            {
                cmd += ' ' + files.join(' ')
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
            if ((opt != null ? opt.silent : undefined) || args.silent)
            {
                tester.logSections = false
                tester.logModules = false
            }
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
        if (!ok)
        {
            process.exitCode = 1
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2suanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29ucmFkL2trLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTyxVQUFBO0lBQU87SUFBTTtJQUFLO0lBQVE7SUFBSztJQUFJO0lBQUs7SUFBTTs7T0FDdkMsYUFBUDtPQUFjLFdBQWQ7O09BQ08sV0FBQTs7T0FDQSxvQkFBQTs7QUFFZCxPQUFPLEtBQUs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBeUJYLE1BQUQ7Ozs7O0lBSUksSUFBQzs7OztRQUVHLFFBQVEsS0FBSztZQUNWLEtBQUs7O2tCQUFZLFlBQUksYUFBSyxLQUFLLGVBQWUsT0FBRyxNQUFNLEtBQUssTUFBTSxLQUFNLFVBQUksWUFBWSxPQUFHLFFBQVE7O1lBQ25HLEtBQUs7O2tCQUFZLFFBQVEsS0FBSyxTQUFTLE1BQUssT0FBTzs7WUFDbkQsS0FBSzs7a0JBQVksS0FBSyxNQUFNOztZQUM1QixLQUFLOztrQkFBWSxHQUFHOztZQUNwQixLQUFLOztrQkFBWSxHQUFHLEtBQUs7O1lBQ3pCLEtBQUs7O2tCQUFZLEtBQUssTUFBTSxNQUFNOztZQUNsQyxLQUFLOztrQkFBWSxHQUFHOztZQUNwQixLQUFLOztrQkFBWSxLQUFLLEtBQUksTUFBTSxNQUFNLElBQUk7O3VCQUVwQyxLQUFLOztZQUNWLFlBQUksa0JBQWtCLEtBQUs7Ozs7SUFJbkMsSUFBQzs7OztRQUVHLGlCQUFhLGtCQUFTOzttQkFFbEIsY0FBYyxLQUFLLGNBQWEsTUFBTSxLQUFLLElBQUksR0FBRyx1QkFBYSxLQUFJLFFBQU87Ozs7K0JBRWxEOztvQkFBcEIsWUFBSTs7K0JBQ2tCOztvQkFBdEIsY0FBTTs7dUJBQ04sbUJBQVEsY0FBQSxJQUFLLHVDQUFPOzs7UUFFNUIsY0FBSyxPQUFPLEtBQUssYUFBWTtlQUM3QixRQUFRLFdBQVc7OztJQUl2QixJQUFDOztRQUVHLFlBQUksTUFBTSxPQUFHLEdBQUc7Y0FFZCxRQUFRLE1BQU0sR0FBRztlQUVuQixLQUFLLEdBQUcsOEJBQWU7O2dCQUVkLE1BQU0sU0FBUyxLQUFLLEtBQUs7Ozs7Z0JBQ3pCLEtBQUssV0FBVTs7Ozt1QkFFakIsTUFBTSxJQUFJLEtBQUssT0FBVSxPQUFPLE1BQU0sT0FBTzs7Z0JBQzVDLFlBQUksT0FBRyxNQUFNLE9BQUcsS0FBSztzQkFDbkIsS0FBSyxLQUFLOzBCQUNQLEtBQUs7O29CQUNOLFlBQUksT0FBRzs7NkJBQ1QsR0FBRyxLQUFLLEtBQUssT0FBTSxPQUFPOzs7OztJQUl4QyxJQUFDLHlCQUFNLE9BQU07Ozs7Y0FJUCxTQUFRLE1BQU07UUFFaEIsS0FBSztrQkFHQyxJQUFJLE9BQU87O1lBRVQsTUFBTTtnQkFDZ0IsS0FBSzs7Z0JBQTNCLE9BQU87O2lCQUNlLGNBQUEsSUFBSyx1QkFBVSxLQUFLOztnQkFBMUMsT0FBTzs7Z0JBQ2UsS0FBSzs7Z0JBQTNCLE9BQU87O2dCQUNlLEtBQUs7O2dCQUEzQixPQUFPOztnQkFDZSxLQUFLOztnQkFBM0IsT0FBTzs7Z0JBQ2UsS0FBSzs7Z0JBQTNCLE9BQU87OzJCQUMrQjs7Z0JBQXRDLE9BQU8sTUFBTSxNQUFNLEtBQUs7O1lBQ3hCLE9BQU0sTUFBTSxLQUFLLElBQUksR0FBRztZQUV4QixlQUFXLGtCQUFTLFNBQVE7O3VCQUV4QixjQUFjLEtBQUssSUFBSSxjQUFLLEtBQUksUUFBTzs7bUNBRWY7O3dCQUFwQixZQUFJOzttQ0FDZ0I7O3dCQUFwQixZQUFJOzsyQkFFSixTQUFZOzs7O3VCQUV0QixJQUFJLE1BQU07O2lCQUVMLGNBQUEsSUFBSyx1QkFBVSxLQUFLOztnQkFDbkIsT0FBTyxjQUFjO2dCQUNyQixPQUFPLGFBQWM7O2dCQUNILEtBQUs7O2dCQUEzQixPQUFPLE1BQU87O2dCQUNRLEtBQUs7O2dCQUEzQixPQUFPLE9BQU87O2dCQUNRLEtBQUs7O2dCQUEzQixPQUFPLE9BQU87O1lBRWQsY0FBUyxJQUFJLEtBQUssTUFBTSxLQUFLLFFBQVEsTUFBTSxLQUFLO2dDQUVwQzs7O2dCQUFSO29CQUNZLEtBQUssU0FBUTs7b0JBQXpCOztnQkFDQSxhQUFRLE9BQU8sS0FBSztnQkFDcEIsZUFBVSxPQUFPLEtBQUssS0FBSztnQkFDM0IsS0FBSyxRQUFRLGlCQUFBLFNBQVM7O1lBRTFCLE9BQU87O2FBRWE7O1lBQTVCLFFBQVEsV0FBVzs7ZUFDbkI7OztJQUVKLElBQUM7O2VBQWMsUUFBUTs7O1dBNUcxQjs7O0FBOEdELE9BQU8sUUFBUTtlQUVSLEdBQUcifQ==
//# sourceURL=../../kode/konrad/kk.kode
