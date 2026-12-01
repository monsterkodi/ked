var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var c, cur, done, editor, enc, endSess, ent, ex, freshText, gm, h, h1, h2, i, j, ked, ked_sess, loadText, loadTextOn, loud, m, mrange, nmv, novimKeysFor, novimState, ns, onOpen, onText, opens, parked, press, pressFor, pressKey, quiet, routes, runEx, s, search, segls, setup, startNovim, stopNovim, store, tab, text, texts, txt, windowLines, windowPress, windowReset, windowSetup, y

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let sleep = kxk.sleep
let post = kxk.post
let clip = kxk.clip

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"
import changelist from "../edit/tool/changelist.js"
import cmdlinehistory from "../edit/tool/cmdlinehistory.js"
import jumplist from "../edit/tool/jumplist.js"
import motion from "../edit/tool/motion.js"

import novim from "../edit/mode/novim.js"
import brckts from "../edit/mode/brckts.js"

import theme from "../theme/theme.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

ked = await harness.ked()
editor = ked.editor
setup = editor.setup
s = editor.state
gm = null
routes = {'file.new':ked.newFile,'file.reload':ked.reloadFile,'file.open':ked.openFile,'file.save':ked.saveFile,'file.saveAndQuit':ked.saveAndQuit,'file.edit':ked.editFile,'file.saveas':ked.onSaveAs,'quit':ked.quit}
parked = null

quiet = function ()
{
    var cb, event, m, name

    if (parked)
    {
        return
    }
    parked = []
    var list = _k_.list(mode.active[s.name])
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        m = list[_a_]
        if (m.name !== 'novim')
        {
            parked.push(m.name)
        }
    }
    var list1 = _k_.list(parked)
    for (var _b_ = 0; _b_ < list1.length; _b_++)
    {
        name = list1[_b_]
        mode.stop(s,name)
    }
    for (event in routes)
    {
        cb = routes[event]
        post.removeListener(event,cb)
    }
}

loud = function ()
{
    var cb, event, name

    if (!parked)
    {
        return
    }
    for (event in routes)
    {
        cb = routes[event]
        post.on(event,cb)
    }
    var list = _k_.list(parked)
    for (var _c_ = 0; _c_ < list.length; _c_++)
    {
        name = list[_c_]
        mode.start(s,name)
    }
    return parked = null
}

txt = function (t)
{
    return compare(kseg.str(s.s.lines),t)
}

cur = function (x, y)
{
    return compare(s.mainCursor(),[x,y])
}

ent = function (c)
{
    s.executeNovim(c)
    return kseg.str(s.s.lines)
}

enc = function (c)
{
    s.executeNovim(c)
    return s.mainCursor()
}

mrange = function (lines, x, y, m)
{
    return motion.range(lines,[x,y],m)
}

novimKeysFor = function (state)
{
    var key, keys, m

    m = new novim(state)
    key = function (c)
    {
        return m.handleKey(c,{combo:c,char:c})
    }
    keys = function (cs, x, y)
    {
        var c

        var list = _k_.list(cs)
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            c = list[_d_]
            key(c)
        }
        if ((x != null))
        {
            cur(x,y)
        }
        return kseg.str(s.s.lines)
    }
    return [m,key,keys]
}

ked_sess = function (store)
{
    quiet()
    s.novim = s.novimState()
    return harness.session(store)
}

loadTextOn = function (state, text, x = 0, y = 0)
{
    quiet()
    return setup({layout:[0,0,60,66],hide:'mapscr',lines:belt.linesForText(text),mc:[x,y]})
}

loadText = function (text, x = 0, y = 0)
{
    return loadTextOn(s,text,x,y)
}

freshText = function (text, x = 0, y = 0)
{
    s.clearHistory()
    return loadText(text,x,y)
}

runEx = function (text, ex, x = 0, y = 0, nvm = null)
{
    gm = (nvm != null ? nvm : new novim(s))
    freshText(text,x,y)
    gm.runEx(ex)
    return kseg.str(s.s.lines)
}

endSess = function ()
{
    harness.endSession()
    return loud()
}

startNovim = function (state)
{
    mode.modes.novim = novim
    return mode.start(state,'novim')
}

stopNovim = function (state)
{
    return mode.stop(state,'novim')
}

done = function (state)
{
    stopNovim(state)
    return endSess()
}

pressKey = function (state, c)
{
    return mode.handleKey(state,c,{combo:c,char:c})
}

