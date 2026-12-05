var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var after, back, before, built, cache, cached, changed, current, file, fpA, fpB, fresh, hashes, healed, healedOk, junkList, junkMap, kache, kept, key, loaded, merged, none, once, other, root, setupCache, srcs, still, texts, tgts, whole, wrote

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

root = util.testDir('knrdcache')
cache = slash.path(root,'cache')
kache = slash.path(cache,'.kkache')
texts = {'x.kode':'x = 1\n','x.js':'var x = 1;\n','y.kode':'y = 2\n','y.js':'var y = 2;\n'}

file = function (name)
{
    return slash.path(cache,name)
}

key = function (name)
{
    return knrd.rel(file(name),root)
}

hashes = function (...names)
{
    var name, out

    out = {}
    var list = _k_.list(names)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        name = list[_a_]
        out[key(name)] = knrd.hash(texts[name])
    }
    return out
}
fpA = 'a'.repeat(40)
fpB = 'b'.repeat(40)
srcs = hashes('x.kode','y.kode')
tgts = hashes('x.js','y.js')
changed = {}
changed[key('x.kode')] = 'c'.repeat(40)

setupCache = async function ()
{
    var name, text

    await nfs.remove(cache)
    for (name in texts)
    {
        text = texts[name]
        await nfs.write(file(name),text)
    }
}

built = async function (fp, s, t, whole)
{
    var back, ok

    back = await knrd.loadCache(kache)
    ok = await knrd.saveCache(kache,back,fp,true,s,t,whole)
    return {ok:ok,cache:await knrd.loadCache(kache)}
}

cached = async function (fp)
{
    await setupCache()
    await knrd.saveCache(kache,null,fp,true,srcs,tgts,false)
    return await knrd.loadCache(kache)
}

