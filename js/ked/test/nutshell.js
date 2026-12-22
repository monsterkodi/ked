var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var a, atBottom, b, back, base, big, body, bodyOf, bottom, cached, capL, capR, char, chars, click, clock, code, color, colors, cols, combo, csz, ctx, cur, deltaBody, down, drop, edge, edit, editor, end, entries, fence, fg, file, first, fixture, flat, forget, frame, free, g, got, gray, grip, h, hat, headFg, hidden, hide, hit, i, indent, label, last, layout, li, lines, list, long, m, many, map, max, menu, mid, miss, mouse, msgs, now, nutshell, open, orig, outsideBody, overlay, pad, pal, place, placed, prompt, retAt, round, rows, run, s, same, saved, scale, scroll, send, sent, sentOf, shown, spin, spinner, state, status, step, stored, stream, tab, text, texts, top, tref, turns, tx, types, x, x0, y, _1052_38_, _1378_34_

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let keyinfo = kxk.keyinfo
let noon = kxk.noon

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"
import icons from "../theme/icons.js"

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

function settle ()
{
    clearTimeout(ked.redrawId)
    ked.redrawId = null
    return ked.lastDraw = null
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
            return sent.push([event].concat(args).filter(function (a)
            {
                return (a != null)
            }))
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
    var m, _105_21_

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
    var list1 = ((_105_21_=(o != null ? o.msgs : undefined)) != null ? _105_21_ : [])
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
            var _248_42_

            return ((_248_42_=i.line) != null ? _248_42_ : '')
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
            var _678_38_

            return ((_678_38_=i.line) != null ? _678_38_ : '')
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
    await section("appended rows follow the end only from the bottom", async function ()
    {
        setup()
        rows = turns.cells.rows
        atBottom = function ()
        {
            return turns.state.viewTopRow() === _k_.max(0,turns.state.totalRows() - rows)
        }
        lines = function (n)
        {
            return (function () { var r_10_ = []; for (i = 0; i < n; i++)  { r_10_.push(`line ${i}`)  } return r_10_ }).bind(this)().join('\n')
        }
        stream = function (text)
        {
            return post.emit('nutshell.stream',{key:'u:0:0',text:text})
        }
        fill(rows + 5)
        compare(atBottom(),true)
        stream(lines(2))
        compare(atBottom(),true)
        stream(lines(rows + 3))
        compare(atBottom(),true)
        stream(lines(rows + 9))
        compare(atBottom(),true)
        wheel('up',3)
        compare(atBottom(),false)
        top = turns.state.viewTopRow()
        stream(lines(rows + 15))
        compare(turns.state.viewTopRow(),top)
        say('away')
        compare(turns.state.viewTopRow(),top)
        wheel('down',100)
        compare(atBottom(),true)
        say('back')
        compare(atBottom(),true)
        stream(lines(rows + 20))
        compare(atBottom(),true)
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
            code = ((_1052_38_=theme.markd['code js']) != null ? _1052_38_ : theme.markd.code)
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
            long = (function () { var r_11_ = []; for (i = 0; i < 40; i++)  { r_11_.push('word')  } return r_11_ }).bind(this)().join(' ')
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
            compare(row(y + 1).includes(differfile.fileText('src/a.kode')),true)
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
        await section("cmd+click and cmd+return on a file ref pass the ref along", async function ()
        {
            setup({msgs:[['head',{type:'answer',body:'see `menu/differfile.kode:21` now'}]],focus:'turns'})
            draw()
            click = function ()
            {
                return turns.onMouse({type:'press',button:'left',cmd:true,cell:turns.cells.screenForCell(indent + 12,1)})
            }
            compare(posted('jumpToWord',function ()
            {
                return click()
            }),[['jumpToWord','differfile',{file:'menu/differfile.kode',line:21}]])
            turns.state.setCursors([[indent + 12,1]])
            combo = 'cmd+return'
            compare(posted('jumpToWord',function ()
            {
                return turns.onKey(combo,keyinfo.forCombo(combo))
            }),[['jumpToWord','differfile',{file:'menu/differfile.kode',line:21}]])
        })
        await section("the file editor opens a file ref at its line", async function ()
        {
            file = process.cwd() + '/kode/ked/view/menu/differfile.kode'
            sent = []
            orig = post.emit
            post.emit = function (event, ...args)
            {
                if (event === 'file.open')
                {
                    return sent.push([event].concat(args))
                }
                else
                {
                    return orig.apply(post,[event].concat(args))
                }
            }
            hit = await ked.editor.jumpToWord('differfile',{file:file,line:21})
            hat = await ked.editor.jumpToWord('differfile',{file:file})
            miss = await ked.editor.jumpToWord('',{file:'/no/such/zzz.kode',line:2})
            post.emit = orig
            compare([hit,hat,miss],[true,true,false])
            compare(sent,[['file.open',file,20,'ind'],['file.open',file]])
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
            ctx = (function () { var r_12_ = []; for (i = 0; i < 30; i++)  { r_12_.push('\n c#{i}')  } return r_12_ }).bind(this)().join('')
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
                for (var _13_ = 0; _13_ < list3.length; _13_++)
                {
                    y = list3[_13_]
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
            saved = spinner.TOOL
            spinner.TOOL = {toolTest:[/\btests?\b/i,'square'],toolFind:[/\b(find|look)\b/i,'nope'],commit:[/\bcommit\b/i]}
            spinner.animations.commit = ((_1378_34_=spinner.animations.commit) != null ? _1378_34_ : spinner.animations.comet)
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'square')
            compare(spinner.toolAnimation('commit it','Bash','tool'),'commit')
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'square')
            spinner.TOOL = {toolTest:[/\btests?\b/i]}
            compare(spinner.toolAnimation('a.kode','Mystery','tool'),spinner.FALLBACK)
            compare(spinner.toolAnimation('a.kode'),spinner.FALLBACK)
            config.data = {nutshell:{spinner:{tool:{kitt:'\\bked\\b',pulse:'(',toolFind:'\\bnever\\b'}}}}
            compare(spinner.toolAnimation('check ked, quickly','Bash'),'kitt')
            compare(spinner.toolAnimation('Run ked tests','Bash','tool'),'kitt')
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
            compare((function () { var r_14_ = []; for (i = 0; i < 4; i++)  { r_14_.push(m.cells.get_char(1 + i,0))  } return r_14_ }).bind(this)(),spin.drawn)
            compare(m.cells.get_char(5,0),' ')
            compare(m.cells.get_char(6,0),'R')
            compare(turns.msgs[1].cells.get_char(1,0),icons.tool)
            compare(nutshell.spinner.animationName() === spin.animationName(),false)
            update({running:'t1',on:false})
            compare(spin.busy,true)
            compare(turns.running.t1.done,true)
            ked.draw()
            compare((function () { var r_15_ = []; for (i = 0; i < 4; i++)  { r_15_.push(m.cells.get_char(1 + i,0))  } return r_15_ }).bind(this)(),spin.drawn)
            say('next',{type:'answer'})
            compare(spin.busy,false)
            compare((turns.running.t1 != null),false)
            ked.draw()
            compare(m.cells.get_char(1,0),icons.tool)
            update({running:'t1',on:true,tool:'Bash'})
            ked.draw()
            spin = turns.running.t1.spin
            update({running:'t1',on:false})
            update({running:'t2',on:true})
            compare(spin.busy,false)
            compare((turns.running.t1 != null),false)
            ked.draw()
            spin = turns.running.t2.spin
            update({running:'t2',on:false})
            post.emit('nutshell.stream',{key:'u:0:0',text:'streamed'})
            compare(spin.busy,false)
            update({running:'t2',on:true})
            ked.draw()
            spin = turns.running.t2.spin
            update({turn:'end'})
            compare(spin.busy,false)
            compare(turns.running,{})
        })
        await section("a finished tool keeps spinning when its own transcript bubble arrives", async function ()
        {
            setup({msgs:[['do',{type:'task'}]]})
            say('Run tests',{type:'tool',toolId:'t1'})
            update({running:'t1',on:true,tool:'Bash'})
            draw()
            spin = turns.running.t1.spin
            update({running:'t1',on:false})
            say('Run tests',{type:'tool',ref:{file:'/t.jsonl',offset:0,length:5,kind:'tool',id:'t1'}})
            compare(spin.busy,true)
            say('ls',{type:'tool',ref:{file:'/t.jsonl',offset:5,length:5,kind:'tool',id:'t2'}})
            compare(spin.busy,false)
        })
        await section("the final answer gets its own icon", async function ()
        {
            setup({msgs:[['first',{type:'answer',ref:{file:'/t.jsonl',offset:0,length:5,kind:'answer'}}],['last',{type:'answer',ref:{file:'/t.jsonl',offset:9,length:5,kind:'answer'}}]]})
            update({final:true,file:'/t.jsonl',offset:9})
            compare(turns.msgs.map(function (m)
            {
                return m.symbol
            }),[undefined,icons.final])
            update({final:true,file:'/other.jsonl',offset:0})
            compare(turns.msgs[0].symbol,undefined)
            turns.setMsgs(turns.entries())
            compare(turns.msgs[1].symbol,icons.final)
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
        await section("a tool bubble from the event gives way to the transcript's", async function ()
        {
            setup({msgs:[['do',{type:'task'}]]})
            tref = function (id)
            {
                return {file:'/t.jsonl',offset:0,length:5,kind:'tool',id:id}
            }
            say('Run tests',{type:'tool',toolId:'t1'})
            update({running:'t1',on:true,tool:'Bash'})
            draw()
            compare(heads(),['do','Run tests'])
            compare(turns.running.t1.spin.busy,true)
            compare(turns.entries().map(function (e)
            {
                return e.text
            }),['do'])
            say('Run tests',{type:'tool',toolId:'t1'})
            compare(heads(),['do','Run tests'])
            say('Run tests',{type:'tool',ref:tref('t1')})
            compare(heads(),['do','Run tests'])
            compare(turns.msgs[1].ref.id,'t1')
            compare((turns.msgs[1].toolId != null),false)
            draw()
            compare(turns.running.t1.spin.busy,true)
            say('Run tests',{type:'tool',toolId:'t1'})
            compare(heads(),['do','Run tests'])
            say('ls',{type:'tool',ref:tref('t2')})
            say('ls',{type:'tool',toolId:'t2'})
            compare(heads(),['do','Run tests','ls'])
            say('gone',{type:'tool',toolId:'t9'})
            update({turn:'start'})
            compare(heads(),['do','Run tests','ls'])
        })
        await section("same-file edits from the event share one bubble", async function ()
        {
            setup({msgs:[['do',{type:'task'}]]})
            tref = function (id)
            {
                return {file:'/t.jsonl',offset:0,length:5,kind:'tool',id:id}
            }
            edit = function (id, file = 'a.kode')
            {
                return say(file,{type:'edit',toolId:id,path:`/r/${file}`})
            }
            edit('t1')
            edit('t2')
            compare(heads(),['do','a.kode'])
            update({running:'t2',on:true,tool:'Edit'})
            draw()
            compare(turns.running.t2.spin.busy,true)
            say('a.kode',{type:'edit',ref:tref('t1'),path:'/r/a.kode'})
            compare(heads(),['do','a.kode'])
            compare(turns.msgs[1].ref.id,'t1')
            edit('t3')
            compare(heads(),['do','a.kode'])
            edit('t4','b.kode')
            say('ls',{type:'tool',toolId:'t5'})
            edit('t6','b.kode')
            compare(heads(),['do','a.kode','b.kode','ls','b.kode'])
            update({turn:'start'})
            compare(heads(),['do','a.kode'])
        })
        await section("a prompt from the event is not doubled", async function ()
        {
            setup()
            say('fix it',{type:'task',local:true})
            say('fix it',{type:'task',local:true})
            compare(heads(),['fix it'])
            say('fix it',{type:'task',ref:{file:'/t.jsonl',offset:0,length:5,kind:'prompt'}})
            compare(heads(),['fix it'])
            say('fix it',{type:'task',local:true})
            compare(heads(),['fix it','fix it'])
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
            update({turn:'end'})
            compare(spin.busy,false)
            update({action:null})
            compare(spin.busy,false)
            update({action:'tool'})
            compare(spin.busy,true)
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
            settle()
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
        await section("a spinner tick waits for the next frame", async function ()
        {
            setup()
            spinner = nutshell.spinner.constructor
            a = nutshell.spinner
            a.setBusy(true)
            draw()
            settle()
            ked.redraw()
            ked.t.out = []
            step = a.step
            frame = a.frame
            spinner.tickAll()
            compare(ked.t.out,[])
            compare(a.step,step + 1)
            compare(a.frame,frame + 1)
            ked.draw()
            ked.t.out = []
            spinner.tickAll()
            compare(ked.t.out,[])
            compare(a.step,step + 2)
            compare(a.frame,frame + 2)
            settle()
            spinner.tickAll()
            compare(ked.t.out.length,1)
            compare(a.step,step + 3)
            compare(a.frame,frame + 3)
            compare(ked.redrawWait(performance.now()) > 0,true)
            a.setBusy(false)
            settle()
        })
        await section("the spinner animations", async function ()
        {
            spinner = nutshell.spinner.constructor
            pal = ['h','b','t']
            run = function (name, step, cols = 5)
            {
                return spinner.animations[name]({step:step,frame:step,t:step / 30,cols:cols,colors:pal})
            }
            char = function (c)
            {
                return String.fromCharCode(c)
            }
            compare(flip.braille([[0,0,0],[1,3,2],[2,1,1]],2,pal),[{char:char(0x2881),fg:'h'},{char:char(0x2802),fg:'b'}])
            compare(flip.braille([],1,pal),[{char:' ',fg:'t'}])
            compare([0,1,2,3,4,5,6].map(function (k)
            {
                return flip.index('bounce',3,k)
            }),[0,1,2,1,0,1,2])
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
            compare(spinner.cells('bolide',3,5,pal),run('bolide',3))
            compare(spinner.cells('comet',7,5,pal),run('comet',7))
            compare(spinner.cells('raider',4,5,pal),run('raider',4))
            compare(run('raider',0),[{char:char(0x2806),fg:'h'}].concat([1,2,3,4].map(function ()
            {
                return {char:' ',fg:'t'}
            })))
            compare(run('raider',4)[1],{char:char(0x2806),fg:'h'})
            compare(run('raider',4)[0],{char:char(0x2836),fg:'b'})
            compare(run('raider',20)[4],{char:char(0x2836),fg:'h'})
            compare(run('raider',20)[3],{char:' ',fg:'t'})
            compare(run('raider',36),run('raider',0))
            compare(run('radar',0)[4].fg,'h')
            compare(run('radar',0)[0].fg,'t')
            compare(run('radar',24)[0].fg,'h')
            compare(run('radar',24)[4].char,' ')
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
        await section("an auto compaction shows the compact animation until the turn ends", async function ()
        {
            setup({coco:{}})
            compare(nutshell.spinner.busy,false)
            post.emit('nutshell.update',{compact:true})
            compare(nutshell.spinner.busy,true)
            compare(nutshell.spinner.animationName(),'pulse')
            post.emit('nutshell.update',{turn:'start'})
            post.emit('nutshell.update',{action:'tool',tool:'Bash'})
            compare(nutshell.spinner.animationName(),'pulse')
            post.emit('nutshell.update',{turn:'end'})
            compare(nutshell.spinner.busy,false)
            post.emit('nutshell.update',{turn:'start'})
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
        await section("a markdown prompt shows once and adopts the echoes", async function ()
        {
            setup({coco:{feeding:(function ()
            {
                return true
            })},prompt:['  look at `foo` **now**'],focus:'prompt'})
            press('cmd+return')
            post.emit('nutshell.message','look at foo now',{type:'task',local:true})
            post.emit('nutshell.message','look at foo now',{type:'task',ref:{file:'f',offset:1,length:2,kind:'prompt'}})
            compare(turns.msgs.map(function (m)
            {
                return m.text
            }),['look at foo now'])
            compare(turns.msgs[0].hasBody(),true)
        })
        await section("a sent prompt expands at once like its echo", async function ()
        {
            setup({coco:{feeding:(function ()
            {
                return true
            })},prompt:['one line'],focus:'prompt'})
            press('cmd+return')
            compare(turns.msgs[0].expanded(),true)
            post.emit('nutshell.message','one line',{type:'task',ref:{file:'f',offset:1,length:2,kind:'prompt'}})
            compare(turns.msgs[0].expanded(),true)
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
        await section("return sends a slash prompt at once", async function ()
        {
            setup({coco:{},prompt:['/compact'],focus:'prompt'})
            sentOf = function ()
            {
                return posted('coco.prompt',enter)
            }
            prompt.state.setCursors([[3,0]])
            compare(sentOf(),[['coco.prompt','/compact',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            prompt.state.loadLines(['/model opus'])
            prompt.toEnd()
            compare(sentOf(),[['coco.prompt','/model opus',{startTurn:true}]])
            prompt.state.loadLines(['a /b'])
            prompt.toEnd()
            compare(sentOf(),[])
            compare(prompt.state.getText(),'a /b\n')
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
    await section("cleanup", async function ()
    {
        ked.newFile()
    })
}
toExport["nutshell"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQWE7SUFBSztJQUFLO0lBQVE7O09BQ2xCLFdBQWhCOztPQUNnQixZQUFoQjtPQUFzQixZQUF0Qjs7T0FDZ0IsYUFBaEI7T0FBdUIsYUFBdkI7T0FBOEIsY0FBOUI7O09BQ2dCLGFBQWhCO09BQXVCLGVBQXZCOztPQUNnQixVQUFYOztPQUNXLGlCQUFWOztPQUNVLFdBQVg7O09BQ1IsU0FBQTs7QUFFSixTQUFXLElBQUk7QUFDZixXQUFXLElBQUk7QUFDZixRQUFXLFNBQVM7QUFDcEIsU0FBVyxTQUFTO0FBQ3BCLFNBQVcsTUFBTSxZQUFZO0FBQzdCLE9BQVcsT0FBTztBQUNsQixNQUFXLElBQUksTUFBTSxVQUFVO0FBQy9CLFVBQVcsSUFBSSxTQUFTO0FBQ3hCLFFBQVcsSUFBSSxPQUFPO0FBQ3RCLE9BQVcsT0FBTyxhQUFhO0FBQy9CLE9BQVcsT0FBTyxhQUFhOztTQUUvQixLQUFTLE1BQUs7O1dBQVEsS0FBSyxLQUFLLG1CQUFtQixLQUFLOzs7U0FDeEQsUUFBUzs7V0FBYSxLQUFLLEtBQUssa0JBQWtCOzs7U0FDbEQsTUFBUzs7OztTQUFpQixJQUFLLE9BQUk7O1FBQUksUUFBUTs7OztTQUMvQyxPQUFTOztXQUFhLElBQUksTUFBTSxNQUFNLFFBQVEsU0FBUzs7O1NBQ3ZEOztXQUFzQixJQUFJLE1BQU0sVUFBVSxJQUFJLFNBQVMsTUFBTSxTQUFTLEtBQUssS0FBSyxJQUFJOzs7U0FDcEYsT0FBUyxLQUFJLElBQUU7Ozs7U0FBVyxJQUFLLE9BQUk7O1FBQUksTUFBTSxTQUFRLEtBQUssUUFBUSxJQUFJLElBQUksTUFBTSxFQUFFLE1BQU0sTUFBTSxJQUFFOzs7O1NBQ2hHLE9BQVM7O1dBQWEsTUFBTSxNQUFNLG9CQUFXOztlQUFTLEtBQUssUUFBTyxPQUFVLEtBQUs7Ozs7U0FDakYsS0FBVTs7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
