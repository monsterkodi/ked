var _k_ = {k: { f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m', F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m', r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5), R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5), g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5), G:(i)=>(i<6)&&_k_.k.F(0,i,0)||_k_.k.F(i-5,5,i-5), b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5), B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5), y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5), Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5), m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5), M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5), c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5), C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5), w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m', W:(i)=>'\x1b[48;5;'+(232+(i-1)*3+2)+'m', wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close, F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')), B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.g7=_k_.k.F256(_k_.k.g(7));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.b7=_k_.k.F256(_k_.k.b(7));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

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

import index_kode from "../ked/index/index_kode.js"

import child_process from "child_process"

args = karg(`kk
    files                                     **
    
    info       show build status              = false
    knrd       transpile kode and noon        = false
    build      bootstrap the compiler         = false
    watch      watch for file changes         = false
    index      write index.md files           = false -I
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
            await kk.index(files)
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

    kk["index"] = async function (paths, opt)
    {
        var p

        if (_k_.empty(paths))
        {
            paths = [process.cwd()]
        }
        var list = _k_.list(paths)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            p = slash.absolute(p)
            if (await nfs.isDir(p))
            {
                await kk.indexDir(p)
            }
            else if (slash.ext(p) === 'kode')
            {
                await kk.indexFile(p)
            }
            else
            {
                console.log('not a kode file or directory',p)
            }
        }
    }

    kk["indexDir"] = async function (dir)
    {
        var e, entries, f, files, section, sections

        entries = await nfs.list(dir,{recursive:false})
        files = entries.filter(function (e)
        {
            return e.type === 'file' && slash.ext(e.path) === 'kode'
        })
        var list = _k_.list(entries)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            if (e.type === 'dir' && e.file !== 'js')
            {
                await kk.indexDir(e.path)
            }
        }
        if (_k_.empty(files))
        {
            return
        }
        sections = []
        var list1 = _k_.list(files)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            f = list1[_b_]
            section = await kk.indexSection(f.path)
            sections.push(section)
        }
        return await kk.indexWrite(dir,sections)
    }

    kk["indexFile"] = async function (file)
    {
        var dir, section, sections, text

        section = await kk.indexSection(file)
        dir = slash.dir(file)
        sections = []
        if (await nfs.exists(slash.path(dir,'index.md')))
        {
            text = await nfs.read(slash.path(dir,'index.md'))
            sections = kk.indexSplit(text)
        }
        sections = sections.filter(function (s)
        {
            return s.name !== section.name
        })
        sections.push(section)
        return await kk.indexWrite(dir,sections)
    }

    kk["indexSplit"] = function (text)
    {
        var chunk, chunks, name, sections

        sections = []
        chunks = ('\n' + text).split('\n## ')
        chunks.shift()
        var list = _k_.list(chunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            chunk = list[_a_]
            if (_k_.empty(_k_.trim(chunk)))
            {
                continue
            }
            name = chunk.split('\n')[0].split(' ')[0]
            sections.push({name:name,text:'## ' + chunk.trimEnd()})
        }
        return sections
    }

    kk["indexWrite"] = async function (dir, sections)
    {
        var out

        sections.sort(function (a, b)
        {
            return a.name.localeCompare(b.name)
        })
        out = '# index\n\n' + sections.map(function (s)
        {
            return s.text
        }).join('\n\n') + '\n'
        await nfs.write(slash.path(dir,'index.md'),out)
        console.log(_k_.b5('📇'),_k_.w3(slash.path(dir,'index.md')))
    }

    kk["indexSection"] = async function (file)
    {
        var byClass, clss, func, funcs, head, lines, methods, name, parsed, posts, text, _190_36_, _197_41_

        text = await nfs.read(file)
        parsed = new index_kode().parse(text)
        name = slash.file(file)
        lines = [`## ${name} (${parsed.lines})`]
        byClass = {}
        var list = _k_.list(parsed.funcs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            func = list[_a_]
            if (func.method && func.class)
            {
                byClass[func.class] = ((_190_36_=byClass[func.class]) != null ? _190_36_ : [])
                byClass[func.class].push(func)
            }
        }
        var list1 = _k_.list(parsed.classes)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            clss = list1[_b_]
            head = `- ■${clss.name}`
            if (clss.base)
            {
                head += ` < ${clss.base}`
            }
            lines.push(`${head} :${clss.line + 1}`)
            methods = ((_197_41_=byClass[clss.name]) != null ? _197_41_ : [])
            methods.sort(function (a, b)
            {
                return a.line - b.line
            })
            if (!_k_.empty(methods))
            {
                lines.push('  ' + methods.map(function (m)
                {
                    return `${m.name}:${m.line + 1}`
                }).join(' '))
            }
        }
        funcs = parsed.funcs.filter(function (f)
        {
            return !f.method && !f.test && !f.post
        })
        funcs.sort(function (a, b)
        {
            return a.line - b.line
        })
        if (!_k_.empty(funcs))
        {
            lines.push('- funcs ' + funcs.map(function (f)
            {
                return `${f.name}:${f.line + 1}`
            }).join(' '))
        }
        posts = parsed.funcs.filter(function (f)
        {
            return f.post
        })
        if (!_k_.empty(posts))
        {
            lines.push('- post ' + posts.map(function (f)
            {
                return `${f.name}:${f.line + 1}`
            }).join(' '))
        }
        return {name:name,text:lines.join('\n')}
    }

    kk["bundleDir"] = function ()
    {
        return process.cwd()
    }

    return kk
})()

