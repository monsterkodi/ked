var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, chars, cols, dump, e, h, i, ked, L, loadText, press, R, row, t, titled

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import editor from "../edit/editor.js"
import mode from "../edit/mode.js"

import novim from "../edit/mode/novim.js"

import belt from "../edit/tool/belt.js"

import harness from "../util/harness.js"

import title from "../view/title/title.js"

import crumbs from "../view/base/crumbs.js"

ked = await harness.ked()

titled = async function (name)
{
    var e, h, press, t

    await mode.loaded
    h = new harness({cols:80,rows:5})
    e = new editor(h.screen,name,[])
    t = new title(h.screen,e)
    t.layout(0,0,80,1)
    mode.modes.novim = novim
    mode.start(e.state,'novim')
    press = function (c)
    {
        if (t.onKey(c,{combo:c,char:c}))
        {
            return true
        }
        return e.onKey(c,{combo:c,char:c})
    }
    return [h,e,t,press]
}

loadText = function (e, text, x = 0, y = 0)
{
    e.state.loadLines(belt.linesForText(text))
    e.state.setMainCursor(x,y)
    return e.grabFocus()
}
toExport["title"] = async function ()
{
    await section("the crumbs keep their colors", async function ()
    {
        dump = function (setup)
        {
            var c, chars, cols, h, x

            h = new harness({cols:40,rows:2})
            c = new crumbs(h.screen,'c')
            c.layout(0,0,24,1)
            setup(c)
            c.set('~/s/ked/kode')
            c.draw()
            chars = ''
            cols = []
            for (x = 0; x < c.rounded.length; x++)
            {
                chars += h.screen.get_char(x,0)
                cols.push(`[${h.screen.get_fg(x,0).join(' ')}] [${h.screen.get_bg(x,0).join(' ')}]`)
            }
            return [chars,cols.join(' ')]
        }
        L = ''
        R = ''
        ;[chars,cols] = dump(function (c)
        {})
        compare(chars,`${L}~ ${L}s ${L}ked ${L}kode${R}`)
        compare(cols,'[18 18 18] [0 0 0] [102 102 191] [18 18 18] [102 102 191] [18 18 18] [23 23 23] [18 18 18] [136 136 255] [23 23 23] [136 136 255] [23 23 23] [28 28 28] [23 23 23] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [34 34 34] [28 28 28] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [34 34 34] [0 0 0]')
        ;[chars,cols] = dump(function (c)
        {
            return c.hoverIndex = 1
        })
        compare(cols,'[18 18 18] [0 0 0] [102 102 191] [18 18 18] [102 102 191] [18 18 18] [68 68 170] [18 18 18] [212 212 255] [68 68 170] [212 212 255] [68 68 170] [28 28 28] [68 68 170] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [34 34 34] [28 28 28] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [34 34 34] [0 0 0]')
        ;[chars,cols] = dump(function (c)
        {
            return c.padLast = true
        })
        compare(chars,`${L}~ ${L}s ${L}ked ${L}kode       ${R}`)
        compare(cols,'[18 18 18] [0 0 0] [102 102 191] [18 18 18] [102 102 191] [18 18 18] [23 23 23] [18 18 18] [136 136 255] [23 23 23] [136 136 255] [23 23 23] [28 28 28] [23 23 23] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [136 136 255] [28 28 28] [34 34 34] [28 28 28] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [204 204 255] [34 34 34] [34 34 34] [0 0 0]')
    })
    await section("title setFile", async function ()
    {
        ked.title.setFile('~/s/ked/kode/doesntexist')
        ked.draw()
        compare(ked.screen.row(0).includes('~'),true)
        compare(ked.screen.row(0).includes('kode'),true)
        compare(ked.screen.row(0).includes('doesntexist'),true)
    })
    await section("the crumbs show the folder of a file", async function ()
    {
        h = new harness({cols:100,rows:5})
        e = new editor(h.screen,'test_editor',[])
        t = new title(h.screen,e)
        t.setFile('~/s/ked/kode/doesntexist')
        t.layout(0,0,100,1)
        t.draw()
        row = h.row(0)
        compare(row.includes('~'),true)
        compare(row.includes('kode'),true)
        compare(row.includes('doesntexist'),true)
    })
    await section("the novim command line is a text input", async function ()
    {
        ;[h,e,t,press] = await titled('title_novim_editor')
        loadText(e,'one two')
        press(':')
        compare(t.titlenovim.input.visible(),true)
        compare(t.titlenovim.input.hasFocus(),true)
        var list = _k_.list('s/one')
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            press(c)
        }
        compare(e.state.s.highlights,[[0,0,3]])
        press('/')
        compare(e.state.s.highlights,[[0,0,3]])
        var list1 = _k_.list('1/')
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            c = list1[_b_]
            press(c)
        }
        press('return')
        compare(kseg.str(e.state.s.lines),'1 two')
        compare(t.titlenovim.input.visible(),false)
        compare(e.state.hasFocus,true)
        compare(e.state.s.highlights,[])
        press(':')
        press('s')
        press('x')
        press('delete')
        compare(t.titlenovim.input.current(),'s')
        press('esc')
        compare(t.titlenovim.input.visible(),false)
        compare(kseg.str(e.state.s.lines),'1 two')
        loadText(e,"a\nb\nc")
        press('V')
        press('j')
        press(':')
        compare(t.titlenovim.input.current(),"'<,'>")
        press('esc')
        compare(t.titlenovim.input.visible(),false)
        compare(e.state.novim.visual,'line')
        e.state.stopVisual()
        loadText(e,'aa aa')
        press(':')
        var list2 = _k_.list('%s/aa/b/gc')
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            c = list2[_c_]
            press(c)
        }
        press('return')
        compare(e.state.s.highlights,[[0,0,2],[3,0,5]])
        compare(e.state.s.selections,[[0,0,2,0]])
        press('n')
        compare(e.state.s.selections,[[3,0,5,0]])
        press('y')
        compare(kseg.str(e.state.s.lines),'aa b')
        compare(e.state.s.highlights,[])
        loadText(e,"foo bar foo")
        press('/')
        compare(t.titlenovim.vinder.visible(),true)
        compare(t.titlenovim.vinder.hasFocus(),true)
        compare(t.titlenovim.vinder.current(),'foo')
        compare(e.state.s.highlights,[[0,0,3],[8,0,11]])
        for (i = 0; i < 4; i++)
        {
            press('delete')
        }
        compare(t.titlenovim.vinder.current(),'')
        compare(e.state.s.highlights,[])
        press('b')
        compare(t.titlenovim.vinder.current(),'b')
        compare(e.state.s.highlights,[[4,0,5]])
        press('esc')
        compare(t.titlenovim.vinder.visible(),false)
        compare(e.state.s.highlights,[])
        compare(e.state.hasFocus,true)
        loadText(e,"foo\nfoo")
        press('/')
        press('return')
        compare(t.titlenovim.vinder.visible(),false)
        compare(e.state.s.highlights,[[0,0,3],[0,1,3]])
        compare(e.state.hasFocus,true)
        loadText(e,"foo bar foo",2)
        press('/')
        compare(e.state.mainCursor(),[0,0])
        press('return')
        compare(e.state.mainCursor(),[0,0])
        e.state.setMainCursor(0,0)
        e.grabFocus()
        press('/')
        press('return')
        compare(e.state.mainCursor(),[0,0])
        loadText(e,"alpha beta alpha",7)
        press('/')
        compare(e.state.mainCursor(),[6,0])
        var list3 = _k_.list('alpha')
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            c = list3[_d_]
            press(c)
        }
        press('return')
        compare(e.state.mainCursor(),[11,0])
        loadText(e,"foo bar foo",8)
        press('/')
        var list4 = _k_.list('bar')
        for (var _e_ = 0; _e_ < list4.length; _e_++)
        {
            c = list4[_e_]
            press(c)
        }
        press('return')
        compare(e.state.mainCursor(),[4,0])
        mode.stop(e.state,'novim')
    })
    await section("reverse search and the match position", async function ()
    {
        ;[h,e,t,press] = await titled('title_reverse_editor')
        loadText(e,"foo\nbar\nfoo\nbar\nfoo",0,4)
        press('?')
        compare(t.titlenovim.vinder.visible(),true)
        compare(t.titlenovim.vinder.current(),'foo')
        compare(e.state.s.highlights,[[0,0,3],[0,2,3],[0,4,3]])
        press('return')
        compare(t.titlenovim.vinder.visible(),false)
        compare(e.state.mainCursor(),[0,4])
        compare(t.titlenovim.novimText,'3/3')
        press('n')
        compare(e.state.mainCursor(),[0,2])
        compare(t.titlenovim.novimText,'2/3')
        press('N')
        compare(e.state.mainCursor(),[0,4])
        compare(t.titlenovim.novimText,'3/3')
        press('n')
        press('n')
        compare(e.state.mainCursor(),[0,0])
        compare(t.titlenovim.novimText,'1/3')
        mode.stop(e.state,'novim')
    })
    await section("macro recording indicator", async function ()
    {
        ;[h,e,t,press] = await titled('title_macro_editor')
        loadText(e,"one\ntwo")
        press('q')
        press('a')
        compare(t.titlenovim.novimText,'recording @a')
        press('q')
        compare(t.titlenovim.novimText,'recorded @a')
        mode.stop(e.state,'novim')
    })
    await section("novim history is navigated with up and down", async function ()
    {
        harness.session()
        ;[h,e,t,press] = await titled('title_history_editor')
        loadText(e,'alpha beta alpha')
        press('/')
        var list5 = _k_.list('beta')
        for (var _f_ = 0; _f_ < list5.length; _f_++)
        {
            c = list5[_f_]
            press(c)
        }
        press('return')
        e.state.setMainCursor(0,0)
        e.grabFocus()
        press('/')
        compare(t.titlenovim.vinder.current(),'alpha')
        press('up')
        compare(t.titlenovim.vinder.current(),'beta')
        press('down')
        compare(t.titlenovim.vinder.current(),'alpha')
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
        compare(t.titlenovim.input.current(),'')
        press('up')
        compare(t.titlenovim.input.current(),'foo')
        press('down')
        compare(t.titlenovim.input.current(),'')
        press('esc')
        harness.endSession()
        mode.stop(e.state,'novim')
    })
}
toExport["title"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7O09BQ0QsYUFBYjtPQUFvQixXQUFwQjs7T0FDYSxZQUFQOztPQUNPLFdBQVI7O09BQ1EsY0FBYjs7T0FDYSxZQUFSOztPQUNRLGFBQVI7O0FBRVosWUFBUSxRQUFROztBQUVoQix5QkFBUzs7OztVQUNILEtBQUs7SUFDUCxRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7SUFDN0IsUUFBUSxPQUFPLEVBQUUsT0FBTztJQUN4QixRQUFRLE1BQU0sRUFBRSxPQUFPO0lBQ3ZCLEVBQUUsT0FBTyxFQUFFLEVBQUUsR0FBRztJQUNoQixLQUFLLE1BQU0sUUFBUTtJQUNuQixLQUFLLE1BQU0sRUFBRSxNQUFNO0lBQ25CLGtCQUFTOztZQUNLLEVBQUUsTUFBTSxHQUFHLE1BQU0sRUFBRyxLQUFLOzttQkFBakM7O2VBQ0YsRUFBRSxNQUFNLEdBQUcsTUFBTSxFQUFHLEtBQUs7O1lBQzVCLEVBQUUsRUFBRSxFQUFFOzs7QUFFWCxxQkFBVyxHQUFFLE1BQUssSUFBRSxHQUFFLElBQUU7O0lBQ3BCLEVBQUUsTUFBTSxVQUFVLEtBQUssYUFBYTtJQUNwQyxFQUFFLE1BQU0sY0FBYyxFQUFFO1dBQ3hCLEVBQUU7Ozs7OztRQU1FLGlCQUFPOzs7O1lBQ0gsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLO1lBQzdCLFFBQVEsT0FBTyxFQUFFLE9BQU87WUFDeEIsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1lBQ2hCLE1BQU07WUFDTixFQUFFLElBQUk7WUFDTixFQUFFO1lBQ0YsUUFBUTtZQUNSO2lCQUNJLElBQUssT0FBSSxFQUFFLFFBQVE7O2dCQUNuQixTQUFTLEVBQUUsT0FBTyxTQUFTLEVBQUU7Z0JBQzdCLEtBQUssU0FBUyxFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUcsS0FBSyxVQUFVLEVBQUUsT0FBTyxPQUFPLEVBQUUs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
//# sourceURL=../../../kode/ked/test/title.kode
