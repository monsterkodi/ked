var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var click, dir, editor, file, INDEX, indexDir, links, loadIndex, moveTo, onPointer, opened, opens, pasteText, pointers, setup, state, text, underColor, underlined, write

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let sleep = kxk.sleep
let clip = kxk.clip

import mode from "../edit/mode.js"

import sue from "../edit/tool/sue.js"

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
    write(dir,'beta.kode','b\n')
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
    var cr, cx, _40_37_

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return _k_.in((((_40_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _40_37_ : '')),'ubis~')
}

underColor = function (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return editor.cells.get_attr(cx,cr)[1]
}
setup = editor.setup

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
    await section("index entries and headers", async function ()
    {
        setup({mode:'links'})
        links = mode.get(state,'links')
        await loadIndex(slash.path(indexDir('linksareas'),'index.noon'))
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
    await section("entries after wide glyphs", async function ()
    {
        setup({mode:'links'})
        dir = ked.testDir('linkswide')
        write(dir,'index.noon','alpha\n 3 ■a😀 8 m\n')
        await loadIndex(slash.path(dir,'index.noon'))
        compare(state.linkAt([1,1]).target,'alpha.kode:3')
        compare(state.linkAt([5,1]).target,'alpha.kode:3')
        compare(state.linkAt([6,1]),undefined)
        compare(state.linkAt([7,1]).target,'alpha.kode:8')
    })
    await section("entries outside a header get no links", async function ()
    {
        setup({mode:'links'})
        dir = ked.testDir('linksorphan')
        write(dir,'index.noon',' 1 a\nalpha\n 3 f\n\n 5 orphan\n')
        await loadIndex(slash.path(dir,'index.noon'))
        compare(state.linkAt([1,0]),undefined)
        compare(state.linkAt([0,1]).target,'alpha.kode')
        compare(state.linkAt([1,2]).target,'alpha.kode:3')
        compare(state.linkAt([1,4]),undefined)
        compare(state.s.sul.length,2)
    })
    await section("loading an index", async function ()
    {
        setup({mode:'links'})
        dir = indexDir('linksload')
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
        compare(opens,[['alpha.kode',7,'ind'],['beta.kode',0,'ind']])
    })
    await section("cmd+click follows a link", async function ()
    {
        setup({mode:'links'})
        await loadIndex(slash.path(indexDir('linksclick'),'index.noon'))
        click = function (mods)
        {
            var cr, cx

            ;[cx,cr] = editor.linePosCell(1)(3)
            return editor.onMouse(Object.assign({type:'press',button:'left',count:1,cell:editor.cells.screenForCell(cx,cr)},mods))
        }
        opens = opened()
        click({})
        click({cmd:true})
        opens.stop()
        compare(opens,[['alpha.kode',2,'ind']])
    })
    await section("a stopped mode adds no links", async function ()
    {
        mode.stop(state,'links')
        await ked.loadFile(slash.path(indexDir('linksstopped'),'index.noon'))
        compare(_k_.empty(state.s.sul),true)
        mode.start(state,'links')
    })
    await section("an index keeps its wrap marker", async function ()
    {
        setup({mode:'links'})
        dir = indexDir('linkswrap')
        file = slash.path(dir,'index.noon')
        text = sue.ensue(INDEX,[{x:0,y:0,value:[sue.WRAP,-1,1]}])
        write(dir,'index.noon',text)
        await loadIndex(file)
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(ked.textForSave(file,state.getText()),text)
    })
    await section("hovering a link", async function ()
    {
        setup({mode:'links'})
        await loadIndex(slash.path(indexDir('linkshover'),'index.noon'))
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
    await section("a cell finds its link", async function ()
    {
        setup({mode:'links'})
        await loadIndex(slash.path(indexDir('linkscell'),'index.noon'))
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
    await section("hovering a scrolled index", async function ()
    {
        setup({mode:'links'})
        await loadIndex(slash.path(indexDir('linksscroll'),'index.noon'))
        state.setView([0,1])
        moveTo(3,1)
        compare(links.hoverLink.target,'alpha.kode:3')
    })
    await section("opening a file drops the hover", async function ()
    {
        setup({mode:'links'})
        dir = indexDir('linksdrop')
        await loadIndex(slash.path(dir,'index.noon'))
        moveTo(3,1)
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        await ked.loadFile(slash.path(dir,'alpha.kode'))
        compare(links.hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
    })
    await section("reloading an index keeps its links", async function ()
    {
        setup({mode:'links'})
        await loadIndex(slash.path(indexDir('linksreload'),'index.noon'))
        state.setMainCursor(3,1)
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        await ked.reloadFile()
        compare(state.s.sul.length,5)
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(links.hoverLink.target,'alpha.kode:3')
        compare(ked.title.titlemsg.text,'alpha.kode:3')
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
        compare(state.linkAt([2,1]),undefined)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7SUFBTTs7T0FDdEIsV0FBWjs7T0FDWSxVQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFFaEIsUUFBUTs7Ozs7O0FBUVIsa0JBQVEsS0FBSSxNQUFLOztXQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOzs7QUFFL0QscUJBQVc7Ozs7SUFDUCxNQUFNLElBQUksUUFBUTtJQUNsQixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksWUFBYTtXQUN2Qjs7O0FBRUosNEJBQVk7Ozs7VUFDTixJQUFJLFNBQVM7U0FDWCxJQUFLLE9BQUk7O3VCQUNFLE1BQU0sRUFBRTs7OztjQUNqQixNQUFNOzs7O0FBRWhCLG1CQUFTLEdBQUU7Ozs7TUFDTixHQUFHLE1BQU0sT0FBTyxZQUFZLEdBQUc7V0FDaEMsT0FBTyxTQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sTUFBTSxjQUFjLEdBQUc7OztBQUVsRSx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRzs2QkFDL0IsT0FBTyxNQUFNLFNBQVMsR0FBRyxJQUFJLHdCQUFLLEtBQU87OztBQUU5Qyx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRztXQUNoQyxPQUFPLE1BQU0sU0FBUyxHQUFHLElBQUk7O0FBRWpDLFFBQVEsT0FBTzs7QUFFZixzQkFBWTs7OztJQUNSLFFBQVEsS0FBSztJQUNiLEtBQUs7O2VBQVc7O0lBQ2hCLE1BQU07V0FDTixLQUFLLFFBQVE7OztBQUVqQjs7OztJQUNJO0lBQ0EsbUJBQVUsTUFBSyxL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
