var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, k: { f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m', F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m', r:(i)=>(i<6)&&_k_.k.f(i,0,0)||_k_.k.f(5,i-5,i-5), R:(i)=>(i<6)&&_k_.k.F(i,0,0)||_k_.k.F(5,i-5,i-5), g:(i)=>(i<6)&&_k_.k.f(0,i,0)||_k_.k.f(i-5,5,i-5), G:(i)=>(i<6)&&_k_.k.F(0,i,0)||_k_.k.F(i-5,5,i-5), b:(i)=>(i<6)&&_k_.k.f(0,0,i)||_k_.k.f(i-5,i-5,5), B:(i)=>(i<6)&&_k_.k.F(0,0,i)||_k_.k.F(i-5,i-5,5), y:(i)=>(i<6)&&_k_.k.f(i,i,0)||_k_.k.f(5,5,i-5), Y:(i)=>(i<6)&&_k_.k.F(i,i,0)||_k_.k.F(5,5,i-5), m:(i)=>(i<6)&&_k_.k.f(i,0,i)||_k_.k.f(5,i-5,5), M:(i)=>(i<6)&&_k_.k.F(i,0,i)||_k_.k.F(5,i-5,5), c:(i)=>(i<6)&&_k_.k.f(0,i,i)||_k_.k.f(i-5,5,5), C:(i)=>(i<6)&&_k_.k.F(0,i,i)||_k_.k.F(i-5,5,5), w:(i)=>'\x1b[38;5;'+(232+(i-1)*3)+'m', W:(i)=>'\x1b[48;5;'+(232+(i-1)*3+2)+'m', wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close, F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')), B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g2=_k_.k.F256(_k_.k.g(2));_k_.g5=_k_.k.F256(_k_.k.g(5));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.m3=_k_.k.F256(_k_.k.m(3));_k_.m5=_k_.k.F256(_k_.k.m(5));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

var bundleDir, bundlePath, cacheFile, cachePath, compilerDir, compilerFingerprint, compilerMoved, fingerprint, fingerprintFiles, fpDirs, gatherFiles, hash, index, indexDir, indexExt, indexFile, indexFiles, indexPath, indexRemove, indexSection, indexSections, indexSplit, indexWrite, isCurrent, knrd, loadCache, loadedFingerprint, reconcile, rel, rules, saveCache, shaped, srcForFile, stale, stampSource, tgtForSrc, usable

import kode from "../kode/kode.js"

import nfs from "../kxk/nfs.js"
import slash from "../kxk/slash.js"
import noon from "../kxk/noon.js"
import kstr from "../kxk/kstr.js"

import index_kode from "../ked/index/index_kode.js"

import crypto from "crypto"

rules = {kode:{tgtExt:'js',srcDir:'kode',tgtDir:'js',compile:function (srcText, srcFile, tgtFile, opt)
{
    var k0de

    k0de = new kode({header:false,map:opt.map})
    try
    {
        return k0de.compile(srcText,srcFile,tgtFile)
    }
    catch (err)
    {
        console.log(err)
    }
}},noon:{tgtExt:'json',srcDir:'kode',tgtDir:'js',compile:function (srcText, srcFile, tgtFile, opt)
{
    return JSON.stringify(noon.parse(srcText),null,'  ')
}},ignore:['kolor/lang.noon','kode/.kkache']}

srcForFile = function (file)
{
    var srcFile

    srcFile = file
    if (slash.isRelative(srcFile))
    {
        srcFile = slash.path(process.cwd(),srcFile)
    }
    return srcFile
}

tgtForSrc = function (srcFile, rule)
{
    return slash.swapExt(srcFile.replace(bundlePath(rule.srcDir),bundlePath(rule.tgtDir)),rule.tgtExt)
}

bundlePath = function (p = '')
{
    return slash.path(bundleDir(),p)
}

bundleDir = function ()
{
    return process.cwd()
}

gatherFiles = async function ()
{
    var files, list

    list = await nfs.list(bundlePath('kode'))
    list = list.filter(function (item)
    {
        return item.type === 'file'
    })
    files = list.map(function (item)
    {
        return item.path
    })
    return files = files.filter(function (file)
    {
        var ignore

        var list1 = _k_.list(rules.ignore)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            ignore = list1[_a_]
            if (file.endsWith(ignore))
            {
                return false
            }
        }
        return true
    })
}

