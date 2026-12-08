var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var areas, dir, editor, file, INDEX, indexDir, links, loadIndex, moveTo, onPointer, opened, opens, pasteText, pointers, setup, state, text, underColor, underlined, write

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

links = function ()
{
    mode.start(state,'links')
    return mode.get(state,'links')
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
    var cr, cx, _45_37_

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return _k_.in((((_45_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _45_37_ : '')),'ubis~')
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
        areas = links().areas(kseg.segls(INDEX),{alpha:'alpha.kode',beta:'beta.md'})
        compare(areas,[{x:0,y:0,value:[60,5,1,'alpha.kode']},{x:1,y:1,value:[60,8,1,'alpha.kode:3']},{x:10,y:1,value:[60,12,1,'alpha.kode:8']},{x:0,y:3,value:[60,4,1,'beta.md']},{x:1,y:4,value:[60,9,1,'beta.md:12']}])
    })
    await section("unknown files get no links", async function ()
    {
        compare(links().areas(kseg.segls(INDEX),{beta:'beta.md'}).length,2)
    })
    await section("headers name kode files", async function ()
    {
        setup({text:INDEX})
        compare(links().parseIndexFiles(),{alpha:'alpha.kode',beta:'beta.kode'})
        setup({text:'\n  1 x\n'})
        compare(links().parseIndexFiles(),{})
    })
    await section("loading an index", async function ()
    {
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
    await section("a stopped mode adds no links", async function ()
    {
        links()
        mode.stop(state,'links')
        await ked.loadFile(slash.path(indexDir('linksstopped'),'index.noon'))
        await sleep(50)
        compare(_k_.empty(state.s.sul),true)
        mode.start(state,'links')
    })
    await section("an index keeps its wrap marker", async function ()
    {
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
        await loadIndex(slash.path(indexDir('linkshover'),'index.noon'))
        pointers = []
        onPointer = function (p)
        {
            return pointers.push(p)
        }
        post.on('pointer',onPointer)
        moveTo(3,1)
        compare(links().hoverLink.target,'alpha.kode:3')
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        compare(pointers.slice(-1)[0],'pointer')
        compare(underlined(3,1),true)
        compare(underColor(3,1),color.values(theme.link.ul))
        compare(underlined(10,1),false)
        moveTo(9,1)
        compare(links().hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
        compare(pointers.slice(-1)[0],'text')
        compare(underlined(3,1),false)
        post.removeListener('pointer',onPointer)
    })
    await section("a cell finds its link", async function ()
    {
        await loadIndex(slash.path(indexDir('linkscell'),'index.noon'))
        links().updateLinkAtPos(editor.posCell(3,1))
        compare(links().hoverLink.target,'alpha.kode:3')
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        links().updateLinkAtPos(editor.posCell(9,1))
        compare(links().hoverLink,undefined)
        links().updateLinkAtPos(editor.posCell(2,3))
        compare(links().hoverLink.target,'beta.kode')
        links().updateLinkAtPos()
        compare(links().hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
    })
    await section("hovering a scrolled index", async function ()
    {
        await loadIndex(slash.path(indexDir('linksscroll'),'index.noon'))
        state.setView([0,1])
        moveTo(3,1)
        compare(links().hoverLink.target,'alpha.kode:3')
    })
    await section("opening a file drops the hover", async function ()
    {
        dir = indexDir('linksdrop')
        await loadIndex(slash.path(dir,'index.noon'))
        moveTo(3,1)
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        await ked.loadFile(slash.path(dir,'alpha.kode'))
        compare(links().hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
    })
    await section("reloading an index keeps its links", async function ()
    {
        await loadIndex(slash.path(indexDir('linksreload'),'index.noon'))
        state.setMainCursor(3,1)
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        await ked.reloadFile()
        compare(state.s.sul.length,5)
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(links().hoverLink.target,'alpha.kode:3')
        compare(ked.title.titlemsg.text,'alpha.kode:3')
    })
    await section("saving a file keeps its links", async function ()
    {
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
        compare(links().hoverLink.target,'https://ked.dev')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7SUFBTTs7T0FDdEIsV0FBWjs7T0FDWSxVQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFFaEIsUUFBUTs7Ozs7O0FBUVIsa0JBQVEsS0FBSSxNQUFLOztXQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOzs7QUFFL0Q7O0lBQ0ksS0FBSyxNQUFNLE1BQU07V0FDakIsS0FBSyxJQUFJLE1BQU07OztBQUVuQixxQkFBVzs7OztJQUNQLE1BQU0sSUFBSSxRQUFRO0lBQ2xCLE1BQU0sSUFBSSxhQUFhO0lBQ3ZCLE1BQU0sSUFBSSxhQUFhO0lBQ3ZCLE1BQU0sSUFBSSxXQUFhO0lBQ3ZCLE1BQU0sSUFBSSxZQUFhO1dBQ3ZCOzs7QUFFSiw0QkFBWTs7OztVQUNOLElBQUksU0FBUztTQUNYLElBQUssT0FBSTs7dUJBQ0UsTUFBTSxFQUFFOzs7O2NBQ2pCLE1BQU07Ozs7QUFFaEIsbUJBQVMsR0FBRTs7OztNQUNOLEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRztXQUNoQyxPQUFPLFNBQVEsS0FBSyxPQUFPLEtBQUssT0FBTyxNQUFNLGNBQWMsR0FBRzs7O0FBRWxFLHVCQUFhLEdBQUU7Ozs7SUFDWCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sWUFBWSxHQUFHOzZCQUMvQixPQUFPLE1BQU0sU0FBUyxHQUFHLElBQUksd0JBQUssS0FBTzs7O0FBRTlDLHVCQUFhLEdBQUU7Ozs7SUFDWCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sWUFBWSxHQUFHO1dBQ2hDLE9BQU8sTUFBTSxTQUFTLEdBQUcsSUFBSTs7QUFFakMsUUFBUSxPQUFPOztBQUVmLHNCQUFZOzs7O0lBQ1IsUUFBUSxLQUFLO0lBQ2Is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
