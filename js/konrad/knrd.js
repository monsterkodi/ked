var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g2=_k_.k.F256(_k_.k.g(2));_k_.g5=_k_.k.F256(_k_.k.g(5));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.m3=_k_.k.F256(_k_.k.m(3));_k_.m5=_k_.k.F256(_k_.k.m(5));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

var bundleDir, bundlePath, cacheFile, cachePath, compilerDir, compilerFingerprint, compilerMoved, fingerprint, fingerprintFiles, fixtureCopied, fpDirs, gatherFiles, hash, index, indexDir, indexFile, indexFiles, indexPath, indexRemove, indexSection, indexSections, indexWrite, isCurrent, knrd, loadCache, loadedFingerprint, reconcile, rel, rules, saveCache, setupTestFixture, shaped, srcForFile, stale, stampSource, tgtForSrc, usable

import kode from "../kode/kode.js"

import nfs from "../kxk/nfs.js"
import slash from "../kxk/slash.js"
import noon from "../kxk/noon.js"
import kstr from "../kxk/kstr.js"
import util from "../kxk/util.js"

import index_kode from "../ked/index/index_kode.js"

import sue from "../ked/edit/tool/sue.js"

import crypto from "crypto"
import fs from "fs"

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
}},ignore:['kolor/lang.noon','kode/.kkache','/index.noon']}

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

cachePath = function (root = bundleDir())
{
    return slash.path(root,cacheFile)
}

