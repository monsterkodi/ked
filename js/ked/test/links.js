var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var click, dir, editor, file, INDEX, INDEXFILE, links, loadIndex, moveTo, moveToCell, onPointer, opened, opens, pasteText, pointers, setup, state, text, underColor, underlined, write

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let clip = kxk.clip

import mode from "../edit/mode.js"

import sue from "../edit/tool/sue.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

import fs from "fs"

editor = ked.editor
setup = editor.setup
state = editor.state
INDEXFILE = ked.testPath('files/index/index.noon')
INDEX = fs.readFileSync(INDEXFILE,'utf8')

write = function (dir, file, text)
{
    return fs.writeFileSync(slash.path(dir,file),text)
}

loadIndex = async function (file = INDEXFILE)
{
    return await ked.loadFile(file)
}

moveTo = function (x, y)
{
    var cr, cx

    ;[cx,cr] = editor.posCell(x,y)
    return editor.onMouse({type:'move',cell:editor.cells.screenForCell(cx,cr)})
}

moveToCell = function (col, row)
{
    return editor.onMouse({type:'move',cell:editor.cells.screenForCell(col,row)})
}

underlined = function (x, y)
{
    var cr, cx, _28_37_

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return _k_.in((((_28_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _28_37_ : '')),'ubis~')
}

underColor = function (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return editor.cells.get_attr(cx,cr)[1]
}

click = function (x, y, mods)
{
    var cr, cx

    ;[cx,cr] = editor.posCell(x,y)
    return editor.onMouse(Object.assign({type:'press',button:'left',count:1,cell:editor.cells.screenForCell(cx,cr)},mods))
}

pasteText = function (text)
{
    var saved

    saved = clip.paste
    clip.paste = function ()
    {
        return text
    }
    state.paste()
    return clip.paste = saved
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
toExport["links"] = async function ()
{
    await section("index.noon", async function ()
    {
        setup({mode:'links'})
        links = mode.get(state,'links')
        await loadIndex()
        await section("a cell finds its link", async function ()
        {
            links.updateLinkAtPos(editor.posCell(3,1))
            compare(links.hoverLink.target,'alpha.kode:3')
            compare(ked.title.titlemsg.text,'alpha.kode:3')
            links.updateLinkAtPos(editor.posCell(9,1))
            compare(links.hoverLink,undefined)
            links.updateLinkAtPos(editor.posCell(2,3))
            compare(links.hoverLink.target,'beta.kode')
            links.updateLinkAtPos()
            compare(links.hoverLink,undefined)
            compare(ked.title.titlemsg.text,undefined)
        })
        await section("index entries and headers", async function ()
        {
            compare(state.linkAt([0,0]).target,'alpha.kode')
            compare(state.linkAt([4,0]).target,'alpha.kode')
            compare(state.linkAt([0,1]),undefined)
            compare(state.linkAt([1,1]).target,'alpha.kode:3')
            compare(state.linkAt([8,1]).target,'alpha.kode:3')
            compare(state.linkAt([9,1]),undefined)
            compare(state.linkAt([10,1]).target,'alpha.kode:8')
            compare(state.linkAt([21,1]).target,'alpha.kode:8')
            compare(state.linkAt([0,3]).target,'beta.kode')
            compare(state.linkAt([3,3]).target,'beta.kode')
            compare(state.linkAt([1,4]).target,'beta.kode:12')
            compare(state.linkAt([9,4]).target,'beta.kode:12')
        })
        await section("hovering a link", async function ()
        {
            pointers = []
            onPointer = function (p)
            {
                return pointers.push(p)
            }
            post.on('pointer',onPointer)
            moveTo(3,1)
            compare(links.hoverLink.target,'alpha.kode:3')
            compare(ked.title.titlemsg.text,'alpha.kode:3')
            compare(pointers.slice(-1)[0],'pointer')
            compare(underlined(3,1),true)
            compare(underColor(3,1),color.values(theme.link.ul))
            compare(underlined(10,1),false)
            moveTo(9,1)
            compare(links.hoverLink,undefined)
            compare(ked.title.titlemsg.text,undefined)
            compare(pointers.slice(-1)[0],'text')
            compare(underlined(3,1),false)
            post.removeListener('pointer',onPointer)
        })
        await section("hovering a scrolled index", async function ()
        {
            state.setView([0,1])
            moveTo(3,1)
            compare(links.hoverLink.target,'alpha.kode:3')
        })
        await section("reloading an index keeps its links", async function ()
        {
            state.setMainCursor(3,1)
            compare(ked.title.titlemsg.text,'alpha.kode:3')
            await ked.reloadFile()
            compare(state.s.sul.length,5)
            compare(state.linkAt([3,1]).target,'alpha.kode:3')
            compare(links.hoverLink.target,'alpha.kode:3')
            compare(ked.title.titlemsg.text,'alpha.kode:3')
        })
        await section("loading keeps the text", async function ()
        {
            compare(state.s.sul.length,5)
            compare(state.isDirty(),false)
            compare(ked.textForSave(INDEXFILE,state.getText()),INDEX)
        })
        await section("cmd+return follows a link", async function ()
        {
            opens = opened()
            state.setMainCursor(14,1)
            ked.key('cmd+return',editor)
            await ked.currentLoad
            opens.stop()
            compare(opens,[['alpha.kode',7,'ind']])
        })
        await section("cmd+click follows a link and drops the hover", async function ()
        {
            await loadIndex()
            moveTo(2,3)
            compare(ked.title.titlemsg.text,'beta.kode')
            opens = opened()
            click(2,3,{})
            compare(opens,[])
            click(2,3,{cmd:true})
            await ked.currentLoad
            opens.stop()
            compare(opens,[['beta.kode',0,'ind']])
            compare(links.hoverLink,undefined)
            compare(ked.title.titlemsg.text,undefined)
        })
        await section("a stopped mode adds no links", async function ()
        {
            mode.stop(state,'links')
            await loadIndex()
            compare(_k_.empty(state.s.sul),true)
            mode.start(state,'links')
        })
    })
    await section("an index keeps its wrap marker", async function ()
    {
        setup({mode:'links'})
        dir = ked.testDir('linkswrap')
        file = slash.path(dir,'index.noon')
        text = sue.ensue(INDEX,[{x:0,y:0,value:[sue.WRAP,-1,1]}])
        write(dir,'index.noon',text)
        await loadIndex(file)
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(ked.textForSave(file,state.getText()),text)
    })
    await section("hovering a wrapped index", async function ()
    {
        setup({mode:'links'})
        links = mode.get(state,'links')
        dir = ked.testDir('linkswraphover')
        file = slash.path(dir,'index.noon')
        write(dir,'index.noon',sue.ensue(INDEX,[{x:0,y:0,value:[sue.WRAP,-1,5]}]))
        await loadIndex(file)
        compare(state.posForCell(15,1),[10,1])
        compare(state.linkAt([10,1,5,-1]).target,'alpha.kode:3')
        compare(state.linkAt([9,1,0,0]).target,'alpha.kode:3')
        compare(state.linkAt([10,1,0,0]).target,'alpha.kode:8')
        compare(state.linkAt([40,1,18,0]).target,'alpha.kode:8')
        moveToCell(15,1)
        compare(links.hoverLink.target,'alpha.kode:3')
        moveToCell(9,1)
        compare(links.hoverLink.target,'alpha.kode:3')
        moveToCell(3,2)
        compare(links.hoverLink.target,'alpha.kode:8')
        moveToCell(15,2)
        compare(links.hoverLink.target,'alpha.kode:8')
        state.setMainCursorAtCell(15,1)
        compare(links.hoverLink.target,'alpha.kode:3')
        state.setMainCursorAtCell(0,2)
        compare(links.hoverLink.target,'alpha.kode:8')
    })
    await section("saving a file keeps its links", async function ()
    {
        setup({mode:'links'})
        dir = ked.testDir('linkssave')
        file = slash.path(dir,'a.txt')
        write(dir,'a.txt','see the docs here\n')
        await ked.loadFile(file)
        state.setSelections([[8,0,12,0]])
        pasteText('https://ked.dev')
        state.deselect()
        state.setMainCursor(9,0)
        compare(ked.title.titlemsg.text,'https://ked.dev')
        await ked.saveFile()
        await ked.reloadFile()
        compare(state.linkAt([9,0]).target,'https://ked.dev')
        compare(links.hoverLink.target,'https://ked.dev')
        compare(ked.title.titlemsg.text,'https://ked.dev')
    })
    await section("link targets", async function ()
    {
        compare(sue.linkTarget('https://ked.dev/a?b=1'),'https://ked.dev/a?b=1')
        compare(sue.linkTarget(' mailto:me@x.org\n'),'mailto:me@x.org')
        compare(sue.linkTarget('/tmp/a.txt'),'/tmp/a.txt')
        compare(sue.linkTarget('~/s/ked/kk'),'~/s/ked/kk')
        compare(sue.linkTarget('../plan/link.md'),'../plan/link.md')
        compare(sue.linkTarget('kode/ked/ked.kode:12:3'),'kode/ked/ked.kode:12:3')
        compare(sue.linkTarget('ked.kode:12'),'ked.kode:12')
        compare(sue.linkTarget('ked.kode'),undefined)
        compare(sue.linkTarget('a.b'),undefined)
        compare(sue.linkTarget('a/b'),undefined)
        compare(sue.linkTarget('two words'),undefined)
        compare(sue.linkTarget('https://a.dev\nb'),undefined)
    })
    await section("resolving targets", async function ()
    {
        compare(sue.resolveLink('https://ked.dev','/d'),{url:'https://ked.dev'})
        compare(sue.resolveLink('ftp://ked.dev/x','/d'),{url:'ftp://ked.dev/x'})
        compare(sue.resolveLink('mailto:me@x.org','/d'),{url:'mailto:me@x.org'})
        compare(sue.resolveLink('file:///tmp/a%20b.txt','/d'),{file:'/tmp/a b.txt',row:0,col:'ind'})
        compare(sue.resolveLink('file:///tmp/a.kode:12','/d'),{file:'/tmp/a.kode',row:11,col:'ind'})
        compare(sue.resolveLink('a.kode:3:5','/d'),{file:'/d/a.kode',row:2,col:4})
        compare(sue.resolveLink('/e/b.md','/d'),{file:'/e/b.md',row:0,col:'ind'})
    })
    await section("pasting a target over a selection", async function ()
    {
        setup({text:'see the docs here',selections:[[8,0,12,0]]})
        pasteText('https://ked.dev')
        compare(state.getText(),'see the docs here')
        compare(state.linkAt([9,0]).target,'https://ked.dev')
        compare(state.linkAt([7,0]),undefined)
        compare(sue.desue(ked.textForSave('a.txt',state.getText())).sue,[{x:8,y:0,value:[60,4,1,'https://ked.dev']}])
        state.undo()
        compare(state.linkAt([9,0]),undefined)
    })
    await section("the cursor behind a link", async function ()
    {
        setup({mode:'links',text:'see the docs here',selections:[[8,0,12,0]]})
        links = mode.get(state,'links')
        pasteText('https://ked.dev')
        state.deselect()
        compare(state.linkAt([12,0]).target,'https://ked.dev')
        compare(state.linkAt([13,0]),undefined)
        compare(state.linkAt([7,0]),undefined)
        state.setMainCursor(12,0)
        compare(links.hoverLink.target,'https://ked.dev')
        compare(ked.title.titlemsg.text,'https://ked.dev')
        state.setMainCursor(13,0)
        compare(links.hoverLink,undefined)
        moveTo(12,0)
        compare(links.hoverLink.target,'https://ked.dev')
        moveTo(13,0)
        compare(links.hoverLink,undefined)
        state.setMainCursor(12,0)
        state.insert('x')
        compare(state.linkAt([13,0]).target,'https://ked.dev')
        compare(links.hoverLink.target,'https://ked.dev')
    })
    await section("relinking replaces the old link", async function ()
    {
        setup({text:'see the docs here',selections:[[8,0,12,0]]})
        pasteText('https://a.dev')
        state.setSelections([[4,0,12,0]])
        pasteText('https://b.dev')
        compare(state.linkAt([5,0]).target,'https://b.dev')
        compare(state.linkAt([9,0]).target,'https://b.dev')
        compare(state.s.sue.length,1)
    })
    await section("a link per selected line", async function ()
    {
        setup({text:'one\ntwo',selections:[[1,0,2,1]]})
        pasteText('/tmp/x.txt')
        compare(state.linkAt([2,0]).target,'/tmp/x.txt')
        compare(state.linkAt([0,1]).target,'/tmp/x.txt')
        compare(state.linkAt([0,0]),undefined)
        compare(state.linkAt([2,1]).target,'/tmp/x.txt')
        compare(state.linkAt([3,1]),undefined)
    })
    await section("plain paste still replaces", async function ()
    {
        setup({text:'see the docs here',mc:[12,0],selections:[[8,0,12,0]]})
        pasteText('words')
        compare(state.getText(),'see the words here')
        setup({text:'go https://a.dev now',mc:[16,0],selections:[[3,0,16,0]]})
        pasteText('https://b.dev')
        compare(state.getText(),'go https://b.dev now')
        compare(_k_.empty(state.s.sue),true)
        setup({text:'ab',mc:[1,0]})
        pasteText('https://b.dev')
        compare(state.getText(),'ahttps://b.devb')
    })
    await section("the hover follows changes of the links", async function ()
    {
        setup({mode:'links',text:'see the docs here',selections:[[8,0,12,0]]})
        links = mode.get(state,'links')
        state.setCursors([[9,0]])
        pasteText('https://ked.dev')
        compare(links.hoverLink.target,'https://ked.dev')
        compare(ked.title.titlemsg.text,'https://ked.dev')
        state.undo()
        compare(links.hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
        state.redo()
        compare(links.hoverLink.target,'https://ked.dev')
        compare(ked.title.titlemsg.text,'https://ked.dev')
        ked.key('shift+alt+c',editor)
        compare(links.hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
    })
    await section("shift+alt+c removes links", async function ()
    {
        setup({text:'see the docs here',selections:[[4,0,12,0]]})
        pasteText('https://ked.dev')
        state.deselect()
        state.setMainCursor(5,0)
        ked.key('shift+alt+c',editor)
        compare(state.linkAt([9,0]),undefined)
        compare(_k_.empty(state.s.sue),true)
        state.undo()
        compare(state.linkAt([9,0]).target,'https://ked.dev')
        state.setSelections([[8,0,12,0]])
        ked.key('shift+alt+c',editor)
        compare(state.linkAt([5,0]).target,'https://ked.dev')
        compare(state.linkAt([9,0]),undefined)
        compare(state.getText(),'see the docs here')
    })
}
toExport["links"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztPQUNILFNBQUE7O0FBRUosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUVoQixZQUFZLElBQUksU0FBUztBQUN6QixRQUFZLEdBQUcsYUFBYSxVQUFVOztBQUV0QyxrQkFBUSxLQUFJLE1BQUs7O1dBQVEsR0FBRyxjQUFjLE1BQU0sS0FBSyxJQUFJLE1BQU07OztBQUUvRCw0QkFBWSxPQUFLOztpQkFBZ0IsSUFBSSxTQUFTOzs7QUFFOUMsbUJBQVMsR0FBRTs7OztNQUNOLEdBQUcsTUFBTSxPQUFPLFFBQVEsRUFBRTtXQUMzQixPQUFPLFNBQVEsS0FBSyxPQUFPLEtBQUssT0FBTyxNQUFNLGNBQWMsR0FBRzs7O0FBRWxFLHVCQUFhLEtBQUk7O1dBQ2IsT0FBTyxTQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sTUFBTSxjQUFjLElBQUk7OztBQUVuRSx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFFBQVEsRUFBRTs2QkFDMUIsT0FBTyxNQUFNLFNBQVMsR0FBRyxJQUFJLHdCQUFLLEtBQU87OztBQUU5Qyx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFFBQVEsRUFBRTtXQUMzQixPQUFPLE1BQU0sU0FBUyxHQUFHLElBQUk7OztBQUVqQyxrQkFBUSxHQUFFLEdBQUU7Ozs7TUFDUCxHQUFHLE1BQU0sT0FBTyxRQUFRLEVBQUU7V0FDM0IsT0FBTyxRQUFRLE9BQU8sUUFBUSxLQUFLLFFBQVEsT0FBTyxPQUFPLE1BQU0sRUFBRSxLQUFLLE9BQU8sTUFBTSxjQUFjLEdBQUcsS0FBSzs7O0FBRTdHLHNCQUFZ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
