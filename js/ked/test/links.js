var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var dir, editor, file, INDEX, INDEXFILE, links, saved, setup, state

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
INDEXFILE = ked.testPath('files/index/idx.noon')
INDEX = fs.readFileSync(INDEXFILE,'utf8')

function write (dir, file, text)
{
    return fs.writeFileSync(slash.path(dir,file),text)
}

async function loadIndex (file = INDEXFILE)
{
    return await ked.loadFile(file)
}

function moveTo (x, y)
{
    var cr, cx

    ;[cx,cr] = editor.posCell(x,y)
    return editor.onMouse({type:'move',cell:editor.cells.screenForCell(cx,cr)})
}

function moveToCell (col, row)
{
    return editor.onMouse({type:'move',cell:editor.cells.screenForCell(col,row)})
}

function bgAt (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return editor.cells.get_bg(cx,cr)
}

function previewed (x, y)
{
    return _k_.eql(bgAt(x,y), color.values(theme.link.bg))
}

function underlined (x, y)
{
    var cr, cx, _37_37_

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return _k_.in((((_37_37_=editor.cells.get_attr(cx,cr)[0]) != null ? _37_37_ : '')),'ubis~')
}

function underColor (x, y)
{
    var cr, cx

    ked.draw()
    ;[cx,cr] = editor.posCell(x,y)
    return editor.cells.get_attr(cx,cr)[1]
}

function click (x, y, mods)
{
    var cr, cx

    ;[cx,cr] = editor.posCell(x,y)
    return editor.onMouse(Object.assign({type:'press',button:'left',count:1,cell:editor.cells.screenForCell(cx,cr)},mods))
}

function pasteText (text)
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

function opened ()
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
        await section("a stopped mode adds no links", async function ()
        {
            mode.stop(state,'links')
            await loadIndex()
            compare(_k_.empty(state.s.sul),true)
            mode.start(state,'links')
        })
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbGlua3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztPQUNZLGFBQVo7O09BQ0gsU0FBQTs7QUFFSixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBRWhCLFlBQVksSUFBSSxTQUFTO0FBQ3pCLFFBQVksR0FBRyxhQUFhLFVBQVU7O1NBRXRDLE9BQVEsS0FBSSxNQUFLOztXQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOzs7ZUFFL0QsV0FBWSxPQUFLOztpQkFBZ0IsSUFBSSxTQUFTOzs7U0FFOUMsUUFBUyxHQUFFOzs7O01BQ04sR0FBRyxNQUFNLE9BQU8sUUFBUSxFQUFFO1dBQzNCLE9BQU8sU0FBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLE1BQU0sY0FBYyxHQUFHOzs7U0FFbEUsWUFBYSxLQUFJOztXQUNiLE9BQU8sU0FBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLE1BQU0sY0FBYyxJQUFJOzs7U0FFbkUsTUFBTyxHQUFFOzs7O0lBQ0wsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFFBQVEsRUFBRTtXQUMzQixPQUFPLE1BQU0sT0FBTyxHQUFHOzs7U0FFM0IsV0FBWSxHQUFFOzttQkFBSyxLQUFLLEVBQUUsSUFBTyxNQUFNLE9BQU8sTUFBTSxLQUFLOzs7U0FFekQsWUFBYSxHQUFFOzs7O0lBQ1gsSUFBSTtNQUNILEdBQUcsTUFBTSxPQUFPLFFBQVEsRUFBRTs2QkFDMUIsT0FBTyxNQUFNLFNBQVMsR0FBRyxJQUFJLHdCQUFLLEtBQU87OztTQUU5QyxZQUFhLEdBQUU7Ozs7SUFDWCxJQUFJO01BQ0gsR0FBRyxNQUFNLE9BQU8sUUFBUSxFQUFFO1dBQzNCLE9BQU8sTUFBTSxTQUFTLEdBQUcsSUFBSTs7O1NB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