stampSource = (function (text, file)
{
    var b64, from, line, lines, m, map, src

    lines = text.split('\n')
    from = ''
    var list = _k_.list(lines)
    for (var _b_ = 0; _b_ < list.length; _b_++)
    {
        line = list[_b_]
        if (!line.startsWith('//# sourceURL='))
        {
            continue
        }
        src = line.slice('//# sourceURL='.length)
        if (src.startsWith('file://'))
        {
            from = slash.absolute(src.slice('file://'.length),process.cwd())
        }
        else
        {
            from = slash.absolute(src,slash.dir(file))
        }
    }
    if (from)
    {
        return from
    }
    m = /sourceMappingURL=data:application\/json;base64,([A-Za-z0-9+\/=]*)/.exec(text)
    if (!(m && !_k_.empty(m[1])))
    {
        return ''
    }
    b64 = Buffer.from(m[1],'base64')
    map = JSON.parse(b64.toString('utf8'))
    if (!(!_k_.empty(map.sources) && !_k_.empty(map.sources[0])))
    {
        return ''
    }
    return slash.absolute(map.sources[0],slash.dir(file))
}).bind(this)

reconcile = async function (dirs, opt = {})
{
    var dir, file, from, here, item, list, removed, srcDir, still, text

    srcDir = opt.srcDir
    if (!srcDir)
    {
        srcDir = bundlePath('kode')
    }
    removed = []
    var list1 = _k_.list(dirs)
    for (var _c_ = 0; _c_ < list1.length; _c_++)
    {
        dir = list1[_c_]
        here = await nfs.dirExists(dir)
        if (!here)
        {
            continue
        }
        list = await nfs.list(dir)
        var list2 = _k_.list(list)
        for (var _d_ = 0; _d_ < list2.length; _d_++)
        {
            item = list2[_d_]
            if (item.type !== 'file')
            {
                continue
            }
            file = item.path
            text = await nfs.read(file)
            from = stampSource(text,file)
            if (!from)
            {
                continue
            }
            if (!from.startsWith(srcDir + '/'))
            {
                continue
            }
            still = await nfs.isFile(from)
            if (still)
            {
                continue
            }
            await nfs.remove(file)
            removed.push(file)
            if (slash.ext(from) === 'kode')
            {
                await indexRemove(from,opt)
            }
            if (!opt.quiet)
            {
                console.log(_k_.r4('🗑 '),_k_.w3(slash.tilde(file)))
            }
        }
    }
    return removed
}
cacheFile = 'kode/.kkache'

cachePath = function ()
{
    return bundlePath(cacheFile)
}

rel = function (p)
{
    return slash.relative(p,bundleDir())
}

hash = function (text)
{
    return crypto.createHash('sha1').update(text).digest('hex')
}
fpDirs = ['kode','kxk','kolor']

compilerDir = function ()
{
    return slash.path(_k_.dir(),'..')
}

fingerprintFiles = async function (root)
{
    var d, dir, files, here, item

    root = (root != null ? root : compilerDir())
    files = []
    var list = _k_.list(fpDirs)
    for (var _e_ = 0; _e_ < list.length; _e_++)
    {
        d = list[_e_]
        dir = slash.path(root,d)
        here = await nfs.isDir(dir)
        if (!here)
        {
            continue
        }
        var list1 = _k_.list(await nfs.list(dir))
        for (var _f_ = 0; _f_ < list1.length; _f_++)
        {
            item = list1[_f_]
            if (item.type !== 'file')
            {
                continue
            }
            if (slash.ext(item.path) !== 'js')
            {
                continue
            }
            if (slash.relative(item.path,dir).startsWith('test/'))
            {
                continue
            }
            files.push(item.path)
        }
    }
    return files.sort()
}

