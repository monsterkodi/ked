var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var after, afterNo, away, back, bad, before, boxed, built, cache, cached, calm, cjfile, cjfile2, cjtext, cjtext2, ckache, ckfile, ckfile2, cksrc, cktext, cktext2, cktgt, clean, compiledNo, copied, copyA, copyB, copyCompiler, copyFpA, copyFpB, count, dirs, disk, evented, file, file2, file3, file4, file5, file6, file7, files, fpA, fpB, fpOne, fpTwo, fromCwd, gone, goneJsText, goneNoText, grouped, healed, healedOk, hereText, idir, isFile, jdir, jp, junk, junkList, junkMap, kdir, kept, kp, live, loaded, mapHereText, mapped, merged, more, moved, nothing, nowhere, once, oneSrc, oneTgt, opt, other, parsed, posted, relURL, root, sample, setup, setupCache, stamped, still, text, typed, was, whole, write, wrote

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import noon from "../../kxk/noon.js"

import sue from "../../ked/edit/tool/sue.js"


stamped = function (src)
{
    return `var a\n\n//# sourceURL=file://${src}\n`
}

relURL = function (src)
{
    return `var a\n\n//# sourceURL=${src}\n`
}

mapped = function (src)
{
    var b64, json

    json = JSON.stringify({sources:[src],mappings:''})
    b64 = Buffer.from(json,'utf8').toString('base64')
    return `var a\n\n//# sourceMappingURL=data:application/json;base64,${b64}\n`
}
root = util.testDir('kodeknrd')
jdir = slash.path(root,'js')
kdir = slash.path(root,'kode')

jp = function (name)
{
    return slash.path(jdir,name)
}

kp = function (name)
{
    return slash.path(kdir,name)
}

isFile = async function (p)
{
    var found

    found = await nfs.isFile(p)
    return (found ? true : false)
}

fromCwd = function (p)
{
    return slash.relative(p,process.cwd())
}
hereText = stamped((fromCwd(kp('here.kode'))))
goneJsText = stamped((fromCwd(kp('gone.kode'))))
goneNoText = stamped((fromCwd(kp('gone.noon'))))
mapHereText = mapped('../kode/here.kode')

write = function (src, text)
{
    return nfs.write(jp(src),text)
}
opt = {srcDir:kdir,quiet:true}
dirs = [jdir]