global['kk'] = kk
export default kk.run;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2suanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29ucmFkL2trLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTyxVQUFBO0lBQU87SUFBTTtJQUFLO0lBQVE7SUFBSztJQUFJO0lBQUs7SUFBTTs7T0FDdkMsYUFBUDtPQUFjLFdBQWQ7O09BQ08sV0FBQTs7T0FDSyxpQkFBUDs7T0FDRSxvQkFBQTs7QUFFZCxPQUFPLEtBQUs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQW9CWCxNQUFEOzs7OztJQUlJLElBQUM7Ozs7UUFFRyxRQUFRLEtBQUs7WUFDVixLQUFLOztrQkFBWSxZQUFJLGFBQUssS0FBSyxlQUFlLE9BQUcsTUFBTSxLQUFLLE1BQU0sS0FBTSxVQUFJLFlBQVksT0FBRyxRQUFROztZQUNuRyxLQUFLOztrQkFBWSxRQUFRLEtBQUssU0FBUyxNQUFLLE9BQU87O1lBQ25ELEtBQUs7O2tCQUFZLEtBQUssTUFBTTs7WUFDNUIsS0FBSzs7a0JBQVksY0FBYyxLQUFLLGNBQWMsTUFBTSxnQkFBTyxLQUFJLFFBQU87O2dCQUFXLFlBQUk7OztZQUN6RixLQUFLOztZQUNKLFdBQU8sR0FBRyxLQUFLO2lCQUNSOztnQkFDSCxRQUFRLFdBQVc7OztZQUN4QixLQUFLOztrQkFBWSxHQUFHLE1BQU07O1lBQzFCLEtBQUs7O2tCQUFZLEdBQUc7O1lBQ3BCLEtBQUs7O2tCQUFZLEtBQUssS0FBSSxNQUFNLE1BQU0sSUFBSTs7dUJBRXBDLEtBQUs7O1lBQ1YsWUFBSSxrQkFBa0IsS0FBSzs7OztJQUluQyxJQUFDOztRQUVHLFlBQUksTUFBTSxPQUFHLEdBQUc7Y0FFZCxRQUFRLE1BQU0sR0FBRztlQUVuQixLQUFLLEdBQUcsOEJBQWU7O2dCQUVkLE1BQU0sU0FBUyxLQUFLLEtBQUs7Ozs7Z0JBQ3pCLEtBQUssV0FBVTs7Ozt1QkFFakIsTUFBTSxJQUFJLEtBQUssT0FBVSxPQUFPLE1BQU0sT0FBTzs7Z0JBQzVDLFlBQUksT0FBRyxNQUFNLE9BQUcsS0FBSztzQkFDbkIsS0FBSyxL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
//# sourceURL=../../kode/konrad/kk.kode
