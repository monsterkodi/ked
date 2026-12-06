var toExport = {}
var broken, done, dry, file, flossed, kept, lists, smelly, where

import fishy from "../util/fishy.js"

import nfs from "../../kxk/nfs.js"
import util from "../../kxk/util.js"


where = function (hits)
{
    return hits.map(function (h)
    {
        return [h.rule,h.line,h.col]
    })
}
lists = `f a, 'x,y' b
g = (a, b=1) -> a
l = [1, f(2, 3)]`
toExport["fishy"] = async function ()
{
    await section("smell finds separator commas", async function ()
    {
        smelly = fishy.smellWalk(lists)
        compare(where(smelly.hits),[['comma',1,3],['comma',2,6],['comma',3,6],['comma',3,11]])
        compare(smelly.score,4)
    })
    await section("commas that separate nothing are not smelly", async function ()
    {
        compare(fishy.smellWalk(`line.split ','
r = /a,b/
for k,v of o ➜ log k`).hits,[])
    })
    await section("a line range limits the hits", async function ()
    {
        compare(where(fishy.smellWalk(lists,{lines:[2,2]}).hits),[['comma',2,6]])
    })
    await section("floss removes them and the js stays the same", async function ()
    {
        flossed = fishy.flossWalk("f a, 'x,y' b\nl = [1,2]")
        compare(flossed.text,"f a 'x,y' b\nl = [1 2]")
        compare(flossed.changed,true)
        compare(flossed.refused,[])
        compare(flossed.diff,[{line:1,before:"f a, 'x,y' b",after:"f a 'x,y' b"},{line:2,before:'l = [1,2]',after:'l = [1 2]'}])
    })
    await section("floss refuses what would change the js", async function ()
    {
        kept = fishy.flossWalk('f a, (b)')
        compare(kept.text,'f a, (b)')
        compare(kept.changed,false)
        compare(where(kept.refused),[['comma',1,3]])
    })
    await section("floss stays inside the line range", async function ()
    {
        compare(fishy.flossWalk(lists,{lines:[3,3]}).text,`f a, 'x,y' b
g = (a, b=1) -> a
l = [1 f(2 3)]`)
    })
    await section("floss finds commas behind emoji and wide characters", async function ()
    {
        compare(fishy.flossWalk("f '😀', 1, '漢字', 2").text,"f '😀' 1 '漢字' 2")
    })
    await section("broken kode smells of nothing and stays as it is", async function ()
    {
        broken = fishy.flossWalk('a = [1, 2')
        compare(broken.text,'a = [1, 2')
        compare(broken.hits,[])
        compare((broken.error != null),true)
    })
    await section("a report names file, line and column", async function ()
    {
        compare(fishy.report(fishy.smellWalk('f a, b',{file:'x.kode'})),'x.kode:1:4 comma separator comma')
    })
    await section("files are smelled and flossed in place", async function ()
    {
        file = util.testFile('fishy/a.kode')
        await nfs.write(file,'f a, b\n')
        dry = await fishy.flossFile(file,{dry:true})
        compare(await (nfs.read(file)),await ('f a, b\n'))
        done = await fishy.flossFile(file)
        compare(await (nfs.read(file)),await ('f a b\n'))
        compare(dry.changed,true)
        compare(done.file,file)
        compare(await (fishy.smellFile(file)),await ({file:file,score:0,hits:[]}))
    })
}
toExport["fishy"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ2dCLFlBQVQ7O09BQ1MsVUFBTjtPQUFVLFdBQVY7OztBQUVWLGtCQUFROztXQUFRLEtBQUssY0FBSzs7Z0JBQU8sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFOzs7QUFFakQsUUFBUTs7Ozs7OztRQVVBLFNBQVMsTUFBTSxVQUFVO1FBRUwsUUFBcEIsTUFBTSxPQUFPLFFBQVcsUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFO1FBQ3hELFFBQXBCLE9BQU8sTUFBZTs7OztRQVFQLFFBSmYsTUFBTSxVQUFVOzt1QkFJUDs7OztRQUl1QyxRQUFoRCxNQUFNLE1BQU0sVUFBVSxPQUFNLE9BQU8sRUFBRSxLQUFJLFFBQVcsUUFBUSxFQUFFOzs7O1FBSTlELFVBQVUsTUFBTSxVQUFVO1FBRVQsUUFBakIsUUFBUSxLQUFXO1FBQ0YsUUFBakIsUUFBUSxRQUFXO1FBQ0YsUUFBakIsUUFBUTtRQUNTLFFBQWpCLFFBQVEsT0FBYSxLQUFLLEVBQUUsT0FBTyxlQUFlLE1BQU0sZ0JBQWdCLEtBQUssRUFBRSxPQUFPLFlBQVksTUFBTTs7OztRQUl4RyxPQUFPLE1BQU0sVUFBVTtRQUVGLFFBQXJCLEtBQUssS0FBa0I7UUFDRixRQUFyQixLQUFLLFFBQWtCO1FBQ0YsUUFBckIsTUFBTSxLQUFLLFdBQWMsUUFBUSxFQUFFOzs7O1FBSU0sUUFBekMsTUFBTSxVQUFVLE9BQU0sT0FBTyxFQUFFLEtBQUksS0FBUTs7Ozs7O1FBUUMsUUFBNUMsTUFBTSxVQUFVLHNCQUFzQixLQUFROzs7O1FBSTlDLFNBQVMsTUFBTSxVQUFVO1FBRVIsUUFBakIsT0FBTyxLQUFZO1FBQ0YsUUFBakIsT0FBTztRQUNVLFNBQWpCLE9BQU8sZUFBWTs7OztRQUlvQyxRQUF2RCxNQUFNLE9BQU8sTUFBTSxVQUFVLFVBQVMsS0FBSyxZQUFjOzs7O1FBSXpELE9BQU8sS0FBSyxTQUFTO2NBQ25CLElBQUksTUFBTSxLQUFLO1FBRWpCLFlBQU8sTUFBTSxVQUFVLE1BQUssSUFBSTtRQUNqQixlQUFmLElBQUksS0FBSyxjQUFTO1FBRWxCLGFBQVEsTUFBTSxVQUFVO1FBQ1QsZUFBZixJQUFJLEtBQUssY0FBUztRQUVKLFFBQWQsSUFBSSxRQUFZO1FBQ0YsUUFBZCxLQUFLLEtBQVc7UUFDTyxlQUF2QixNQUFNLFVBQVUsZUFBVyxLQUFLLEtBQUssTUFBTSxFQUFFIn0=
