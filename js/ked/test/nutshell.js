var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var a, b, back, base, big, body, bodyOf, bottom, cached, capL, capR, cells, char, chars, click, clock, code, color, colors, cols, combo, csz, ctx, cur, deltaBody, down, drop, edge, editor, end, entries, fence, fg, first, fixture, flat, forget, frame, free, g, got, gray, grip, h, half, headFg, hidden, hide, i, indent, label, last, layout, li, lines, list, long, m, many, map, max, menu, mid, mouse, msgs, name, now, nutshell, open, outsideBody, overlay, pad, pal, path, place, placed, prompt, r, retAt, rgb, round, rows, run, rx, s, same, saved, scale, scroll, send, sentOf, shown, spin, spinner, state, status, step, stored, stream, tab, text, texts, top, turns, tx, types, x, x0, y, _1015_38_, _1319_34_

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let keyinfo = kxk.keyinfo
let noon = kxk.noon

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"

import config from "../util/config.js"
import syntax from "../util/syntax.js"
import harness from "../util/harness.js"

import kedmcp from "../coco/kedmcp.js"
import sessions from "../coco/sessions.js"

import msg from "../view/base/msg.js"

import differfile from "../view/menu/differfile.js"

import flip from "../view/nutshell/flip.js"

import fs from "fs"

editor = ked.editor
nutshell = ked.nutshell
turns = nutshell.turns
prompt = nutshell.prompt
indent = turns.constructor.INDENT
base = config.data
tab = ked.title.titletabs.active
fixture = ked.testPath('files/coco/session.jsonl')
fence = '`'.repeat(3)
capL = String.fromCharCode(0xe0b6)
capR = String.fromCharCode(0xe0b4)

function say (text, opts)
{
    return post.emit('nutshell.message',text,opts)
}

function update (u)
{
    return post.emit('nutshell.update',u)
}

function fill (n)
{
    var i

    for (i = 0; i < n; i++)
    {
        say(`m${i}`)
    }
}

function press (combo)
{
    return ked.onKey(combo,keyinfo.forCombo(combo))
}

function enter ()
{
    return ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
}

function wheel (dir, n = 1)
{
    var i

    for (i = 0; i < n; i++)
    {
        turns.onWheel({type:'wheel',dir:dir,cell:[3,turns.cells.y + 1]})
    }
}

function rowOf (m)
{
    return turns.items.findIndex(function (item)
    {
        return item.msg === m && !(item.line != null)
    })
}

function row (y)
{
    return (function() { var r = []; for (var i = 0; i < ked.t.cols(); i++){ r.push(i); } return r; }).apply(this).map(function (x)
    {
        return ked.screen.get_char(x,y)
    }).join('')
}

function bodyRow (r)
{
    return row(turns.cells.y + r).slice(turns.cells.x + indent).trimEnd()
}

function draw ()
{
    ked.screen.init()
    return nutshell.draw()
}

function posted (events, f)
{
    var orig, sent

    sent = []
    events = [].concat(events)
    orig = post.emit
    post.emit = function (event, ...args)
    {
        if (_k_.in(event,events))
        {
            return sent.push([event].concat(args))
        }
        else
        {
            return orig.apply(post,[event].concat(args))
        }
    }
    f()
    post.emit = orig
    return sent
}

function session ()
{
    var m

    var list1 = _k_.list(new sessions(fixture,0).read())
    for (var _a_ = 0; _a_ < list1.length; _a_++)
    {
        m = list1[_a_]
        say(m.text,m)
    }
}

function answer (text)
{
    var entry, file, m

    file = ked.testFile(`coco/answer${Date.now()}${Math.random()}.jsonl`)
    entry = {type:'assistant',timestamp:'2026-12-11T06:00:00.000Z',message:{content:[{type:'text',text:text}]}}
    fs.writeFileSync(file,JSON.stringify(entry) + '\n')
    var list1 = _k_.list(new sessions(file,0).read())
    for (var _b_ = 0; _b_ < list1.length; _b_++)
    {
        m = list1[_b_]
        say(m.text,m)
    }
}
menu = nutshell.nutmenu
types = ['ask','task','answer','read','write','edit','tool']

function pick (action, type)
{
    menu.action.toggleState(menu.constructor.ACTIONS.indexOf(action))
    return menu.msgtyp.toggleState(menu.constructor.MSGTYPS.indexOf(type))
}

function heads ()
{
    return turns.items.filter(function (i)
    {
        return !(i.line != null)
    }).map(function (i)
    {
        return i.msg.text
    })
}

open = function ()
{
    return turns.msgs.map(function (m)
    {
        return m.item.expanded
    })
}

function mix ()
{
    return setup({msgs:types.map(function (t)
    {
        return [t,{type:t,body:'b'}]
    }).concat(['info'])})
}

function reset ()
{
    menu.reset()
    nutshell.setActive(false)
    nutshell.hide()
    nutshell.spinner.setBusy(false)
    turns.clear()
    prompt.state.loadLines([''])
    prompt.state.clearHistory()
    delete nutshell.lastSent
    delete nutshell.sized
    delete nutshell.unmaxed
    delete nutshell.claude
    delete nutshell.held
    delete ked.coco
    ked.session.del('nutshell')
    ked.title.titletabs.active = tab
    config.data = base
    editor.grabFocus()
    return ked.arrange()
}