setup = async function ()
{
    await nfs.remove(root)
    await nfs.mkdir(jdir)
    await nfs.mkdir(kdir)
    await nfs.write(kp('here.kode'),'x = 1\n')
    await write('kept.js',hereText)
    await write('stale.js',goneJsText)
    await write('hand.js','export default {}\n')
    return await write('stale.json',goneNoText)
}
toExport["stampSource"] = async function ()
{
    await section("a file kode did not write has no source", async function ()
    {
        compare(knrd.stampSource('var a = 1\n',jdir),'')
    })
    await section("a hand written file is not a candidate", async function ()
    {
        compare(knrd.stampSource('export default {}\n',jdir),'')
    })
    await section("the sourceURL is enough on its own", async function ()
    {
        compare(knrd.stampSource(hereText,jdir),kp('here.kode'))
    })
    await section("an absolute sourceURL is taken as it stands", async function ()
    {
        compare(knrd.stampSource(stamped(kp('here.kode')),jdir),kp('here.kode'))
    })
    await section("a relative sourceURL is read from the js folder", async function ()
    {
        compare(knrd.stampSource(relURL('../kode/here.kode'),jp('x.js')),kp('here.kode'))
    })
    await section("and the sourcemap still works on its own", async function ()
    {
        compare(knrd.stampSource(mapHereText,jp('x.js')),kp('here.kode'))
    })
    await section("and a sourcemap naming an absolute source", async function ()
    {
        compare(knrd.stampSource(mapped(kp('here.kode')),jp('x.js')),kp('here.kode'))
    })
    await section("a sourcemap that is not base64 is not a stamp", async function ()
    {
        compare(knrd.stampSource('//# sourceMappingURL=data:application/json;base64,!!!\n',jdir),'')
    })
    await section("a map with no sources is not a stamp", async function ()
    {
        bad = '//# sourceMappingURL=data:application/json;base64,eyJmb28iOiJiYXIifQ==\n'
        compare(knrd.stampSource(bad,jdir),'')
    })
}
toExport["stampSource"]._section_ = true
toExport["reconcile"] = async function ()
{
    await section("what has lost its source goes, and only that", async function ()
    {
        await setup()
        gone = await knrd.reconcile(dirs,opt)
        compare(gone.length,2)
    })
    await section("and a file stamped with an absolute path goes too", async function ()
    {
        await setup()
        await nfs.write(jp('abs.js'),stamped(kp('gone.kode')))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('abs.js'))),await (false))
    })
    await section("and a file stamped with a relative path goes too", async function ()
    {
        await setup()
        await nfs.write(jp('rel.js'),relURL('../kode/gone.kode'))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('rel.js'))),await (false))
    })
    await section("and it is the right two", async function ()
    {
        await setup()
        gone = await knrd.reconcile(dirs,opt)
        compare(gone.join(' '),`${jp('stale.js')} ${jp('stale.json')}`)
    })
    await section("a generated file whose source is still there stays", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('kept.js'))),await (true))
    })
    await section("a file nobody generated stays", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('hand.js'))),await (true))
    })
    await section("a second pass has nothing to do", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        nothing = await knrd.reconcile(dirs,opt)
        compare(nothing,[])
    })
    await section("a directory that is not there is not an error", async function ()
    {
        nowhere = await knrd.reconcile([slash.path(root,'nowhere')],opt)
        compare(nowhere,[])
    })
    await section("the source is resolved, not guessed", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        away = slash.path(root,'elsewhere','here.kode')
        await nfs.write(jp('stray.js'),stamped(fromCwd(away)))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('stray.js'))),await (true))
    })
    await section("a stamp naming a directory is not a source", async function ()
    {
        await setup()
        await knrd.reconcile(dirs,opt)
        await nfs.write(jp('dirish.js'),stamped(fromCwd(kdir)))
        await knrd.reconcile(dirs,opt)
        compare(await (isFile(jp('dirish.js'))),await (true))
    })
}
toExport["reconcile"]._section_ = true
cache = slash.path(root,'cache')
ckfile = slash.path(cache,'x.kode')
cjfile = slash.path(cache,'x.js')
ckfile2 = slash.path(cache,'y.kode')
cjfile2 = slash.path(cache,'y.js')
ckache = slash.path(cache,'.kkache')
cktext = 'x = 1\n'
cjtext = 'var x = 1;\n'
cktext2 = 'y = 2\n'
cjtext2 = 'var y = 2;\n'
fpA = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'
fpB = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'
cksrc = {}
cksrc[knrd.rel(ckfile)] = knrd.hash(cktext)
cksrc[knrd.rel(ckfile2)] = knrd.hash(cktext2)
cktgt = {}
cktgt[knrd.rel(cjfile)] = knrd.hash(cjtext)
cktgt[knrd.rel(cjfile2)] = knrd.hash(cjtext2)
more = {}
more[knrd.rel(ckfile)] = 'cccccccccccccccccccccccccccccccccccccccc'
oneSrc = {}
oneSrc[knrd.rel(ckfile)] = cksrc[knrd.rel(ckfile)]
oneTgt = {}
oneTgt[knrd.rel(cjfile)] = cktgt[knrd.rel(cjfile)]

setupCache = async function ()
{
    await nfs.remove(cache)
    await nfs.mkdir(cache)
    await nfs.write(ckfile,cktext)
    await nfs.write(cjfile,cjtext)
    await nfs.write(ckfile2,cktext2)
    await nfs.write(cjfile2,cjtext2)
    return await nfs.remove(ckache)
}

built = async function (fp, srcs, tgts, whole)
{
    var back, ok

    back = await knrd.loadCache(ckache)
    ok = await knrd.saveCache(ckache,back,fp,true,srcs,tgts,whole)
    return {ok:ok,cache:await knrd.loadCache(ckache)}
}

