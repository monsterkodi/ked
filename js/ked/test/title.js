var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, chars, cols, dump, e, h, i, L, loadText, press, R, row, t, titled

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import editor from "../edit/editor.js"
import mode from "../edit/mode.js"

import novim from "../edit/mode/novim.js"

import belt from "../edit/tool/belt.js"

import harness from "../util/harness.js"

import title from "../view/title/title.js"

import crumbs from "../view/base/crumbs.js"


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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7O09BQ0QsYUFBYjtPQUFvQixXQUFwQjs7T0FDYSxZQUFQOztPQUNPLFdBQVI7O09BQ1EsY0FBYjs7T0FDYSxZQUFSOztPQUNRLGFBQVI7OztBQUVaLHlCQUFTOzs7O1VBQ0gsS0FBSztJQUNQLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztJQUM3QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLFFBQVEsTUFBTSxFQUFFLE9BQU87SUFDdkIsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO0lBQ2hCLEtBQUssTUFBTSxRQUFRO0lBQ25CLEtBQUssTUFBTSxFQUFFLE1BQU07SUFDbkIsa0JBQVM7O1lBQ0ssRUFBRSxNQUFNLEdBQUcsTUFBTSxFQUFHLEtBQUs7O21CQUFqQzs7ZUFDRixFQUFFLE1BQU0sR0FBRyxNQUFNLEVBQUcsS0FBSzs7WUFDNUIsRUFBRSxFQUFFLEVBQUU7OztBQUVYLHFCQUFXLEdBQUUsTUFBSyxJQUFFLEdBQUUsSUFBRTs7SUFDcEIsRUFBRSxNQUFNLFVBQVUsS0FBSyxhQUFhO0lBQ3BDLEVBQUUsTUFBTSxjQUFjLEVBQUU7V0FDeEIsRUFBRTs7Ozs7O1FBTUUsaUJBQVE7Ozs7WUFDSixRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7WUFDN0IsUUFBUSxPQUFPLEVBQUUsT0FBTztZQUN4QixFQUFFLE9BQU8sRUFBRSxFQUFFLEdBQUc7WUFDaEIsTUFBTTtZQUNOLEVBQUUsSUFBSTtZQUNOLEVBQUU7WUFDRixRQUFRO1lBQ1I7aUJBQ0ksSUFBSyxPQUFJLEVBQUUsUUFBUTs7Z0JBQ25CLFNBQVMsRUFBRSxPQUFPLFNBQVMsRUFBRTtnQkFDN0IsS0FBSyxTQUFTLEVBQUUsT0FBTyxPQUFPLEVBQUUsR0FBRyxLQUFLLFVBQVUsRUFBRSxPQUFPLE9BQU8sRUFBRSxHQUFHLEtBQUs7O29CQUMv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
//# sourceURL=../../../kode/ked/test/title.kode
