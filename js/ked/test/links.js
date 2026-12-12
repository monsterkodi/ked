var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var bgAt, click, dir, editor, file, INDEX, INDEXFILE, links, loadIndex, moveTo, moveToCell, onPointer, opened, opens, pasteText, pointers, previewed, saved, setup, state, text, underColor, underlined, write

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg
let clip = kxk.clip

import mode from "../edit/mode.js"

import sue from "../edit/tool/sue.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

import config from "../util/config.js"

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

bgAt = function (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return editor.cells.get_bg(cx,cr)
}

previewed = function (x, y)
{
    return _k_.eql(bgAt(x,y), color.values(theme.link.bg))
}

underlined = function (x, y)
{
    var cr, cx, _36_37_

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return _k_.in((((_36_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _36_37_ : '')),'ubis~')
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
            compare(ked.title.msg.text,'alpha.kode:3')
            links.updateLinkAtPos(editor.posCell(9,1))
            compare(links.hoverLink,undefined)
            links.updateLinkAtPos(editor.posCell(2,3))
            compare(links.hoverLink.target,'beta.kode')
            links.updateLinkAtPos()
            compare(links.hoverLink,undefined)
            compare(ked.title.msg.text,undefined)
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
            compare(ked.title.msg.text,'alpha.kode:3')
            compare(pointers.slice(-1)[0],'pointer')
            compare(underlined(3,1),true)
            compare(underColor(3,1),color.values(theme.link.ul))
            compare(underlined(10,1),false)
            moveTo(9,1)
            compare(links.hoverLink,undefined)
            compare(ked.title.msg.text,undefined)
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
            compare(ked.title.msg.text,'alpha.kode:3')
            await ked.reloadFile()
            compare(state.s.sul.length,5)
            compare(state.linkAt([3,1]).target,'alpha.kode:3')
            compare(links.hoverLink.target,'alpha.kode:3')
            compare(ked.title.msg.text,'alpha.kode:3')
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
            compare(ked.title.msg.text,'beta.kode')
            opens = opened()
            click(2,3,{})
            compare(opens,[])
            click(2,3,{cmd:true})
            await ked.currentLoad
            opens.stop()
            compare(opens,[['beta.kode',0,'ind']])
            compare(links.hoverLink,undefined)
            compare(ked.title.msg.text,undefined)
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
        compare(ked.title.msg.text,'https://ked.dev')
        await ked.saveFile()
        await ked.reloadFile()
        compare(state.linkAt([9,0]).target,'https://ked.dev')
        compare(links.hoverLink.target,'https://ked.dev')
        compare(ked.title.msg.text,'https://ked.dev')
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
    await section("previewing links", async function ()
    {
        setup({mode:'links',text:'see the docs here',selections:[[8,0,12,0]]})
        pasteText('https://ked.dev')
        state.setCursors([[0,0]])
        state.deselect()
        compare(previewed(8,0),true)
        compare(previewed(9,0),true)
        compare(previewed(11,0),true)
        compare(previewed(7,0),false)
        compare(previewed(12,0),false)
        state.setSelections([[10,0,14,0]])
        compare(previewed(9,0),true)
        compare(previewed(10,0),false)
        state.deselect()
        state.setHighlights([[9,0,11,0]])
        compare(previewed(9,0),false)
        compare(previewed(8,0),true)
        state.setHighlights([])
        state.setSue(8,0,[sue.BG_COLOR,2,1,'#123456'])
        compare(previewed(8,0),false)
        compare(bgAt(8,0),color.values('#123456'))
        compare(previewed(10,0),true)
        saved = config.data
        config.data = {links:{preview:false}}
        compare(previewed(10,0),false)
        config.data = saved
        mode.stop(state,'links')
        compare(previewed(10,0),false)
        mode.start(state,'links')
        compare(previewed(10,0),true)
    })
    await section("previewing index links", async function ()
    {
        setup({mode:'links'})
        await loadIndex()
        compare(previewed(3,1),false)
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
        compare(ked.title.msg.text,'https://ked.dev')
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
        compare(ked.title.msg.text,'https://ked.dev')
        state.undo()
        compare(links.hoverLink,undefined)
        compare(ked.title.msg.text,undefined)
        state.redo()
        compare(links.hoverLink.target,'https://ked.dev')
        compare(ked.title.msg.text,'https://ked.dev')
        ked.key('shift+alt+c',editor)
        compare(links.hoverLink,undefined)
        compare(ked.title.msg.text,undefined)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztPQUNZLGFBQVo7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBRWhCLFlBQVksSUFBSSxTQUFTO0FBQ3pCLFFBQVksR0FBRyxhQUFhLFVBQVU7O0FBRXRDLGtCQUFRLEtBQUksTUFBSzs7V0FBUSxHQUFHLGNBQWMsTUFBTSxLQUFLLElBQUksTUFBTTs7O0FBRS9ELDRCQUFZLE9BQUs7O2lCQUFnQixJQUFJLFNBQVM7OztBQUU5QyxtQkFBUyxHQUFFOzs7O01BQ04sR0FBRyxNQUFNLE9BQU8sUUFBUSxFQUFFO1dBQzNCLE9BQU8sU0FBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLE1BQU0sY0FBYyxHQUFHOzs7QUFFbEUsdUJBQWEsS0FBSTs7V0FDYixPQUFPLFNBQVEsS0FBSyxPQUFPLEtBQUssT0FBTyxNQUFNLGNBQWMsSUFBSTs7O0FBRW5FLGlCQUFPLEdBQUU7Ozs7SUFDTCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sUUFBUSxFQUFFO1dBQzNCLE9BQU8sTUFBTSxPQUFPLEdBQUc7OztBQUUzQixzQkFBWSxHQUFFOzttQkFBSyxLQUFLLEVBQUUsSUFBTyxNQUFNLE9BQU8sTUFBTSxLQUFLOzs7QUFFekQsdUJBQWEsR0FBRTs7OztJQUNYLElBQUk7TUFDSCxHQUFHLE1BQU0sT0FBTyxRQUFRLEVBQUU7NkJBQzFCLE9BQU8sTUFBTSxTQUFTLEdBQUcsSUFBSSx3QkFBSyxLQUFPOzs7QUFFOUMsdUJBQWEsR0FBRTs7OztJQUNYLElBQUk7TUFDSCxHQUFHLE1BQU0sT0FBTyxRQUFRLEVBQUU7V0FDM0IsT0FBTyxNQUFNLFNBQVMsR0FBRyxJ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
