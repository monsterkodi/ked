var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var click, dir, editor, file, INDEX, INDEXFILE, links, loadIndex, moveTo, onPointer, opened, opens, pasteText, pointers, setup, state, text, underColor, underlined, write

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

    ;[cx,cr] = editor.linePosCell(y)(x)
    return editor.onMouse({type:'move',cell:editor.cells.screenForCell(cx,cr)})
}

underlined = function (x, y)
{
    var cr, cx, _25_37_

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return _k_.in((((_25_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _25_37_ : '')),'ubis~')
}

underColor = function (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.linePosCell(y)(x)
    return editor.cells.get_attr(cx,cr)[1]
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
    })
    await section("entries after wide glyphs", async function ()
    {
        setup({mode:'links'})
        await loadIndex(ked.testPath('files/index/wide/index.noon'))
        compare(state.linkAt([1,1]).target,'alpha.kode:3')
        compare(state.linkAt([5,1]).target,'alpha.kode:3')
        compare(state.linkAt([6,1]),undefined)
        compare(state.linkAt([7,1]).target,'alpha.kode:8')
    })
    await section("entries outside a header get no links", async function ()
    {
        setup({mode:'links'})
        await loadIndex(ked.testPath('files/index/orphan/index.noon'))
        compare(state.linkAt([1,0]),undefined)
        compare(state.linkAt([0,1]).target,'alpha.kode')
        compare(state.linkAt([1,2]).target,'alpha.kode:3')
        compare(state.linkAt([1,4]),undefined)
        compare(state.s.sul.length,2)
    })
    await section("loading an index", async function ()
    {
        setup({mode:'links'})
        await loadIndex()
        compare(state.s.sul.length,5)
        compare(state.isDirty(),false)
        compare(state.linkAt([0,0]).target,'alpha.kode')
        compare(state.linkAt([3,1]).target,'alpha.kode:3')
        compare(state.linkAt([20,1]).target,'alpha.kode:8')
        compare(state.linkAt([0,2]),undefined)
        compare(state.linkAt([9,1]),undefined)
        compare(ked.textForSave(INDEXFILE,state.getText()),INDEX)
        opens = opened()
        state.setMainCursor(14,1)
        ked.key('cmd+return',editor)
        await ked.currentLoad
        await loadIndex()
        state.setMainCursor(2,3)
        ked.key('cmd+return',editor)
        await ked.currentLoad
        opens.stop()
        compare(opens,[['alpha.kode',7,'ind'],['beta.kode',0,'ind']])
    })
    await section("cmd+click follows a link", async function ()
    {
        setup({mode:'links'})
        await loadIndex()
        click = function (mods)
        {
            var cr, cx

            ;[cx,cr] = editor.linePosCell(1)(3)
            return editor.onMouse(Object.assign({type:'press',button:'left',count:1,cell:editor.cells.screenForCell(cx,cr)},mods))
        }
        opens = opened()
        click({})
        click({cmd:true})
        await ked.currentLoad
        opens.stop()
        compare(opens,[['alpha.kode',2,'ind']])
    })
    await section("a stopped mode adds no links", async function ()
    {
        setup()
        await loadIndex()
        compare(_k_.empty(state.s.sul),true)
        mode.start(state,'links')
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
    await section("opening a file drops the hover", async function ()
    {
        setup({mode:'links'})
        await loadIndex()
        moveTo(3,1)
        compare(ked.title.titlemsg.text,'alpha.kode:3')
        await ked.loadFile(ked.testPath('files/index/alpha.kode'))
        compare(links.hoverLink,undefined)
        compare(ked.title.titlemsg.text,undefined)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztPQUNILFNBQUE7O0FBRUosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUVoQixZQUFZLElBQUksU0FBUztBQUN6QixRQUFZLEdBQUcsYUFBYSxVQUFVOztBQUV0QyxrQkFBUSxLQUFJLE1BQUs7O1dBQVEsR0FBRyxjQUFjLE1BQU0sS0FBSyxJQUFJLE1BQU07OztBQUUvRCw0QkFBWSxPQUFLOztpQkFBZ0IsSUFBSSxTQUFTOzs7QUFFOUMsbUJBQVMsR0FBRTs7OztNQUNOLEdBQUcsTUFBTSxPQUFPLFlBQVksR0FBRztXQUNoQyxPQUFPLFNBQVEsS0FBSyxPQUFPLEtBQUssT0FBTyxNQUFNLGNBQWMsR0FBRzs7O0FBRWxFLHVCQUFhLEdBQUU7Ozs7SUFDWCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sWUFBWSxHQUFHOzZCQUMvQixPQUFPLE1BQU0sU0FBUyxHQUFHLElBQUksd0JBQUssS0FBTzs7O0FBRTlDLHVCQUFhLEdBQUU7Ozs7SUFDWCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sWUFBWSxHQUFHO1dBQ2hDLE9BQU8sTUFBTSxTQUFTLEdBQUcsSUFBSTs7O0FBRWpDLHNCQUFZOzs7O0lBQ1IsUUFBUSxLQUFLO0lBQ2IsS0FBSzs7ZUFBVzs7SUFDaEIsTUFBTTtXQUNOLEtBQUssUUFBUTs7O0FBRWpCOzs7O0lBQ0k7SUFDQSxtQkFBVSxNQUFLLEtBQUk7O2VBQVEsTUFBTSxNQUFNLE1BQU0sS0FBSyxNQUFNLElBQUk7O0lBQzVELEtBQUssR0FBRyxZQUFZO0lBQ3BCLE1BQU07O2VBQVUsS0FBSyxlQUFlLFlBQVk7O1dBQ2hEOzs7Ozs7UUFNSSxPQUFNLEtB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
