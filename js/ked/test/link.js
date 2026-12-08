var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
    return editor.onMouse({type:'move',cell:editor.cells.screenForCell(cx,cr)})
}

underlined = function (x, y)
{
    var cr, cx, _41_37_

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return _k_.in((((_41_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _41_37_ : '')),'ubis~')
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
        compare(editor.hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
        compare(pointers.slice(-1)[0],'text')
        compare(underlined(3,1),false)
        post.removeListener('pointer',onPointer)
    })
    await section("a cell finds its link", async function ()
    {
        await loadIndex(slash.path(indexDir('linkcell'),'index.noon'))
        editor.updateLinkAtPos(editor.posCell(3,1))
        compare(editor.hoverLink.target,'alpha.kode:3')
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        editor.updateLinkAtPos(editor.posCell(9,1))
        compare(editor.hoverLink,undefined)
        editor.updateLinkAtPos(editor.posCell(2,3))
        compare(editor.hoverLink.target,'beta.md')
        editor.updateLinkAtPos()
        compare(editor.hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
    })
    await section("hovering a scrolled index", async function ()
    {
        await loadIndex(slash.path(indexDir('linkscroll'),'index.noon'))
        state.setView([0,1])
        moveTo(3,1)
        compare(editor.hoverLink.target,'alpha.kode:3')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGluay5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9saW5rLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFTO0lBQU07SUFBSztJQUFLOztPQUNoQixVQUFQOztPQUNPLGlCQUFaOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFFaEIsUUFBUTs7Ozs7O0FBUVIsa0JBQVEsS0FBSSxNQUFLOztXQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOzs7QUFFL0QscUJBQVc7Ozs7SUFDUCxNQUFNLElBQUksUUFBUTtJQUNsQixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksV0FBYTtJQUN2QixNQUFNLElBQUksVUFBYTtXQUN2Qjs7O0FBRUosNEJBQVk7Ozs7VUFDTixJQUFJLFNBQVM7U0FDWCxJQUFLLE9BQUk7O3VCQUNFLE1BQU0sRUFBRTs7OztjQUNqQixNQUFNOzs7O0FBRWhCLG1CQUFTLEdBQUU7Ozs7TUFDTixHQUFHLE1BQU0sT0FBTyxZQUFZLEdBQUc7V0FDaEMsT0FBTyxTQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sTUFBTSxjQUFjLEdBQUc7OztBQUVsRSx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRzs2QkFDL0IsT0FBTyxNQUFNLFNBQVMsR0FBRyxJQUFJLHdCQUFLLEtBQU87OztBQUU5Qyx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRztXQUNoQyxPQUFPLE1BQU0sU0FBUyxHQUFHLElBQUk7OztBQUVqQzs7OztJQUNJO0lBQ0EsbUJBQVUsTUFBSyxLQUFJOztlQUFRLE1BQU0sTUFBTSxNQUFNLEtBQUssTUFBTSxJQUFJOztJQUM1RCxLQUFLLEdBQUcsWUFBWTtJQUNwQixNQUFNOztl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
