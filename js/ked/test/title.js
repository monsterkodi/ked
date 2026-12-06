var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var bad, c, chars, cols, crumbs, dump, editor, file, funcolHidden, i, items, L, loadText, novim, press, R, row, setup, state, title, titlefile, titleRow, w, want, ws

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let util = kxk.util
let post = kxk.post
let sleep = kxk.sleep

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

import theme from "../theme/theme.js"

import harness from "../util/harness.js"

editor = ked.editor
setup = editor.setup
state = editor.state
title = ked.title
novim = title.titlenovim
crumbs = title.crumbs

press = function (c)
{
    if (title.onKey(c,{combo:c,char:c}))
    {
        return true
    }
    return editor.onKey(c,{combo:c,char:c})
}

loadText = function (text, x = 0, y = 0)
{
    setup({text:text,mc:[x,y],mode:'novim'})
    return editor.grabFocus()
}

titleRow = function (w)
{
    title.layout(0,0,w,1)
    ked.screen.init()
    title.draw()
    return ked.screen.row(0)
}
toExport["title"] = async function ()
{
    await section("the crumbs keep their colors", async function ()
    {
        dump = function (setup)
        {
            var chars, cols, x

            ked.screen.init()
            delete crumbs.hoverIndex
            delete crumbs.padLast
            crumbs.layout(0,0,24,1)
            setup(crumbs)
            crumbs.set('~/s/ked/kode')
            crumbs.draw()
            chars = ''
            cols = []
            for (x = 0; x < crumbs.rounded.length; x++)
            {
                chars += ked.screen.get_char(x,0)
                cols.push(`[${ked.screen.get_fg(x,0).join(' ')}] [${ked.screen.get_bg(x,0).join(' ')}]`)
            }
            return [chars,cols.join(' ')]
        }
        L = ''
        R = ''
        ;[chars,cols] = dump(function (c)
        {})
        compare(chars,`${L}~ ${L}s ${L}ked ${L}kode${R}`)
        compare(cols,'[18 18 18] [10 10 10] [102 102 191] [18 18 18] [102 102 191] [18 18 18] [23 23 23] [18 18 18] [136 136 255] [23 23 23] [136 136 255] [23 23 23] [28 28 28] [23 23 23] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [34 34 34] [28 28 28] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [34 34 34] [21 21 21]')
        ;[chars,cols] = dump(function (c)
        {
            return crumbs.hoverIndex = 1
        })
        compare(cols,'[18 18 18] [10 10 10] [102 102 191] [18 18 18] [102 102 191] [18 18 18] [68 68 170] [18 18 18] [212 212 255] [68 68 170] [212 212 255] [68 68 170] [28 28 28] [68 68 170] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [34 34 34] [28 28 28] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [34 34 34] [21 21 21]')
        ;[chars,cols] = dump(function (c)
        {
            return crumbs.padLast = true
        })
        compare(chars,`${L}~ ${L}s ${L}ked ${L}kode       ${R}`)
        compare(cols,'[18 18 18] [10 10 10] [102 102 191] [18 18 18] [102 102 191] [18 18 18] [23 23 23] [18 18 18] [136 136 255] [23 23 23] [136 136 255] [23 23 23] [28 28 28] [23 23 23] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [34 34 34] [28 28 28] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [34 34 34] [21 21 21]')
        delete crumbs.padLast
    })
    await section("title setFile", async function ()
    {
        title.setFile('~/s/ked/kode/doesntexist')
        ked.draw()
        compare(ked.screen.row(0).includes('~'),true)
        compare(ked.screen.row(0).includes('kode'),true)
        compare(ked.screen.row(0).includes('doesntexist'),true)
    })
    await section("the crumbs show the folder of a file", async function ()
    {
        title.setFile('~/s/ked/kode/doesntexist')
        title.layout(0,0,80,1)
        ked.screen.init()
        title.draw()
        row = ked.screen.row(0)
        compare(row.includes('~'),true)
        compare(row.includes('kode'),true)
        compare(row.includes('doesntexist'),true)
    })
    await section("the title file has an icon and file colors", async function ()
    {
        titlefile = title.titlefile
        titlefile.set('~/s/ked/kode/foo.kode')
        compare(titlefile.rounded.includes(' foo.kode'),true)
        compare(titlefile.syntax.getClass(0,0),'file_icon_kode')
        compare(titlefile.syntax.getClass(2,0),'file_kode')
        compare(titlefile.syntax.getClass(5,0),'file_ext_kode')
        titlefile.layout(0,0,20,1)
        ked.screen.init()
        titlefile.draw()
        compare(ked.screen.get_fg(1,0),theme.syntax.file_icon_kode)
        compare(ked.screen.get_fg(3,0),theme.syntax.file_kode)
        compare(ked.screen.get_fg(8,0),theme.syntax.file_ext_kode)
        titlefile.set('~/s/ked/.todo')
        compare(titlefile.syntax.getClass(2,0),'file_todo')
    })
    await section("the novim command line is a text input", async function ()
    {
        loadText('one two')
        press(':')
        compare(novim.input.visible(),true)
        compare(novim.input.hasFocus(),true)
        var list = _k_.list('s/one')
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            press(c)
        }
        compare(state.s.highlights,[[0,0,3]])
        press('/')
        compare(state.s.highlights,[[0,0,3]])
        var list1 = _k_.list('1/')
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            c = list1[_b_]
            press(c)
        }
        press('return')
        compare(kseg.str(state.s.lines),'1 two')
        compare(novim.input.visible(),false)
        compare(state.hasFocus,true)
        compare(state.s.highlights,[])
        press(':')
        press('s')
        press('x')
        press('delete')
        compare(novim.input.current(),'s')
        press('esc')
        compare(novim.input.visible(),false)
        compare(kseg.str(state.s.lines),'1 two')
        loadText("a\nb\nc")
        press('V')
        press('j')
        press(':')
        compare(novim.input.current(),"'<,'>")
        press('esc')
        compare(novim.input.visible(),false)
        compare(state.novim.visual,'line')
        state.stopVisual()
        loadText('aa aa')
        press(':')
        var list2 = _k_.list('%s/aa/b/gc')
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            c = list2[_c_]
            press(c)
        }
        press('return')
        compare(state.s.highlights,[[0,0,2],[3,0,5]])
        compare(state.s.selections,[[0,0,2,0]])
        press('n')
        compare(state.s.selections,[[3,0,5,0]])
        press('y')
        compare(kseg.str(state.s.lines),'aa b')
        compare(state.s.highlights,[])
        loadText("foo bar foo")
        press('/')
        compare(novim.vinder.visible(),true)
        compare(novim.vinder.hasFocus(),true)
        compare(novim.vinder.current(),'foo')
        compare(state.s.highlights,[[0,0,3],[8,0,11]])
        for (i = 0; i < 4; i++)
        {
            press('delete')
        }
        compare(novim.vinder.current(),'')
        compare(state.s.highlights,[])
        press('b')
        compare(novim.vinder.current(),'b')
        compare(state.s.highlights,[[4,0,5]])
        press('esc')
        compare(novim.vinder.visible(),false)
        compare(state.s.highlights,[])
        compare(state.hasFocus,true)
        loadText("foo\nfoo")
        press('/')
        press('return')
        compare(novim.vinder.visible(),false)
        compare(state.s.highlights,[[0,0,3],[0,1,3]])
        compare(state.hasFocus,true)
        loadText("foo bar foo",2)
        press('/')
        compare(state.mainCursor(),[0,0])
        press('return')
        compare(state.mainCursor(),[0,0])
        state.setMainCursor(0,0)
        editor.grabFocus()
        press('/')
        press('return')
        compare(state.mainCursor(),[0,0])
        loadText("alpha beta alpha",7)
        press('/')
        compare(state.mainCursor(),[6,0])
        var list3 = _k_.list('alpha')
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            c = list3[_d_]
            press(c)
        }
        press('return')
        compare(state.mainCursor(),[11,0])
        loadText("foo bar foo",8)
        press('/')
        var list4 = _k_.list('bar')
        for (var _e_ = 0; _e_ < list4.length; _e_++)
        {
            c = list4[_e_]
            press(c)
        }
        press('return')
        compare(state.mainCursor(),[4,0])
        mode.stop(state,'novim')
    })
    await section("reverse search and the match position", async function ()
    {
        loadText("foo\nbar\nfoo\nbar\nfoo",0,4)
        press('?')
        compare(novim.vinder.visible(),true)
        compare(novim.vinder.current(),'foo')
        compare(state.s.highlights,[[0,0,3],[0,2,3],[0,4,3]])
        press('return')
        compare(novim.vinder.visible(),false)
        compare(state.mainCursor(),[0,4])
        compare(novim.novimText,'3/3')
        press('n')
        compare(state.mainCursor(),[0,2])
        compare(novim.novimText,'2/3')
        press('N')
        compare(state.mainCursor(),[0,4])
        compare(novim.novimText,'3/3')
        press('n')
        press('n')
        compare(state.mainCursor(),[0,0])
        compare(novim.novimText,'1/3')
        mode.stop(state,'novim')
    })
    await section("macro recording indicator", async function ()
    {
        loadText("one\ntwo")
        press('q')
        press('a')
        compare(novim.novimText,'recording @a')
        press('q')
        compare(novim.novimText,'recorded @a')
        mode.stop(state,'novim')
    })
    await section("cpu profile recording indicator", async function ()
    {
        ked.profileFile = util.testPath('ked.cpuprofile')
        await ked.toggleProfile()
        compare(title.profiling,true)
        await ked.toggleProfile()
        compare(title.profiling,false)
        compare((JSON.parse(fs.readFileSync(ked.profileFile,'utf8')).nodes.length > 0),true)
    })
    await section("novim history is navigated with up and down", async function ()
    {
        ked.session.clear()
        loadText('alpha beta alpha')
        press('/')
        var list5 = _k_.list('beta')
        for (var _f_ = 0; _f_ < list5.length; _f_++)
        {
            c = list5[_f_]
            press(c)
        }
        press('return')
        state.setMainCursor(0,0)
        editor.grabFocus()
        press('/')
        compare(novim.vinder.current(),'alpha')
        press('up')
        compare(novim.vinder.current(),'beta')
        press('down')
        compare(novim.vinder.current(),'alpha')
        press('esc')
        press(':')
        var list6 = _k_.list('foo')
        for (var _10_ = 0; _10_ < list6.length; _10_++)
        {
            c = list6[_10_]
            press(c)
        }
        press('return')
        press(':')
        compare(novim.input.current(),'')
        press('up')
        compare(novim.input.current(),'foo')
        press('down')
        compare(novim.input.current(),'')
        press('esc')
        ked.session.clear()
        mode.stop(state,'novim')
    })
}
toExport["title"]._section_ = true
toExport["messages"] = async function ()
{
    await section("the width budget shrinks in order", async function ()
    {
        items = [{want:10},{want:10,min:4},{want:10,min:3}]
        compare(title.hbox_shrink(items,30),[10,10,10])
        compare(title.hbox_shrink(items,25),[5,10,10])
        compare(title.hbox_shrink(items,12),[0,4,8])
        compare(title.hbox_shrink(items,5),[0,4,3])
    })
    await section("a message sits at the right end until it is clicked", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message',{error:'no file name'})
        row = titleRow(80)
        compare(row.includes('⚠ no file name'),true)
        compare(row.indexOf('⚠'),80 - 1 - ('no file name'.length + 4) + 1)
        funcolHidden = ked.funcol.hidden()
        title.onMouse({type:'press',cell:[75,0],button:'left',count:1})
        compare(ked.funcol.hidden(),funcolHidden)
        compare(titleRow(80).includes('⚠'),false)
    })
    await section("an info message disappears after its timeout", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message','info',{timeout:20})
        compare(titleRow(80).includes('info'),true)
        await sleep(60)
        compare(titleRow(80).includes('info'),false)
    })
    await section("an error message stays and the newest one wins", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message','first')
        post.emit('message','second')
        await sleep(60)
        row = titleRow(80)
        compare(row.includes('second'),true)
        compare(row.includes('first'),false)
        title.titlemsg.clear()
    })
    await section("the call site sets the symbol and its color", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message','built',{symbol:'✔',fg:'#0f0'})
        row = titleRow(80)
        compare(row.includes('✔ built'),true)
        compare(ked.screen.get_fg(row.indexOf('✔'),0),[0,255,0])
        title.titlemsg.clear()
    })
    await section("novim shrinks first, then the message, then the crumbs", async function ()
    {
        loadText('one')
        title.setFile('~/s/ked/kode/foo.kode')
        novim.novimText = 'a long novim status'
        post.emit('message','a long message text')
        titleRow(200)
        want = Object.assign({},title.widths)
        bad = []
        for (w = 30; w <= ked.screen.cols; w++)
        {
            row = titleRow(w)
            ws = title.widths
            if (ws.message < 3)
            {
                bad.push([w,'message below 3'])
            }
            if (ws.message < want.message && ws.novim > 0)
            {
                bad.push([w,'message before novim'])
            }
            if (ws.crumbs < want.crumbs && ws.message > 3)
            {
                bad.push([w,'crumbs before message'])
            }
            if (!row.includes('foo.kode'))
            {
                bad.push([w,'file name'])
            }
            if (!row.includes('⦿'))
            {
                bad.push([w,'symbol'])
            }
            if ((3 < ws.message && ws.message < want.message) && !row.includes('…'))
            {
                bad.push([w,'ellipsis'])
            }
        }
        compare(bad,[])
        row = titleRow(30)
        compare(title.widths.message,3)
        compare(row.includes('⦿'),true)
        compare(row.includes('…'),false)
        title.titlemsg.clear()
        mode.stop(state,'novim')
    })
    await section("a message without text shows only its symbol", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message',{info:'',symbol:'✔',fg:'#0f0'})
        row = titleRow(80)
        compare(title.widths.message,3)
        compare(row.includes('✔'),true)
        compare(ked.screen.get_fg(row.indexOf('✔'),0),[0,255,0])
        title.titlemsg.clear()
    })
    await section("ked errors are messages", async function ()
    {
        file = ked.currentFile
        ked.currentFile = null
        await ked.saveFile()
        compare(title.titlemsg.text,'no file name')
        ked.currentFile = file
        title.titlemsg.clear()
    })
}
toExport["messages"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBVTtJQUFLO0lBQUs7SUFBSzs7T0FDZixXQUFiOztPQUNhLFdBQVI7O09BQ1EsWUFBYjs7T0FDYSxjQUFiOztBQUVQLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87QUFDaEIsUUFBUyxJQUFJO0FBQ2IsUUFBUyxNQUFNO0FBQ2YsU0FBUyxNQUFNOztBQUVmLGtCQUFROztRQUNNLE1BQU0sTUFBTSxHQUFHLE1BQU0sRUFBRSxLQUFLOztlQUFwQzs7V0FDRixPQUFPLE1BQU0sR0FBRyxNQUFNLEVBQUUsS0FBSzs7O0FBRWpDLHFCQUFXLE1BQUssSUFBRSxHQUFFLElBQUU7O0lBQ2xCLE9BQU0sS0FBSyxLQUFLLElBQUksRUFBRSxHQUFHLEtBQUs7V0FDOUIsT0FBTzs7O0FBRVgscUJBQVc7O0lBQ1AsTUFBTSxPQUFPLEVBQUUsRUFBRSxFQUFFO0lBQ25CLElBQUksT0FBTztJQUNYLE1BQU07V0FDTixJQUFJLE9BQU8sSUFBSTs7Ozs7O1FBTVgsaUJBQU87Ozs7WUFDSCxJQUFJLE9BQU87bUJBQ0osT0FBTzttQkFDUCxPQUFPO1lBQ2QsT0FBTyxPQUFPLEVBQUUsRUFBRSxHQUFHO1lBQ3JCLE1BQU07WUFDTixPQUFPLElBQUk7WUFDWCxPQUFPO1lBQ1AsUUFBUTtZQUNSO2lCQUNJLElBQUssT0FBSSxPQUFPLFFBQVE7O2dCQUN4QixTQUFTLElBQUksT0FBTyxTQUFTLEVBQUU7Z0JBQy9CLEtBQUssU0FBUyxJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQUcsS0FBSyxVQUFVLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBRyxLQUFLOztvQkFDbkYsTUFBTSxLQUFLLEtBQUs7O1FBRXJCLElBQUk7UUFDSixJQUFJO1VBRUgsTUFBTSxRQUFRLGVBQU07O1FBQ2YsUUFBTixTQUFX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