pressFor = function (state)
{
    return function (c)
    {
        return pressKey(state,c)
    }
}

novimState = function (name)
{
    startNovim(s)
    return [s,pressFor(s)]
}
windowLines = []
for (i = 0; i < 30; i++)
{
    windowLines.push(`  ${i}`)
}

windowSetup = function (name)
{
    ked_sess({'editor▸file':'/tmp/novimwindow'})
    startNovim(s)
    setup({layout:[0,0,45,20],hide:'mapscr',lines:windowLines,view:[0,0],mc:[0,8]})
    return s
}
windowPress = pressKey

windowReset = function (s)
{
    s.setView([0,0])
    return s.setMainCursor(0,8)
}
segls = kseg.segls(`one two three
four five`)
toExport["novim"] = async function ()
{
    await section("history", async function ()
    {
        await section("recording", async function ()
        {
            ked_sess()
            loadTextOn(s,'')
            ns = s
            m = new novim(ns)
            m.runEx('foo')
            compare(ked_session.get('novim▸history▸ex'),['foo'])
            m.runEx('bar',false)
            compare(ked_session.get('novim▸history▸ex'),['foo'])
            ns.loadLines(belt.linesForText("foo bar"))
            m.startSearch()
            m.searchChanged('bar')
            m.commitSearch()
            compare(ked_session.get('novim▸history▸search'),['bar'])
            endSess()
        })
        await section("navigation", async function ()
        {
            ked_sess()
            loadTextOn(s,'')
            ns = s
            m = new novim(ns)
            texts = []
            onText = function (e)
            {
                return texts.push(e.text)
            }
            post.on('novim.ex.text',onText)
            m.runEx('foo')
            m.startEx()
            compare(m.historyUp('ex'),true)
            compare(m.ex,'foo')
            compare(texts,['foo'])
            compare(m.historyDown('ex'),true)
            compare(m.ex,'')
            compare(texts,['foo',''])
            compare(m.historyUp('ex'),true)
            compare(m.historyUp('ex'),false)
            compare(m.ex,'foo')
            post.removeListener('novim.ex.text',onText)
            ked_sess()
            loadTextOn(s,"alpha beta")
            ns = s
            m = new novim(ns)
            texts = []
            onText = function (e)
            {
                return texts.push(e.text)
            }
            post.on('novim.search.text',onText)
            m.startSearch()
            m.searchChanged('beta')
            m.commitSearch()
            ns.setMainCursor(0,0)
            m.startSearch()
            compare(m.historyUp('search'),true)
            compare(m.searchText,'beta')
            compare(texts,['beta'])
            compare(m.historyDown('search'),true)
            compare(m.searchText,'alpha')
            compare(texts,['beta','alpha'])
            post.removeListener('novim.search.text',onText)
            endSess()
        })
        await section("separate", async function ()
        {
            ked_sess()
            loadTextOn(s,"alpha beta")
            ns = s
            m = new novim(ns)
            m.runEx('foo')
            m.startSearch()
            m.searchChanged('beta')
            m.commitSearch()
            compare(ked_session.get('novim▸history▸ex'),['foo'])
            compare(ked_session.get('novim▸history▸search'),['beta'])
            endSess()
        })
    })
    await section("cmdlinehistory", async function ()
    {
        await section("empty", async function ()
        {
            ked_sess()
            h = new cmdlinehistory('ex')
            compare(h.list(),[])
            compare(h.prev('draft'),undefined)
        })
        await section("entries", async function ()
        {
            ked_sess()
            h = new cmdlinehistory('ex')
            h.add('w')
            h.add('q')
            compare(h.list(),['w','q'])
            compare(ked_session.get('novim▸history▸ex'),['w','q'])
            h.add('w')
            compare(h.list(),['q','w'])
            h.limit = 3
            var list = ['1','2','3','4','5']
            for (var _e_ = 0; _e_ < list.length; _e_++)
            {
                text = list[_e_]
                h.add(text)
            }
            compare(h.list(),['3','4','5'])
        })
        await section("navigation", async function ()
        {
            ked_sess()
            h = new cmdlinehistory('ex')
            h.add('one')
            h.add('two')
            compare(h.prev('draft'),'two')
            compare(h.prev('two'),'one')
            compare(h.prev('one'),undefined)
            compare(h.next('one'),'two')
            compare(h.next('two'),'draft')
            compare(h.next('draft'),'draft')
            compare(h.prev('draft'),'two')
            h.add('three')
            compare(h.prev('draft'),'three')
        })
        await section("session", async function ()
        {
            ked_sess()
            search = new cmdlinehistory('search')
            ex = new cmdlinehistory('ex')
            search.add('foo')
            ex.add('w')
            compare(search.list(),['foo'])
            compare(ex.list(),['w'])
            compare(ked_session.get('novim▸history▸search'),['foo'])
            compare(ked_session.get('novim▸history▸ex'),['w'])
            ked_sess()
            h1 = new cmdlinehistory('ex')
            h1.add('one')
            h2 = new cmdlinehistory('ex')
            compare(h2.list(),['one'])
            compare(h2.prev(''),'one')
            global.ked_session = null
            h = new cmdlinehistory('ex')
            compare(h.add('one'),false)
            compare(h.list(),[])
        })
    })
    await section("changes", async function ()
    {
        await section("g; and g, walk change positions", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            ;[ns,press] = novimState('novimchange_walk')
            loadTextOn(ns,"one\ntwo\nthree")
            press('x')
            compare(ns.mainCursor(),[0,0])
            press('j')
            press('x')
            compare(ns.mainCursor(),[0,1])
            press('g')
            press(';')
            compare(ns.mainCursor(),[0,1])
            press('g')
            press(';')
            compare(ns.mainCursor(),[0,0])
            press('g')
            press(',')
            compare(ns.mainCursor(),[0,1])
            done(ns)
        })
        await section("a count walks several changes", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            ;[ns,press] = novimState('novimchange_count')
            loadTextOn(ns,"1\n2\n3\n4\n5")
            press('x')
            press('j')
            press('x')
            press('j')
            press('x')
            press('2')
            press('g')
            press(';')
            compare(ns.mainCursor(),[0,1])
            press('2')
            press('g')
            press(',')
            compare(ns.mainCursor(),[0,2])
            done(ns)
        })
        await section("typing on one line is one change", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            loadTextOn(s,'abc')
            ns = s
            ns.insert('x')
            ns.insert('y')
            compare(ns.novim.changes.entries.length,1)
            compare(ns.novim.changes.entries[0],[1,0])
            endSess()
        })
        await section("motion does not add a change", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            ;[ns,press] = novimState('novimchange_motion')
            loadTextOn(ns,"one two")
            press('w')
            press('l')
            compare(ns.novim.changes.entries.length,0)
            done(ns)
        })
        await section("undo keeps the change position", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            loadTextOn(s,'abc')
            ns = s
            ns.insert('x')
            compare(ns.novim.changes.entries.length,1)
            ns.undo()
            compare(ns.novim.changes.entries.length,1)
            compare(ns.novim.changes.older(),[0,0])
            endSess()
        })
        await section("substitute adds a change", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            ;[ns] = novimState('novimchange_substitute')
            loadTextOn(ns,"one\ntwo")
            nmv = mode.get(ns,'novim')
            nmv.runEx('s/one/x/')
            compare(ns.novim.changes.entries.length,1)
            compare(ns.novim.changes.entries[0],[0,0])
            done(ns)
        })
        await section("loading a file forgets the changes", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimchange'})
            loadTextOn(s,'abc')
            ns = s
            ns.insert('x')
            compare(ns.novim.changes.entries.length,1)
            ns.loadLines(['new'])
            compare(ns.novim.changes.entries.length,0)
            endSess()
        })
    })
    await section("jumps", async function ()
    {
        await section("G and gg make jump positions navigable", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimjump'})
            ;[ns,press] = novimState('novimjump_gg')
            tab = function ()
            {
                return mode.handleKey(ns,'tab',{combo:'tab',char:'\t'})
            }
            loadTextOn(ns,"one\ntwo\nthree")
            press('G')
            compare(ns.mainCursor(),[3,2])
            press('g')
            press('g')
            compare(ns.mainCursor(),[0,0])
            press('ctrl+o')
            compare(ns.mainCursor(),[3,2])
            tab()
            compare(ns.mainCursor(),[0,0])
            done(ns)
        })
        await section("a count walks several jumps", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimjump'})
            ;[ns,press] = novimState('novimjump_count')
            loadTextOn(ns,"a\n\nb\n\nc")
            press('}')
            compare(ns.mainCursor(),[0,1])
            press('}')
            compare(ns.mainCursor(),[0,3])
            press('2')
            press('ctrl+o')
            compare(ns.mainCursor(),[0,0])
            press('2')
            press('ctrl+i')
            compare(ns.mainCursor(),[0,3])
            done(ns)
        })
        await section("a committed search is a jump", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimjump'})
            ;[ns,press] = novimState('novimjump_search')
            loadTextOn(ns,"foo\nbar\nfoo",0,1)
            nmv = mode.get(ns,'novim')
            nmv.startSearch()
            nmv.searchChanged('foo')
            nmv.commitSearch()
            compare(ns.mainCursor(),[0,2])
            press('ctrl+o')
            compare(ns.mainCursor(),[0,1])
            done(ns)
        })
        await section("percent is a jump", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimjump'})
            ;[ns,press] = novimState('novimjump_percent')
            loadTextOn(ns,"call(\n  x\n)",4,0)
            press('%')
            compare(ns.mainCursor(),[0,2])
            press('ctrl+o')
            compare(ns.mainCursor(),[4,0])
            done(ns)
        })
        await section("a jump to another file opens it", async function ()
        {
            store = ked_sess({'editor▸file':'/tmp/novimjump-a'})
            ;[ns,press] = novimState('novimjump_files')
            opens = []
            onOpen = function (file, row, col)
            {
                return opens.push([file,row,col])
            }
            post.on('file.open',onOpen)
            loadTextOn(ns,"one\ntwo\nthree",2,0)
            press('G')
            store['editor▸file'] = '/tmp/novimjump-b'
            ns.setMainCursor(0,0)
            press('ctrl+o')
            compare(opens.slice(-1)[0],['/tmp/novimjump-a',2,0])
            post.removeListener('file.open',onOpen)
            done(ns)
        })
        await section("a global command does not add jumps", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimjump'})
            ;[ns] = novimState('novimjump_global')
            ns.loadLines(belt.linesForText("a\nb\nc"))
            nmv = mode.get(ns,'novim')
            nmv.runEx('g/./normal G')
            compare(ns.novim.jumps.entries.length,0)
            done(ns)
        })
        await section("substitute and edit add jumps", async function ()
        {
            ked_sess({'editor▸file':'/tmp/novimjump'})
            ;[ns] = novimState('novimjump_ex')
            loadTextOn(ns,"one\ntwo",0,1)
            nmv = mode.get(ns,'novim')
            nmv.runEx('e')
            compare(ns.novim.jumps.entries.length,1)
            compare(ns.novim.jumps.entries[0].y,1)
            ns.setMainCursor(0,0)
            nmv.runEx('s/one/x/')
            compare(ns.novim.jumps.entries.length,2)
            compare(ns.novim.jumps.entries[1].y,0)
            done(ns)
        })
    })
    await section("changelist", async function ()
    {
        await section("empty", async function ()
        {
            c = new changelist
            compare(c.older(),undefined)
            compare(c.newer(),undefined)
        })
        await section("walk", async function ()
        {
            c = new changelist
            c.record([0,0])
            c.record([0,1])
            c.record([0,2])
            compare(c.older(),[0,2])
            compare(c.older(),[0,1])
            compare(c.older(),[0,0])
            compare(c.older(),undefined)
            compare(c.newer(),[0,1])
            compare(c.newer(),[0,2])
            compare(c.newer(),undefined)
        })
        await section("record", async function ()
        {
            c = new changelist
            c.record([10,0])
            c.record([20,0])
            compare(c.entries.length,1)
            compare(c.entries[0],[20,0])
            c = new changelist
            c.record([10,0])
            c.record([95,0])
            compare(c.entries.length,2)
            c = new changelist
            for (y = 1; y <= 105; y++)
            {
                c.record([0,y])
            }
            compare(c.entries.length,100)
            compare(c.entries[0][1],6)
            compare(c.entries.slice(-1)[0][1],105)
            c = new changelist
            c.record([0,0])
            c.reset()
            compare(c.entries.length,0)
            compare(c.older(),undefined)
        })
    })
    await section("jumplist", async function ()
    {
        await section("empty", async function ()
        {
            j = new jumplist
            compare(j.older({file:'a',x:0,y:0}),undefined)
            compare(j.newer(),undefined)
        })
        await section("walk", async function ()
        {
            j = new jumplist
            j.record({file:'a',x:1,y:1})
            compare(j.older({file:'a',x:2,y:2}),{file:'a',x:1,y:1})
            compare(j.newer(),{file:'a',x:2,y:2})
            j = new jumplist
            j.record({file:'a',x:0,y:1})
            j.record({file:'a',x:0,y:2})
            j.record({file:'a',x:0,y:3})
            compare(j.older({file:'a',x:0,y:4}),{file:'a',x:0,y:3})
            compare(j.older({file:'a',x:0,y:3}),{file:'a',x:0,y:2})
            compare(j.older({file:'a',x:0,y:2}),{file:'a',x:0,y:1})
            compare(j.older({file:'a',x:0,y:1}),undefined)
            compare(j.newer(),{file:'a',x:0,y:2})
            compare(j.newer(),{file:'a',x:0,y:3})
            compare(j.newer(),{file:'a',x:0,y:4})
            compare(j.newer(),undefined)
            j = new jumplist
            j.record({file:'a',x:0,y:1})
            j.record({file:'a',x:0,y:2})
            j.record({file:'a',x:0,y:3})
            compare(j.older({file:'a',x:0,y:4}),{file:'a',x:0,y:3})
            compare(j.older({file:'a',x:0,y:3}),{file:'a',x:0,y:2})
            j.record({file:'a',x:0,y:2})
            compare(j.older({file:'a',x:0,y:5}),{file:'a',x:0,y:2})
            compare(j.newer(),{file:'a',x:0,y:5})
            compare(j.newer(),undefined)
        })
        await section("record", async function ()
        {
            j = new jumplist
            j.record({file:'a',x:0,y:1})
            j.record({file:'a',x:3,y:1})
            compare(j.entries.length,1)
            compare(j.entries[0].x,3)
            j = new jumplist
            j.record({file:'a',x:0,y:1})
            j.record({file:'b',x:0,y:1})
            compare(j.entries.length,2)
            j = new jumplist
            for (y = 1; y <= 105; y++)
            {
                j.record({file:'a',x:0,y:y})
            }
            compare(j.entries.length,100)
            compare(j.entries[0].y,6)
            compare(j.entries.slice(-1)[0].y,105)
        })
    })
}
toExport["novim"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm92aW0uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvbm92aW0ua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBSztJQUFNO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksV0FBUDtPQUFZLGlCQUFaO09BQXVCLHFCQUF2QjtPQUFzQyxlQUF0QztPQUErQyxhQUEvQzs7T0FDTyxZQUFOO09BQVksYUFBWjs7T0FDTSxZQUFaOztPQUNZLGNBQVo7T0FBb0IsYUFBcEI7O0FBRVAsWUFBUSxRQUFRO0FBRWhCLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixJQUFTLE9BQU87QUFDaEIsS0FBUztBQUVULFVBQ0ksV0FBb0IsSUFBSSxRQUN4QixjQUFvQixJQUFJLFdBQ3hCLFlBQW9CLElBQUksU0FDeEIsWUFBb0IsSUFBSSxTQUN4QixtQkFBb0IsSUFBSSxZQUN4QixZQUFvQixJQUFJLFNBQ3hCLGNBQW9CLElBQUksU0FDeEIsT0FBb0IsSUFBSTtBQUU1QixTQUFTOztBQUVUOzs7O1FBQ1M7Ozs7SUFDTDt3QkFDUyxLQUFLLE9BQU8sRUFBRTs7O1FBQW5CO1lBQ3NCLEVBQUUsU0FBUTs7WUFBaEMsT0FBTyxLQUFLLEVBQUU7Ozt5QkFDTjs7O1FBQVI7UUFDQSxLQUFLLEtBQUssRUFBRTs7U0FDWixTQUFZOztRQUFOLEtBQU07UUFDWixLQUFLLGVBQWUsTUFBTTs7OztBQUVsQzs7OztTQUNhOzs7O1NBQ0wsU0FBWTs7UUFBTixLQUFNO1FBQ1osS0FBSyxHQUFHLE1BQU07O3dCQUNOOzs7UUFBUjtRQUNBLEtBQUssTUFBTSxFQUFFOztXQUNqQixTQUFTOzs7QUFFYixnQkFBTTs7V0FBeUIsUUFBcEIsS0FBSyxJQUFJLEVBQUUsRUFBRSxPQUFTOzs7QUFDakMsZ0JBQU0sR0FBRTs7V0FBb0IsUUFBZixFQUFFLGNBQWdCLEVBQUU7OztBQUNqQyxnQkFBTTs7SUFBSyxFQUFFLGFBQWE7V0FBSyxLQUFLLElBQUksRUFBRSxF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
//# sourceURL=../../../kode/ked/test/novim.kode