rel = function (p, root = bundleDir())
{
    return slash.relative(p,root)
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

stale = async function (root)
{
    var here, kache, path

    path = cachePath(root)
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

isCurrent = async function (kache, srcFile, tgtFile, srcText, root)
{
    var s, t, tgtText

    if (_k_.empty(kache))
    {
        return false
    }
    s = (kache.source != null ? kache.source[rel(srcFile,root)] : undefined)
    t = (kache.target != null ? kache.target[rel(tgtFile,root)] : undefined)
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

indexPath = function (dir)
{
    return slash.path(dir,'index.noon')
}

indexSections = async function (dir)
{
    var entries, file, name, sections, text

    file = indexPath(dir)
    if (!await nfs.exists(file))
    {
        return []
    }
    text = await nfs.read(file)
    sections = []
    for (name in noon.parse(sue.desue(text).text))
    {
        entries = noon.parse(sue.desue(text).text)[name]
        sections.push({name:name,entries:entries})
    }
    return sections
}

indexFiles = async function (files, opt)
{
    var byDir, dir, dirFiles, file, section, sections, _318_19_

    byDir = {}
    var list = _k_.list(files)
    for (var _15_ = 0; _15_ < list.length; _15_++)
    {
        file = list[_15_]
        dir = slash.dir(file)
        byDir[dir] = ((_318_19_=byDir[dir]) != null ? _318_19_ : [])
        byDir[dir].push(file)
    }
    for (dir in byDir)
    {
        dirFiles = byDir[dir]
        sections = await indexSections(dir)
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
    sections = await indexSections(dir)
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
        return await nfs.remove(indexPath(dir))
    }
    else
    {
        return await indexWrite(dir,kept,opt)
    }
}

indexWrite = async function (dir, sections, opt)
{
    var file, obj, old, out, s

    sections.sort(function (a, b)
    {
        return a.name.localeCompare(b.name)
    })
    obj = {}
    var list = _k_.list(sections)
    for (var _17_ = 0; _17_ < list.length; _17_++)
    {
        s = list[_17_]
        if (!_k_.empty(s.entries))
        {
            obj[s.name] = s.entries
        }
    }
    out = noon.stringify(obj,{indent:1,align:false})
    out = sue.ensue(out,[{x:0,y:0,value:[sue.WRAP,-1,out.split('\n').length]}])
    file = indexPath(dir)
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
    var args, clss, entries, func, gap, group, groups, item, items, kind, kinds, label, m, mixin, name, ordered, parsed, shape, site, text, ti, tl, _391_30_

    text = await nfs.read(file)
    parsed = new index_kode().parse(text)
    name = slash.name(file)
    entries = {}
    kinds = {}
    var list = _k_.list(parsed.classes)
    for (var _18_ = 0; _18_ < list.length; _18_++)
    {
        clss = list[_18_]
        entries[clss.line + 1] = (clss.base ? `■${clss.name}□${clss.base}` : `■${clss.name}`)
        kinds[clss.line + 1] = 'class'
    }
    var list1 = _k_.list(parsed.funcs)
    for (var _19_ = 0; _19_ < list1.length; _19_++)
    {
        func = list1[_19_]
        if (func.test)
        {
            continue
        }
        label = (func.async ? '◯' + func.name : func.name)
        if (!_k_.empty(func.args))
        {
            label += ' ' + func.args.join(' ')
        }
        entries[func.line + 1] = (func.post ? `post ${func.name}` : label)
        kinds[func.line + 1] = (func.class ? 'method' : 'func')
    }
    var list2 = _k_.list(parsed.mixins)
    for (var _1a_ = 0; _1a_ < list2.length; _1a_++)
    {
        mixin = list2[_1a_]
        var list3 = _k_.list(parsed.classes)
        for (var _1b_ = 0; _1b_ < list3.length; _1b_++)
        {
            clss = list3[_1b_]
            if (clss.name === mixin.target)
            {
                entries[clss.line + 1] += ' ⊕ ' + mixin.mods.join(' ')
            }
        }
    }
    var list4 = _k_.list(text.split('\n'))
    for (ti = 0; ti < list4.length; ti++)
    {
        tl = list4[ti]
        m = /^\s*([❖☎])\s+(\S+)\s*([^#]*)/.exec(tl)
        if (!m)
        {
            continue
        }
        shape = m[3].trim()
        gap = (m[1] === '❖' ? '' : ' ')
        entries[ti + 1] = `${m[1]}${gap}${m[2]}${(!_k_.empty((shape)) ? ' ' + shape : '')}`
        kinds[ti + 1] = 'type'
    }
    items = Object.keys(entries).map(Number).map(function (line)
    {
        return {line:line,kind:kinds[line],text:entries[line]}
    })
    var list5 = _k_.list(parsed.posts)
    for (var _1d_ = 0; _1d_ < list5.length; _1d_++)
    {
        site = list5[_1d_]
        if (site.kind === 'emit')
        {
            args = (((_391_30_=site.args) != null ? _391_30_ : [])).map(function (a)
            {
                return (/^@?[A-Za-z_]\w*(\.[A-Za-z_]\w*)*$/.test(a) ? a : '…')
            })
            text = `✉ ${site.name}${(!_k_.empty((args)) ? ' ' + args.join(' ') : '')}`
        }
        else
        {
            text = `⊞ ${site.name}${(site.handler ? ' ' + site.handler.replace(/^@/,'') : '')}`
        }
        items.push({line:site.line + 1,kind:'post',text:text})
    }
    items.sort(function (a, b)
    {
        return a.line - b.line
    })
    groups = []
    group = null
    var list6 = _k_.list(items)
    for (var _1e_ = 0; _1e_ < list6.length; _1e_++)
    {
        item = list6[_1e_]
        kind = item.kind
        if (kind === 'class' || !group || (kind === 'func' && group.kind !== 'func') || (kind === 'type' && group.kind === 'func'))
        {
            group = {kind:kind,items:[]}
            groups.push(group)
        }
        group.items.push(item)
    }
    ordered = function (g)
    {
        var emits, head, i, rest

        if (g.kind !== 'class')
        {
            return g.items
        }
        head = []
        emits = []
        rest = []
        var list7 = _k_.list(g.items)
        for (i = 0; i < list7.length; i++)
        {
            item = list7[i]
            if (i === 0 || (head.length === i && item.kind === 'type'))
            {
                head.push(item)
            }
            else if (item.kind === 'post' && item.text.startsWith('✉'))
            {
                emits.push(item)
            }
            else
            {
                rest.push(item)
            }
        }
        return head.concat(emits,rest)
    }
    return {name:name,entries:groups.map(function (g)
    {
        return ordered(g).map(function (i)
        {
            return `${i.line} ${i.text}`
        }).join(' ')
    })}
}
fixtureCopied = false

setupTestFixture = function ()
{
    if (fixtureCopied)
    {
        return
    }
    fixtureCopied = true
    return fs.cpSync(slash.path(_k_.dir(),'../../kode/konrad/test/files'),util.testPath('files'),{recursive:true})
}

knrd = async function (files = [], opt = {})
{
    var cache, compText, dir, dirs, file, fp, icon, ignore, indexing, kpath, loaded, rule, skip, srcFile, srcs, srcText, tgtFile, tgts, tgtText, transpiled, whole, _449_23_, _450_23_, _527_18_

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
    opt.verbose = ((_449_23_=opt.verbose) != null ? _449_23_ : opt.debug)
    opt.map = ((_450_23_=opt.map) != null ? _450_23_ : true)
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
    for (var _20_ = 0; _20_ < list.length; _20_++)
    {
        file = list[_20_]
        skip = false
        var list1 = _k_.list(rules.ignore)
        for (var _21_ = 0; _21_ < list1.length; _21_++)
        {
            ignore = list1[_21_]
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
    opt.reconcile = ((_527_18_=opt.reconcile) != null ? _527_18_ : true)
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
knrd.setupTestFixture = setupTestFixture
export default knrd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia25yZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb25yYWQva25yZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWMsV0FBUDs7T0FDTyxVQUFQO09BQVcsWUFBWDtPQUFpQixXQUFqQjtPQUFzQixXQUF0QjtPQUEyQixXQUEzQjs7T0FDWSxpQkFBUDs7T0FDVyxVQUFQOztPQUNaLGFBQUE7T0FBTyxTQUFBOztBQVNYLFNBRUksTUFDSSxPQUFTLEtBQ1QsT0FBUyxPQUNULE9BQVMsS0FDVCxrQkFBUyxTQUFRLFNBQVEsU0FBUTs7OztJQUM3QixXQUFXLE1BQUssT0FBTyxNQUFNLElBQUksSUFBSTs7O2VBRWpDLEtBQUssUUFBUSxRQUFRLFFBQVE7O1dBQzNCOztRQUNGLFlBQUk7O0dBQ2hCLE1BQ0ksT0FBUyxPQUNULE9BQVMsT0FDVCxPQUFTLEtBQ1Qsa0JBQVMsU0FBUSxTQUFRLFNBQVE7O1dBQU8sS0FBSyxVQUFVLEtBQUssTUFBTSxTQUFTLEtBQUs7R0FFcEYsUUFDSSxrQkFDQSxlQUNBOztBQUdSLHVCQUFhOzs7O0lBRVQsVUFBVTtRQUNQLE1BQU0sV0FBVzs7UUFDaEIsVUFBVSxNQUFNLEtBQUssUUFBUSxNQUFNOztXQUN2Qzs7O0FBRUosc0JBQVksU0FBUTs7V0FFaEIsTUFBTSxRQUFRLFFBQVEsUUFBUSxXQUFXLEtBQUssUUFBUSxXQUFXLEtBQUssU0FBUyxLQUFLOzs7QUFFeEYsdUJBQWEsSUFBRTs7V0FBTSxNQUFNLEtBQUssWUFBWTs7O0FBRTVDOztXQUFlLFFBQVE7OztBQUV2Qjs7OztJQUVJLGFBQVMsSUFBSSxLQUFLLFdBQVc7SUFDN0IsT0FBUSxLQUFLLGlCQUFROztlQUFTLEtBQUssU0FBUTs7SUFFM0MsUUFBUSxLQUFLLGNBQUs7O2VBQVMsS0FBSzs7V0FDaEMsUUFBUSxNQUFNLGlCQUFROzs7OzZCQUNKLE1BQU07OztZQUFoQjtnQkFDVyxLQUFLLFNBQVM7O3VCQUF2Qjs7O2VBQ047Ozs7QUFFUix5QkFBZSxNQUFNOzs7O0lBRWpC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
//# sourceURL=../../kode/konrad/knrd.kode
