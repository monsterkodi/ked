var toExport = {}
var afterNo, back, before, built, cache, cached, cjfile, cjfile2, cjtext, cjtext2, ckache, ckfile, ckfile2, cksrc, cktext, cktext2, cktgt, compiledNo, fpA, fpB, fresh, healed, healedOk, junk, junkList, junkMap, kept, key, loaded, merged, more, once, oneSrc, oneTgt, other, root, setupCache, still, whole, wrote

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
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext,root)),await (true))
    })
    await section("a source that has moved is a miss", async function ()
    {
        back = await cached(fpA)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,'x = 2\n',root)),await (false))
    })
    await section("a target that has moved is a miss", async function ()
    {
        back = await cached(fpA)
        await nfs.write(cjfile,'var x = 2;\n')
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext,root)),await (false))
    })
    await section("a target that is not there is a miss", async function ()
    {
        back = await cached(fpA)
        await nfs.remove(cjfile)
        compare(await (knrd.isCurrent(back,ckfile,cjfile,cktext,root)),await (false))
    })
    await section("and no cache at all is a miss", async function ()
    {
        compare(await (knrd.isCurrent(null,ckfile,cjfile,cktext,root)),await (false))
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
        compare(merged.cache.source[key(ckfile)],more[key(ckfile)])
        compare(merged.cache.target[key(cjfile)],knrd.hash(cjtext))
    })
    await section("a whole build replaces another compiler's cache", async function ()
    {
        await built(fpA,cksrc,cktgt,false)
        await built(fpA,more,cktgt,false)
        whole = await built(fpB,cksrc,cktgt,true)
        compare(whole.ok,true)
        compare(whole.cache.kode,fpB)
        compare(whole.cache.source[key(ckfile)],knrd.hash(cktext))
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
        compare(kept.cache.source[key(ckfile)],cksrc[key(ckfile)])
        compare(kept.cache.source[key(ckfile2)],cksrc[key(ckfile2)])
        compare(kept.cache.target[key(cjfile)],cktgt[key(cjfile)])
        compare(kept.cache.target[key(cjfile2)],cktgt[key(cjfile2)])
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
        compare(healed.source[key(ckfile)],knrd.hash(cktext))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FjaGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvY2FjaGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjs7QUFFVixPQUFPLEtBQUssUUFBUTs7QUFFcEIsZ0JBQU07O1dBQUssS0FBSyxJQUFJLEVBQUc7O0FBRXZCLFFBQVEsTUFBTSxLQUFLLEtBQU07QUFFekIsU0FBUyxNQUFNLEtBQUssTUFBTztBQUMzQixTQUFTLE1BQU0sS0FBSyxNQUFPO0FBRTNCLFVBQVUsTUFBTSxLQUFLLE1BQU87QUFDNUIsVUFBVSxNQUFNLEtBQUssTUFBTztBQUU1QixTQUFTLE1BQU0sS0FBSyxNQUFPO0FBRTNCLFNBQVM7QUFDVCxTQUFTO0FBQ1QsVUFBVTtBQUNWLFVBQVU7QUFFVixNQUFNO0FBQ04sTUFBTTtBQUVOO0FBQ0EsTUFBTSxJQUFJLFdBQVUsS0FBSyxLQUFLO0FBQzlCLE1BQU0sSUFBSSxZQUFXLEtBQUssS0FBSztBQUUvQjtBQUNBLE1BQU0sSUFBSSxXQUFVLEtBQUssS0FBSztBQUM5QixNQUFNLElBQUksWUFBVyxLQUFLLEtBQUs7QUFFL0I7QUFDQSxLQUFLLElBQUksV0FBVTtBQUVuQjtBQUNBLE9BQU8sSUFBSSxXQUFVLE1BQU0sSUFBSTtBQUUvQjtBQUNBLE9BQU8sSUFBSSxXQUFVLE1BQU0sSUFBSTs7QUFFL0I7O1VBRU0sSUFBSSxPQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPLE9BQU87VUFDbEIsSUFBSSxNQUFPLE9BQU87VUFDbEIsSUFBSSxNQUFPLFFBQVE7VUFDbkIsSUFBSSxNQUFPLFFBQVE7aUJBQ25CLElBQUksT0FBTzs7O0FBRWpCLHdCQUFRLElBQUcsTUFBSyxNQUFLOzs7O0lBRWpCLGFBQVMsS0FBSyxVQUFVO0lBQ3hCLFdBQU8sS0FBSyxVQUFVLE9BQVEsS0FBTSxHQUFJLEtBQU0sS0FBTSxLQUFNO1lBRXZELEdBQUksR0FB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
//# sourceURL=../../../kode/konrad/test/cache.kode
