var toExport = {}
var areas, dir, editor, file, files, INDEX, indexDir, opened, opens, state, text, write

import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import sue from "../edit/tool/sue.js"

import indexlinks from "../index/indexlinks.js"

import fs from "fs"

editor = ked.editor
state = editor.state
INDEX = `alpha
 3 ■alpha 8 method a b

beta
 12 func x`

write = function (dir, file, text)
{
    return fs.writeFileSync(slash.path(dir,file),text)
}

indexDir = function (name)
{
    var dir

    dir = ked.testDir(name)
    write(dir,'index.noon',INDEX)
    write(dir,'alpha.kode','a\n')
    write(dir,'alpha.js','a\n')
    write(dir,'beta.md','b\n')
    return dir
}

opened = function ()
{
    var onOpen, opens

    opens = []
    onOpen = function (file, row, col)
    {
        return opens.push([slash.file(file),row,col])
    }
    post.on('file.open',onOpen)
    opens.stop = function ()
    {
        return post.removeListener('file.open',onOpen)
    }
    return opens
}
toExport["link"] = async function ()
{
    await section("index entries and headers", async function ()
    {
        areas = indexlinks.areas(kseg.segls(INDEX),{alpha:'alpha.kode',beta:'beta.md'})
        compare(areas,[{x:0,y:0,value:[60,5,1,'alpha.kode']},{x:1,y:1,value:[60,8,1,'alpha.kode:3']},{x:10,y:1,value:[60,12,1,'alpha.kode:8']},{x:0,y:3,value:[60,4,1,'beta.md']},{x:1,y:4,value:[60,9,1,'beta.md:12']}])
    })
    await section("unknown files get no links", async function ()
    {
        compare(indexlinks.areas(kseg.segls(INDEX),{beta:'beta.md'}).length,2)
    })
    await section("index files prefer kode", async function ()
    {
        files = await indexlinks.files(indexDir('linkfiles'))
        compare(files,{alpha:'alpha.kode',beta:'beta.md'})
    })
    await section("loading an index", async function ()
    {
        dir = indexDir('linkload')
        file = slash.path(dir,'index.noon')
        await ked.loadFile(file)
        compare(state.linkAt([0,0]).target,'alpha.kode')
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(state.linkAt([20,1]).target,'alpha.kode:8')
        compare(state.linkAt([0,2]),undefined)
        compare(state.linkAt([9,1]),undefined)
        compare(ked.textForSave(file,state.getText()),INDEX)
        opens = opened()
        state.setMainCursor(14,1)
        ked.key('cmd+return',editor)
        state.setMainCursor(2,3)
        ked.key('cmd+return',editor)
        opens.stop()
        compare(opens,[['alpha.kode',7,'ind'],['beta.md',0,'ind']])
    })
    await section("an index keeps its wrap marker", async function ()
    {
        dir = indexDir('linkwrap')
        file = slash.path(dir,'index.noon')
        text = sue.ensue(INDEX,[{x:0,y:0,value:[sue.WRAP,-1,1]}])
        write(dir,'index.noon',text)
        await ked.loadFile(file)
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(ked.textForSave(file,state.getText()),text)
    })
}
toExport["link"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGluay5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9saW5rLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFtQixZQUFUO09BQWUsV0FBZjtPQUFvQixXQUFwQjs7T0FDUyxVQUFQOztPQUNPLGlCQUFaOztPQUNILFNBQUE7O0FBRUosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBRWhCLFFBQVE7Ozs7OztBQVFSLGtCQUFRLEtBQUksTUFBSzs7V0FBUSxHQUFHLGNBQWMsTUFBTSxLQUFLLElBQUksTUFBTTs7O0FBRS9ELHFCQUFXOzs7O0lBQ1AsTUFBTSxJQUFJLFFBQVE7SUFDbEIsTUFBTSxJQUFJLGFBQWE7SUFDdkIsTUFBTSxJQUFJLGFBQWE7SUFDdkIsTUFBTSxJQUFJLFdBQWE7SUFDdkIsTUFBTSxJQUFJLFVBQWE7V0FDdkI7OztBQUVKOzs7O0lBQ0k7SUFDQSxtQkFBVSxNQUFLLEtBQUk7O2VBQVEsTUFBTSxNQUFNLE1BQU0sS0FBSyxNQUFNLElBQUk7O0lBQzVELEtBQUssR0FBRyxZQUFZO0lBQ3BCLE1BQU07O2VBQVUsS0FBSyxlQUFlLFlBQVk7O1dBQ2hEOzs7Ozs7UUFNSSxRQUFRLFdBQVcsTUFBTSxLQUFLLE1BQU0sUUFBUSxNQUFNLGFBQWEsS0FBSztRQUU5RCxRQUFOLFFBQ0ssRUFBRSxFQUFHLEVBQUUsRUFBRSxPQUFPLEdBQUcsRUFBRSxFQUFFLGdCQUN2QixFQUFFLEVBQUcsRUFBRSxFQUFFLE9BQU8sR0FBRyxFQUFFLEVBQUUsa0JBQ3ZCLEVBQUUsR0FBRyxFQUFFLEVBQUUsT0FBTyxHQUFHLEdBQUcsRUFBRSxrQkFDeEIsRUFBRSxFQUFHLEVBQUUsRUFBRSxPQUFPLEdBQUcsRUFBRSxFQUFFLGFBQ3ZCLEVBQUUsRUFBRyxFQUFFLEVBQUUsT0FBTyxHQUFHLEVBQUUsRUFBRTs7OztRQUtnQyxRQUE1RCxXQUFXLE1BQU0sS0FBSyxNQUFNLFFBQVEsS0FBSyxZQUFZLE9BQVM7Ozs7UUFJOUQsY0FBUyxXQUFXLE1BQU0sU0FBUztRQUU3QixRQUFOLE9BQVMsTUFBTSxhQUFhLEtBQUs7Ozs7UUFJakMsTUFBTyxTQUFTO1FBQ2hCLE9BQU8sTUFBTSxLQUFLLElBQUk7Y0FFcEIsSUFBSSxTQUFTO1FBRWEsUUFBNUIsTUFBTSxRQUFRLEVBQUUsSUFBSSxPQUFVO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEVBQUUsSUFBSSxPQUFVO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEdBQUcsSUFBSSxPQUFTO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEVBQUUsSUFBYztRQUNGLFFBQTVCLE1BQU0sUUFBUSxFQUFFLElBQWM7UUFFUSxRQUF0QyxJQUFJLFlBQVksS0FBSyxNQUFNLFdBQWE7UUFFeEMsUUFBUTtRQUNSLE1BQU0sY0FBYyxHQUFHO1FBQ3ZCLElBQUksSUFBSSxhQUFhO1FBQ3JCLE1BQU0sY0FBYyxFQUFFO1FBQ3RCLElBQUksSUFBSSxhQUFhO1FBQ3JCLE1BQU07UUFFQSxRQUFOLFFBQVUsYUFBYSxFQUFFLFFBQVEsVUFBVSxFQUFFOzs7O1FBSTdDLE1BQU8sU0FBUztRQUNoQixPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLE9BQU8sSUFBSSxNQUFNLFFBQVEsRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxHQUFHO1FBQ3BELE1BQU0sSUFBSSxhQUFhO2NBRXJCLElBQUksU0FBUztRQUV1QixRQUF0QyxNQUFNLFFBQVEsRUFBRSxJQUFJLE9BQW9CO1FBQ0YsUUFBdEMsSUFBSSxZQUFZLEtBQUssTUFBTSxXQUFhIn0=
