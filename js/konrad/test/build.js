var toExport = {}
var build, bundle, count, fix, has, index, isFile, kache, root, sources, src, sub, tgt, top

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import noon from "../../kxk/noon.js"

import sue from "../../ked/edit/tool/sue.js"

sources = {'a.kode':'a = -> 1\n','c.kode':'c = -> 3\n','data.noon':'x  1\n','sub/b.kode':'b = -> 2\n','mod/test/files/fix.kode':'f = -> 4\n'}

bundle = async function (name)
{
    var file, root, text

    root = util.testDir(`knrdbuild/${name}`)
    for (file in sources)
    {
        text = sources[file]
        await nfs.write(slash.path(root,'kode',file),text)
    }
    return root
}

build = async function (root, files = [])
{
    return await knrd(files,{root:root,quiet:true,silent:true})
}

src = function (root, file)
{
    return slash.path(root,'kode',file)
}

tgt = function (root, file)
{
    return slash.path(root,'js',file)
}

isFile = async function (p)
{
    var f

    f = await nfs.isFile(p)
    return (f != null)
}

has = async function (file, text)
{
    var content

    content = await nfs.read(file)
    return content.includes(text)
}

index = async function (root, dir = '')
{
    var text

    text = await nfs.read(slash.path(root,'kode',dir,'index.noon'))
    if (!text)
    {
        return {}
    }
    return noon.parse(sue.desue(text).text)
}
toExport["build"] = async function ()
{
    await section("kode and noon are transpiled into js", async function ()
    {
        root = await bundle('first')
        count = await build(root)
        kache = await knrd.loadCache(knrd.cachePath(root))
        compare(count,4)
        compare(await (has(tgt(root,'a.js'),'return 1')),await (true))
        compare(await (has(tgt(root,'sub/b.js'),'return 2')),await (true))
        compare(await (has(tgt(root,'data.json'),'"x": 1')),await (true))
        compare(Object.keys(kache.source).sort(),['kode/a.kode','kode/c.kode','kode/data.noon','kode/sub/b.kode'])
    })
    await section("test fixtures are not sources", async function ()
    {
        root = await bundle('fixtures')
        await build(root)
        fix = src(root,'mod/test/files/fix.kode')
        compare(await (isFile(tgt(root,'mod/test/files/fix.js'))),await (false))
        compare(await (build(root,[fix])),await (0))
        compare(await (isFile(tgt(root,'mod/test/files/fix.js'))),await (false))
    })
    await section("the sources are indexed", async function ()
    {
        root = await bundle('indexed')
        await build(root)
        top = await index(root)
        sub = await index(root,'sub')
        compare(Object.keys(top),['a','c'])
        compare(sub.b,['1 b'])
    })
    await section("a second build transpiles nothing", async function ()
    {
        root = await bundle('again')
        await build(root)
        compare(await (build(root)),await (0))
    })
    await section("a changed source or target is transpiled again", async function ()
    {
        root = await bundle('changed')
        await build(root)
        await nfs.write(src(root,'a.kode'),'a = -> 5\n')
        await nfs.write(tgt(root,'c.js'),'junk\n')
        count = await build(root)
        compare(count,2)
        compare(await (has(tgt(root,'a.js'),'return 5')),await (true))
        compare(await (has(tgt(root,'c.js'),'return 3')),await (true))
    })
    await section("a single file is built on its own", async function ()
    {
        root = await bundle('single')
        await build(root)
        await nfs.write(src(root,'a.kode'),'a = -> 5\n')
        await nfs.write(src(root,'c.kode'),'c = -> 6\n')
        compare(await (build(root,[src(root,'a.kode')])),await (1))
        compare(await (has(tgt(root,'c.js'),'return 3')),await (true))
    })
    await section("a deleted source takes its js and its index entry along", async function ()
    {
        root = await bundle('deleted')
        await build(root)
        await nfs.remove(src(root,'c.kode'))
        await build(root)
        top = await index(root)
        kache = await knrd.loadCache(knrd.cachePath(root))
        compare(await (isFile(tgt(root,'c.js'))),await (false))
        compare(await (isFile(tgt(root,'a.js'))),await (true))
        compare(Object.keys(top),['a'])
        compare(Object.keys(kache.source).sort(),['kode/a.kode','kode/data.noon','kode/sub/b.kode'])
        compare(Object.keys(kache.target).sort(),['js/a.js','js/data.json','js/sub/b.js'])
    })
    await section("the last source of a folder takes its js along", async function ()
    {
        root = await bundle('emptied')
        await build(root)
        await nfs.remove(src(root,'sub/b.kode'))
        await build(root)
        compare(await (isFile(tgt(root,'sub/b.js'))),await (false))
        compare(await (isFile(slash.path(root,'kode','sub','index.noon'))),await (false))
    })
}
toExport["build"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVpbGQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvYnVpbGQua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjtPQUFxQixXQUFyQjs7T0FDZ0IsVUFBUDs7QUFFbkIsV0FDSSxTQUFjLGFBQ2QsU0FBYyxhQUNkLFlBQWMsU0FDZCxhQUFjLGFBQ2QsMEJBQTJCOztBQUUvQix5QkFBUzs7OztJQUVMLE9BQU8sS0FBSyxxQkFBcUI7U0FDN0IsUUFBYTs7UUFBUixPQUFRO2NBQ1gsSUFBSSxNQUFNLE1BQU0sS0FBSyxLQUFLLE9BQU8sTUFBTTs7V0FDN0M7OztBQUVKLHdCQUFRLE1BQUs7O2lCQUFlLEtBQUssT0FBTyxLQUFLLEtBQUssTUFBTSxLQUFLLE9BQU87OztBQUNwRSxnQkFBUSxNQUFLOztXQUFRLE1BQU0sS0FBSyxLQUFLLE9BQU87OztBQUM1QyxnQkFBUSxNQUFLOztXQUFRLE1BQU0sS0FBSyxLQUFLLEtBQUs7OztBQUUxQyx5QkFBUzs7OztJQUFNLFVBQUssSUFBSSxPQUFPO1lBQUk7OztBQUVuQyxzQkFBTSxNQUFLOzs7O0lBRVAsZ0JBQVcsSUFBSSxLQUFLO1dBQ3BCLFFBQVEsU0FBUzs7O0FBRXJCLHdCQUFRLE1BQUssTUFBSTs7OztJQUViLGFBQVEsSUFBSSxLQUFLLE1BQU0sS0FBSyxLQUFLLE9BQU8sSUFBSTtTQUNoQzs7OztXQUNaLEtBQUssTUFBTSxJQUFJLE1BQU0sTUFBTTs7Ozs7O1FBTXZCLGFBQVMsT0FBTztRQUNoQixjQUFTLE1BQU07UUFDZixjQUFTLEtBQUssVUFBVSxLQUFLLFVBQVU7UUFFRixRQUFyQyxNQUF1QztRQUNILGVBQXBDLElBQUksSUFBSSxLQUFLLFFBQVEsb0JBQWtCO1FBQ0gsZUFBcEMsSUFBSSxJQUFJLEtBQUssWUFBWSxvQkFBYztRQUNILGVBQXBDLElBQUksSUFBSSxLQUFLLGFBQWEsa0JBQWE7UUFDRixRQUFyQyxPQUFPLEtBQUssTUFBTSxRQUFRLFFBQWMsY0FBYyxjQUFjLGlCQUFpQjs7OztRQUlyRixhQUFRLE9BQU87Y0FDYixNQUFNO1FBQ1IsTUFBTSxJQUFJLEtBQUs7UUFFMkIsZUFBMUMsT0FBTyxJQUFJLEtBQUssa0NBQTZCO1FBQ0osZUFBekMsTUFBTSxNQUFNLGNBQWdDO1FBQ0YsZUFBMUMsT0FBTyxJQUFJLEtBQUssa0NBQTZCOzs7O1FBSTdDLGFBQVEsT0FBTztjQUNiLE1BQU07UUFDUixZQUFPLE1BQU07UUFDYixZQUFPLE1BQU0sS0FBSztRQUVBLFFBQWxCLE9BQU8sS0FBSyxNQUFTLElBQUk7UUFDUCxRQUFsQixJQUFJLEdBQWlCOzs7O1FBSXJCLGFBQVEsT0FBTztjQUNiLE1BQU07UUFFSSxlQUFaLE1BQU0sY0FBUzs7OztRQUlmLGFBQVEsT0FBTztjQUNiLE1BQU07Y0FDTixJQUFJLE1BQU0sSUFBSSxLQUFLLFVBQVU7Y0FDN0IsSUFBSSxNQUFNLElBQUksS0FBSyxRQUFRO1FBQzdCLGNBQVMsTUFBTTtRQUVSLFFBQVAsTUFBUztRQUN3QixlQUFqQyxJQUFJLElBQUksS0FBSyxRQUFRLG9CQUFlO1FBQ0gsZUFBakMsSUFBSSxJQUFJLEtBQUssUUFBUSxvQkFBZTs7OztRQUlwQyxhQUFRLE9BQU87Y0FDYixNQUFNO2NBQ04sSUFBSSxNQUFNLElBQUksS0FBSyxVQUFVO2NBQzdCLElBQUksTUFBTSxJQUFJLEtBQUssVUFBVTtRQUVFLGVBQWpDLE1BQU0sTUFBTSxJQUFJLEtBQUssb0JBQWU7UUFDSCxlQUFqQyxJQUFJLElBQUksS0FBSyxRQUFRLG9CQUFlOzs7O1FBSXBDLGFBQVEsT0FBTztjQUNiLE1BQU07Y0FDTixJQUFJLE9BQU8sSUFBSSxLQUFLO2NBQ3BCLE1BQU07UUFDUixZQUFTLE1BQU07UUFDZixjQUFTLEtBQUssVUFBVSxLQUFLLFVBQVU7UUFFZCxlQUF6QixPQUFPLElBQUksS0FBSyxpQkFBWTtRQUNILGVBQXpCLE9BQU8sSUFBSSxLQUFLLGlCQUFZO1FBQ0YsUUFBMUIsT0FBTyxLQUFLLE1BQWlCO1FBQ0ssUUFBbEMsT0FBTyxLQUFLLE1BQU0sUUFBUSxRQUFXLGNBQWMsaUJBQWlCO1FBQ2xDLFFBQWxDLE9BQU8sS0FBSyxNQUFNLFFBQVEsUUFBVyxVQUFVLGVBQWU7Ozs7UUFJOUQsYUFBUSxPQUFPO2NBQ2IsTUFBTTtjQUNOLElBQUksT0FBTyxJQUFJLEtBQUs7Y0FDcEIsTUFBTTtRQUUyQyxlQUFuRCxPQUFPLElBQUksS0FBSyxxQkFBc0M7UUFDSCxlQUFuRCxPQUFPLE1BQU0sS0FBSyxLQUFLLE9BQU8sTUFBTSx1QkFBa0IifQ==
//# sourceURL=../../../kode/konrad/test/build.kode
