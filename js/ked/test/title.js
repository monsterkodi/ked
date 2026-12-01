var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, chars, cols, crumbs, dump, editor, i, L, loadText, novim, press, R, row, setup, state, title

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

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
    setup({text:text,mc:[x,y]})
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
    await section("the novim command line is a text input", async function ()
    {
        mode.start(state,'novim')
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
        mode.start(state,'novim')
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
        mode.start(state,'novim')
        loadText("one\ntwo")
        press('q')
        press('a')
        compare(novim.novimText,'recording @a')
        press('q')
        compare(novim.novimText,'recorded @a')
        mode.stop(state,'novim')
    })
    await section("novim history is navigated with up and down", async function ()
    {
        ked.session.clear()
        mode.start(state,'novim')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVU7O09BQ0EsV0FBYjs7T0FDYSxXQUFSOztPQUNRLGNBQWI7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLElBQUk7QUFDYixRQUFTLE1BQU07QUFDZixTQUFTLE1BQU07O0FBRWYsa0JBQVE7O1FBQ00sTUFBTSxNQUFNLEdBQUcsTUFBTSxFQUFHLEtBQUs7O2VBQXJDOztXQUNGLE9BQU8sTUFBTSxHQUFHLE1BQU0sRUFBRyxLQUFLOzs7QUFFbEMscUJBQVcsTUFBSyxJQUFFLEdBQUUsSUFBRTs7SUFDbEIsT0FBTSxLQUFLLEtBQUssSUFBSSxFQUFFO1dBQ3RCLE9BQU87Ozs7OztRQU1ILGlCQUFPOzs7O1lBQ0gsSUFBSSxPQUFPO21CQUNKLE9BQU87bUJBQ1AsT0FBTztZQUNkLE9BQU8sT0FBTyxFQUFFLEVBQUUsR0FBRztZQUNyQixNQUFNO1lBQ04sT0FBTyxJQUFJO1lBQ1gsT0FBTztZQUNQLFFBQVE7WUFDUjtpQkFDSSxJQUFLLE9BQUksT0FBTyxRQUFROztnQkFDeEIsU0FBUyxJQUFJLE9BQU8sU0FBUyxFQUFFO2dCQUMvQixLQUFLLFNBQVMsSUFBSSxPQUFPLE9BQU8sRUFBRSxHQUFHLEtBQUssVUFBVSxJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQUcsS0FBSzs7b0JBQ25GLE1BQU0sS0FBSyxLQUFLOztRQUVyQixJQUFJO1FBQ0osSUFBSTtVQUVILE1BQU0sUUFBUSxlQUFNOztRQUNmLFFBQU4sU0FBVyxNQUFNLE1BQU0sUUFBUSxRQUFRO1FBQ2pDLFFBQU4sS0FBUTtVQUVQLE1BQU0sUUFBUSxlQUFNOzttQkFBTSxPQUFPLGFBQWE7O1FBQ3pDLFFBQU4sS0FBUTtVQUVQLE1BQU0sUUFBUSxlQUFNOzttQkFBTSxPQUFPLFVBQVU7O1FBQ3RDLFFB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
//# sourceURL=../../../kode/ked/test/title.kode
