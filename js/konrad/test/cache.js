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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FjaGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvY2FjaGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjs7QUFFVixPQUFPLEtBQUssUUFBUTs7QUFFcEIsZ0JBQU07O1dBQUssS0FBSyxJQUFJLEVBQUc7O0FBRXZCLFFBQVEsTUFBTSxLQUFLLEtBQU07QUFFekIsU0FBUyxNQUFNLEtBQUssTUFBTztBQUMzQixTQUFTLE1BQU0sS0FBSyxNQUFPO0FBRTNCLFVBQVUsTUFBTSxLQUFLLE1BQU87QUFDNUIsVUFBVSxNQUFNLEtBQUssTUFBTztBQUU1QixTQUFTLE1BQU0sS0FBSyxNQUFPO0FBRTNCLFNBQVM7QUFDVCxTQUFTO0FBQ1QsVUFBVTtBQUNWLFVBQVU7QUFFVixNQUFNO0FBQ04sTUFBTTtBQUVOO0FBQ0EsTUFBTSxJQUFJLFdBQVUsS0FBSyxLQUFLO0FBQzlCLE1BQU0sSUFBSSxZQUFXLEtBQUssS0FBSztBQUUvQjtBQUNBLE1BQU0sSUFBSSxXQUFVLEtBQUssS0FBSztBQUM5QixNQUFNLElBQUksWUFBVyxLQUFLLEtBQUs7QUFFL0I7QUFDQSxLQUFLLElBQUksV0FBVTtBQUVuQjtBQUNBLE9BQU8sSUFBSSxXQUFVLE1BQU0sSUFBSTtBQUUvQjtBQUNBLE9BQU8sSUFBSSxXQUFVLE1BQU0sSUFBSTs7QUFFL0I7O1VBRU0sSUFBSSxPQUFPO1VBQ1gsSUFBSSxNQUFPO1VBQ1gsSUFBSSxNQUFPLE9BQU87VUFDbEIsSUFBSSxNQUFPLE9BQU87VUFDbEIsSUFBSSxNQUFPLFFBQVE7VUFDbkIsSUFBSSxNQUFPLFFBQVE7aUJBQ25CLElBQUksT0FBTzs7O0FBRWpCLHdCQUFRLElBQUcsTUFBSyxNQUFLOzs7O0lBRWpCLGFBQVMsS0FBSyxVQUFVO0lBQ3hCLFdBQU8sS0FBSyxVQUFVLE9BQVEsS0FBTSxHQUFJLEtBQU0sS0FBTSxLQUFNO1lBRXZELEdBQUksR0FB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
//# sourceURL=../../../kode/konrad/test/cache.kode
