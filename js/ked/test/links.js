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
    write(dir,'alpha.js','a\n')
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
        await sleep(50)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7SUFBTTs7T0FDdEIsV0FBWjs7T0FDWSxVQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFFaEIsUUFBUTs7Ozs7O0FBUVIsa0JBQVEsS0FBSSxNQUFLOztXQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOzs7QUFFL0QscUJBQVc7Ozs7SUFDUCxNQUFNLElBQUksUUFBUTtJQUNsQixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksYUFBYTtJQUN2QixNQUFNLElBQUksV0FBYTtJQUN2QixNQUFNLElBQUksWUFBYTtXQUN2Qjs7O0FBRUosNEJBQVk7Ozs7VUFDTixJQUFJLFNBQVM7U0FDWCxJQUFLLE9BQUk7O3VCQUNFLE1BQU0sRUFBRTs7OztjQUNqQixNQUFNOzs7O0FBRWhCLG1CQUFTLEdBQUU7Ozs7TUFDTixHQUFHLE1BQU0sT0FBTyxZQUFZLEdBQUc7V0FDaEMsT0FBTyxTQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sTUFBTSxjQUFjLEdBQUc7OztBQUVsRSx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRzs2QkFDL0IsT0FBTyxNQUFNLFNBQVMsR0FBRyxJQUFJLHdCQUFLLEtBQU87OztBQUU5Qyx1QkFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRztXQUNoQyxPQUFPLE1BQU0sU0FBUyxHQUFHLElBQUk7O0FBRWpDLFFBQVEsT0FBTzs7QUFFZixzQkFBWTs7OztJQUNSLFFBQVEsS0FBSztJQUNiLEtBQUs7O2VBQVc7O0lBQ2hCLE1BQU07V0FDTixLQUFLLFFBQVE7OztBQUVqQjs7OztJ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
