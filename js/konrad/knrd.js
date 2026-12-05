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

tgtForSrc = function (srcFile, rule, root)
{
    return slash.swapExt(srcFile.replace(bundlePath(rule.srcDir,root),bundlePath(rule.tgtDir,root)),rule.tgtExt)
}

bundlePath = function (p = '', root = bundleDir())
{
    return slash.path(root,p)
}

bundleDir = function ()
{
    return process.cwd()
}

gatherFiles = async function (root)
{
    var files, list

    list = await nfs.list(bundlePath('kode',root))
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
        srcDir = bundlePath('kode',opt.root)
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
    var cache, compText, dir, dirs, file, fp, icon, ignore, indexing, kpath, loaded, root, rule, skip, srcFile, srcs, srcText, tgtFile, tgts, tgtText, transpiled, whole, _449_23_, _450_23_, _451_23_, _529_18_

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
    opt.root = ((_451_23_=opt.root) != null ? _451_23_ : bundleDir())
    root = opt.root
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
        files = await gatherFiles(root)
    }
    icon = (opt.dryrun ? _k_.w4(' ') : '🔨')
    if (!opt.quiet)
    {
        console.log(icon,_k_.w5(slash.name(root)),_k_.b5(files.length))
    }
    kpath = cachePath(root)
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
            tgtFile = tgtForSrc(srcFile,rule,root)
            dir = slash.dir(tgtFile)
            if (!(_k_.in(dir,dirs)))
            {
                dirs.push(dir)
            }
            srcText = await nfs.read(srcFile)
            srcText = kstr.stripTags(srcText)
            if (await isCurrent(cache,srcFile,tgtFile,srcText,root))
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
                    if (!opt.silent)
                    {
                        console.log(_k_.b5('✔ '),_k_.g5(slash.tilde(tgtFile)))
                    }
                }
                if (slash.ext(srcFile) === 'kode' && !slash.contains(rel(srcFile,root),'test'))
                {
                    indexing.push(srcFile)
                }
                srcs[rel(srcFile,root)] = hash(srcText)
                tgts[rel(tgtFile,root)] = hash(compText)
            }
        }
    }
    if (!opt.dryrun)
    {
        await saveCache(kpath,loaded,fp,opt.map,srcs,tgts,whole)
    }
    opt.reconcile = ((_529_18_=opt.reconcile) != null ? _529_18_ : true)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia25yZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb25yYWQva25yZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWMsV0FBUDs7T0FDTyxVQUFQO09BQVcsWUFBWDtPQUFpQixXQUFqQjtPQUFzQixXQUF0QjtPQUEyQixXQUEzQjs7T0FDWSxpQkFBUDs7T0FDVyxVQUFQOztPQUNaLGFBQUE7T0FBTyxTQUFBOztBQVNYLFNBRUksTUFDSSxPQUFTLEtBQ1QsT0FBUyxPQUNULE9BQVMsS0FDVCxrQkFBUyxTQUFRLFNBQVEsU0FBUTs7OztJQUM3QixXQUFXLE1BQUssT0FBTyxNQUFNLElBQUksSUFBSTs7O2VBRWpDLEtBQUssUUFBUSxRQUFRLFFBQVE7O1dBQzNCOztRQUNGLFlBQUk7O0dBQ2hCLE1BQ0ksT0FBUyxPQUNULE9BQVMsT0FDVCxPQUFTLEtBQ1Qsa0JBQVMsU0FBUSxTQUFRLFNBQVE7O1dBQU8sS0FBSyxVQUFVLEtBQUssTUFBTSxTQUFTLEtBQUs7R0FFcEYsUUFDSSxrQkFDQSxlQUNBOztBQUdSLHVCQUFhOzs7O0lBRVQsVUFBVTtRQUNQLE1BQU0sV0FBVzs7UUFDaEIsVUFBVSxNQUFNLEtBQUssUUFBUSxNQUFNOztXQUN2Qzs7O0FBRUosc0JBQVksU0FBUSxNQUFLOztXQUVyQixNQUFNLFFBQVEsUUFBUSxRQUFRLFdBQVcsS0FBSyxPQUFRLE1BQU0sV0FBVyxLQUFLLE9BQVEsT0FBTyxLQUFLOzs7QUFFcEcsdUJBQWMsSUFBRSxJQUFJLE9BQUs7O1dBQWdCLE1BQU0sS0FBSyxLQUFLOzs7QUFFekQ7O1dBQWUsUUFBUTs7O0FBRXZCLDhCQUFjOzs7O0lBRVYsYUFBUyxJQUFJLEtBQUssV0FBVyxPQUFRO0lBQ3JDLE9BQVEsS0FBSyxpQkFBUTs7ZUFBUyxLQUFLLFNBQVE7O0lBRTNDLFFBQVEsS0FBSyxjQUFLOztlQUFTLEtBQUs7O1dBQ2hDLFFBQVEsTUFBTSxpQkFBUTs7Ozs2QkFDSixNQUFNOzs7WUFBaEI7Z0JBQ1csS0FBSyxTQUFTOzt1QkFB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
//# sourceURL=../../kode/konrad/knrd.kode
