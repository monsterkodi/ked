var toExport = {}
var afterNo, back, before, built, cache, cached, cjfile, cjfile2, cjtext, cjtext2, ckache, ckfile, ckfile2, cksrc, cktext, cktext2, cktgt, compiledNo, fpA, fpB, healed, healedOk, junk, junkList, junkMap, kept, merged, more, once, oneSrc, oneTgt, other, root, setupCache, still, whole, wrote

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

root = util.testDir('knrdcache')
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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FjaGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvY2FjaGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjs7QUFFVixPQUFPLEtBQUssUUFBUTtBQUVwQixRQUFRLE1BQU0sS0FBSyxLQUFNO0FBRXpCLFNBQVMsTUFBTSxLQUFLLE1BQU87QUFDM0IsU0FBUyxNQUFNLEtBQUssTUFBTztBQUUzQixVQUFVLE1BQU0sS0FBSyxNQUFPO0FBQzVCLFVBQVUsTUFBTSxLQUFLLE1BQU87QUFFNUIsU0FBUyxNQUFNLEtBQUssTUFBTztBQUUzQixTQUFTO0FBQ1QsU0FBUztBQUNULFVBQVU7QUFDVixVQUFVO0FBRVYsTUFBTTtBQUNOLE1BQU07QUFFTjtBQUNBLE1BQU0sS0FBSyxJQUFJLFdBQVUsS0FBSyxLQUFLO0FBQ25DLE1BQU0sS0FBSyxJQUFJLFlBQVcsS0FBSyxLQUFLO0FBRXBDO0FBQ0EsTUFBTSxLQUFLLElBQUksV0FBVSxLQUFLLEtBQUs7QUFDbkMsTUFBTSxLQUFLLElBQUksWUFBVyxLQUFLLEtBQUs7QUFFcEM7QUFDQSxLQUFLLEtBQUssSUFBSSxXQUFVO0FBRXhCO0FBQ0EsT0FBTyxLQUFLLElBQUksV0FBVSxNQUFNLEtBQUssSUFBSTtBQUV6QztBQUNBLE9BQU8sS0FBSyxJQUFJLFdBQVUsTUFBTSxLQUFLLElBQUk7O0FBRXpDOztVQUVNLElBQUksT0FBTztVQUNYLElBQUksTUFBTztVQUNYLElBQUksTUFBTyxPQUFPO1VBQ2xCLElBQUksTUFBTyxPQUFPO1VBQ2xCLElBQUksTUFBTyxRQUFRO1VBQ25CLElBQUksTUFBTyxRQUFRO2lCQUNuQixJQUFJLE9BQU87OztBQUVqQix3QkFBUSxJQUFHLE1BQUssTUFBSzs7OztJQUVqQixhQUFTLEtBQUssVUFBVTtJQUN4QixXQUFPLEtBQUssVUFBVSxPQUFRLEtBQU0sR0FBSSxLQUFNLEtBQU0sS0FBTTtZQUV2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
//# sourceURL=../../../kode/konrad/test/cache.kode