fingerprint = async function (root)
{
    var body, f, files, joined, parts

    root = (root != null ? root : compilerDir())
    files = await fingerprintFiles(root)
    parts = []
    var list = _k_.list(files)
    for (var _10_ = 0; _10_ < list.length; _10_++)
    {
        f = list[_10_]
        body = await nfs.read(f)
        parts.push(`${slash.relative(f,root)}\0${body}`)
    }
    joined = parts.join('')
    return hash(joined)
}
loadedFingerprint = null

compilerFingerprint = function ()
{
    return loadedFingerprint = (loadedFingerprint != null ? loadedFingerprint : fingerprint())
}
compilerFingerprint()

compilerMoved = async function (root)
{
    return (await fingerprint(root)) !== (await compilerFingerprint())
}

loadCache = async function (path)
{
    var kache, text

    text = await nfs.read(path)
    if (!_k_.empty(text))
    {
        try
        {
            kache = noon.parse(text)
            if (kache instanceof Object)
            {
                return kache
            }
        }
        catch (err)
        {
            return null
        }
    }
    return null
}

shaped = function (kache)
{
    var _201_32_, _202_32_

    if (_k_.empty(kache))
    {
        return false
    }
    if (!(kache instanceof Object))
    {
        return false
    }
    if (kache instanceof Array)
    {
        return false
    }
    if (_k_.empty(kache.kode))
    {
        return false
    }
    if (_k_.empty(kache.srcmap))
    {
        return false
    }
    if (!((kache.source != null)))
    {
        return false
    }
    if (!((kache.target != null)))
    {
        return false
    }
    return true
}

usable = function (kache, fp, srcmap)
{
    return shaped(kache) && (kache.kode === fp) && (kache.srcmap === srcmap)
}

stale = async function ()
{
    var here, kache, path

    path = cachePath()
    here = await nfs.isFile(path)
    if (!here)
    {
        return false
    }
    kache = await loadCache(path)
    if (!kache)
    {
        return false
    }
    if (_k_.empty(kache.kode))
    {
        return false
    }
    return kache.kode !== (await compilerFingerprint())
}

isCurrent = async function (kache, srcFile, tgtFile, srcText)
{
    var s, t, tgtText, _225_20_, _226_20_

    if (_k_.empty(kache))
    {
        return false
    }
    s = (kache.source != null ? kache.source[rel(srcFile)] : undefined)
    t = (kache.target != null ? kache.target[rel(tgtFile)] : undefined)
    if (!((s != null) && (t != null)))
    {
        return false
    }
    if (s !== hash(srcText))
    {
        return false
    }
    tgtText = await nfs.read(tgtFile)
    return hash(tgtText) === t
}

saveCache = async function (path, kache, fp, srcmap, srcs, tgts, whole = false)
{
    var out, sorted, source, target

    if (_k_.empty(srcs))
    {
        return false
    }
    if (!whole && shaped(kache) && !(usable(kache,fp,srcmap)))
    {
        return false
    }
    if ((kache != null))
    {
        source = Object.assign({},kache.source,srcs)
        target = Object.assign({},kache.target,tgts)
    }
    else
    {
        source = srcs
        target = tgts
    }
    sorted = function (o)
    {
        var k, out

        out = {}
        var list = _k_.list(Object.keys(o).sort())
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            k = list[_11_]
            out[k] = o[k]
        }
        return out
    }
    source = sorted(source)
    target = sorted(target)
    out = {kode:fp,srcmap:srcmap,source:source,target:target}
    await nfs.write(path,noon.stringify(out,{maxalign:64}))
    return true
}