current = async function (back, text = texts['x.kode'])
{
    return await knrd.isCurrent(back,file('x.kode'),file('x.js'),text,root)
}
toExport["cache"] = async function ()
{
    await section("it round trips through noon", async function ()
    {
        await setupCache()
        wrote = await knrd.saveCache(kache,null,fpA,true,srcs,tgts)
        back = await knrd.loadCache(kache)
        compare(wrote,true)
        compare(back.kode,fpA)
        compare(back.srcmap,true)
        compare(back.source,srcs)
        compare(back.target,tgts)
    })
    await section("a file that is not there is not a cache", async function ()
    {
        compare(await (knrd.loadCache(file('nowhere'))),await (null))
    })
    await section("rubbish is not a cache and gets replaced", async function ()
    {
        await setupCache()
        await nfs.write(kache,'kode   not\n\tsource\n')
        junkMap = await knrd.loadCache(kache)
        await nfs.write(kache,'- not a cache at all\n')
        junkList = await knrd.loadCache(kache)
        healedOk = await knrd.saveCache(kache,junkList,fpA,true,srcs,tgts)
        healed = await knrd.loadCache(kache)
        compare(knrd.shaped(junkList),false)
        compare(knrd.shaped(junkMap),false)
        compare(knrd.usable(junkMap,fpA,true),false)
        compare(healedOk,true)
        compare(healed.kode,fpA)
        compare(healed.source,srcs)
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
        compare(await (current(back)),await (true))
        compare(await (current(back,'x = 2\n')),await (false))
        compare(await (current(null)),await (false))
        await nfs.write(file('x.js'),'var x = 2;\n')
        compare(await (current(back)),await (false))
        await nfs.remove(file('x.js'))
        compare(await (current(back)),await (false))
    })
    await section("builds by two compilers", async function ()
    {
        await setupCache()
        once = await built(fpA,srcs,tgts,false)
        before = await nfs.read(kache)
        none = await knrd.saveCache(kache,once.cache,fpA,true,{},{})
        after = await nfs.read(kache)
        compare(none,false)
        compare(after,before)
        other = await built(fpB,srcs,tgts,false)
        compare(other.ok,false)
        compare(other.cache.kode,fpA)
        merged = await built(fpA,changed,tgts,false)
        compare(merged.ok,true)
        compare(merged.cache.source[key('x.kode')],changed[key('x.kode')])
        compare(merged.cache.target,tgts)
        whole = await built(fpB,srcs,tgts,true)
        compare(whole.ok,true)
        compare(whole.cache.kode,fpB)
        compare(whole.cache.source,srcs)
        still = await built(fpA,srcs,tgts,false)
        compare(still.ok,false)
        compare(still.cache.kode,fpB)
        kept = await built(fpB,hashes('x.kode'),hashes('x.js'),true)
        compare(kept.ok,true)
        compare(kept.cache.source,srcs)
        compare(kept.cache.target,tgts)
    })
    await section("the cache lives beside the sources it describes", async function ()
    {
        compare(knrd.cachePath(root),slash.path(root,'kode/.kkache'))
    })
    await section("a cache from another compiler is stale", async function ()
    {
        compare(await (knrd.stale(root)),await (false))
        loaded = await knrd.compilerFingerprint()
        await knrd.saveCache(knrd.cachePath(root),null,loaded,true,srcs,tgts)
        fresh = await knrd.stale(root)
        await knrd.saveCache(knrd.cachePath(root),null,fpA,true,srcs,tgts,true)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FjaGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvY2FjaGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOztBQUVWLE9BQVEsS0FBSyxRQUFRO0FBQ3JCLFFBQVEsTUFBTSxLQUFLLEtBQUs7QUFDeEIsUUFBUSxNQUFNLEtBQUssTUFBTTtBQUV6QixTQUNJLFNBQVUsVUFDVixPQUFVLGVBQ1YsU0FBVSxVQUNWLE9BQVU7O0FBRWQsaUJBQU87O1dBQVEsTUFBTSxLQUFLLE1BQU07OztBQUNoQyxnQkFBTzs7V0FBUSxLQUFLLElBQUksS0FBSyxNQUFNOzs7QUFFbkMsc0JBQVM7Ozs7SUFFTDt3QkFDWTs7O1FBQVI7UUFBZ0IsSUFBSSxJQUFJLFNBQVEsS0FBSyxLQUFLLE1BQU07O1dBQ3BEOztBQUVKLE1BQU0sSUFBSSxPQUFPO0FBQ2pCLE1BQU0sSUFBSSxPQUFPO0FBRWpCLE9BQU8sT0FBTyxTQUFTO0FBQ3ZCLE9BQU8sT0FBTyxPQUFPO0FBRXJCO0FBQ0EsUUFBUSxJQUFJLGFBQVksSUFBSSxPQUFPOztBQUVuQzs7OztVQUVNLElBQUksT0FBTztTQUNULFFBQWE7O1FBQVIsT0FBUTtjQUFVLElBQUksTUFBTSxLQUFLLE1BQU07Ozs7QUFFcEQsd0JBQVEsSUFBRyxHQUFFLEdBQUU7Ozs7SUFFWCxhQUFRLEtBQUssVUFBVTtJQUN2QixXQUFRLEtBQUssVUFBVSxNQUFNLEtBQUssR0FBRyxLQUFLLEVBQUUsRUFBRTtZQUUzQyxHQUFJLEdBQUcsWUFBUyxLQUFLLFVBQVU7OztBQUV0Qyx5QkFBUzs7VUFFSDtVQUNBLEtBQUssVUFBVSxNQUFNLEtBQUssR0FBRyxLQUFLLEtBQUssS0FBSztpQkFDMUMsS0FBSyxVQUFVOzs7QUFFdkIsMEJBQVcsTUFBTSxPQUFLLE1BQU07O2lCQUFpQixLQUFLLFVBQVUsS0FBSyxLQUFLLFVBQVUsS0FBSyxRQUFRLEtBQUs7Ozs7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
//# sourceURL=../../../kode/konrad/test/cache.kode
