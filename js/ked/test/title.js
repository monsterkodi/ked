var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, chars, cols, crumbs, dump, editor, i, L, loadText, novim, press, R, row, setup, state, title, titlefile

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let util = kxk.util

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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBVTtJQUFLOztPQUNMLFdBQWI7O09BQ2EsV0FBUjs7T0FDUSxZQUFiOztPQUNhLGNBQWI7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLElBQUk7QUFDYixRQUFTLE1BQU07QUFDZixTQUFTLE1BQU07O0FBRWYsa0JBQVE7O1FBQ00sTUFBTSxNQUFNLEdBQUcsTUFBTSxFQUFHLEtBQUs7O2VBQXJDOztXQUNGLE9BQU8sTUFBTSxHQUFHLE1BQU0sRUFBRyxLQUFLOzs7QUFFbEMscUJBQVcsTUFBSyxJQUFFLEdBQUUsSUFBRTs7SUFDbEIsT0FBTSxLQUFLLEtBQUssSUFBSSxFQUFFLEdBQUcsS0FBSztXQUM5QixPQUFPOzs7Ozs7UUFNSCxpQkFBTzs7OztZQUNILElBQUksT0FBTzttQkFDSixPQUFPO21CQUNQLE9BQU87WUFDZCxPQUFPLE9BQU8sRUFBRSxFQUFFLEdBQUc7WUFDckIsTUFBTTtZQUNOLE9BQU8sSUFBSTtZQUNYLE9BQU87WUFDUCxRQUFRO1lBQ1I7aUJBQ0ksSUFBSyxPQUFJLE9BQU8sUUFBUTs7Z0JBQ3hCLFNBQVMsSUFBSSxPQUFPLFNBQVMsRUFBRTtnQkFDL0IsS0FBSyxTQUFTLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBRyxLQUFLLFVBQVUsSUFBSSxPQUFPLE9BQU8sRUFBRSxHQUFHLEtBQUs7O29CQUNuRixNQUFNLEtBQUssS0FBSzs7UUFFckIsSUFBSTtRQUNKLElBQUk7VUFFSCxNQUFNLFFBQVEsZUFBTTs7UUFDZixRQUFOLFNBQVcsTUFBTSxNQUFNLFFBQVEsUUFBUTtRQUNqQyxRQUFOLEtBQVE7VUFFUCxNQUFNLFFBQVEsZUFBTTs7bUJBQU0sT0FBTyxhQUFhOztRQUN6QyxRQUFOLEtBQVE7VUFFUCxNQUFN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
//# sourceURL=../../../kode/ked/test/title.kode
