var toExport = {}
var after, back, before, built, cache, cached, cjfile, cjfile2, cjtext, cjtext2, ckache, ckfile, ckfile2, cksrc, cktext, cktext2, cktgt, fpA, fpB, fresh, healed, healedOk, junkList, junkMap, kept, key, loaded, merged, more, none, once, oneSrc, oneTgt, other, root, setupCache, still, whole, wrote

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

root = util.testDir('knrdcache')

key = function (p)
{
    return knrd.rel(p,root)
}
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
cksrc[key(ckfile)] = knrd.hash(cktext)
cksrc[key(ckfile2)] = knrd.hash(cktext2)
cktgt = {}
cktgt[key(cjfile)] = knrd.hash(cjtext)
cktgt[key(cjfile2)] = knrd.hash(cjtext2)
more = {}
more[key(ckfile)] = 'cccccccccccccccccccccccccccccccccccccccc'
oneSrc = {}
oneSrc[key(ckfile)] = cksrc[key(ckfile)]
oneTgt = {}
oneTgt[key(cjfile)] = cktgt[key(cjfile)]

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
        compare(back.source[key(ckfile)],knrd.hash(cktext))
        compare(back.target[key(cjfile)],knrd.hash(cjtext))
    })
    await section("a file that is not there is not a cache", async function ()
    {
        compare(await (knrd.loadCache(slash.path(cache,'nowhere'))),await (null))
    })
    await section("rubbish is not a cache and gets replaced", async function ()
    {
        await setupCache()
        await nfs.write(ckache,'kode   not\n\tsource\n')
        junkMap = await knrd.loadCache(ckache)
        await nfs.write(ckache,'- not a cache at all\n')
        junkList = await knrd.loadCache(ckache)
        healedOk = await knrd.saveCache(ckache,junkList,fpA,true,cksrc,cktgt)
        healed = await knrd.loadCache(ckache)
        compare(knrd.shaped(junkList),false)
        compare(knrd.shaped(junkMap),false)
        compare(knrd.usable(junkMap,fpA,true),false)
        compare(healedOk,true)
        compare(healed.kode,fpA)
        compare(healed.source[key(ckfile)],knrd.hash(cktext))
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
    await section("current means source and target both still match", async function ()
    {
        back = await cached(fpA)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext,root)),await (true))
        compare(await (knrd.isCurrent(back,ckfile,cjfile,'x = 2\n',root)),await (false))
        compare(await (knrd.isCurrent(null,ckfile,cjfile,cktext,root)),await (false))
        await nfs.write(cjfile,'var x = 2;\n')
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext,root)),await (false))
        await nfs.remove(cjfile)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext,root)),await (false))
    })
    await section("builds by two compilers", async function ()
    {
        await setupCache()
        once = await built(fpA,cksrc,cktgt,false)
        before = await nfs.read(ckache)
        none = await knrd.saveCache(ckache,once.cache,fpA,true,{},{})
        after = await nfs.read(ckache)
        compare(none,false)
        compare(after,before)
        other = await built(fpB,cksrc,cktgt,false)
        compare(other.ok,false)
        compare(other.cache.kode,fpA)
        merged = await built(fpA,more,cktgt,false)
        compare(merged.ok,true)
        compare(merged.cache.source[key(ckfile)],more[key(ckfile)])
        compare(merged.cache.target[key(cjfile)],knrd.hash(cjtext))
        whole = await built(fpB,cksrc,cktgt,true)
        compare(whole.ok,true)
        compare(whole.cache.kode,fpB)
        compare(whole.cache.source[key(ckfile)],knrd.hash(cktext))
        still = await built(fpA,cksrc,cktgt,false)
        compare(still.ok,false)
        compare(still.cache.kode,fpB)
        kept = await built(fpB,oneSrc,oneTgt,true)
        compare(kept.ok,true)
        compare(kept.cache.source[key(ckfile)],cksrc[key(ckfile)])
        compare(kept.cache.source[key(ckfile2)],cksrc[key(ckfile2)])
        compare(kept.cache.target[key(cjfile)],cktgt[key(cjfile)])
        compare(kept.cache.target[key(cjfile2)],cktgt[key(cjfile2)])
    })
    await section("the cache lives beside the sources it describes", async function ()
    {
        compare(knrd.cachePath(root),slash.path(root,'kode/.kkache'))
    })
    await section("a cache from another compiler is stale", async function ()
    {
        compare(await (knrd.stale(root)),await (false))
        loaded = await knrd.compilerFingerprint()
        await knrd.saveCache(knrd.cachePath(root),null,loaded,true,cksrc,cktgt)
        fresh = await knrd.stale(root)
        await knrd.saveCache(knrd.cachePath(root),null,fpA,true,cksrc,cktgt,true)
        other = await knrd.stale(root)
        compare(fresh,false)
        compare(other,true)
    })
    await section("hashing is hashing", async function ()
    {
        compare(knrd.hash('x') === knrd.hash('x'),true)
        compare(knrd.hash('x') === knrd.hash('y'),false)
        compare(knrd.hash('').length,40)
    })
}
toExport["cache"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FjaGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvY2FjaGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjs7QUFFVixPQUFPLEtBQUssUUFBUTs7QUFFcEIsZ0JBQU07O1dBQUssS0FBSyxJQUFJLEVBQUU7O0FBRXRCLFFBQVEsTUFBTSxLQUFLLEtBQUs7QUFFeEIsU0FBUyxNQUFNLEtBQUssTUFBTTtBQUMxQixTQUFTLE1BQU0sS0FBSyxNQUFNO0FBRTFCLFVBQVUsTUFBTSxLQUFLLE1BQU07QUFDM0IsVUFBVSxNQUFNLEtBQUssTUFBTTtBQUUzQixTQUFTLE1BQU0sS0FBSyxNQUFNO0FBRTFCLFNBQVM7QUFDVCxTQUFTO0FBQ1QsVUFBVTtBQUNWLFVBQVU7QUFFVixNQUFNO0FBQ04sTUFBTTtBQUVOO0FBQ0EsTUFBTSxJQUFJLFdBQVcsS0FBSyxLQUFLO0FBQy9CLE1BQU0sSUFBSSxZQUFXLEtBQUssS0FBSztBQUUvQjtBQUNBLE1BQU0sSUFBSSxXQUFXLEtBQUssS0FBSztBQUMvQixNQUFNLElBQUksWUFBVyxLQUFLLEtBQUs7QUFFL0I7QUFDQSxLQUFLLElBQUksV0FBVTtBQUVuQjtBQUNBLE9BQU8sSUFBSSxXQUFVLE1BQU0sSUFBSTtBQUUvQjtBQUNBLE9BQU8sSUFBSSxXQUFVLE1BQU0sSUFBSTs7QUFFL0I7O1VBRU0sSUFBSSxPQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPLE9BQU87VUFDbEIsSUFBSSxNQUFPLE9BQU87VUFDbEIsSUFBSSxNQUFPLFFBQVE7VUFDbkIsSUFBSSxNQUFPLFFBQVE7aUJBQ25CLElBQUksT0FBTzs7O0FBRWpCLHdCQUFRLElBQUcsTUFBSyxNQUFLOzs7O0lBRWpCLGFBQVMsS0FBSyxVQUFVO0lBQ3hCLFdBQU8sS0FBSyxVQUFVLE9BQU8sS0FBSyxHQUFHLEtBQUssS0FBSyxLQUFLO1lBRWpELEdBQUksR0FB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
//# sourceURL=../../../kode/konrad/test/cache.kode