index = async function (paths, opt)
{
    var p

    if (_k_.empty(paths))
    {
        paths = [process.cwd()]
    }
    var list = _k_.list(paths)
    for (var _12_ = 0; _12_ < list.length; _12_++)
    {
        p = list[_12_]
        p = slash.absolute(p,process.cwd())
        if (await nfs.isDir(p))
        {
            await indexDir(p,opt)
        }
        else if (slash.ext(p) === 'kode')
        {
            await indexFile(p,opt)
        }
        else
        {
            console.log('not a kode file or directory',p)
        }
    }
}

indexDir = async function (dir, opt)
{
    var e, entries, f, files, section, sections

    entries = await nfs.list(dir,{recursive:false})
    files = entries.filter(function (e)
    {
        return e.type === 'file' && slash.ext(e.path) === 'kode'
    })
    var list = _k_.list(entries)
    for (var _13_ = 0; _13_ < list.length; _13_++)
    {
        e = list[_13_]
        if (e.type === 'dir' && !(_k_.in(e.file,['js','test'])))
        {
            await indexDir(e.path,opt)
        }
    }
    if (_k_.empty(files))
    {
        return
    }
    sections = []
    var list1 = _k_.list(files)
    for (var _14_ = 0; _14_ < list1.length; _14_++)
    {
        f = list1[_14_]
        section = await indexSection(f.path)
        sections.push(section)
    }
    return await indexWrite(dir,sections,opt)
}

indexFile = async function (file, opt)
{
    return await indexFiles([file],opt)
}

indexExt = function (opt)
{
    return ((opt != null ? opt.format : undefined) === 'md' ? 'md' : 'noon')
}

indexPath = function (dir, opt)
{
    return slash.path(dir,`index.${indexExt(opt)}`)
}

indexSections = async function (dir, opt)
{
    var entries, file, name, sections, text

    file = indexPath(dir,opt)
    if (!await nfs.exists(file))
    {
        return []
    }
    text = await nfs.read(file)
    if (indexExt(opt) === 'md')
    {
        return indexSplit(text)
    }
    sections = []
    for (name in noon.parse(text))
    {
        entries = noon.parse(text)[name]
        sections.push({name:name,noon:entries})
    }
    return sections
}

indexFiles = async function (files, opt)
{
    var byDir, dir, dirFiles, file, section, sections, _320_19_

    byDir = {}
    var list = _k_.list(files)
    for (var _15_ = 0; _15_ < list.length; _15_++)
    {
        file = list[_15_]
        dir = slash.dir(file)
        byDir[dir] = ((_320_19_=byDir[dir]) != null ? _320_19_ : [])
        byDir[dir].push(file)
    }
    for (dir in byDir)
    {
        dirFiles = byDir[dir]
        sections = await indexSections(dir,opt)
        var list1 = _k_.list(dirFiles)
        for (var _16_ = 0; _16_ < list1.length; _16_++)
        {
            file = list1[_16_]
            section = await indexSection(file)
            sections = sections.filter(function (s)
            {
                return s.name !== section.name
            })
            sections.push(section)
        }
        await indexWrite(dir,sections,opt)
    }
}

indexRemove = async function (file, opt)
{
    var dir, kept, name, sections

    dir = slash.dir(file)
    name = slash.name(file)
    sections = await indexSections(dir,opt)
    kept = sections.filter(function (s)
    {
        return s.name !== name
    })
    if (kept.length === sections.length)
    {
        return
    }
    if (_k_.empty(kept))
    {
        return await nfs.remove(indexPath(dir,opt))
    }
    else
    {
        return await indexWrite(dir,kept,opt)
    }
}

indexSplit = function (text)
{
    var chunk, chunks, name, sections

    sections = []
    chunks = ('\n' + text).split('\n## ')
    chunks.shift()
    var list = _k_.list(chunks)
    for (var _17_ = 0; _17_ < list.length; _17_++)
    {
        chunk = list[_17_]
        if (_k_.empty(_k_.trim(chunk)))
        {
            continue
        }
        name = chunk.split('\n')[0].split(' ')[0]
        sections.push({name:name,text:'## ' + chunk.trimEnd()})
    }
    return sections
}

