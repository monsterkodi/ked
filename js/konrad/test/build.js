var toExport = {}
var count, fix, kache, root, sources, sub, top

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import noon from "../../kxk/noon.js"

import sue from "../../ked/edit/tool/sue.js"

sources = {'a.kode':'a = -> 1\n','c.kode':'c = -> 3\n','data.noon':'x  1\n','sub/b.kode':'b = -> 2\n','mod/test/files/fix.kode':'f = -> 4\n'}

async function bundle (name)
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

async function build (root, files = [])
{
    return await knrd(files,{root:root,quiet:true,silent:true})
}

function src (root, file)
{
    return slash.path(root,'kode',file)
}

function tgt (root, file)
{
    return slash.path(root,'js',file)
}

async function isFile (p)
{
    var f

    f = await nfs.isFile(p)
    return (f != null)
}

async function has (file, text)
{
    var content

    content = await nfs.read(file)
    return content.includes(text)
}

async function index (root, dir = '')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVpbGQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvYnVpbGQua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ08sV0FBQTs7T0FDUyxVQUFOO09BQVUsWUFBVjtPQUFnQixXQUFoQjtPQUFxQixXQUFyQjs7T0FDZ0IsVUFBUDs7QUFFbkIsV0FDSSxTQUFjLGFBQ2QsU0FBYyxhQUNkLFlBQWMsU0FDZCxhQUFjLGFBQ2QsMEJBQTJCOztlQUUvQixRQUFTOzs7O0lBRUwsT0FBTyxLQUFLLHFCQUFxQjtTQUM3QixRQUFhOztRQUFSLE9BQVE7Y0FDWCxJQUFJLE1BQU0sTUFBTSxLQUFLLEtBQUssT0FBTyxNQUFNOztXQUM3Qzs7O2VBRUosT0FBUSxNQUFLOztpQkFBZSxLQUFLLE9BQU8sS0FBSyxLQUFLLE1BQU0sS0FBSyxPQUFPOzs7U0FDcEUsS0FBUSxNQUFLOztXQUFRLE1BQU0sS0FBSyxLQUFLLE9BQU87OztTQUM1QyxLQUFRLE1BQUs7O1dBQVEsTUFBTSxLQUFLLEtBQUssS0FBSzs7O2VBRTFDLFFBQVM7Ozs7SUFBTSxVQUFLLElBQUksT0FBTztZQUFJOzs7ZUFFbkMsS0FBTSxNQUFLOzs7O0lBRVAsZ0JBQVcsSUFBSSxLQUFLO1dBQ3BCLFFBQVEsU0FBUzs7O2VBRXJCLE9BQVEsTUFBSyxNQUFJOzs7O0lBRWIsYUFBUSxJQUFJLEtBQUssTUFBTSxLQUFLLEtBQUssT0FBTyxJQUFJO1NBQ2hDOzs7O1dBQ1osS0FBSyxNQUFNLElBQUksTUFBTSxNQUFNOzs7Ozs7UUFNdkIsYUFBUyxPQUFPO1FBQ2hCLGNBQVMsTUFBTTtRQUNmLGNBQVMsS0FBSyxVQUFVLEtBQUssVUFBVTtRQUVGLFFBQXJDLE1BQXVDO1FBQ0gsZUFBcEMsSUFBSSxJQUFJLEtBQUssUUFBUSxvQkFBa0I7UUFDSCxlQUFwQyxJQUFJLElBQUksS0FBSyxZQUFZLG9CQUFjO1FBQ0gsZUFBcEMsSUFBSSxJQUFJLEtBQUssYUFBYSxrQkFBYTtRQUNGLFFBQXJDLE9BQU8sS0FBSyxNQUFNLFFBQVEsUUFBYyxjQUFjLGNBQWMsaUJBQWlCOzs7O1FBSXJGLGFBQVEsT0FBTztjQUNiLE1BQU07UUFDUixNQUFNLElBQUksS0FBSztRQUUyQixlQUExQyxPQUFPLElBQUksS0FBSyxrQ0FBNkI7UUFDSixlQUF6QyxNQUFNLE1BQU0sY0FBZ0M7UUFDRixlQUExQyxPQUFPLElBQUksS0FBSyxrQ0FBNkI7Ozs7UUFJN0MsYUFBUSxPQUFPO2NBQ2IsTUFBTTtRQUNSLFlBQU8sTUFBTTtRQUNiLFlBQU8sTUFBTSxLQUFLO1FBRUEsUUFBbEIsT0FBTyxLQUFLLE1BQVMsSUFBSTtRQUNQLFFBQWxCLElBQUksR0FBaUI7Ozs7UUFJckIsYUFBUSxPQUFPO2NBQ2IsTUFBTTtRQUVJLGVBQVosTUFBTSxjQUFTOzs7O1FBSWYsYUFBUSxPQUFPO2NBQ2IsTUFBTTtjQUNOLElBQUksTUFBTSxJQUFJLEtBQUssVUFBVTtjQUM3QixJQUFJLE1BQU0sSUFBSSxLQUFLLFFBQVE7UUFDN0IsY0FBUyxNQUFNO1FBRVIsUUFBUCxNQUFTO1FBQ3dCLGVBQWpDLElBQUksSUFBSSxLQUFLLFFBQVEsb0JBQWU7UUFDSCxlQUFqQyxJQUFJLElBQUksS0FBSyxRQUFRLG9CQUFlOzs7O1FBSXBDLGFBQVEsT0FBTztjQUNiLE1BQU07Y0FDTixJQUFJLE1BQU0sSUFBSSxLQUFLLFVBQVU7Y0FDN0IsSUFBSSxNQUFNLElBQUksS0FBSyxVQUFVO1FBRUUsZUFBakMsTUFBTSxNQUFNLElBQUksS0FBSyxvQkFBZTtRQUNILGVBQWpDLElBQUksSUFBSSxLQUFLLFFBQVEsb0JBQWU7Ozs7UUFJcEMsYUFBUSxPQUFPO2NBQ2IsTUFBTTtjQUNOLElBQUksT0FBTyxJQUFJLEtBQUs7Y0FDcEIsTUFBTTtRQUNSLFlBQVMsTUFBTTtRQUNmLGNBQVMsS0FBSyxVQUFVLEtBQUssVUFBVTtRQUVkLGVBQXpCLE9BQU8sSUFBSSxLQUFLLGlCQUFZO1FBQ0gsZUFBekIsT0FBTyxJQUFJLEtBQUssaUJBQVk7UUFDRixRQUExQixPQUFPLEtBQUssTUFBaUI7UUFDSyxRQUFsQyxPQUFPLEtBQUssTUFBTSxRQUFRLFFBQVcsY0FBYyxpQkFBaUI7UUFDbEMsUUFBbEMsT0FBTyxLQUFLLE1BQU0sUUFBUSxRQUFXLFVBQVUsZUFBZTs7OztRQUk5RCxhQUFRLE9BQU87Y0FDYixNQUFNO2NBQ04sSUFBSSxPQUFPLElBQUksS0FBSztjQUNwQixNQUFNO1FBRTJDLGVBQW5ELE9BQU8sSUFBSSxLQUFLLHFCQUFzQztRQUNILGVBQW5ELE9BQU8sTUFBTSxLQUFLLEtBQUssT0FBTyxNQUFNLHVCQUFrQiJ9