cached = async function (fp)
{
    await setupCache()
    await knrd.saveCache(ckache,null,fp,true,cksrc,cktgt,false)
    return await knrd.loadCache(ckache)
}
toExport["cache"] = async function ()
{
    await section("it round trips through noon", async function ()
    {
        await setupCache()
        wrote = await knrd.saveCache(ckache,null,fpA,true,cksrc,cktgt)
        back = await knrd.loadCache(ckache)
        compare(wrote,true)
        compare(back.kode,fpA)
        compare(back.srcmap,true)
        compare(back.source[knrd.rel(ckfile)],knrd.hash(cktext))
        compare(back.target[knrd.rel(cjfile)],knrd.hash(cjtext))
    })
    await section("a file that is not there is not a cache", async function ()
    {
        compare(await (knrd.loadCache(slash.path(cache,'nowhere'))),await (null))
    })
    await section("rubbish that still parses is not a cache either", async function ()
    {
        await setupCache()
        await nfs.write(ckache,'- not a cache at all\n')
        junkList = await knrd.loadCache(ckache)
        await nfs.write(ckache,'kode   not\n\tsource\n')
        junkMap = await knrd.loadCache(ckache)
        compare(knrd.shaped(junkList),false)
        compare(knrd.shaped(junkMap),false)
        compare(knrd.usable(junkMap,fpA,true),false)
    })
    await section("the header needs both compiler and sourcemap", async function ()
    {
        back = await cached(fpA)
        compare(knrd.usable(back,fpA,true),true)
        compare(knrd.usable(back,fpB,true),false)
        compare(knrd.usable(back,fpA,false),false)
        compare(knrd.usable(null,fpA,true),false)
        compare(knrd.usable({},fpA,true),false)
    })
    await section("current means source and disk both still match", async function ()
    {
        back = await cached(fpA)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext)),await (true))
    })
    await section("a source that has moved is a miss", async function ()
    {
        back = await cached(fpA)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,'x = 2\n')),await (false))
    })
    await section("a target that has moved is a miss", async function ()
    {
        back = await cached(fpA)
        await nfs.write(cjfile,'var x = 2;\n')
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext)),await (false))
    })
    await section("a target that is not there is a miss", async function ()
    {
        back = await cached(fpA)
        await nfs.remove(cjfile)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext)),await (false))
    })
    await section("and no cache at all is a miss", async function ()
    {
        compare(await (knrd.isCurrent(null,ckfile,cjfile,cktext)),await (false))
    })
    await section("a build that compiled nothing writes nothing", async function ()
    {
        once = await built(fpA,cksrc,cktgt,false)
        before = await nfs.read(ckache)
        compiledNo = await knrd.saveCache(ckache,once.cache,fpA,true,{},{})
        afterNo = await nfs.read(ckache)
        compare(compiledNo,false)
        compare(afterNo,before)
    })
    await section("a partial build keeps a cache from another compiler", async function ()
    {
        await built(fpA,cksrc,cktgt,false)
        other = await built(fpB,cksrc,cktgt,false)
        compare(other.ok,false)
        compare(other.cache.kode,fpA)
    })
    await section("and one that can, merges rather than replaces", async function ()
    {
        await built(fpA,cksrc,cktgt,false)
        merged = await built(fpA,more,cktgt,false)
        compare(merged.ok,true)
        compare(merged.cache.source[knrd.rel(ckfile)],more[knrd.rel(ckfile)])
        compare(merged.cache.target[knrd.rel(cjfile)],knrd.hash(cjtext))
    })
    await section("a whole build replaces another compiler's cache", async function ()
    {
        await built(fpA,cksrc,cktgt,false)
        await built(fpA,more,cktgt,false)
        whole = await built(fpB,cksrc,cktgt,true)
        compare(whole.ok,true)
        compare(whole.cache.kode,fpB)
        compare(whole.cache.source[knrd.rel(ckfile)],knrd.hash(cktext))
    })
    await section("a partial build cannot mark unseen files current", async function ()
    {
        await built(fpA,cksrc,cktgt,false)
        await built(fpA,more,cktgt,false)
        await built(fpB,cksrc,cktgt,true)
        still = await built(fpA,cksrc,cktgt,false)
        compare(still.ok,false)
        compare(still.cache.kode,fpB)
    })
    await section("a whole build keeps entries of uncompiled files", async function ()
    {
        once = await built(fpA,cksrc,cktgt,false)
        merged = await built(fpA,more,cktgt,false)
        whole = await built(fpB,cksrc,cktgt,true)
        still = await built(fpA,cksrc,cktgt,false)
        kept = await built(fpB,oneSrc,oneTgt,true)
        compare(kept.ok,true)
        compare(kept.cache.source[knrd.rel(ckfile)],cksrc[knrd.rel(ckfile)])
        compare(kept.cache.source[knrd.rel(ckfile2)],cksrc[knrd.rel(ckfile2)])
        compare(kept.cache.target[knrd.rel(cjfile)],cktgt[knrd.rel(cjfile)])
        compare(kept.cache.target[knrd.rel(cjfile2)],cktgt[knrd.rel(cjfile2)])
    })
    await section("rubbish is replaced so it cannot wedge the build", async function ()
    {
        await setupCache()
        await nfs.write(ckache,'- not a cache at all\n')
        junk = await knrd.loadCache(ckache)
        healedOk = await knrd.saveCache(ckache,junk,fpA,true,cksrc,cktgt)
        healed = await knrd.loadCache(ckache)
        compare(healedOk,true)
        compare(healed.kode,fpA)
        compare(healed.source[knrd.rel(ckfile)],knrd.hash(cktext))
    })
    await section("the fingerprint leaves out test files", async function ()
    {
        files = await knrd.fingerprintFiles()
        compare(files.length > 0,true)
        compare(files.filter(function (f)
        {
            return f.includes('/test/')
        }).length,0)
    })
    await section("the cache lives beside the sources it describes", async function ()
    {
        compare(knrd.cachePath().endsWith('kode/.kkache'),true)
    })
    await section("hashing is hashing", async function ()
    {
        compare(knrd.hash('x') === knrd.hash('x'),true)
        compare(knrd.hash('x') === knrd.hash('y'),false)
        compare(knrd.hash('').length,40)
    })
}
toExport["cache"]._section_ = true
toExport["fingerprint"] = async function ()
{
    await section("the fingerprint is a stable digest of the compiler", async function ()
    {
        fpOne = await knrd.fingerprint()
        fpTwo = await knrd.fingerprint()
        compare(fpOne === fpTwo,true)
        compare(fpOne.length,40)
        compare(fpOne !== knrd.hash(''),true)
    })
    await section("a faithful copy has the same fingerprint", async function ()
    {
        copyA = util.testDir('compilerA')
        copyB = util.testDir('compilerB')
        copyCompiler = async function (from, to)
        {
            var f, text

            files = await knrd.fingerprintFiles(from)
            var list = _k_.list(files)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                f = list[_a_]
                text = await nfs.read(f)
                await nfs.write(slash.path(to,slash.relative(f,from)),text)
            }
        }
        await copyCompiler(knrd.compilerDir(),copyA)
        await copyCompiler(copyA,copyB)
        copyFpA = await knrd.fingerprint(copyA)
        copyFpB = await knrd.fingerprint(copyB)
        copied = await knrd.fingerprintFiles(copyA)
        live = await knrd.fingerprintFiles()
        compare(copyFpA.length,40)
        compare(copyFpA,copyFpB)
        compare(copied.length,live.length)
    })
    await section("the compiler fingerprint is taken when knrd loads", async function ()
    {
        loaded = await knrd.compilerFingerprint()
        was = await knrd.stale()
        calm = await knrd.compilerMoved()
        await nfs.write(slash.path(copyA,'kode','zz_fingerprint_probe.js'),'// probe\n')
        disk = await knrd.fingerprint(copyA)
        after = await knrd.compilerFingerprint()
        still = await knrd.stale()
        moved = await knrd.compilerMoved(copyA)
        compare(loaded.length,40)
        compare(disk !== copyFpA,true)
        compare(disk !== loaded,true)
        compare(after,loaded)
        compare(still,was)
    })
    await section("it detects a compiler changed on disk", async function ()
    {
        compare(calm,false)
        compare(moved,true)
        compare(await (knrd.compilerMoved()),await (false))
    })
}
toExport["fingerprint"]._section_ = true
toExport["fingerprint"]._slow_ = true
toExport["index"] = async function ()
{
    await section("a class and a run of functions are one string each", async function ()
    {
        idir = slash.path(root,'indexed')
        file = slash.path(idir,'sample.kode')
        sample = ['use x ◆ y','','one = a b ->','    1','','two = ->','    2','','■box□base','    @: x ->','    run: a ◯=>','    @stat: q ->','','go = z ->','    3','','■solo','    f: ->','']
        await nfs.mkdir(idir)
        await nfs.write(file,sample.join('\n'))
        await knrd.index([file],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        compare(noon.parse(sue.desue(text).text).sample,['3 one a b 6 two','9 ■box□base 10 @ x 11 ◯run a 12 @stat q','14 go z','17 ■solo 18 f'])
    })
    await section("the index is wrapped as a whole file", async function ()
    {
        text = await nfs.read(slash.path(idir,'index.noon'))
        count = sue.desue(text).text.split('\n').length
        compare(sue.desue(text).sue,[{x:0,y:0,value:[sue.WRAP,-1,count]}])
    })
    await section("a second file keeps the first one and the marker", async function ()
    {
        file2 = slash.path(idir,'other.kode')
        await nfs.write(file2,'zed = a ->\n    1\n')
        await knrd.index([file2],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        clean = sue.desue(text)
        parsed = noon.parse(clean.text)
        compare(Object.keys(parsed),['other','sample'])
        compare(parsed.sample.length,4)
    })
    await section("type comments are listed by name and shape", async function ()
    {
        file3 = slash.path(idir,'typed.kode')
        typed = ['###','❖ pos [x y] # a position','❖ cursor [x y] [x y dx dy] # with offsets','❖ bare [a b]','❖ lone','###','','one = a ->','    1','']
        await nfs.write(file3,typed.join('\n'))
        await knrd.index([file3],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        parsed = noon.parse(sue.desue(text).text)
        compare(parsed.typed,['2 ❖pos [x y] 3 ❖cursor [x y] [x y dx dy] 4 ❖bare [a b] 5 ❖lone','8 one a'])
    })
    await section("events are listed like types", async function ()
    {
        file5 = slash.path(idir,'evented.kode')
        evented = ['■ev','    ###','    ❖ pos [x y] # a position','     box {w h} # a struct','    ☎ lines.changed diff # after the lines changed','    ☎ wrap.changed # no payload','    ###','','    f: ->','        1','']
        await nfs.write(file5,evented.join('\n'))
        await knrd.index([file5],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        parsed = noon.parse(sue.desue(text).text)
        compare(parsed.evented,['1 ■ev 3 ❖pos [x y] 4  box {w h} 5 ☎ lines.changed diff 6 ☎ wrap.changed 9 f'])
    })
    await section("posts are listed with every site", async function ()
    {
        file6 = slash.path(idir,'posted.kode')
        posted = ["post.on 'quit' @quit",'','one = z ->',"    post.emit 'redraw'",'','■box','    go: a ->',"        post.emit 'file.open' a","        post.emit 'redraw'",'    @stat: q ->',"        post.on 'x' @h",'']
        await nfs.write(file6,posted.join('\n'))
        await knrd.index([file6],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        parsed = noon.parse(sue.desue(text).text)
        compare(parsed.posted,['1 ⊞ quit quit','3 one z 4 ✉ redraw','6 ■box 8 ✉ file.open a 9 ✉ redraw 7 go a 10 @stat q 11 ⊞ x h'])
    })
    await section("the emits of a class come right after its entry and its comments", async function ()
    {
        file7 = slash.path(idir,'grouped.kode')
        grouped = ['■box','    ###','    ❖ pos [x y]','    ###','','    go: a ->',"        post.emit 'file.open' a",'    stop: ->',"        post.emit 'quit' 6 'x' y.z @w foo(1) k:v",'']
        await nfs.write(file7,grouped.join('\n'))
        await knrd.index([file7],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        parsed = noon.parse(sue.desue(text).text)
        compare(parsed.grouped,['1 ■box 3 ❖pos [x y] 7 ✉ file.open a 9 ✉ quit … … y.z @w … … 6 go a 8 stop'])
    })
    await section("inside a class they follow the class entry", async function ()
    {
        file4 = slash.path(idir,'boxed.kode')
        boxed = ['■box','    ###','    ❖ pos [x y] # a position','    ###','','    @stat: q ->','        1','','    run: a ->','        2','']
        await nfs.write(file4,boxed.join('\n'))
        await knrd.index([file4],{quiet:true})
        text = await nfs.read(slash.path(idir,'index.noon'))
        parsed = noon.parse(sue.desue(text).text)
        compare(parsed.boxed,['1 ■box 3 ❖pos [x y] 6 @stat q 9 run a'])
        compare(clean.sue,[{x:0,y:0,value:[sue.WRAP,-1,clean.text.split('\n').length]}])
    })
}
toExport["index"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia25yZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rb25yYWQvdGVzdC9rbnJkLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjtPQUFxQixXQUFyQjs7T0FDZ0IsVUFBUDs7O0FBRW5CLG9CQUFVOzs0Q0FBd0M7OztBQUNsRCxtQkFBVTs7cUNBQWlDOzs7QUFFM0MsbUJBQVM7Ozs7SUFFTCxPQUFPLEtBQUssV0FBVyxTQUFTLEtBQUssU0FBUztJQUM5QyxNQUFPLE9BQU8sS0FBSyxLQUFLLFFBQVEsU0FBUzt5RUFDcUI7O0FBRWxFLE9BQU8sS0FBSyxRQUFRO0FBRXBCLE9BQU8sTUFBTSxLQUFLLEtBQU07QUFDeEIsT0FBTyxNQUFNLEtBQUssS0FBTTs7QUFFeEIsZUFBSzs7V0FBUSxNQUFNLEtBQUssS0FBTTs7O0FBQzlCLGVBQUs7O1dBQVEsTUFBTSxLQUFLLEtBQU07OztBQUU5Qix5QkFBUzs7OztJQUVMLGNBQVUsSUFBSSxPQUFPO1lBQ3JCLFFBQVEsT0FBTzs7O0FBRW5CLG9CQUFVOztXQUFLLE1BQU0sU0FBUyxFQUFHLFFBQVE7O0FBRXpDLFdBQWEsU0FBUyxRQUFRLEdBQUc7QUFDakMsYUFBYSxTQUFTLFFBQVEsR0FBRztBQUNqQyxhQUFhLFNBQVMsUUFBUSxHQUFHO0FBRWpDLGNBQWMsT0FBTzs7QUFFckIsa0JBQVEsS0FBSTs7V0FBUSxJQUFJLE1BQU0sR0FBRyxLQUFLOztBQUV0QyxPQUFRLE9BQU8sS0FBSyxNQUFNO0FBQzFCLFFBQVE7O0FBRVI7O1VBRU0sSUFBSSxPQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPLEdBQUcsYUFBYTtVQUUzQixNQUFNLFVBQVU7VUFDaEIsTUFBTSxXQUFXO1VBQ2pCLE1BQU0sVUFBVTtpQkFDaEIsTUFBTSxhQUFhOzs7Ozs7UUFNcUIsUUFBdEMsS0FBSyxZQUFZLGNBQWUsTUFBUTs7OztRQUlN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
//# sourceURL=../../../kode/konrad/test/knrd.kode
