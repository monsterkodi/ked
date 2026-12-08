var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var areas, dir, editor, file, files, INDEX, indexDir, loadIndex, moveTo, onPointer, opened, opens, pointers, state, text, underColor, underlined, write

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let sleep = kxk.sleep

import sue from "../edit/tool/sue.js"

import indexlinks from "../index/indexlinks.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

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

moveTo = function (x, y)
{
    var cr, cx

    ;[cx,cr] = editor.linePosCell(y)(x)
    return editor.onMouse({type:'move',cell:editor.cells.screenForPos(cx,cr)})
}

underlined = function (x, y)
{
    var cr, cx, _41_37_

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return (((_41_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _41_37_ : '')).includes('u')
}

underColor = function (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return editor.cells.get_attr(cx,cr)[1]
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
    await section("hovering a link", async function ()
    {
        await loadIndex(slash.path(indexDir('linkhover'),'index.noon'))
        pointers = []
        onPointer = function (p)
        {
            return pointers.push(p)
        }
        post.on('pointer',onPointer)
        moveTo(3,1)
        compare(editor.hoverLink.target,'alpha.kode:3')
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        compare(pointers.slice(-1)[0],'pointer')
        compare(underlined(3,1),true)
        compare(underColor(3,1),color.values(theme.link.ul))
        compare(underlined(10,1),false)
        moveTo(9,1)
        compare(editor.hoverLink,null)
        compare(ked.title.titlemsg.text,undefined)
        compare(pointers.slice(-1)[0],'text')
        compare(underlined(3,1),false)
        post.removeListener('pointer',onPointer)
    })
    await section("opening a file drops the hover", async function ()
    {
        dir = indexDir('linkdrop')
        await loadIndex(slash.path(dir,'index.noon'))
        moveTo(3,1)
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        await ked.loadFile(slash.path(dir,'alpha.kode'))
        compare(editor.hoverLink,null)
        compare(ked.title.titlemsg.text,undefined)
    })
}
toExport["link"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGluay5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9saW5rLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFTO0lBQU07SUFBSztJQUFLOztPQUNoQixVQUFQOztPQUNPLGlCQUFaOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFFaEIsUUFBUTs7Ozs7O0FBUVIsa0JBQVEsS0FBSSxNQUFLOztXQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOzs7QUFFL0QscUJBQVc7Ozs7SUFDUCxNQUFNLElBQUksUUFBUTtJQUNsQixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksV0FBYTtJQUN2QixNQUFNLElBQUksVUFBYTtXQUN2Qjs7O0FBRUosNEJBQVk7Ozs7VUFDTixJQUFJLFNBQVM7U0FDWCxJQUFLLE9BQUk7O3VCQUNFLE1BQU0sRUFBRTs7OztjQUNqQixNQUFNOzs7O0FBRWhCLG1CQUFTLEdBQUU7Ozs7TUFDTixHQUFHLE1BQU0sT0FBTyxZQUFZLEdBQUc7V0FDaEMsT0FBTyxTQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sTUFBTSxhQUFhLEdBQUc7OztBQUVqRSx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRztzQkFDL0IsT0FBTyxNQUFNLFNBQVMsR0FBRyxJQUFJLHdCQUFLLEtBQUksU0FBUzs7O0FBRXBELHVCQUFhLEdBQUU7Ozs7SUFDWCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sWUFBWSxHQUFHO1dBQ2hDLE9BQU8sTUFBTSxTQUFTLEdBQUcsSUFBSTs7O0FBRWpDOzs7O0lBQ0k7SUFDQSxtQkFBVSxNQUFLLEtBQUk7O2VBQVEsTUFBTSxNQUFNLE1BQU0sS0FBSyxNQUFNLElBQUk7O0lBQzVELEtBQUssR0FBRyxZQUFZO0lBQ3BCLE1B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
