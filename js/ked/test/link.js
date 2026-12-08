var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var areas, dir, editor, file, files, INDEX, indexDir, loadIndex, opened, opens, state, text, write

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let sleep = kxk.sleep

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

loadIndex = async function (file)
{
    var i

    await ked.loadFile(file)
    for (i = 0; i < 100; i++)
    {
        if (!_k_.empty(state.s.sul))
        {
            return
        }
        await sleep(5)
    }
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
        await loadIndex(file)
        compare(state.s.sul.length,5)
        compare(state.isDirty(),false)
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
        await loadIndex(file)
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(ked.textForSave(file,state.getText()),text)
    })
}
toExport["link"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGluay5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9saW5rLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFTO0lBQU07SUFBSztJQUFLOztPQUNoQixVQUFQOztPQUNPLGlCQUFaOztPQUNILFNBQUE7O0FBRUosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBRWhCLFFBQVE7Ozs7OztBQVFSLGtCQUFRLEtBQUksTUFBSzs7V0FBUSxHQUFHLGNBQWMsTUFBTSxLQUFLLElBQUksTUFBTTs7O0FBRS9ELHFCQUFXOzs7O0lBQ1AsTUFBTSxJQUFJLFFBQVE7SUFDbEIsTUFBTSxJQUFJLGFBQWE7SUFDdkIsTUFBTSxJQUFJLGFBQWE7SUFDdkIsTUFBTSxJQUFJLFdBQWE7SUFDdkIsTUFBTSxJQUFJLFVBQWE7V0FDdkI7OztBQUVKLDRCQUFZOzs7O1VBQ04sSUFBSSxTQUFTO1NBQ1gsSUFBSyxPQUFJOzt1QkFDRSxNQUFNLEVBQUU7Ozs7Y0FDakIsTUFBTTs7OztBQUVoQjs7OztJQUNJO0lBQ0EsbUJBQVUsTUFBSyxLQUFJOztlQUFRLE1BQU0sTUFBTSxNQUFNLEtBQUssTUFBTSxJQUFJOztJQUM1RCxLQUFLLEdBQUcsWUFBWTtJQUNwQixNQUFNOztlQUFVLEtBQUssZUFBZSxZQUFZOztXQUNoRDs7Ozs7O1FBTUksUUFBUSxXQUFXLE1BQU0sS0FBSyxNQUFNLFFBQVEsTUFBTSxhQUFhLEtBQUs7UUFFOUQsUUFBTixRQUNLLEVBQUUsRUFBRyxFQUFFLEVBQUUsT0FBTyxHQUFHLEVBQUUsRUFBRSxnQkFDdkIsRUFBRSxFQUFHLEVBQUUsRUFBRSxPQUFPLEdBQUcsRUFBRSxFQUFFLGtCQUN2QixFQUFFLEdBQUcsRUFBRSxFQUFFLE9BQU8sR0FBRyxHQUFHLEVBQUUsa0JBQ3hCLEVBQUUsRUFBRyxFQUFFLEVBQUUsT0FBTyxHQUFHLEVBQUUsRUFBRSxhQUN2QixFQUFFLEVBQUcsRUFBRSxFQUFFLE9BQU8sR0FBRyxFQUFFLEVBQUU7Ozs7UUFLZ0MsUUFBNUQsV0FBVyxNQUFNLEtBQUssTUFBTSxRQUFRLEtBQUssWUFBWSxPQUFTOzs7O1FBSTlELGNBQVMsV0FBVyxNQUFNLFNBQVM7UUFFN0IsUUFBTixPQUFTLE1BQU0sYUFBYSxLQUFLOzs7O1FBSWpDLE1BQU8sU0FBUztRQUNoQixPQUFPLE1BQU0sS0FBSyxJQUFJO2NBRXBCLFVBQVU7UUFFZ0IsUUFBNUIsTUFBTSxFQUFFLElBQUksT0FBa0I7UUFDRixRQUE1QixNQUFNLFVBQXdCO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEVBQUUsSUFBSSxPQUFVO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEVBQUUsSUFBSSxPQUFVO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEdBQUcsSUFBSSxPQUFTO1FBQ0YsUUFBNUIsTUFBTSxRQUFRLEVBQUUsSUFBYztRQUNGLFFBQTVCLE1BQU0sUUFBUSxFQUFFLElBQWM7UUFFUSxRQUF0QyxJQUFJLFlBQVksS0FBSyxNQUFNLFdBQWE7UUFFeEMsUUFBUTtRQUNSLE1BQU0sY0FBYyxHQUFHO1FBQ3ZCLElBQUksSUFBSSxhQUFhO1FBQ3JCLE1BQU0sY0FBYyxFQUFFO1FBQ3RCLElBQUksSUFBSSxhQUFhO1FBQ3JCLE1BQU07UUFFQSxRQUFOLFFBQVUsYUFBYSxFQUFFLFFBQVEsVUFBVSxFQUFFOzs7O1FBSTdDLE1BQU8sU0FBUztRQUNoQixPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLE9BQU8sSUFBSSxNQUFNLFFBQVEsRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxHQUFHO1FBQ3BELE1BQU0sSUFBSSxhQUFhO2NBRXJCLFVBQVU7UUFFMEIsUUFBdEMsTUFBTSxRQUFRLEVBQUUsSUFBSSxPQUFvQjtRQUNGLFFBQXRDLElBQUksWUFBWSxLQUFLLE1BQU0sV0FBYSJ9
