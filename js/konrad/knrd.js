var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g2=_k_.k.F256(_k_.k.g(2));_k_.g5=_k_.k.F256(_k_.k.g(5));_k_.b5=_k_.k.F256(_k_.k.b(5));_k_.m3=_k_.k.F256(_k_.k.m(3));_k_.m5=_k_.k.F256(_k_.k.m(5));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4));_k_.w5=_k_.k.F256(_k_.k.w(5))

var bundleDir, bundlePath, cacheFile, cachePath, compilerDir, compilerFingerprint, compilerMoved, fingerprint, fingerprintFiles, fixtureCopied, fpDirs, gatherFiles, hash, ignored, index, indexDir, indexFile, indexFiles, indexPath, indexRemove, indexSection, indexSections, indexWrite, isCurrent, knrd, loadCache, loadedFingerprint, reconcile, rel, rules, saveCache, setupTestFixture, shaped, srcForFile, stale, stampSource, tgtForSrc, usable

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
}},ignore:['kolor/lang.noon','kode/.kkache','/index.noon','/test/files/']}

ignored = function (file)
{
    var ignore

    var list = _k_.list(rules.ignore)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        ignore = list[_a_]
        if (file.endsWith(ignore) || (ignore.endsWith('/') && file.includes(ignore)))
        {
            return true
        }
    }
    return false
}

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
    return files.filter(function (file)
    {
        return !ignored(file)
    })
}