function setup (o)
{
    var m, _97_21_

    reset()
    config.data = Object.assign({},base,{nutshell:(o != null ? o.nutshell : undefined)})
    if ((o != null ? o.coco : undefined))
    {
        ked.coco = o.coco
    }
    if ((o != null ? o.sized : undefined))
    {
        nutshell.sized = o.sized
    }
    if ((o != null ? o.tab : undefined) !== undefined)
    {
        ked.title.titletabs.active = o.tab
    }
    if ((o != null ? o.editor : undefined))
    {
        editor.state.loadLines(o.editor)
        editor.state.setMainCursor(0,0)
    }
    if (!(o != null ? o.hidden : undefined))
    {
        nutshell.setActive(true)
        nutshell.show()
        ked.arrange()
    }
    var list1 = ((_97_21_=(o != null ? o.msgs : undefined)) != null ? _97_21_ : [])
    for (var _c_ = 0; _c_ < list1.length; _c_++)
    {
        m = list1[_c_]
        if (!(_k_.isArr(m)))
        {
            m = [m]
        }
        say(m[0],m[1])
    }
    if ((o != null ? o.session : undefined))
    {
        session()
    }
    if ((o != null ? o.prompt : undefined))
    {
        prompt.state.loadLines(o.prompt)
        ked.arrange()
    }
    if ((o != null ? o.focus : undefined) === 'prompt')
    {
        prompt.grabFocus()
    }
    if ((o != null ? o.focus : undefined) === 'turns')
    {
        turns.grabFocus()
    }
    if ((o != null ? o.draw : undefined))
    {
        return draw()
    }
}
deltaBody = `diff --git a/src/a.kode b/src/a.kode
--- a/src/a.kode
+++ b/src/a.kode
@@ -1,3 +1,3 @@ top
 a
-x = 1
+x = 2
 c
`
outsideBody = `diff --git a//x/x.txt b//x/x.txt
new file mode 100644
--- /dev/null
+++ b//x/x.txt
@@ -0,0 +1 @@
+x
`
toExport["nutshell"] = async function ()
{
    await section("layout", async function ()
    {
        setup({hidden:true})
        free = editor.cells.rows
        compare(nutshell.hidden(),true)
        setup()
        compare(nutshell.cells.x,0)
        compare(nutshell.cells.cols,ked.t.cols())
        compare(nutshell.cells.rows,nutshell.height())
        compare(nutshell.cells.y + nutshell.cells.rows,ked.t.rows())
        compare(editor.cells.rows,free - nutshell.height())
        compare(turns.cells.y,nutshell.cells.y + 1)
        compare(turns.cells.rows,nutshell.height() - 2)
        compare(turns.cells.cols,ked.t.cols() - 2)
        compare(turns.cells.x,1)
        setup({hidden:true})
        compare(editor.cells.rows,free)
    })
    await section("toggle", async function ()
    {
        setup({hidden:true})
        ked.onKey('shift+alt+cmd+c',{})
        compare(nutshell.visible(),true)
        compare(nutshell.active,true)
        compare(ked.session.get('nutshell▸active'),true)
        ked.onKey('shift+alt+cmd+c',{})
        compare(nutshell.hidden(),true)
        compare(nutshell.active,false)
        compare(ked.session.get('nutshell▸active'),false)
    })
    await section("status", async function ()
    {
        nutshell.status.stats = {}
        post.emit('coco.status',{session_id:'s1',context_window:{used_percentage:11}})
        post.emit('coco.status',{session_id:'s2',context_window:{used_percentage:22}})
        post.emit('coco.status',{session_id:'s1',context_window:{used_percentage:33}})
        post.emit('coco.status',{})
        compare(nutshell.status.stats.s1.context_window.used_percentage,33)
        compare(nutshell.status.stats.s2.context_window.used_percentage,22)
        compare(Object.keys(nutshell.status.stats).length,2)
        nutshell.status.stats = {}
    })
    await section("the unfilled part of a gauge follows the theme", async function ()
    {
        setup()
        g = nutshell.status.daily
        g.set(0)
        g.layout(0,0,20,1)
        draw()
        gray = function (c)
        {
            return (c[0] === c[1] && c[1] === c[2])
        }
        compare(gray(g.cells.get_fg(g.barX,0)),false)
        post.emit('theme.vibrant',0,1)
        draw()
        compare(gray(g.cells.get_fg(g.barX,0)),true)
        post.emit('theme.vibrant',1,1)
    })
    await section("status bars at tiny widths", async function ()
    {
        setup()
        status = nutshell.status
        var list1 = _k_.list(status.gauges)
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            g = list1[_d_]
            g.set(100)
        }
        status.layout(0,0,7,1)
        draw()
        compare(row(0).slice(0,7),'██ ██ █')
        status.layout(0,0,6,1)
        draw()
        compare(row(0).slice(0,6),'██ █ █')
        status.layout(0,0,5,1)
        draw()
        compare(row(0).slice(0,5),'█ █ █')
        var list2 = _k_.list(status.gauges)
        for (var _e_ = 0; _e_ < list2.length; _e_++)
        {
            g = list2[_e_]
            g.set(0)
        }
        ked.arrange()
    })
    await section("messages", async function ()
    {
        setup({hidden:true,msgs:['one',{error:'two',symbol:'✘'},['three',{body:'more'}]]})
        compare(turns.msgs.length,3)
        compare(turns.entries()[0],{type:'info',text:'one',time:turns.msgs[0].time})
        compare(turns.msgs[1].type,'error')
        compare(turns.msgs[1].symbol,'✘')
        compare(turns.msgs[2].body,'more')
        compare((turns.msgs[0].time <= Date.now()),true)
        compare((turns.msgs[0].time > 0),true)
        fill(250)
        compare(turns.msgs.length,200)
        compare(turns.msgs[199].text,'m249')
        compare(turns.msgs[0].text,'m50')
        turns.clear()
        compare(turns.msgs.length,0)
    }, true)
    await section("prompts and answers arrive expanded", async function ()
    {
        setup({hidden:true,msgs:[['ask',{type:'ask',body:'ask\nmore'}],['answer',{type:'answer',body:'answer\nmore'}],['tool',{type:'tool',body:'tool\nmore'}],'plain']})
        compare(turns.msgs.map(function (m)
        {
            return m.item.expanded
        }),[true,true,false,false])
        compare(turns.rowList().length,4 + 3 + 3)
        compare(turns.rowList().map(function (i)
        {
            var _240_42_

            return ((_240_42_=i.line) != null ? _240_42_ : '')
        }),['','ask','more','','','answer','more','','',''])
        compare(turns.rowList()[3].msg === turns.msgs[0],true)
        turns.msgs[0].item.expanded = false
        compare(turns.rowList().length,4 + 3)
        say('task',{type:'task'})
        compare(turns.rowList().length,4 + 3 + 1)
        turns.setMsgs(turns.entries())
        compare(turns.msgs.map(function (m)
        {
            return m.item.expanded
        }),[true,true,false,false,true])
    })
    await section("the turns are a readonly editor", async function ()
    {
        setup({msgs:['one',['two',{body:'b1\nb2'}],'three']})
        state = turns.state
        pad = ' '.repeat(indent)
        compare(state.readOnly,true)
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['','',''])
        compare(turns.msgs.map(function (m)
        {
            return m.mark
        }),['','▸',''])
        compare(state.mainCursor(),[0,2])
        turns.grabFocus()
        press('up')
        compare(state.mainCursor(),[0,1])
        press('return')
        compare(turns.msgs[1].item.expanded,true)
        down = String.fromCharCode(0x25be)
        compare(turns.msgs[1].mark,down)
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['','',`${pad}b1`,`${pad}b2`,''])
        compare(state.mainCursor(),[0,1])
        press('down')
        press('return')
        compare(turns.msgs[1].item.expanded,false)
        compare(state.mainCursor(),[0,1])
        compare(state.s.lines.length,3)
        press('return')
        press('down')
        press('down')
        compare(state.mainCursor(),[0,3])
        press('return')
        compare(turns.msgs[1].item.expanded,false)
        compare(state.mainCursor(),[0,1])
        press('return')
        press('down')
        press('down')
        press('shift+down')
        press('shift+right')
        compare(state.textOfSelection(),`${pad}b2\n`)
        press('esc')
        compare(state.s.selections.length,0)
        compare(turns.hasFocus(),true)
        press('esc')
        compare(turns.hasFocus(),false)
    })
    await section("the divider resizes the nutshell", async function ()
    {
        setup()
        grip = nutshell.resizer
        mouse = function (type, row, col = 10)
        {
            return grip.onMouse({type:type,cell:[col,row],button:'left'})
        }
        compare(grip.cells.y,nutshell.cells.y)
        compare(grip.cells.rows,1)
        compare(grip.cells.x,0)
        compare(grip.cells.cols,ked.t.cols())
        draw()
        compare(row(grip.cells.y).slice(0,1).trim(),'')
        edge = ked.t.cols() - 1
        mouse('move',grip.cells.y,edge)
        compare(grip.hover,true)
        h = nutshell.height()
        y = grip.cells.y
        mouse('press',y)
        mouse('drag',y - 2)
        ked.arrange()
        compare(nutshell.height(),h + 2)
        compare(nutshell.cells.rows,h + 2)
        compare(ked.session.get('nutshell▸height'),h + 2)
        mouse('drag',nutshell.cells.y + 3)
        ked.arrange()
        compare(nutshell.height(),h + 2 - 3)
        mouse('drag',0)
        ked.arrange()
        compare(nutshell.height(),ked.t.rows())
        compare(nutshell.cells.y,0)
        compare(grip.cells.y,0)
        compare(editor.cells.rows,0)
        ked.draw()
        compare(row(0).trim()[0],'─')
        compare(ked.screen.get_bg(0,0),theme.nutshell.frame)
        csz = ked.t.cellsz
        place = ked.t.placeImg
        placed = []
        ked.t.cellsz = [10,20]
        ked.t.placeImg = function (img, x, y)
        {
            return placed.push([x,y])
        }
        lines = editor.state.getText().split('\n')
        editor.state.loadLines((function() { var r = []; for (var i = 0; i < 200; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }))
        ked.draw()
        ked.t.placeImg = place
        ked.t.cellsz = csz
        editor.state.loadLines(lines)
        compare(placed,[])
        mouse('drag',nutshell.cells.y + 5)
        ked.arrange()
        map = editor.mapscr
        map.show()
        hide = ked.t.hideImage
        overlay = ked.t.hideImageOverlay
        hidden = []
        ked.t.hideImage = function (id)
        {
            return hidden.push(id)
        }
        ked.t.hideImageOverlay = function (id)
        {
            return hidden.push('knob')
        }
        map.placedImgs = [41,42]
        mouse('drag',0)
        ked.arrange()
        ked.t.hideImage = hide
        ked.t.hideImageOverlay = overlay
        map.hide()
        compare(hidden,[41,42,'knob'])
        compare(map.placedImgs,[])
        mouse('drag',ked.t.rows() - 1)
        ked.arrange()
        mouse('release',ked.t.rows() - 1)
        mouse('drag',0)
        mouse('move',0)
        compare(grip.hover,false)
        draw()
        compare(row(nutshell.cells.y).trim(),'')
        delete nutshell.sized
        compare(nutshell.height(),10)
        nutshell.sized = 7
        compare(nutshell.height(),7)
    })
    await section("the nutshell is restored by the session", async function ()
    {
        forget = function ()
        {
            turns.clear()
            prompt.state.loadLines([''])
            delete nutshell.lastSent
            delete nutshell.sized
            nutshell.active = false
            nutshell.isVisible = false
            ked.session.del('nutshell')
            return editor.grabFocus()
        }
        setup({msgs:[['one',{symbol:'✔',fg:'#0f0'}],{error:'two',body:'line a\nline b'}],prompt:['draft','  - not sent: yet','last'],focus:'prompt'})
        nutshell.lastSent = 'was sent'
        nutshell.resize(7)
        saved = turns.entries()
        nutshell.save()
        compare(ked.session.get('nutshell▸draft'),'draft\n  - not sent: yet\nlast')
        compare(ked.session.get('nutshell▸sent'),'was sent')
        compare(ked.session.get('nutshell▸active'),true)
        compare(ked.session.get('nutshell▸height'),7)
        compare(ked.session.get('nutshell▸focus'),true)
        compare(ked.session.get('nutshell▸turns').length,2)
        forget()
        ked.session.set('nutshell▸turns',saved)
        ked.session.set('nutshell▸draft','draft\n  - not sent: yet\nlast')
        ked.session.set('nutshell▸sent','was sent')
        ked.session.set('nutshell▸active',true)
        ked.session.set('nutshell▸height',7)
        ked.session.set('nutshell▸focus',true)
        nutshell.restore()
        compare(nutshell.visible(),true)
        compare(nutshell.active,true)
        compare(nutshell.height(),7)
        flat = function (list)
        {
            return list.map(function (m)
            {
                return [m.text,m.type,m.symbol,m.fg,m.body,m.time]
            })
        }
        compare(flat(turns.msgs),flat(saved))
        compare(prompt.state.getText(),'draft\n  - not sent: yet\nlast')
        compare(prompt.state.mainCursor(),[4,2])
        compare(prompt.state.isDirty(),false)
        compare(nutshell.lastSent,'was sent')
        compare(editor.hasFocus(),true)
        nutshell.restoreFocus()
        compare(prompt.hasFocus(),true)
        forget()
    })
    await section("restored turns wait for the claude session they came from", async function ()
    {
        setup({msgs:['one','two']})
        post.emit('coco.session','abc')
        nutshell.save()
        compare(ked.session.get('nutshell▸claude'),'abc')
        saved = ked.session.get('nutshell▸turns')
        turns.clear()
        delete nutshell.claude
        nutshell.restore()
        compare(turns.msgs,[])
        nutshell.save()
        compare(ked.session.get('nutshell▸turns'),saved)
        compare(ked.session.get('nutshell▸claude'),'abc')
        post.emit('coco.session','abc')
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['one','two'])
        nutshell.save()
        turns.clear()
        delete nutshell.claude
        nutshell.restore()
        post.emit('coco.session','other')
        compare(turns.msgs,[])
        post.emit('coco.session','abc')
        compare(turns.msgs,[])
        post.emit('coco.session','abc')
        nutshell.restore()
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['one','two'])
        post.emit('coco.session','other')
        nutshell.restore()
        compare(turns.msgs,[])
        say('three')
        post.emit('coco.session',undefined)
        compare(turns.msgs.length,1)
        post.emit('coco.session','next')
        compare(turns.msgs,[])
    })
    await section("the feed position is saved with the turns", async function ()
    {
        setup({msgs:['one'],coco:{feed:{file:'/t/abc.jsonl',pos:42}}})
        post.emit('coco.session','abc')
        nutshell.save()
        compare(ked.session.get('nutshell▸feed'),{file:'/t/abc.jsonl',pos:42})
        delete ked.coco
        delete nutshell.claude
        nutshell.restore()
        nutshell.save()
        compare(ked.session.get('nutshell▸feed'),{file:'/t/abc.jsonl',pos:42})
        reset()
        nutshell.save()
        compare(ked.session.get('nutshell▸feed'),undefined)
    })
    await section("a new process takes the nutshell over from the old session", async function ()
    {
        setup({hidden:true})
        post.emit('session.merge',{files:{},nutshell:{draft:'kept',active:true,height:9,turns:[{text:'t',type:'info',symbol:'',time:1}]}})
        compare(ked.session.get('nutshell▸draft'),'kept')
        compare(ked.session.get('nutshell▸active'),true)
        compare(ked.session.get('nutshell▸height'),9)
        compare(ked.session.get('nutshell▸turns').length,1)
        ked.session.del('nutshell')
        post.emit('session.merge',{files:{}})
        compare(ked.session.get('nutshell'),undefined)
    })
    await section("the session values survive the noon format", async function ()
    {
        msgs = [{text:'a: b',type:'info',symbol:'✉︎',fg:[0,255,0],body:'- one\n#x\n| pipe\n\nlead',time:1},{text:' lead and trail ',type:'error',symbol:'⚠',fg:undefined,body:undefined,timeout:0,time:2},{text:'',type:'info',symbol:'',time:3}]
        back = noon.parse(noon.stringify({nutshell:{turns:msgs}},{indent:4,maxalign:8}))
        compare(back.nutshell.turns.map(function (m)
        {
            return m.text
        }),['a: b',' lead and trail ',''])
        compare(back.nutshell.turns[0],msgs[0])
        compare(back.nutshell.turns[1].timeout,0)
        setup({hidden:true,msgs:msgs.map(function (m)
        {
            return [m.text,m]
        })})
        nutshell.save()
        stored = ked.session.get('nutshell▸turns')
        compare(stored.map(function (m)
        {
            return Object.keys(m).filter(function (k)
            {
                return !(m[k] != null)
            })
        }),[[],[],[]])
        round = noon.parse(noon.stringify({turns:stored},{indent:4,maxalign:8}))
        compare(round.turns.map(function (m)
        {
            return m.text
        }),['a: b',' lead and trail ',''])
        compare(round.turns[0].body,msgs[0].body)
        compare(round.turns[0].fg,[0,255,0])
        compare(round.turns[1].body,undefined)
        compare(round.turns[1].fg,undefined)
    })
    await section("restored turns are sanitized", async function ()
    {
        setup({hidden:true})
        ked.session.set('nutshell▸turns',[{text:'a',type:'info',symbol:'⦿',fg:'undefined',body:'undefined',timeout:0,time:1},{text:'b',type:'error',symbol:'⚠',fg:[1,2],body:'',time:2},{text:'c',type:'info',symbol:'x',fg:[1,2,'z'],body:5,time:'x'},{text:'d',type:'info',symbol:'x',fg:[1,2,3],body:'real',timeout:5,time:4}])
        nutshell.restore()
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['a','b','c','d'])
        compare(turns.msgs.map(function (m)
        {
            return m.fg
        }),[undefined,undefined,undefined,[1,2,3]])
        compare(turns.msgs.map(function (m)
        {
            return m.body
        }),[undefined,undefined,undefined,'real'])
        compare(turns.msgs.map(function (m)
        {
            return m.time
        }),[1,2,0,4])
    })
    await section("the session of the nutshell is cleaned", async function ()
    {
        setup({hidden:true})
        nutshell.save()
        compare(ked.session.get('nutshell▸turns'),undefined)
        compare(ked.session.get('nutshell▸draft'),undefined)
        compare(ked.session.get('nutshell▸sent'),undefined)
        ked.session.set('nutshell▸turns',[{text:5},'x',{text:'ok',type:'info',symbol:'⦿',time:1},null,{type:'info'}])
        nutshell.restore()
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['ok'])
        many = (function() { var r = []; for (var i = 0; i < 300; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return {text:`m${i}`,type:'info',symbol:'⦿',time:i}
        })
        ked.session.set('nutshell▸turns',many)
        nutshell.restore()
        compare(turns.msgs.length,200)
        compare(turns.msgs[0].text,'m100')
        ked.session.del('nutshell')
        turns.clear()
        nutshell.restore()
        compare(turns.msgs,[])
        compare(nutshell.hidden(),true)
        nutshell.restoreFocus()
        compare(editor.hasFocus(),true)
        ked.session.set('nutshell▸focus',true)
        nutshell.restore()
        nutshell.restoreFocus()
        compare(editor.hasFocus(),true)
    })
    await section("showMessage can skip the title", async function ()
    {
        setup({hidden:true})
        shown = ked.title.msg
        ked.title.clearMessage()
        kedmcp.showMessage({title:'both'})
        compare(shown.text,'both')
        compare(turns.msgs.length,1)
        ked.title.clearMessage()
        kedmcp.showMessage({title:'only here',nutshellOnly:true})
        compare(shown.text,undefined)
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['both','only here'])
        kedmcp.showMessage({title:'with body',body:'b',nutshellOnly:true})
        compare(ked.title.titletabs.tabs.length,0)
        compare(turns.msgs.slice(-1)[0].body,'b')
    })
    await section("the nutmenu groups the msg types", async function ()
    {
        compare(turns.constructor.groupOf('task'),'ask')
        compare(['read','write','edit'].map(turns.constructor.groupOf),['edit','edit','edit'])
        compare(['tool','info'].map(turns.constructor.groupOf),['tool','info'])
    })
    await section("the expand states decide which msgs are born open", async function ()
    {
        mix()
        compare(open(),[true,true,true,false,false,false,false,false])
        pick('expand','tool')
        say('tool2',{type:'tool',body:'b'})
        compare(open().slice(-1)[0],true)
        compare(open()[6],false)
        pick('expand','ask')
        say('task2',{type:'task',body:'b'})
        compare(open().slice(-1)[0],false)
        compare(open()[0],true)
    })
    await section("the filter hides the msgs of a group", async function ()
    {
        mix()
        compare(heads(),['ask','task','answer','read','write','edit','tool','info'])
        pick('filter','ask')
        compare(heads(),['answer','read','write','edit','tool','info'])
        compare(turns.items.some(function (i)
        {
            return _k_.in(i.msg.type,['ask','task'])
        }),false)
        pick('filter','edit')
        compare(heads(),['answer','tool','info'])
        pick('filter','ask')
        pick('filter','edit')
        compare(heads().length,8)
        compare(turns.msgs.length,8)
        compare(turns.entries().length,8)
    })
    await section("the collapse states follow the open msgs", async function ()
    {
        mix()
        menu.action.toggleState(2)
        compare(menu.msgtyp.items.map(function (i)
        {
            return i.state
        }),[true,true,false,false,false,false])
        turns.toggle(turns.msgs[6])
        menu.loadStates()
        compare(menu.msgtyp.items.map(function (i)
        {
            return i.state
        }),[true,true,false,false,false,true])
    })
    await section("the collapse presses fold and unfold a group", async function ()
    {
        mix()
        menu.action.toggleState(2)
        menu.msgtyp.toggleState(0)
        compare(open(),[false,false,true,false,false,false,false,false])
        compare(turns.items.some(function (i)
        {
            return i.msg.type === 'ask' && (i.line != null)
        }),false)
        menu.msgtyp.toggleState(5)
        compare(open(),[false,false,true,false,false,false,true,false])
        menu.msgtyp.toggleState(4)
        compare(open(),[false,false,true,true,true,true,true,false])
    })
    await section("a toggle only splices the body rows", async function ()
    {
        setup({msgs:['one',['two',{body:'b1\nb2'}],'three']})
        state = turns.state
        top = state.s.lines[0]
        bottom = state.s.lines[2]
        colors = state.syntax.colors
        turns.toggle(turns.msgs[1])
        compare(state.s.lines.length,5)
        compare(state.s.lines[0] === top,true)
        compare(state.s.lines[4] === bottom,true)
        compare(state.syntax.colors === colors,true)
        compare(state.syntax.colors.length,5)
        compare(turns.items.length,5)
        compare(turns.items.map(function (i)
        {
            var _670_38_

            return ((_670_38_=i.line) != null ? _670_38_ : '')
        }),['','','b1','b2',''])
        compare(state.mainCursor(),[0,4])
        turns.toggle(turns.msgs[1])
        compare(state.s.lines.length,3)
        compare(state.s.lines[0] === top,true)
        compare(state.s.lines[2] === bottom,true)
        compare(state.syntax.colors.length,3)
        compare(turns.items.length,3)
        compare(state.mainCursor(),[0,2])
        turns.toggle(turns.msgs[0])
        compare(state.s.lines.length,3)
    })
    await section("a toggle keeps the view and moves the cursor", async function ()
    {
        setup({msgs:[['top',{body:'b1\nb2\nb3'}]]})
        fill(turns.cells.rows * 2)
        state = turns.state
        state.setView([0,0],0)
        state.setCursors([[0,5]],{adjust:false})
        turns.toggle(turns.msgs[0])
        compare(state.s.view,[0,0])
        compare(state.mainCursor(),[0,8])
        turns.toggle(turns.msgs[0])
        compare(state.s.view,[0,0])
        compare(state.mainCursor(),[0,5])
    })
    await section("drawing", async function ()
    {
        setup({msgs:['one',{error:'two'}],draw:true})
        y = turns.cells.y
        compare(ked.screen.get_char(0,y),' ')
        compare(ked.screen.get_char(1,y),capL)
        compare(ked.screen.get_char(2,y),'⦿')
        tx = turns.cells.x + indent
        compare(row(y).slice(3, tx + 3),' '.repeat(tx - 3) + 'one')
        compare(ked.screen.get_char(tx + 3,y),capR)
        compare(ked.screen.get_char(2,y + 1),'⚠')
        compare(row(y + 2).trim(),'')
        compare(ked.screen.get_bg(2,y),theme.message.info.bg)
        compare(ked.screen.get_bg(2,y + 1),theme.message.error.bg)
        compare(ked.screen.get_bg(0,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(1,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(30,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(ked.t.cols() - 1,nutshell.cells.y),theme.nutshell.frame)
        setup({hidden:true,draw:true})
        compare(row(nutshell.cells.y).trim(),'')
    })
    await section("a click expands the body below its bubble", async function ()
    {
        setup({msgs:['first',['with body',{body:'one\ntwo\n\nfour'}],'last'],draw:true})
        click = function (y, col = 1)
        {
            var cell, ret

            cell = [turns.cells.x + col,y]
            ret = turns.onMouse({type:'press',button:'left',cell:cell})
            turns.onMouse({type:'release',button:'left',cell:cell})
            return ret
        }
        y = turns.cells.y
        compare(row(y + 2).includes('last'),true)
        click(y)
        click(y + 2)
        draw()
        compare(row(y + 2).includes('last'),true)
        compare(click(y + 1),{redraw:true})
        draw()
        compare(row(y + 2).trim(),'one')
        compare(row(y + 3).trim(),'two')
        compare(row(y + 4).trim(),'')
        compare(row(y + 5).trim(),'four')
        compare(row(y + 6).includes('last'),true)
        compare(row(y + 2).indexOf('one'),turns.cells.x + indent)
        compare(ked.screen.get_char(turns.cells.x + indent,y + 2),'o')
        click(y + 2)
        click(y + 6)
        draw()
        compare(row(y + 6).includes('last'),true)
        compare(click(y + 1),{redraw:true})
        draw()
        compare(row(y + 2).includes('last'),true)
        compare(turns.entries().map(function (e)
        {
            return e.expanded
        }),[undefined,undefined,undefined])
    })
    await section("an expanded bubble shrinks to cap icon space cap", async function ()
    {
        setup({msgs:[['with body',{body:'one'}]]})
        m = turns.msgs[0]
        m.item.expanded = false
        compare(m.want(),indent + 'with body'.length + 1)
        m.item.expanded = true
        compare(m.want(),4)
    })
    await section("a long body wraps and is cut", async function ()
    {
        setup()
        cols = turns.cells.cols
        say('big',{body:'x'.repeat(cols * 2)})
        say('next')
        y = turns.cells.y
        turns.toggle(turns.msgs[0])
        draw()
        compare(row(y + 1).trim().length,cols - indent)
        compare(row(y + 2).trim().length,cols - indent)
        compare(row(y + 3).trim().length,2 * indent)
        compare(row(y + 4).includes('next'),true)
        turns.clear()
        say('huge',{body:(function() { var r = []; for (var i = 0; i < 1050; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList().length,1 + 1000 + 1)
        compare(turns.rowList().slice(-1)[0].line,'… 50 more lines')
        turns.clear()
        config.data.nutshell = {maxMessageRows:100}
        say('huge',{body:(function() { var r = []; for (var i = 0; i < 150; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList().length,1 + 100 + 1)
        compare(turns.rowList().slice(-1)[0].line,'… 50 more lines')
        turns.clear()
        say('tabs',{body:'a\tb'})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList()[1].line.includes('\t'),false)
    }, true)
    await section("the turns have a scrollbar in the right margin", async function ()
    {
        setup()
        scroll = turns.scroll
        csz = [10,20]
        rows = turns.cells.rows
        compare(scroll.cells.x,turns.cells.x + turns.cells.cols)
        compare(scroll.cells.y,turns.cells.y)
        compare(scroll.cells.cols,1)
        compare(scroll.cells.rows,rows)
        compare(scroll.isActive(),false)
        compare(scroll.knobHeight(csz),0)
        fill(rows * 3)
        compare(turns.state.totalRows(),rows * 3)
        compare(scroll.isActive(),true)
        compare(turns.state.viewTopRow(),rows * 2)
        compare(scroll.knobHeight(csz),parseInt(rows * rows / (rows * 3) * 20))
        compare(scroll.knobOffset(csz),rows * 20 - scroll.knobHeight(csz))
        turns.state.setScrollTop(0)
        compare(turns.state.viewTopRow(),0)
        compare(scroll.knobOffset(csz),0)
        turns.state.setScrollTop(rows)
        compare(turns.state.viewTopRow(),rows)
        turns.state.setScrollTop(9999)
        compare(turns.state.viewTopRow(),rows * 2)
        turns.state.setScrollTop(-5)
        compare(turns.state.viewTopRow(),0)
        ked.t.cellsz = csz
        scroll.hover = true
        scroll.onMouse({type:'press',button:'left',cell:[scroll.cells.x,scroll.cells.y],pixel:[scroll.cells.x * 10,scroll.cells.y * 20 + 1]})
        compare(scroll.doDrag,true)
        compare(turns.state.viewTopRow(),0)
        scroll.onMouse({type:'drag',button:'left',cell:[scroll.cells.x,scroll.cells.y + rows - 1],pixel:[scroll.cells.x * 10,(scroll.cells.y + rows) * 20 - 1]})
        compare(turns.state.viewTopRow(),rows * 2)
        scroll.onMouse({type:'release',button:'left',cell:[scroll.cells.x,scroll.cells.y + rows - 1]})
        compare(scroll.doDrag,undefined)
        draw()
        turns.clear()
        compare(scroll.isActive(),false)
    })
    await section("body rows wrap at words", async function ()
    {
        long = (function () { var r_f_ = []; for (i = 0; i < 60; i++)  { r_f_.push('word')  } return r_f_ }).bind(this)().join(' ')
        setup({msgs:[['wrapped',{body:long}],'after']})
        turns.msgs[0].item.expanded = true
        turns.sync(true)
        draw()
        compare(turns.state.s.lines.length,3)
        rows = turns.state.lineRows(1)
        compare((rows > 1),true)
        compare((rows >= Math.ceil((indent + long.length) / turns.cells.cols)),true)
        compare(turns.state.totalRows(),2 + rows)
        turns.state.toggleWrapAll()
        compare(turns.state.lineRows(1),1)
        say('more')
        compare(turns.state.lineRows(1),1)
        turns.msgs[1].item.expanded = false
        turns.toggle(turns.msgs[0])
        turns.toggle(turns.msgs[0])
        compare(turns.state.lineRows(1),1)
        turns.state.toggleWrapAll()
        compare(turns.state.lineRows(1),rows)
        say('again')
        compare(turns.state.lineRows(1),rows)
    }, true)
    await section("expanded bodies are highlighted by the language of their part", async function ()
    {
        setup({session:true})
        y = turns.cells.y
        x = turns.cells.x + indent
        fg = function (cx, cy)
        {
            return ked.screen.get_fg(cx,cy)
        }
        color = function (clss)
        {
            return syntax.themeColor(clss)
        }
        turns.msgs = [turns.msgs[1]]
        turns.msgs[0].item.expanded = true
        turns.sync()
        draw()
        compare(row(y).includes('list files'),false)
        compare(row(y + 1).trim(),'ls -la')
        compare(fg(x,y + 1),color('keyword'))
        compare(fg(x + 3,y + 1),color('punct argument'))
        compare(row(y + 2).trim(),'')
        compare(row(y + 3).trim(),'file1')
        compare(fg(x,y + 3),color('text'))
        compare(fg(x,y + 3) !== fg(x,y + 1),true)
        turns.clear()
        say('plain',{body:'one'})
        turns.msgs[0].item.expanded = true
        turns.sync()
        draw()
        compare(fg(x,y + 1),theme.message.info.fg)
        compare((turns.msgs[0].item.bodyRows != null),true)
        turns.msgs[0].item.expanded = false
        compare(turns.rowList().length,1)
        compare(turns.msgs[0].item.bodyRows,undefined)
        turns.clear()
        session()
        turns.msgs[2].item.expanded = true
        turns.rowList()
        cached = turns.msgs[2].item.bodyRows
        turns.rowList()
        compare(turns.msgs[2].item.bodyRows === cached,true)
    })
    await section("expanded rows scroll like bubbles", async function ()
    {
        setup({msgs:[['top',{body:'b1\nb2\nb3'}]]})
        rows = turns.cells.rows
        fill(rows)
        y = turns.cells.y
        turns.msgs[0].item.expanded = true
        turns.sync(true)
        compare(turns.rowList().length,1 + 3 + rows)
        draw()
        compare(row(y + rows - 1).includes(`m${rows - 1}`),true)
        wheel('up',50)
        draw()
        compare(row(y).includes('top'),false)
        compare(row(y + 1).trim(),'b1')
    })
    await section("an expanded body scrolls into view", async function ()
    {
        setup()
        rows = turns.cells.rows
        fill(rows * 2)
        turns.sync(true)
        top = turns.state.viewTopRow()
        m = turns.msgs[rows * 2 - 3]
        m.body = 'b1\nb2\nb3\nb4'
        turns.toggle(m)
        bottom = turns.state.viewTopRow() + turns.cells.rows
        compare(bottom,turns.state.rowsBeforeLine(rowOf(m) + 1 + 4))
        compare(turns.state.viewTopRow(),top + 2)
        turns.toggle(m)
        m = turns.msgs[rows * 2 - 1]
        m.body = (function() { var r = []; for (var i = 0; i < rows * 3; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')
        turns.toggle(m)
        compare(turns.state.viewTopRow(),turns.state.rowsBeforeLine(rowOf(m)))
        turns.toggle(m)
        turns.state.setView([0,0],0)
        m = turns.msgs[0]
        m.body = 'b1'
        turns.toggle(m)
        compare(turns.state.viewTopRow(),0)
        m = turns.msgs[rows]
        m.body = 'b1'
        y = rowOf(m)
        turns.state.setView([0,y + 1],0)
        turns.toggle(m)
        compare(turns.state.viewTopRow(),turns.state.rowsBeforeLine(y))
    })
    await section("the newest message stays at the bottom", async function ()
    {
        setup()
        rows = turns.cells.rows
        fill(rows + 5)
        draw()
        y = turns.cells.y
        compare(row(y + rows - 1).includes(`m${rows + 4}`),true)
        compare(row(y).includes("m5"),true)
        wheel('up')
        draw()
        compare(row(y + rows - 1).includes(`m${rows + 3}`),true)
        compare(row(y).includes("m4"),true)
        wheel('up',50)
        draw()
        compare(row(y).includes("m0"),true)
        wheel('down',50)
        draw()
        compare(row(y + rows - 1).includes(`m${rows + 4}`),true)
        compare(turns.onWheel({type:'wheel',dir:'up',cell:[3,0]}),undefined)
        say('fresh')
        draw()
        compare(row(y + rows - 1).includes('fresh'),true)
    })
    await section("md bodies", async function ()
    {
        await section("answers are drawn with markd", async function ()
        {
            setup()
            answer(`# Head
some **bold** text
- item
${fence}js
x = 1
${fence}
end`)
            compare(turns.msgs[0].text,'Head')
            turns.state.setView([0,0],0)
            draw()
            y = turns.cells.y
            x0 = turns.cells.x + indent
            compare([1,2,3,4,5,6,7].map(bodyRow),['Head','some bold text','• item','','x = 1','','end'])
            compare(kseg.str(turns.state.s.lines[2]),' '.repeat(indent) + 'some **bold** text')
            compare(turns.state.syntax.lineExt(2),'md')
            compare(turns.state.syntax.lineExt(0),'txt')
            code = ((_1015_38_=theme.markd['code js']) != null ? _1015_38_ : theme.markd.code)
            compare(ked.screen.get_bg(x0,y + 5),code)
            compare(ked.screen.get_bg(turns.cells.x + 1,y + 5),theme.nutshell.bg)
            compare(ked.screen.get_bg(x0 - 2,y + 5),code)
            compare(ked.screen.get_bg(x0 - 3,y + 5),theme.nutshell.bg)
            compare(ked.screen.get_bg(x0 - 2,y + 4),code)
            turns.state.setCursors([[0,2]])
            draw()
            compare(bodyRow(2),'some bold text')
        })
        await section("plain bodies keep their level color around the markup", async function ()
        {
            setup({msgs:[['plain',{body:'a **b** c'}]]})
            turns.toggle(turns.msgs[0])
            draw()
            y = turns.cells.y
            x0 = turns.cells.x + indent
            compare(bodyRow(1),'a b c')
            compare(ked.screen.get_fg(x0,y + 1),theme.message.info.fg)
            compare(ked.screen.get_fg(x0 + 4,y + 1),theme.message.info.fg)
            compare(ked.screen.get_fg(x0 + 2,y + 1) !== theme.message.info.fg,true)
        })
        await section("tables are framed", async function ()
        {
            setup({msgs:[['table',{body:'| a | b |\n|---|---|\n| 1 | 2 |'}]]})
            turns.toggle(turns.msgs[0])
            draw()
            compare((turns.state.markd.tables()[1] != null),true)
            compare(bodyRow(1),'│ a │ b │')
            compare(bodyRow(3),'│ 1 │ 2 │')
        })
        await section("an open fence ends with its body", async function ()
        {
            setup()
            answer(fence + '\nopen')
            answer('- next')
            draw()
            compare(bodyRow(5),'• next')
        })
    })
    await section("delta", async function ()
    {
        await section("the bubble goes before the last answer of the turn", async function ()
        {
            setup()
            types = function ()
            {
                return turns.msgs.map(function (m)
                {
                    return m.type
                })
            }
            say('do',{type:'task'})
            say('ok',{type:'answer'})
            say('a.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(types(),['task','delta','answer'])
            say('next',{type:'task'})
            say('b.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(types(),['task','delta','answer','task','delta'])
            turns.clear()
            say('c.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(types(),['delta'])
            compare(turns.msgs[0].text,'c.kode')
            compare(turns.msgs[0].item.expanded,false)
            compare(turns.msgs[0].mark,'▸')
        })
        await section("the rows of a diff wrap behind the gutter", async function ()
        {
            long = (function () { var r_10_ = []; for (i = 0; i < 40; i++)  { r_10_.push('word')  } return r_10_ }).bind(this)().join(' ')
            body = deltaBody.replace('x = 2',long)
            setup({msgs:[['a.kode',{type:'delta',body:body,root:'/r'}]]})
            turns.toggle(turns.msgs[0])
            draw()
            li = turns.items.findIndex(function (i)
            {
                return (i.drow != null ? i.drow.kind : undefined) === 'add'
            })
            layout = turns.state.lineLayout(li)
            compare((layout.starts.length > 1),true)
            compare(layout.indent,indent)
            compare(turns.state.wrapRowIndent(layout,1),indent)
            x = turns.cells.x
            y = turns.cells.y + turns.state.rowOfLine(li)
            compare(ked.screen.get_char(x + indent - 2,y + 1),'⮐')
            compare(ked.screen.get_bg(x + indent - 2,y + 1),theme.nutshell.bg)
            compare(ked.screen.get_bg(x + 1,y + 1),theme.nutshell.bg)
            compare((ked.screen.get_bg(x + indent,y + 1) !== theme.nutshell.bg),true)
            compare(ked.screen.get_char(x + indent - 2,y),'2')
        })
        await section("the rows of the solo diff", async function ()
        {
            setup({msgs:[['a.kode',{type:'delta',body:deltaBody,root:'/r'}]]})
            turns.toggle(turns.msgs[0])
            pad = ' '.repeat(indent)
            lines = turns.state.s.lines.map(function (l)
            {
                return kseg.str(l)
            })
            compare(lines[1],pad + differfile.textForPath('src/a.kode'))
            compare(lines[2],pad + 'top')
            compare(lines.slice(3),['    1 a',pad + 'x = 1','    2 x = 2','    3 c'])
            compare(turns.items.map(function (i)
            {
                return (i.drow != null ? i.drow.kind : undefined)
            }),[undefined,'file','ghunk','ctx','del','add','ctx'])
            compare(turns.rowBg(0),undefined)
            compare(turns.rowBg(1),theme.diff['divider bg'])
            compare(turns.rowBg(2),theme.diff.ghunk)
            compare(turns.rowBg(3),undefined)
            compare(turns.rowBg(4),theme.diff['del couple'])
            compare(turns.rowBg(5),theme.diff['add couple'])
            compare(turns.bgSpans(3),[])
            compare(turns.bgSpans(5),[[0,indent,theme.nutshell.bg],[indent + 4,indent + 5,theme.diff['add emph']]])
            draw()
            y = turns.cells.y
            x = turns.cells.x
            compare(ked.screen.get_bg(x + indent + 4,y + 5),theme.diff['add emph'])
            compare(ked.screen.get_bg(x + indent + 3,y + 5),theme.diff['add couple'])
            compare(ked.screen.get_bg(x + indent + 9,y + 5),theme.diff['add couple'])
            compare(ked.screen.get_bg(x + 1,y + 5),theme.nutshell.bg)
            compare(ked.screen.get_char(x + indent + 4,y + 5),'2')
            compare(row(y + 1).includes('a.kode'),true)
            compare(turns.files[0].visible(),true)
            compare(turns.files[0].cells.y,y + 1)
            turns.toggle(turns.msgs[0])
            draw()
            compare(turns.files[0].visible(),false)
        })
        await section("cmd+return jumps to the word at the cursor", async function ()
        {
            setup({msgs:[['head',{type:'answer',body:'call popoLayout now'}]],focus:'turns'})
            draw()
            turns.state.setCursors([[indent + 8,1]])
            combo = 'cmd+return'
            compare(posted('jumpToWord',function ()
            {
                return turns.onKey(combo,keyinfo.forCombo(combo))
            }),[['jumpToWord','popoLayout']])
            compare(turns.msgs[0].item.expanded,true)
            turns.state.setCursors([[0,0]])
            compare(posted('jumpToWord',function ()
            {
                return turns.onKey(combo,keyinfo.forCombo(combo))
            }),[])
            compare(turns.msgs[0].item.expanded,false)
        })
        await section("cmd+click jumps to the word under the mouse", async function ()
        {
            setup({msgs:[['head',{type:'answer',body:'call popoLayout now'}]],focus:'turns'})
            draw()
            click = function (mods)
            {
                return turns.onMouse(Object.assign({type:'press',button:'left',cell:turns.cells.screenForCell(indent + 8,1)},mods))
            }
            compare(posted('jumpToWord',function ()
            {
                return click({cmd:true})
            }),[['jumpToWord','popoLayout']])
            compare(posted('jumpToWord',function ()
            {
                return click({ctrl:true})
            }),[['jumpToWord','popoLayout']])
            compare(posted('jumpToWord',function ()
            {
                return click({})
            }),[])
            compare(turns.msgs[0].item.expanded,true)
        })
        await section("alt+up and alt+down move between bubbles and file rows", async function ()
        {
            setup({msgs:[['a.kode',{type:'delta',body:deltaBody,root:'/r'}],'after'],focus:'turns'})
            turns.toggle(turns.msgs[0])
            bottom = turns.items.length - 1
            cur = function ()
            {
                return turns.state.mainCursor()
            }
            turns.state.setCursors([[0,0]])
            compare(turns.onKey('alt+down',{}),true)
            compare(cur(),[indent,1])
            turns.onKey('alt+down',{})
            compare(cur(),[0,bottom])
            turns.onKey('alt+down',{})
            compare(cur(),[0,bottom])
            turns.onKey('alt+up',{})
            compare(cur(),[indent,1])
            turns.onKey('alt+up',{})
            compare(cur(),[0,0])
            turns.onKey('alt+up',{})
            compare(cur(),[0,0])
            turns.state.setCursors([[3,4]])
            turns.onKey('alt+up',{})
            compare(cur()[1],1)
            turns.state.setCursors([[3,4]])
            turns.onKey('alt+down',{})
            compare(cur()[1],bottom)
        })
        await section("alt+up and alt+down reveal the block they jump to", async function ()
        {
            ctx = (function () { var r_11_ = []; for (i = 0; i < 30; i++)  { r_11_.push('\n c#{i}')  } return r_11_ }).bind(this)().join('')
            big = `diff --git a/src/a.kode b/src/a.kode\n--- a/src/a.kode\n+++ b/src/a.kode\n@@ -1,30 +1,30 @@ top${ctx}\n`
            setup({msgs:[['a.kode',{type:'delta',body:big,root:'/r'}],['b',{type:'answer',body:'one\n\ntwo\n\nthree'}],['c',{type:'answer',body:'x'}]],focus:'turns'})
            turns.toggle(turns.msgs[0])
            s = turns.state
            top = function ()
            {
                return s.viewTopRow()
            }
            rows = turns.cells.rows
            s.setCursors([[0,0]])
            turns.setTopRow(0)
            turns.onKey('alt+down',{})
            compare(top(),s.rowsBeforeLine(1))
            y = turns.items.findIndex(function (i)
            {
                return i.msg === turns.msgs[1] && !(i.line != null)
            })
            s.setCursors([[0,y - 1]])
            turns.setTopRow(s.rowsBeforeLine(y) - rows + 1)
            turns.onKey('alt+down',{})
            end = turns.items.findIndex(function (i, k)
            {
                return k > y && !(i.line != null)
            })
            compare((top() + rows >= s.rowsBeforeLine(end)),true)
            compare((top() <= s.rowsBeforeLine(y)),true)
        })
        await section("return opens the file at the row", async function ()
        {
            setup({msgs:[['a.kode',{type:'delta',body:deltaBody,root:'/r'}]],focus:'turns'})
            turns.toggle(turns.msgs[0])
            retAt = function (y)
            {
                turns.state.setCursors([[0,y]])
                return turns.onKey('return',{})
            }
            compare(posted('file.open',function ()
            {
                var list3 = [5,4,1]
                for (var _12_ = 0; _12_ < list3.length; _12_++)
                {
                    y = list3[_12_]
                    retAt(y)
                }
            }),[['file.open','/r/src/a.kode',1,0],['file.open','/r/src/a.kode',1,0],['file.open','/r/src/a.kode',0,0]])
            retAt(0)
            compare(turns.msgs[0].item.expanded,false)
            turns.clear()
            say('x.txt',{type:'delta',body:outsideBody,root:'/r'})
            turns.toggle(turns.msgs[0])
            compare(posted('file.open',function ()
            {
                return retAt(3)
            }),[['file.open','/x/x.txt',0,0]])
        })
        await section("a new message only adds its own rows", async function ()
        {
            texts = function ()
            {
                return turns.state.s.lines.map(function (l)
                {
                    return kseg.str(l)
                })
            }
            same = function ()
            {
                var now

                now = texts()
                turns.sync(true)
                return compare(texts(),now)
            }
            setup()
            say('do',{type:'task'})
            say('ok',{type:'answer',body:'some *answer*'})
            if (!turns.msgs[1].item.expanded)
            {
                turns.toggle(turns.msgs[1])
            }
            first = turns.state.s.lines[0]
            last = turns.state.s.lines.slice(-1)[0]
            say('more',{type:'task'})
            compare(turns.state.s.lines[0] === first,true)
            compare(turns.state.s.lines.includes(last),true)
            same()
            first = turns.state.s.lines[0]
            say('a.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(turns.state.s.lines[0] === first,true)
            compare(turns.msgs.map(function (m)
            {
                return m.type
            }),['task','answer','task','delta'])
            same()
            say('x',{type:'answer'})
            say('b.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(turns.msgs.map(function (m)
            {
                return m.type
            }).slice(-2),['delta','answer'])
            same()
            turns.setHidden('edit',true)
            say('c.kode',{type:'edit'})
            same()
            turns.setHidden('edit',false)
            same()
            max = turns.constructor.MAX
            turns.constructor.MAX = 3
            say('y',{type:'task'})
            compare(turns.msgs.length,3)
            same()
            turns.constructor.MAX = max
            compare((turns.items.at(-1).msg),turns.msgs.at(-1))
            ked.arrange()
            compare(turns.state.viewTopRow(),turns.state.maxTopRow())
        })
        await section("an update only replaces the rows of its bubble", async function ()
        {
            setup({msgs:[['do',{type:'task'}],['a.kode',{type:'edit',ref:{file:'/t.jsonl',offset:0,length:5,kind:'tool',id:'t1'}}],['ok',{type:'answer'}]]})
            first = turns.state.s.lines[0]
            last = turns.state.s.lines.slice(-1)[0]
            update({update:'t1',body:deltaBody,root:'/r'})
            turns.toggle(turns.msgs[1])
            rows = turns.items.length
            update({update:'t1',body:outsideBody,root:'/r'})
            compare(turns.state.s.lines[0] === first,true)
            compare(turns.state.s.lines.slice(-1)[0] === last,true)
            compare(turns.items.length < rows,true)
            now = turns.state.s.lines.map(function (l)
            {
                return kseg.str(l)
            })
            turns.sync()
            compare(turns.state.s.lines.map(function (l)
            {
                return kseg.str(l)
            }),now)
        })
        await section("an update fills an edit bubble", async function ()
        {
            setup({msgs:[['a.kode',{type:'edit',ref:{file:'/t.jsonl',offset:0,length:5,kind:'tool',id:'t1'}}]]})
            update({update:'t1',resOffset:10,resLength:3})
            compare(turns.msgs[0].ref.resOffset,10)
            compare(turns.msgs[0].ref.resLength,3)
            update({update:'t1',body:deltaBody,root:'/r'})
            compare(turns.msgs[0].body,deltaBody)
            compare(turns.msgs[0].root,'/r')
            turns.toggle(turns.msgs[0])
            compare(turns.items.map(function (i)
            {
                return (i.drow != null ? i.drow.kind : undefined)
            }),[undefined,'file','ghunk','ctx','del','add','ctx'])
            update({update:'t1',body:outsideBody,root:'/r'})
            compare(turns.items.map(function (i)
            {
                return (i.drow != null ? i.drow.kind : undefined)
            }),[undefined,'file','ghunk','add'])
            update({update:'nope',body:'x'})
            compare(turns.msgs.length,1)
            turns.setMsgs(turns.entries())
            compare(turns.msgs[0].body,outsideBody)
            compare(turns.msgs[0].ref.resOffset,10)
        })
        await section("the animation of a running tool is picked by the words of its title", async function ()
        {
            spinner = nutshell.spinner.constructor
            for (name in spinner.TOOL)
            {
                rx = spinner.TOOL[name]
                compare(rx[0] instanceof RegExp,true)
            }
            saved = spinner.TOOL
            spinner.TOOL = {toolTest:[/\btests?\b/i,'square'],toolFind:[/\b(find|look)\b/i,'nope'],commit:[/\bcommit\b/i]}
            spinner.animations.commit = ((_1319_34_=spinner.animations.commit) != null ? _1319_34_ : spinner.animations.comet)
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'square')
            compare(spinner.toolAnimation('Look for uses','Bash','tool'),spinner.ANIMATION.bash)
            compare(spinner.toolAnimation('commit it','Bash','tool'),'commit')
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'square')
            spinner.TOOL = {toolTest:[/\btests?\b/i]}
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),spinner.ANIMATION.bash)
            compare(spinner.toolAnimation('a.kode','Edit','edit'),spinner.ANIMATION.edit)
            compare(spinner.toolAnimation('a.kode','Mystery','tool'),spinner.FALLBACK)
            compare(spinner.toolAnimation('a.kode'),spinner.FALLBACK)
            spinner.TOOL = saved
            spinner.animations.toolTest = spinner.animations.comet
            spinner.animations.toolFind = spinner.animations.pulse
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'toolTest')
            compare(spinner.toolAnimation('Run the test','Bash'),'toolTest')
            compare(spinner.toolAnimation('Run the testsuite','Bash'),spinner.ANIMATION.bash)
            compare(spinner.toolAnimation('Find the first failing test','Bash'),'toolTest')
            compare(spinner.toolAnimation('Look for dropdown uses','Bash'),'toolFind')
            compare(spinner.toolAnimation('find','Bash'),'toolFind')
            config.data = {nutshell:{spinner:{tool:{kitt:'\\bked\\b',pulse:'(',toolFind:'\\bnever\\b'}}}}
            compare(spinner.toolAnimation('check ked, quickly','Bash'),'kitt')
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'kitt')
            compare(spinner.toolAnimation('Look for uses','Bash'),spinner.ANIMATION.bash)
            config.data = base
            delete spinner.animations.toolTest
            delete spinner.animations.toolFind
        })
        await section("a running tool plays its animation from the icon to one cell before its title", async function ()
        {
            spinner = nutshell.spinner.constructor
            setup({msgs:[['Run the tests',{type:'tool',ref:{file:'/t.jsonl',offset:0,length:5,kind:'tool',id:'t1'}}],['cat',{type:'tool',ref:{file:'/t.jsonl',offset:5,length:5,kind:'tool',id:'t2'}}]]})
            m = turns.msgs[0]
            update({running:'t1',on:true,tool:'Bash'})
            ked.draw()
            spin = turns.running.t1.spin
            compare(spin instanceof spinner,true)
            compare(spin.busy,true)
            compare(spin.animationName(),spinner.toolAnimation('Run the tests','Bash','tool'))
            compare(spin.cells.x,m.cells.x + 1)
            compare(spin.cells.y,m.cells.y)
            compare(spin.cells.cols,4)
            compare(spin.bg(),m.cells.get_bg(1,0))
            compare((function () { var r_13_ = []; for (i = 0; i < 4; i++)  { r_13_.push(m.cells.get_char(1 + i,0))  } return r_13_ }).bind(this)(),spin.drawn)
            compare(m.cells.get_char(5,0),' ')
            compare(m.cells.get_char(6,0),'R')
            compare(turns.msgs[1].cells.get_char(1,0),msg.ICONS.tool)
            compare(nutshell.spinner.animationName() === spin.animationName(),false)
            update({running:'t1',on:false})
            compare(spin.busy,false)
            compare((turns.running.t1 != null),false)
            ked.draw()
            compare(m.cells.get_char(1,0),msg.ICONS.tool)
            update({running:'t2',on:true})
            ked.draw()
            spin = turns.running.t2.spin
            update({turn:'end'})
            compare(spin.busy,false)
            compare(turns.running,{})
        })
        await section("the final answer gets its own icon", async function ()
        {
            setup({msgs:[['first',{type:'answer',ref:{file:'/t.jsonl',offset:0,length:5,kind:'answer'}}],['last',{type:'answer',ref:{file:'/t.jsonl',offset:9,length:5,kind:'answer'}}]]})
            update({final:true,file:'/t.jsonl',offset:9})
            compare(turns.msgs.map(function (m)
            {
                return m.symbol
            }),[undefined,msg.FINAL])
            update({final:true,file:'/other.jsonl',offset:0})
            compare(turns.msgs[0].symbol,undefined)
            turns.setMsgs(turns.entries())
            compare(turns.msgs[1].symbol,msg.FINAL)
        })
        await section("a streamed answer grows until the transcript answer takes its place", async function ()
        {
            setup({msgs:[['do',{type:'task'}]]})
            stream = function (key, text)
            {
                return post.emit('nutshell.stream',{key:key,text:text})
            }
            bodyOf = function (m)
            {
                return turns.items.filter(function (i)
                {
                    return i.msg === m && (i.line != null)
                }).map(function (i)
                {
                    return i.line
                })
            }
            stream('u:0:0','Hel')
            compare(heads(),['do','Hel'])
            compare(turns.msgs[1].type,'answer')
            first = turns.state.s.lines[0]
            stream('u:0:0','\nHello\nworld')
            compare(heads(),['do','Hello'])
            compare(bodyOf(turns.msgs[1]),['','Hello','world',''])
            compare(turns.state.s.lines[0] === first,true)
            stream('u:0:1','second')
            compare(heads(),['do','Hello','second'])
            compare(turns.entries().map(function (e)
            {
                return e.text
            }),['do'])
            answer('Hello\nworld')
            compare(heads(),['do','Hello','second'])
            compare((turns.msgs[1].live != null),false)
            compare(turns.msgs[1].ref.kind,'answer')
            stream('u:0:0','Hello\nworld, late')
            compare(heads(),['do','Hello','second'])
            answer('second')
            compare(heads(),['do','Hello','second'])
            compare(turns.msgs.filter(function (m)
            {
                return m.live
            }).length,0)
            now = turns.state.s.lines.map(function (l)
            {
                return kseg.str(l)
            })
            turns.sync()
            compare(turns.state.s.lines.map(function (l)
            {
                return kseg.str(l)
            }),now)
        })
        await section("a new turn drops the streamed answers the transcript never wrote", async function ()
        {
            setup({msgs:[['do',{type:'task'}]]})
            post.emit('nutshell.stream',{key:'u:0:0',text:'cut short'})
            compare(heads(),['do','cut short'])
            update({turn:'start'})
            compare(heads(),['do'])
            post.emit('nutshell.stream',{key:'u:0:0',text:'next turn'})
            compare(heads(),['do','next turn'])
        })
        await section("the session keeps the diff and the root", async function ()
        {
            setup({msgs:[['a.kode',{type:'delta',body:deltaBody,root:'/r'}]]})
            entries = turns.entries()
            compare(entries[0].root,'/r')
            compare(entries[0].body,deltaBody)
            turns.setMsgs(noon.parse(noon.stringify(entries)))
            compare(turns.msgs[0].type,'delta')
            compare(turns.msgs[0].root,'/r')
            compare(turns.msgs[0].body,deltaBody)
            turns.setMsgs([{text:'x',type:'delta',root:5}])
            compare(turns.msgs[0].root,undefined)
        })
    })
    await section("narrow bubbles are cut", async function ()
    {
        setup({msgs:['x'.repeat(ked.t.cols() + 20)],draw:true})
        y = turns.cells.y
        compare(ked.screen.get_char(ked.t.cols() - 2,y),capR)
        compare(ked.screen.get_char(ked.t.cols() - 3,y),'…')
        compare(ked.screen.get_char(ked.t.cols() - 1,y),' ')
    })
    await section("prompt", async function ()
    {
        await section("the prompt is a wrapped markdown editor", async function ()
        {
            setup({prompt:['a','b']})
            compare(prompt.state.wrappable,true)
            compare(prompt.state.wrap.ranges,[[0,1]])
            prompt.state.insert('\nc')
            ked.arrange()
            compare(prompt.state.wrap.ranges,[[0,prompt.state.s.lines.length - 1]])
            compare(prompt.state.syntax.ext,'md')
            compare(mode.isActive(prompt.state,'markd'),true)
        })
        await section("the prompt scales its lines", async function ()
        {
            setup()
            prompt.grabFocus()
            prompt.state.loadLines(['hi','there'])
            prompt.state.setCursors([[0,0]])
            scale = function (combo)
            {
                return prompt.onKey(combo,keyinfo.forCombo(combo))
            }
            scale('shift+alt+=')
            compare(prompt.state.lineScale(0),2)
            compare(prompt.state.lineScale(1),1)
            compare(prompt.rows(20),3)
            scale('shift+alt+-')
            compare(prompt.state.lineScale(0),1)
            compare(prompt.rows(20),2)
            scale('shift+alt+=')
            prompt.setText('')
            compare(prompt.state.lineScale(0),1)
        })
        await section("the prompt gets a different background while it has the focus", async function ()
        {
            setup({draw:true})
            y = prompt.cells.y
            x = prompt.cells.x
            r = x + prompt.cells.cols - 1
            compare(ked.screen.get_bg(x,y),theme.nutshell.prompt)
            compare(ked.screen.get_bg(r,y),theme.nutshell.prompt)
            prompt.grabFocus()
            draw()
            compare(ked.screen.get_bg(x,y),theme.nutshell.promptFocus)
            compare(ked.screen.get_bg(r,y),theme.nutshell.promptFocus)
            compare(ked.screen.get_bg(x - 1,y),theme.nutshell.promptFocus)
            compare(ked.screen.get_bg(r + 1,y),theme.nutshell.promptFocus)
            compare(theme.nutshell.promptFocus,theme.message.task.bg)
            editor.grabFocus()
            draw()
            compare(ked.screen.get_bg(x,y),theme.nutshell.prompt)
            compare(ked.screen.get_bg(x - 1,y),theme.nutshell.prompt)
        })
        await section("the prompt text starts in the column of the turns body texts", async function ()
        {
            setup()
            compare(prompt.cells.x,turns.cells.x + indent)
            compare(prompt.cells.x + prompt.cells.cols,nutshell.cells.x + nutshell.cells.cols - 1)
        })
        await section("the spinner shows the turn activity", async function ()
        {
            setup()
            spin = nutshell.spinner
            chars = function ()
            {
                return (function() { var r = []; for (var i = 0; i < spin.cells.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
                {
                    return ked.screen.get_char(spin.cells.x + i,spin.cells.y)
                })
            }
            compare(spin.cells.x,nutshell.cells.x + 1)
            compare(spin.cells.cols,prompt.cells.x - nutshell.cells.x - 2)
            compare(spin.cells.cols,indent - 1)
            compare(spin.cells.y,prompt.cells.y)
            compare(spin.cells.rows,1)
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            compare(spin.cells.y,prompt.cells.y)
            compare(spin.busy,false)
            draw()
            compare(chars().join('').trim(),'')
            update({turn:'start'})
            compare(spin.busy,true)
            draw()
            compare(chars().join('').trim().length > 0,true)
            compare(chars().every(function (c)
            {
                return c === ' ' || (0x2800 <= c.charCodeAt(0) && c.charCodeAt(0) <= 0x28ff)
            }),true)
            compare(ked.screen.get_char(nutshell.cells.x,spin.cells.y),' ')
            compare(ked.screen.get_char(prompt.cells.x - 1,spin.cells.y),' ')
            compare(ked.screen.get_bg(spin.cells.x,spin.cells.y),prompt.bgColor())
            compare(ked.screen.get_fg(spin.cells.x,spin.cells.y),theme.nutshell.spinnerHead)
            compare(theme.nutshell.spinnerHead,theme.message.answer.symbol)
            compare(theme.nutshell.spinnerBody,theme.message.answer.fg)
            compare(theme.nutshell.spinnerTail,[0x4c,0x66,0x4c])
            shown = chars().join('')
            ked.t.out = []
            compare(posted('redraw',function ()
            {
                return spin.tick()
            }),[])
            compare(ked.t.written().includes(`\x1b[${spin.cells.y + 1};${spin.cells.x + 1}H`),true)
            spin.tick()
            compare(chars().join('') === shown,false)
            ked.screen.set(spin.cells.x,spin.cells.y,'X')
            ked.t.out = []
            spin.tick()
            compare(ked.t.written().includes(`\x1b[${spin.cells.y + 1};${spin.cells.x + 1}H`),false)
            compare(ked.screen.get_char(spin.cells.x,spin.cells.y),'X')
            nutshell.hide()
            ked.t.out = []
            spin.tick()
            compare(ked.t.written(),'')
            nutshell.show()
            ked.arrange()
            headFg = function ()
            {
                var cells

                draw()
                cells = spin.animation()({step:spin.step,t:0,cols:spin.cells.cols,colors:['h','b','t']})
                x = cells.findIndex(function (c)
                {
                    return c.fg === 'h'
                })
                return ked.screen.get_fg(spin.cells.x + x,spin.cells.y)
            }
            config.data.nutshell = {spinnerFollowsAction:false}
            update({action:'read',tool:'Read'})
            compare(spin.action,'read')
            compare(spin.tool,'Read')
            compare(headFg(),theme.nutshell.spinnerHead)
            config.data.nutshell = {}
            compare(headFg(),theme.message.read.symbol)
            update({action:null,tool:null})
            compare(headFg(),theme.nutshell.spinnerHead)
            update({action:'edit',tool:'Edit'})
            compare(headFg(),theme.message.edit.symbol)
            update({turn:'end'})
            compare(spin.busy,false)
            compare(spin.action,null)
            update({action:null})
            compare(spin.busy,false)
            update({action:'tool'})
            compare(spin.busy,true)
            compare(spin.action,'tool')
            update({turn:'end'})
            draw()
            compare(chars().join('').trim(),'')
        })
        await section("the spinners share one clock", async function ()
        {
            setup()
            spinner = nutshell.spinner.constructor
            a = nutshell.spinner
            b = new spinner(ked.screen,'clock_b',{animation:'comet',colors:['h','b','t'],bg:[0,0,0]})
            b.layout(0,0,4,1)
            a.setBusy(true)
            b.setBusy(true)
            draw()
            b.draw()
            compare(spinner.busy.size,2)
            clock = spinner.clock
            compare(((clock != null)),true)
            ked.t.out = []
            spinner.tickAll()
            compare(ked.t.out.length,1)
            compare(ked.t.written().includes(`\x1b[${a.cells.y + 1};${a.cells.x + 1}H`),true)
            compare(ked.t.written().includes("\x1b[1;1H"),true)
            b.setBusy(false)
            compare(spinner.clock,clock)
            a.setBusy(false)
            compare(spinner.clock,null)
            compare(spinner.busy.size,0)
            compare(spinner.FPS,10)
            config.data.nutshell = {spinnerFps:10}
            a.setBusy(true)
            draw()
            step = a.step
            a.tick()
            compare(a.step,step + 3)
            a.setBusy(false)
            config.data.nutshell = {spinnerFps:30}
            a.setBusy(true)
            draw()
            step = a.step
            a.tick()
            compare(a.step,step + 1)
            a.setBusy(false)
        })
        await section("the spinner animations", async function ()
        {
            spinner = nutshell.spinner.constructor
            pal = ['h','b','t']
            run = function (name, step, cols = 5)
            {
                return spinner.animations[name]({step:step,t:step / 30,cols:cols,colors:pal})
            }
            char = function (c)
            {
                return String.fromCharCode(c)
            }
            compare(flip.braille([[0,0,0],[1,3,2],[2,1,1]],2,pal),[{char:char(0x2881),fg:'h'},{char:char(0x2802),fg:'b'}])
            compare(flip.braille([],1,pal),[{char:' ',fg:'t'}])
            compare(run('comet',0).map(function (c)
            {
                return c.char
            }),[char(0x28c7),char(0x28c0),char(0x2840),' ',' '])
            compare(run('comet',0).map(function (c)
            {
                return c.fg
            }),['h','t','t','t','t'])
            compare(run('comet',1)[0].char,char(0x28cf))
            compare(run('comet',10)[4],{char:char(0x2819),fg:'h'})
            compare(run('comet',10)[0].char,' ')
            compare(run('comet',34),run('comet',10))
            compare(run('bolide',0).map(function (c)
            {
                return c.char
            }),[char(0x28f7),char(0x28e4),char(0x2844),' ',' '])
            compare(run('bolide',0).map(function (c)
            {
                return c.fg
            }),['h','t','t','t','t'])
            compare(run('bolide',34),run('bolide',10))
            compare(run('raider',0),[{char:char(0x2806),fg:'h'}].concat([1,2,3,4].map(function ()
            {
                return {char:' ',fg:'t'}
            })))
            compare(run('raider',4)[1],{char:char(0x2806),fg:'h'})
            compare(run('raider',4)[0],{char:char(0x2836),fg:'b'})
            compare(run('raider',20)[4],{char:char(0x2836),fg:'h'})
            compare(run('raider',20)[3],{char:' ',fg:'t'})
            compare(run('raider',36),run('raider',0))
            var list3 = ['wave','rain','dna','crazy','equalizer','tide','wag','geez','orbit','ember','lanka','cherokee','tails','hook','critter','rune','mongol','scrawl','tai','lue','bugis','stars','subset','tack','square','bali','amhara','tigre','colon','numeral','swirl','tibet','shad','yig']
            for (var _14_ = 0; _14_ < list3.length; _14_++)
            {
                name = list3[_14_]
            }
            compare(_k_.in(name,Object.keys(spinner.animations)),true)
            compare(run('radar',0)[4].fg,'h')
            compare(run('radar',0)[0].fg,'t')
            compare(run('radar',24)[0].fg,'h')
            compare(run('radar',24)[4].char,' ')
            rgb = [[255,0,0],[0,255,0],[0,0,255]]
            var list4 = _k_.list(Object.keys(spinner.animations))
            for (var _15_ = 0; _15_ < list4.length; _15_++)
            {
                name = list4[_15_]
                var list5 = [1,5,9]
                for (var _16_ = 0; _16_ < list5.length; _16_++)
                {
                    cols = list5[_16_]
                    var list6 = [0,7,13]
                    for (var _17_ = 0; _17_ < list6.length; _17_++)
                    {
                        step = list6[_17_]
                        cells = spinner.animations[name]({step:step,t:step / 30,cols:cols,colors:rgb})
                        compare(cells.length,cols)
                        compare(cells.every(function (c)
                        {
                            return c.char.length === 1 && c.fg.every(function (v)
                            {
                                return Number.isFinite(v)
                            })
                        }),true)
                    }
                }
                frame = function (step)
                {
                    return JSON.stringify(spinner.animations[name]({step:step,t:step / 30,cols:5,colors:rgb}))
                }
                compare(frame(0) === frame(5),false)
            }
        })
        await section("the turns scroll with the prompt when it grows and shrinks", async function ()
        {
            setup()
            rows = turns.cells.rows
            fill(rows * 2)
            turns.sync(true)
            bottom = function ()
            {
                return turns.state.viewTopRow() + turns.cells.rows
            }
            end = bottom()
            compare(end,turns.state.totalRows())
            prompt.grabFocus()
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            compare(turns.cells.rows,rows - 2)
            compare(bottom(),end)
            prompt.state.loadLines(['a'])
            ked.arrange()
            compare(turns.cells.rows,rows)
            compare(bottom(),end)
            wheel('up',rows)
            mid = bottom()
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            compare(bottom(),mid)
        })
        await section("the turns don't scroll above their top when the prompt shrinks", async function ()
        {
            setup()
            fill(turns.cells.rows * 2)
            prompt.grabFocus()
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            turns.state.setView([0,1],0)
            prompt.state.loadLines(['a'])
            ked.arrange()
            compare(turns.state.viewTopRow(),0)
        })
        await section("keys go to the prompt while it has the focus", async function ()
        {
            setup({focus:'prompt'})
            compare(prompt.hasFocus(),true)
            compare(editor.hasFocus(),false)
            text = editor.state.getText()
            press('x')
            press('y')
            compare(prompt.state.getText(),'xy')
            compare(editor.state.getText(),text)
            enter()
            press('z')
            compare(prompt.state.getText(),'xy\nz')
            editor.grabFocus()
            press('q')
            compare(prompt.state.getText(),'xy\nz')
        })
        await section("the cursor after return is drawn where the next key lands", async function ()
        {
            setup({focus:'prompt'})
            press('a')
            press('b')
            enter()
            ked.draw()
            compare(prompt.state.mainCursor(),[0,1])
            compare(prompt.state.allCursorsWithOffsets()[0].slice(0,2),[0,1])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[0,1])
            compare(prompt.state.s.view,[0,0])
            press('x')
            ked.draw()
            compare(prompt.state.getText(),'ab\nx')
            compare(prompt.state.mainCursor(),[1,1])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[1,1])
            compare(prompt.state.s.view,[0,0])
            enter()
            enter()
            ked.draw()
            compare(prompt.state.mainCursor(),[0,3])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[0,_k_.min(3,prompt.cells.rows - 1)])
        })
        await section("alt+cmd+c fills the prompt and focuses it", async function ()
        {
            setup({hidden:true,editor:['alpha','beta'],tab:{text:''}})
            text = kedmcp.promptText()
            compare(text,'alpha\nbeta')
            compare(nutshell.hidden(),true)
            compare(posted('coco.prompt',function ()
            {
                return press('alt+cmd+c')
            }),[])
            compare(nutshell.visible(),true)
            compare(nutshell.active,true)
            compare(prompt.state.getText(),text)
            compare(prompt.hasFocus(),true)
            prompt.state.loadLines(['old'])
            editor.grabFocus()
            press('alt+cmd+c')
            compare(prompt.state.getText(),text)
            compare(prompt.hasFocus(),true)
            prompt.state.undo()
            compare(prompt.state.getText(),'old')
        })
        await section("alt+cmd+c without a selection only opens the prompt", async function ()
        {
            setup({hidden:true,editor:['alpha','beta'],tab:null})
            compare(kedmcp.promptText(false),'')
            compare(kedmcp.promptText(),'alpha')
            compare(nutshell.hidden(),true)
            prompt.state.loadLines(['first','last line'])
            prompt.state.setMainCursor(0,0)
            press('alt+cmd+c')
            compare(nutshell.visible(),true)
            compare(prompt.hasFocus(),true)
            compare(prompt.state.getText(),'first\nlast line')
            compare(prompt.state.mainCursor(),[9,1])
            compare(editor.state.getText(),'alpha\nbeta')
            editor.grabFocus()
            editor.state.setSelections([[0,1,4,1]])
            compare(kedmcp.promptText(false),'beta')
            press('alt+cmd+c')
            compare(prompt.state.getText(),'beta')
            compare(prompt.state.mainCursor(),[4,0])
            compare(prompt.hasFocus(),true)
        })
        await section("ctrl+alt+cmd+c keeps the cursor lines as the fallback", async function ()
        {
            setup({hidden:true,editor:['alpha','beta'],tab:null})
            editor.state.setMainCursor(0,1)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),'beta')
            compare(nutshell.hidden(),true)
            compare(editor.hasFocus(),true)
            editor.state.setSelections([[0,0,3,0]])
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),'beta\n\nalp')
        })
        await section("alt+cmd+c in the prompt focuses the turns", async function ()
        {
            setup({coco:{},prompt:['hi'],focus:'prompt'})
            compare(posted('coco.prompt',function ()
            {
                return press('alt+cmd+c')
            }),[])
            compare(turns.hasFocus(),true)
            compare(prompt.hasFocus(),false)
            compare(prompt.state.getText(),'hi')
        })
        await section("cmd+return in the prompt sends it", async function ()
        {
            setup({coco:{},prompt:['hello','','','world','',''],focus:'prompt'})
            compare(posted('coco.prompt',function ()
            {
                return press('cmd+return')
            }),[['coco.prompt','hello\n\nworld',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.length,1)
            compare(turns.msgs[0].text,'hello')
            compare(turns.msgs[0].body,'hello\n\nworld')
            compare(nutshell.lastSent,'hello\n\nworld')
            compare(prompt.hasFocus(),true)
            compare(nutshell.spinner.busy,true)
        })
        await section("the /compact prompt overrides the thinking animation until the turn ends", async function ()
        {
            setup({coco:{},prompt:['/compact'],focus:'prompt'})
            press('cmd+return')
            compare(nutshell.spinner.animationName(),'pulse')
            nutshell.spinner.setBusy(false)
            compare(nutshell.spinner.animationName(),'raider')
            nutshell.prompt.setText('compact it')
            press('cmd+return')
            compare(nutshell.spinner.animationName(),'raider')
        })
        await section("the prompt bubble shows at once and adopts the transcript echo", async function ()
        {
            setup({coco:{feeding:(function ()
            {
                return true
            })},prompt:['from the feed'],focus:'prompt'})
            press('cmd+return')
            compare(turns.msgs.length,1)
            compare(turns.msgs[0].local,true)
            compare(nutshell.lastSent,'from the feed')
            post.emit('nutshell.message','from the feed',{type:'task',ref:{file:'f',offset:1,length:2,kind:'prompt'}})
            compare(turns.msgs.length,1)
            compare(turns.msgs[0].local,false)
            compare(turns.msgs[0].ref.kind,'prompt')
        })
        await section("a body is read from the transcript by its reference", async function ()
        {
            setup({session:true})
            compare(turns.msgs.map(function (m)
            {
                return m.text
            }),['first prompt','list files','a.kode','All done.','prompt as a list','name.kode'])
            compare(turns.msgs[0].time,Date.parse('2026-12-11T05:00:01.000Z'))
            compare(turns.msgs[1].type,'tool')
            compare(turns.bodyOf(turns.msgs[1]),'ls -la\n\nfile1\nfile2')
            compare(turns.bodyOf(turns.msgs[3]),'All done.\n\nMore detail below.')
            compare(turns.msgs[1].body,undefined)
            turns.setMsgs(turns.entries())
            compare(turns.bodyOf(turns.msgs[1]),'ls -la\n\nfile1\nfile2')
            compare(turns.msgs[1].ref.kind,'tool')
            turns.msgs[0].ref.file = 'wrong'
            compare(turns.bodyOf(turns.msgs[0]),'')
            say('plain',{body:'direct'})
            compare(turns.bodyOf(turns.msgs.slice(-1)[0]),'direct')
            turns.setMsgs([{text:'x',type:'info',ref:'junk'},{text:'y',type:'info',ref:{file:5}}])
            compare(turns.msgs.map(function (m)
            {
                return m.ref
            }),[undefined,undefined])
        })
        await section("esc gives the focus back", async function ()
        {
            setup()
            ked.focusHistory = []
            editor.grabFocus()
            compare(ked.focusName,'editor')
            prompt.grabFocus()
            compare(ked.focusName,'nutshell_prompt')
            compare(ked.focusHistory,['editor'])
            press('esc')
            compare(ked.focusName,'editor')
            compare(editor.hasFocus(),true)
            compare(prompt.hasFocus(),false)
            compare(ked.focusHistory,['nutshell_prompt'])
            prompt.grabFocus()
            press('esc')
            compare(ked.focusName,'editor')
            prompt.grabFocus()
            prompt.state.loadLines(['select me'])
            prompt.state.setSelections([[0,0,6,0]])
            press('esc')
            compare(ked.focusName,'nutshell_prompt')
            compare(prompt.state.s.selections,[])
            press('esc')
            compare(ked.focusName,'editor')
        })
        await section("the macro menu acts on the focus owner and gives the focus back", async function ()
        {
            setup()
            prompt.grabFocus()
            ked.macro.show()
            ked.macro.applyChoice('spell')
            compare(mode.isActive(prompt.state,'spell'),false)
            compare(mode.isActive(editor.state,'spell'),false)
            compare(ked.focusName,'nutshell_prompt')
            mode.start(prompt.state,'spell')
            editor.grabFocus()
            ked.macro.show()
            ked.macro.applyChoice('spell')
            compare(mode.isActive(editor.state,'spell'),true)
            compare(ked.focusName,'editor')
            mode.stop(editor.state,'spell')
        })
        await section("the focus returns to the last view that is still there", async function ()
        {
            setup()
            ked.focusHistory = []
            post.emit('focus','gone_view')
            post.emit('focus','nutshell_prompt')
            compare(ked.focusHistory,['editor','gone_view'])
            press('esc')
            compare(ked.focusName,'editor')
            ked.focusHistory = []
            editor.grabFocus()
            prompt.grabFocus()
            ked.focusHistory = ['nutshell_prompt','gone_view','nutshell_prompt']
            press('esc')
            compare(ked.focusName,'editor')
            ked.focusHistory = []
            prompt.grabFocus()
            compare(ked.focusName,'nutshell_prompt')
            ked.focusHistory = []
            press('esc')
            compare(ked.focusName,'editor')
            editor.grabFocus()
            for (i = 0; i < 20; i++)
            {
                post.emit('focus',`v${i}`)
            }
            compare(ked.focusHistory.length,8)
            compare(ked.focusHistory.slice(-1)[0],'v18')
            editor.grabFocus()
        })
        await section("return in a blank row below a blank row sends the prompt", async function ()
        {
            setup({coco:{},prompt:['hello'],focus:'prompt'})
            sentOf = function ()
            {
                return posted('coco.prompt',enter)
            }
            prompt.toEnd()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'hello\n')
            compare(sentOf(),[])
            compare(prompt.state.getText(),'hello\n\n')
            compare(sentOf(),[['coco.prompt','hello',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.slice(-1)[0].text,'hello')
            compare(prompt.hasFocus(),true)
            delete nutshell.lastSent
            prompt.state.loadLines(['a','','b'])
            prompt.toEnd()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'a\n\nb\n')
            prompt.state.loadLines(['a','','','b'])
            prompt.state.setCursors([[0,1]])
            compare(sentOf(),[])
            prompt.state.loadLines(['x','',''])
            prompt.state.setCursors([[0,1]])
            compare(sentOf(),[])
            prompt.state.setCursors([[0,2],[0,1]])
            compare(sentOf(),[])
            prompt.state.loadLines(['','',''])
            prompt.toEnd()
            compare(sentOf(),[])
            prompt.state.loadLines(['x','',''])
            prompt.toEnd()
            editor.state.loadLines(['q'])
            editor.grabFocus()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'x\n\n')
            editor.state.loadLines([''])
        })
        await section("cmd+return sends the prompt as well", async function ()
        {
            setup({coco:{},prompt:['via return'],focus:'prompt'})
            compare(posted('coco.prompt',function ()
            {
                return press('cmd+return')
            }),[['coco.prompt','via return',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.slice(-1)[0].text,'via return')
            prompt.state.loadLines(['stay'])
            editor.state.loadLines(['alpha','beta'])
            editor.grabFocus()
            compare(posted('coco.prompt',function ()
            {
                return press('cmd+return')
            }),[])
            compare(prompt.state.getText(),'stay')
            nutshell.hide()
            prompt.grabFocus()
            compare(posted('coco.prompt',function ()
            {
                return press('cmd+return')
            }),[])
        })
        await section("the same prompt is not sent twice", async function ()
        {
            setup({coco:{},focus:'prompt'})
            send = function (text)
            {
                prompt.state.loadLines(text.split('\n'))
                return posted('coco.prompt',function ()
                {
                    return press('cmd+return')
                }).length
            }
            compare(send('same'),1)
            compare(send('same'),0)
            compare(send('other'),1)
            compare(send('same'),1)
            compare(send('same'),0)
            compare(prompt.state.getText(),'same')
            compare(turns.msgs.map(function (m)
            {
                return m.text
            }).slice(-1),['same'])
        })
        await section("an empty prompt is not sent", async function ()
        {
            setup({coco:{},prompt:['  ',''],focus:'prompt'})
            compare(posted('coco.prompt',function ()
            {
                return press('cmd+return')
            }),[])
            compare(turns.msgs.length,0)
        })
        await section("without coco the prompt stays", async function ()
        {
            setup({prompt:['keep me'],focus:'prompt'})
            compare(posted(['coco.prompt','message'],function ()
            {
                return press('cmd+return')
            }).map(function (s)
            {
                return s[0]
            }),['message'])
            compare(prompt.state.getText(),'keep me')
            compare(nutshell.lastSent,undefined)
        })
        await section("ctrl+alt+cmd+c in the prompt cycles the size of the nutshell", async function ()
        {
            setup({sized:7,prompt:['draft'],focus:'prompt'})
            press('ctrl+alt+cmd+c')
            ked.arrange()
            compare(nutshell.height(),ked.t.rows())
            compare(nutshell.cells.y,0)
            compare(prompt.state.getText(),'draft')
            compare(prompt.hasFocus(),true)
            press('ctrl+alt+cmd+c')
            compare(nutshell.height(),2)
            press('ctrl+alt+cmd+c')
            ked.arrange()
            compare(nutshell.height(),7)
            compare(ked.session.get('nutshell▸height'),7)
            nutshell.resize(ked.t.rows())
            press('ctrl+alt+cmd+c')
            press('ctrl+alt+cmd+c')
            compare(nutshell.height(),10)
            compare(prompt.state.getText(),'draft')
        })
        await section("ctrl+cmd+up and down resize the nutshell", async function ()
        {
            setup()
            h = nutshell.height()
            press('ctrl+cmd+up')
            compare(nutshell.height(),h + 1)
            press('ctrl+cmd+up')
            compare(nutshell.height(),h + 2)
            press('ctrl+cmd+down')
            compare(nutshell.height(),h + 1)
            compare(ked.session.get('nutshell▸height'),h + 1)
            nutshell.resize(ked.t.rows())
            press('ctrl+cmd+up')
            compare(nutshell.height(),ked.t.rows())
            nutshell.resize(1)
            press('ctrl+cmd+down')
            compare(nutshell.height(),1)
            nutshell.hide()
            h = nutshell.height()
            press('ctrl+cmd+up')
            compare(nutshell.height(),h)
        })
        await section("ctrl+cmd+left and right loop through remembered, maximized and minimized", async function ()
        {
            setup()
            nutshell.resize(7)
            press('ctrl+cmd+right')
            compare(nutshell.height(),ked.t.rows())
            press('ctrl+cmd+right')
            compare(nutshell.height(),2)
            press('ctrl+cmd+right')
            compare(nutshell.height(),7)
            press('ctrl+cmd+left')
            compare(nutshell.height(),2)
            press('ctrl+cmd+left')
            compare(nutshell.height(),ked.t.rows())
            press('ctrl+cmd+left')
            compare(nutshell.height(),7)
            press('ctrl+cmd+right')
            press('ctrl+cmd+up')
            press('ctrl+cmd+right')
            compare(nutshell.height(),2)
            press('ctrl+cmd+right')
            compare(nutshell.height(),10)
            nutshell.resize(7)
            nutshell.hide()
            press('ctrl+cmd+left')
            compare(nutshell.height(),7)
        })
        await section("opening files unmaximizes the nutshell below half the screen", async function ()
        {
            setup()
            half = parseInt((ked.t.rows() - 1) / 2)
            path = ked.testFile('tabs/disk.txt')
            var list7 = ['file.open','file.new','goto.line']
            for (var _18_ = 0; _18_ < list7.length; _18_++)
            {
                name = list7[_18_]
                nutshell.resize(7)
                nutshell.setSize('max')
                post.emit(name,path,0)
                compare(nutshell.height(),7)
            }
            nutshell.resize(ked.t.rows() - 4)
            nutshell.setSize('max')
            post.emit('nutshell.unmaximize')
            compare(nutshell.height(),half)
            nutshell.resize(7)
            post.emit('file.open',path)
            compare(nutshell.height(),7)
            nutshell.resize(2)
            post.emit('file.open',path)
            compare(nutshell.height(),2)
            nutshell.resize(ked.t.rows() - 6)
            post.emit('file.open',path)
            compare(nutshell.height(),half)
        })
        await section("the title toggles maximized and minimized by mouse", async function ()
        {
            setup()
            nutshell.resize(7)
            label = nutshell.titleDrop
            click = function (mods, col = 1)
            {
                ked.arrange()
                label.layout(nutshell.cells.x + 20,nutshell.cells.y,20,1)
                label.setLabel('a title')
                nutshell.onMouse(Object.assign({type:'press',button:'left',cell:label.cells.screenForCell(col,0)},mods))
                return ked.arrange()
            }
            click({alt:true})
            compare(nutshell.height(),ked.t.rows())
            click({alt:true})
            compare(nutshell.height(),7)
            click({shift:true})
            compare(nutshell.height(),2)
            click({shift:true})
            compare(nutshell.height(),7)
            click({alt:true})
            compare(nutshell.height(),ked.t.rows())
            click({shift:true})
            compare(nutshell.height(),7)
            click({shift:true})
            compare(nutshell.height(),2)
            click({alt:true})
            compare(nutshell.height(),7)
            click({alt:true},15)
            compare(nutshell.height(),ked.t.rows())
            click({alt:true},15)
            compare(nutshell.height(),7)
            click({alt:true},25)
            compare(nutshell.height(),7)
            compare(ked.poplist.visible(),false)
        })
        await section("the title lists the sessions of claude and resumes the picked one", async function ()
        {
            got = []
            list = [{session:'s1',title:'one'},{session:'s2',title:'two'},{session:'s3',title:'one'}]
            setup({coco:{sessionList:(function ()
            {
                return list
            }),resumeSession:(function (id)
            {
                return got.push(id)
            })}})
            nutshell.resize(7)
            nutshell.onClaudeSession('s1')
            drop = nutshell.titleDrop
            open = function ()
            {
                ked.arrange()
                drop.layout(nutshell.cells.x + 20,nutshell.cells.y,20,1)
                return nutshell.onMouse({type:'press',button:'left',cell:drop.cells.screenForCell(1,0)})
            }
            open()
            compare(ked.poplist.visible(),true)
            compare(ked.poplist.choices.items.map(function (i)
            {
                return i.trim()
            }),['one','two','one 2'])
            compare(ked.poplist.choices.current().trim(),'one')
            ked.key('down')
            ked.key('return')
            compare(got,['s2'])
            compare(ked.poplist.visible(),false)
            compare(nutshell.prompt.hasFocus(),true)
            compare(drop.current(),'s1')
            nutshell.spinner.setBusy(true)
            open()
            ked.key('down')
            ked.key('return')
            compare(got,['s2'])
            nutshell.spinner.setBusy(false)
            list = []
            open()
            compare(ked.poplist.visible(),false)
        })
        await section("ctrl+alt+cmd+c appends without focus", async function ()
        {
            setup({hidden:true,editor:['alpha','beta']})
            text = kedmcp.promptText()
            compare(!_k_.empty((text)),true)
            compare(nutshell.hidden(),true)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),text)
            compare(nutshell.hidden(),true)
            compare(editor.hasFocus(),true)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),`${text}\n\n${text}`)
            compare(editor.hasFocus(),true)
            reset()
        })
    })
}
toExport["nutshell"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQVE7O09BQ2xCLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxhQUFaO09BQW1CLGFBQW5CO09BQTBCLGNBQTFCOztPQUNZLGFBQVo7T0FBbUIsZUFBbkI7O09BQ1ksVUFBUDs7T0FDTyxpQkFBTjs7T0FDVSxXQUFYOztPQUNSLFNBQUE7O0FBRUosU0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJO0FBQ2YsUUFBVyxTQUFTO0FBQ3BCLFNBQVcsU0FBUztBQUNwQixTQUFXLE1BQU0sWUFBWTtBQUM3QixPQUFXLE9BQU87QUFDbEIsTUFBVyxJQUFJLE1BQU0sVUFBVTtBQUMvQixVQUFXLElBQUksU0FBUztBQUN4QixRQUFXLElBQUksT0FBTztBQUN0QixPQUFXLE9BQU8sYUFBYTtBQUMvQixPQUFXLE9BQU8sYUFBYTs7U0FFL0IsS0FBUyxNQUFLOztXQUFRLEtBQUssS0FBSyxtQkFBbUIsS0FBSzs7O1NBQ3hELFFBQVM7O1dBQUssS0FBSyxLQUFLLGtCQUFrQjs7O1NBQzFDLE1BQVM7Ozs7U0FBUyxJQUFLLE9BQUk7O1FBQUksUUFBUTs7OztTQUN2QyxPQUFTOztXQUFTLElBQUksTUFBTSxNQUFNLFFBQVEsU0FBUzs7O1NBQ25EOztXQUFZLElBQUksTUFBTSxVQUFVLElBQUksU0FBUyxNQUFNLFNBQVMsS0FBSyxLQUFLLElBQUk7OztTQUMxRSxPQUFTLEtBQUksSUFBRTs7OztTQUFTLElBQUssT0FBSTs7UUFBSSxNQUFNLFNBQVEsS0FBSyxRQUFRLElBQUksSUFBSSxNQUFNLEVBQUUsTUFBTSxNQUFNLElBQUU7Ozs7U0FDOUYsT0FBUzs7V0FBSyxNQUFNLE1BQU0sb0JBQVc7O2VBQVMsS0FBSyxRQUFPLE9BQVUsS0FBSzs7OztTQUV6RSxLQUFVOztrREFBTSxPQUFJLElBQUksRUFBRSxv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