indexWrite = async function (dir, sections, opt)
{
    var file, obj, old, out, s

    sections.sort(function (a, b)
    {
        return a.name.localeCompare(b.name)
    })
    if (indexExt(opt) === 'md')
    {
        out = '# ' + slash.name(dir) + '\n\n' + sections.map(function (s)
        {
            return s.text
        }).join('\n\n') + '\n'
    }
    else
    {
        obj = {}
        var list = _k_.list(sections)
        for (var _18_ = 0; _18_ < list.length; _18_++)
        {
            s = list[_18_]
            if (!_k_.empty(s.noon))
            {
                obj[s.name] = s.noon
            }
        }
        out = noon.stringify(obj,{indent:1,align:false})
    }
    file = indexPath(dir,opt)
    old = ''
    if (await nfs.exists(file))
    {
        old = await nfs.read(file)
    }
    if (old === out)
    {
        return
    }
    await nfs.write(file,out)
    if (!(opt != null ? opt.quiet : undefined))
    {
        console.log(_k_.b5('📇'),_k_.w3(slash.tilde(dir)))
    }
}

indexSection = async function (file)
{
    var byClass, clss, entries, func, funcs, head, lines, methods, name, parsed, posts, text, _382_32_, _389_37_

    text = await nfs.read(file)
    parsed = new index_kode().parse(text)
    name = slash.name(file)
    lines = [`## ${name} ${parsed.lines}`]
    byClass = {}
    var list = _k_.list(parsed.funcs)
    for (var _19_ = 0; _19_ < list.length; _19_++)
    {
        func = list[_19_]
        if (func.method && func.class)
        {
            byClass[func.class] = ((_382_32_=byClass[func.class]) != null ? _382_32_ : [])
            byClass[func.class].push(func)
        }
    }
    var list1 = _k_.list(parsed.classes)
    for (var _1a_ = 0; _1a_ < list1.length; _1a_++)
    {
        clss = list1[_1a_]
        head = `- ■${clss.name}`
        if (clss.base)
        {
            head += ` < ${clss.base}`
        }
        lines.push(`${head} :${clss.line + 1}`)
        methods = ((_389_37_=byClass[clss.name]) != null ? _389_37_ : [])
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
    entries = {}
    var list2 = _k_.list(parsed.classes)
    for (var _1b_ = 0; _1b_ < list2.length; _1b_++)
    {
        clss = list2[_1b_]
        entries[clss.line + 1] = (clss.base ? `■${clss.name} < ${clss.base}` : `■${clss.name}`)
    }
    var list3 = _k_.list(parsed.funcs)
    for (var _1c_ = 0; _1c_ < list3.length; _1c_++)
    {
        func = list3[_1c_]
        if (func.test)
        {
            continue
        }
        entries[func.line + 1] = (func.post ? `post ${func.name}` : (func.method ? `.${func.name}` : func.name))
    }
    return {name:name,text:lines.join('\n'),noon:entries}
}

knrd = async function (files = [], opt = {})
{
    var cache, compText, dir, dirs, file, fp, icon, ignore, indexing, kpath, loaded, rule, skip, srcFile, srcs, srcText, tgtFile, tgts, tgtText, transpiled, whole, _427_23_, _428_23_, _505_18_

    if (_k_.isStr(files))
    {
        if (_k_.in(slash.ext(files),['kode','noon']))
        {
            files = [files]
        }
        else
        {
            files = []
        }
    }
    if (_k_.isArr(files) && !_k_.empty(files))
    {
        if (!(_k_.in(slash.ext(files[0]),['kode','noon'])))
        {
            console.log(_k_.y5('✘ '),_k_.r5(slash.tilde(files[0])),_k_.r4('-- unknown file type!'))
            return []
        }
    }
    opt.verbose = ((_427_23_=opt.verbose) != null ? _427_23_ : opt.debug)
    opt.map = ((_428_23_=opt.map) != null ? _428_23_ : true)
    if (opt.verbose)
    {
        console.log('opt',opt)
    }
    if (opt.debug)
    {
        console.log('files',files)
    }
    whole = _k_.empty(files)
    if (whole)
    {
        files = await gatherFiles()
    }
    icon = (opt.dryrun ? _k_.w4(' ') : '🔨')
    if (!opt.quiet)
    {
        console.log(icon,_k_.w5(slash.name(bundleDir())),_k_.b5(files.length))
    }
    kpath = cachePath()
    loaded = await loadCache(kpath)
    fp = await compilerFingerprint()
    cache = usable(loaded,fp,opt.map) ? loaded : null
    if (opt.verbose && (loaded != null) && _k_.empty(cache))
    {
        console.log(_k_.w2('  '),_k_.w3('cache is for another compiler, ignoring it'))
    }
    transpiled = 0
    dirs = []
    srcs = {}
    tgts = {}
    indexing = []
    var list = _k_.list(files)
    for (var _1d_ = 0; _1d_ < list.length; _1d_++)
    {
        file = list[_1d_]
        skip = false
        var list1 = _k_.list(rules.ignore)
        for (var _1e_ = 0; _1e_ < list1.length; _1e_++)
        {
            ignore = list1[_1e_]
            if (file.endsWith(ignore))
            {
                if (opt.verbose)
                {
                    console.log(_k_.w2('✘  '),_k_.w3(slash.tilde(file)))
                }
                skip = true
                break
            }
        }
        if (skip)
        {
            continue
        }
        if (rule = rules[slash.ext(file)])
        {
            srcFile = srcForFile(file)
            tgtFile = tgtForSrc(srcFile,rule)
            dir = slash.dir(tgtFile)
            if (!(_k_.in(dir,dirs)))
            {
                dirs.push(dir)
            }
            srcText = await nfs.read(srcFile)
            srcText = kstr.stripTags(srcText)
            if (await isCurrent(cache,srcFile,tgtFile,srcText))
            {
                if (opt.verbose)
                {
                    console.log(_k_.g2('▸'),_k_.m3(slash.tilde(tgtFile)),_k_.w4('cached'))
                }
                continue
            }
            tgtText = await nfs.read(tgtFile)
            if (opt.verbose)
            {
                console.log(_k_.g2('▸'),_k_.m3(srcFile),_k_.m5(tgtFile))
            }
            compText = rule.compile(srcText,srcFile,tgtFile,opt)
            if (opt.verbose)
            {
                console.log(_k_.g2('▸'),_k_.m3(srcFile),_k_.m5(tgtFile))
            }
            if (opt.debug && opt.verbose)
            {
                console.log('tgtText',tgtFile,tgtText)
            }
            if (opt.debug && opt.verbose)
            {
                console.log('compText',compText)
            }
            if (_k_.empty(compText))
            {
                console.log(_k_.y5('✘ '),_k_.r5(slash.tilde(srcFile)),_k_.r4('failed to transpile!'))
            }
            else
            {
                if (opt.verbose)
                {
                    console.log(_k_.g2('🔧'),_k_.m3(slash.tilde(srcFile)))
                }
                if (tgtText !== compText)
                {
                    transpiled++
                    if (!opt.dryrun)
                    {
                        await nfs.write(tgtFile,compText)
                    }
                    console.log(_k_.b5('✔ '),_k_.g5(slash.tilde(tgtFile)))
                }
                if (slash.ext(srcFile) === 'kode' && !slash.contains(rel(srcFile),'test'))
                {
                    indexing.push(srcFile)
                }
                srcs[rel(srcFile)] = hash(srcText)
                tgts[rel(tgtFile)] = hash(compText)
            }
        }
    }
    if (!opt.dryrun)
    {
        await saveCache(kpath,loaded,fp,opt.map,srcs,tgts,whole)
    }
    opt.reconcile = ((_505_18_=opt.reconcile) != null ? _505_18_ : true)
    if (opt.reconcile && !opt.dryrun)
    {
        await reconcile(dirs,opt)
    }
    if (!_k_.empty(indexing) && !opt.dryrun)
    {
        await indexFiles(indexing,opt)
    }
    return transpiled
}
knrd.index = index
knrd.bundlePath = bundlePath
knrd.stampSource = stampSource
knrd.reconcile = reconcile
knrd.cachePath = cachePath
knrd.fingerprint = fingerprint
knrd.compilerFingerprint = compilerFingerprint
knrd.compilerMoved = compilerMoved
knrd.fingerprintFiles = fingerprintFiles
knrd.compilerDir = compilerDir
knrd.stale = stale
knrd.hash = hash
knrd.rel = rel
knrd.usable = usable
knrd.shaped = shaped
knrd.loadCache = loadCache
knrd.saveCache = saveCache
knrd.isCurrent = isCurrent
export default knrd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia25yZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb25yYWQva25yZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWMsV0FBUDs7T0FDTyxVQUFQO09BQVcsWUFBWDtPQUFpQixXQUFqQjtPQUFzQixXQUF0Qjs7T0FDWSxpQkFBUDs7T0FDUixhQUFBOztBQVNKLFNBRUksTUFDSSxPQUFTLEtBQ1QsT0FBUyxPQUNULE9BQVMsS0FDVCxrQkFBUyxTQUFRLFNBQVEsU0FBUTs7OztJQUM3QixXQUFXLE1BQUssT0FBTyxNQUFNLElBQUksSUFBSTs7O2VBRWpDLEtBQUssUUFBUSxRQUFRLFFBQVE7O1dBQzNCOztRQUNGLFlBQUk7O0dBQ2hCLE1BQ0ksT0FBUyxPQUNULE9BQVMsT0FDVCxPQUFTLEtBQ1Qsa0JBQVMsU0FBUSxTQUFRLFNBQVE7O1dBQU8sS0FBSyxVQUFVLEtBQUssTUFBTSxTQUFTLEtBQUs7R0FFcEYsUUFDSSxrQkFDQTs7QUFHUix1QkFBYTs7OztJQUVULFVBQVU7UUFDUCxNQUFNLFdBQVc7O1FBQ2hCLFVBQVUsTUFBTSxLQUFLLFFBQVEsTUFBTTs7V0FDdkM7OztBQUVKLHNCQUFZLFNBQVE7O1dBRWhCLE1BQU0sUUFBUSxRQUFRLFFBQVEsV0FBVyxLQUFLLFFBQVEsV0FBVyxLQUFLLFNBQVMsS0FBSzs7O0FBRXhGLHVCQUFhLElBQUU7O1dBQU0sTUFBTSxLQUFLLFlBQVk7OztBQUU1Qzs7V0FBZSxRQUFROzs7QUFFdkI7Ozs7SUFFSSxhQUFTLElBQUksS0FBSyxXQUFXO0lBQzdCLE9BQVEsS0FBSyxpQkFBUTs7ZUFBUyxLQUFLLFNBQVE7O0lBRTNDLFFBQVEsS0FBSyxjQUFLOztlQUFTLEtBQUs7O1dBQ2hDLFFBQVEsTUFBTSxpQkFBUTs7Ozs2QkFDSixNQUFNOzs7WUFBaEI7Z0JBQ1csS0FBSyxTQUFTOzt1QkFBdkI7OztlQUNOOzs7O0FBRVIseUJBQWUsTUFBTTs7OztJQUVqQixRQUFRLEtBQUssTUFBTTtJQUNuQixPQUFRO3dCQUVJOzs7UUFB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
//# sourceURL=../../kode/konrad/knrd.kode