stampSource = (function (text, file, root)
{
    var b64, from, line, lines, m, map, src

    root = (root != null ? root : bundleDir())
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
            from = slash.absolute(src.slice('file://'.length),root)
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
            from = stampSource(text,file,opt.root)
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

saveCache = async function (path, kache, fp, srcmap, srcs, tgts, whole = false, known = null)
{
    var k, map, out, pruned, sorted, source, target, v

    pruned = false
    if (whole && (known != null) && usable(kache,fp,srcmap))
    {
        var list = [kache.source,kache.target]
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            map = list[_11_]
            for (k in map)
            {
                v = map[k]
                if (!known.has(k))
                {
                    delete map[k]
                    pruned = true
                }
            }
        }
    }
    if (_k_.empty((srcs)) && !pruned)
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
        var out

        out = {}
        var list1 = _k_.list(Object.keys(o).sort())
        for (var _12_ = 0; _12_ < list1.length; _12_++)
        {
            k = list1[_12_]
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
    for (var _13_ = 0; _13_ < list.length; _13_++)
    {
        p = list[_13_]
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
    for (var _14_ = 0; _14_ < list.length; _14_++)
    {
        e = list[_14_]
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
    for (var _15_ = 0; _15_ < list1.length; _15_++)
    {
        f = list1[_15_]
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
    var byDir, dir, dirFiles, file, section, sections, _332_19_

    byDir = {}
    var list = _k_.list(files)
    for (var _16_ = 0; _16_ < list.length; _16_++)
    {
        file = list[_16_]
        dir = slash.dir(file)
        byDir[dir] = ((_332_19_=byDir[dir]) != null ? _332_19_ : [])
        byDir[dir].push(file)
    }
    for (dir in byDir)
    {
        dirFiles = byDir[dir]
        sections = await indexSections(dir)
        var list1 = _k_.list(dirFiles)
        for (var _17_ = 0; _17_ < list1.length; _17_++)
        {
            file = list1[_17_]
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
    for (var _18_ = 0; _18_ < list.length; _18_++)
    {
        s = list[_18_]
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
    var args, clss, entries, func, gap, group, groups, item, items, kind, kinds, label, m, mixin, name, ordered, parsed, shape, site, text, ti, tl, _405_30_

    text = await nfs.read(file)
    parsed = new index_kode().parse(text)
    name = slash.name(file)
    entries = {}
    kinds = {}
    var list = _k_.list(parsed.classes)
    for (var _19_ = 0; _19_ < list.length; _19_++)
    {
        clss = list[_19_]
        entries[clss.line + 1] = (clss.base ? `■${clss.name}□${clss.base}` : `■${clss.name}`)
        kinds[clss.line + 1] = 'class'
    }
    var list1 = _k_.list(parsed.funcs)
    for (var _1a_ = 0; _1a_ < list1.length; _1a_++)
    {
        func = list1[_1a_]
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
    for (var _1b_ = 0; _1b_ < list2.length; _1b_++)
    {
        mixin = list2[_1b_]
        var list3 = _k_.list(parsed.classes)
        for (var _1c_ = 0; _1c_ < list3.length; _1c_++)
        {
            clss = list3[_1c_]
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
    for (var _1e_ = 0; _1e_ < list5.length; _1e_++)
    {
        site = list5[_1e_]
        if (site.kind === 'emit')
        {
            args = (((_405_30_=site.args) != null ? _405_30_ : [])).map(function (a)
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
    for (var _1f_ = 0; _1f_ < list6.length; _1f_++)
    {
        item = list6[_1f_]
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
    var cache, compText, dir, dirs, file, fp, icon, indexing, known, kpath, loaded, root, rule, srcFile, srcs, srcText, tgtFile, tgts, tgtText, transpiled, whole, _463_23_, _464_23_, _465_23_, _541_18_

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
    opt.verbose = ((_463_23_=opt.verbose) != null ? _463_23_ : opt.debug)
    opt.map = ((_464_23_=opt.map) != null ? _464_23_ : true)
    opt.root = ((_465_23_=opt.root) != null ? _465_23_ : bundleDir())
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
    known = new Set()
    var list = _k_.list(files)
    for (var _21_ = 0; _21_ < list.length; _21_++)
    {
        file = list[_21_]
        if (ignored(file))
        {
            if (opt.verbose)
            {
                console.log(_k_.w2('✘  '),_k_.w3(slash.tilde(file)))
            }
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
            known.add(rel(srcFile,root))
            known.add(rel(tgtFile,root))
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
        await saveCache(kpath,loaded,fp,opt.map,srcs,tgts,whole,known)
    }
    opt.reconcile = ((_541_18_=opt.reconcile) != null ? _541_18_ : true)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia25yZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb25yYWQva25yZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWMsV0FBUDs7T0FDTyxVQUFQO09BQVcsWUFBWDtPQUFpQixXQUFqQjtPQUFzQixXQUF0QjtPQUEyQixXQUEzQjs7T0FDWSxpQkFBUDs7T0FDVyxVQUFQOztPQUNaLGFBQUE7T0FBTyxTQUFBOztBQVNYLFNBRUksTUFDSSxPQUFTLEtBQ1QsT0FBUyxPQUNULE9BQVMsS0FDVCxrQkFBUyxTQUFRLFNBQVEsU0FBUTs7OztJQUM3QixXQUFXLE1BQUssT0FBTyxNQUFNLElBQUksSUFBSTs7O2VBRWpDLEtBQUssUUFBUSxRQUFRLFFBQVE7O1dBQzNCOztRQUNGLFlBQUk7O0dBQ2hCLE1BQ0ksT0FBUyxPQUNULE9BQVMsT0FDVCxPQUFTLEtBQ1Qsa0JBQVMsU0FBUSxTQUFRLFNBQVE7O1dBQU8sS0FBSyxVQUFVLEtBQUssTUFBTSxTQUFTLEtBQUs7R0FFcEYsUUFDSSxrQkFDQSxlQUNBLGNBQ0E7O0FBR1Isb0JBQVU7Ozs7d0JBRVEsTUFBTTs7O1FBQWhCO1lBQ1UsS0FBSyxTQUFTLFlBQVksT0FBTyxTQUFTLFFBQVMsS0FBSyxTQUFTOzttQkFBekU7OztXQUNOOzs7QUFFSix1QkFBYTs7OztJQUVULFVBQVU7UUFDUCxNQUFNLFdBQVc7O1FBQ2hCLFVBQVUsTUFBTSxLQUFLLFFBQVEsTUFBTTs7V0FDdkM7OztBQUVKLHNCQUFZLFNBQVEsTUFBSzs7V0FFckIsTUFBTSxRQUFRLFFBQVEsUUFBUSxXQUFXLEtBQUssT0FBUSxNQUFNLFdBQVcsS0FBSyxPQUFRLE9BQU8sS0FBSzs7O0FBRXBHLHVCQUFjLElBQUUsSUFBSSxPQUFLOztXQUFnQixNQUFNLEtBQUssS0FBSzs7O0FBRXpEOztXQUFlLFFBQVE7OztBQUV2Qiw4QkFBYzs7OztJQUVWLGFBQVMsSUFBSSxLQUFLLFdBQVcsT0FBUTtJQUNyQyxPQUFRLEtBQUssaUJBQVE7O2VBQVMsS0FBSyxTQUFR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WUFFSixnQkFBWSxJQUFJLEtBQUs7Z0JBQ2tCLElBQUk7O2dCQUEzQyxZQUFJLE9BQUcsS0FBSyxPQUFHLFNBQVMsT0FBRzs7WUFDM0IsV0FBVyxLQUFLLFFBQVEsUUFBUyxRQUFTLFFBQVM7Z0JBQ1osSUFBSTs7Z0JBQTNDLFlBQUksT0FBRyxLQUFLLE9BQUcsU0FBUyxPQUFHOztnQkFFUSxJQUFJLFNBQVUsSUFBSTs7Z0JBQXJELFlBQUksVUFBVyxRQUFTOztnQkFDVyxJQUFJLFNBQVUsSUFBSTs7Z0JBQXJELFlBQUksV0FBVzs7MEJBRU47O2dCQUNMLFlBQUksT0FBRyxNQUFNLE9BQUcsTUFBTSxNQUFNLFVBQVUsT0FBRzs7OztvQkFFQSxJQUFJOztvQkFBN0MsWUFBSSxPQUFHLE1BQU0sT0FBRyxNQUFNLE1BQU07O29CQUN6QixZQUFXOztvQkFDVjt5QkFDcUMsSUFBSTs7OEJBQXZDLElBQUksTUFBTSxRQUFTOzt5QkFDd0IsSUFBSTs7d0JBQWpELFlBQUksT0FBRyxNQUFNLE9BQUcsTUFBTSxNQUFNOzs7b0JBRTdCLE1BQU0sSUFBSSxhQUFZLFdBQWUsTUFBTSxTQUFTLElBQUksUUFBUyxNQUFNOztvQkFDdEUsU0FBUyxLQUFLOztnQkFDbEIsS0FBSyxJQUFJLFFBQVMsU0FBUSxLQUFLO2dCQUMvQixLQUFLLElBQUksUUFBUyxTQUFRLEtBQUs7Ozs7U0FFcEMsSUFBSTs7Y0FDTCxVQUFVLE1BQU8sT0FBUSxHQUFJLElBQUksSUFBSyxLQUFNLEtBQU0sTUFBTzs7SUFFL0QsSUFBSSx1QkFBSixJQUFJLGdDQUFhO1FBQ2QsSUFBSSxjQUFrQixJQUFJOztjQUN2QixVQUFVLEtBQU07O21CQUViLGNBQWlCLElBQUk7O2NBQ3hCLFdBQVcsU0FBUzs7V0FFMUI7O0FBRUosS0FBSyxRQUFzQjtBQUMzQixLQUFLLGFBQXNCO0FBQzNCLEtBQUssY0FBc0I7QUFDM0IsS0FBSyxZQUFzQjtBQUMzQixLQUFLLFlBQXNCO0FBQzNCLEtBQUssY0FBc0I7QUFDM0IsS0FBSyxzQkFBc0I7QUFDM0IsS0FBSyxnQkFBc0I7QUFDM0IsS0FBSyxtQkFBc0I7QUFDM0IsS0FBSyxjQUFzQjtBQUMzQixLQUFLLFFBQXNCO0FBQzNCLEtBQUssT0FBc0I7QUFDM0IsS0FBSyxNQUFzQjtBQUMzQixLQUFLLFNBQXNCO0FBQzNCLEtBQUssU0FBc0I7QUFDM0IsS0FBSyxZQUFzQjtBQUMzQixLQUFLLFlBQXNCO0FBQzNCLEtBQUssWUFBc0I7QUFDM0IsS0FBSyxtQkFBc0I7ZUFFcEIifQ==
//# sourceURL=../../kode/konrad/knrd.kode
