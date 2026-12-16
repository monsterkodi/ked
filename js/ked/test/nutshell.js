var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var answer, back, base, big, body, bodyRow, bottom, cached, capL, capR, cells, char, chars, click, code, color, colors, cols, combo, csz, ctx, cur, deltaBody, down, draw, edge, editor, end, enter, entries, fence, fg, fill, fixture, flat, forget, frame, free, g, gray, grip, h, half, headFg, heads, hidden, hide, i, indent, label, layout, li, lines, long, m, many, map, menu, mid, mix, mouse, msgs, name, nutshell, open, outsideBody, overlay, pad, pal, path, pick, place, placed, posted, press, prompt, r, reset, retAt, rgb, round, row, rowOf, rows, run, s, saved, say, scale, scroll, send, sentOf, session, setup, shown, spin, spinner, state, status, step, stored, tab, text, top, turns, tx, types, update, wheel, x, x0, y, _998_38_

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

say = function (text, opts)
{
    return post.emit('nutshell.message',text,opts)
}

update = function (u)
{
    return post.emit('nutshell.update',u)
}

fill = function (n)
{
    var i

    for (i = 0; i < n; i++)
    {
        say(`m${i}`)
    }
}

press = function (combo)
{
    return ked.onKey(combo,keyinfo.forCombo(combo))
}

enter = function ()
{
    return ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
}

wheel = function (dir, n = 1)
{
    var i

    for (i = 0; i < n; i++)
    {
        turns.onWheel({type:'wheel',dir:dir,cell:[3,turns.cells.y + 1]})
    }
}

rowOf = function (m)
{
    return turns.items.findIndex(function (item)
    {
        return item.msg === m && !(item.line != null)
    })
}

row = function (y)
{
    return (function() { var r = []; for (var i = 0; i < ked.t.cols(); i++){ r.push(i); } return r; }).apply(this).map(function (x)
    {
        return ked.screen.get_char(x,y)
    }).join('')
}

bodyRow = function (r)
{
    return row(turns.cells.y + r).slice(turns.cells.x + indent).trimEnd()
}

draw = function ()
{
    ked.screen.init()
    return nutshell.draw()
}

posted = function (events, f)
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

session = function ()
{
    var m

    var list = _k_.list(new sessions(fixture,0).read())
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        m = list[_a_]
        say(m.text,m)
    }
}

answer = function (text)
{
    var entry, file, m

    file = ked.testFile(`coco/answer${Date.now()}${Math.random()}.jsonl`)
    entry = {type:'assistant',timestamp:'2026-12-11T06:00:00.000Z',message:{content:[{type:'text',text:text}]}}
    fs.writeFileSync(file,JSON.stringify(entry) + '\n')
    var list = _k_.list(new sessions(file,0).read())
    for (var _b_ = 0; _b_ < list.length; _b_++)
    {
        m = list[_b_]
        say(m.text,m)
    }
}
menu = nutshell.nutmenu
types = ['ask','task','answer','read','write','edit','tool']

pick = function (action, type)
{
    menu.action.toggleState(menu.constructor.ACTIONS.indexOf(action))
    return menu.msgtyp.toggleState(menu.constructor.MSGTYPS.indexOf(type))
}

heads = function ()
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

mix = function ()
{
    return setup({msgs:types.map(function (t)
    {
        return [t,{type:t,body:'b'}]
    }).concat(['info'])})
}

reset = function ()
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

setup = function (o)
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
    var list = ((_97_21_=(o != null ? o.msgs : undefined)) != null ? _97_21_ : [])
    for (var _c_ = 0; _c_ < list.length; _c_++)
    {
        m = list[_c_]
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
        var list = _k_.list(status.gauges)
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            g = list[_d_]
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
        var list1 = _k_.list(status.gauges)
        for (var _e_ = 0; _e_ < list1.length; _e_++)
        {
            g = list1[_e_]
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
            var _653_38_

            return ((_653_38_=i.line) != null ? _653_38_ : '')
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
            code = ((_998_38_=theme.markd['code js']) != null ? _998_38_ : theme.markd.code)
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
                var list2 = [5,4,1]
                for (var _12_ = 0; _12_ < list2.length; _12_++)
                {
                    y = list2[_12_]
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
            var list2 = ['wave','rain','dna','crazy','equalizer','tide','wag','geez','orbit','ember','lanka','cherokee','tails','hook','critter','rune','mongol','scrawl','tai','lue','bugis','stars','subset','tack','square','bali','amhara','tigre','colon','numeral','swirl','tibet','shad','yig']
            for (var _13_ = 0; _13_ < list2.length; _13_++)
            {
                name = list2[_13_]
            }
            compare(_k_.in(name,Object.keys(spinner.animations)),true)
            compare(run('radar',0)[4].fg,'h')
            compare(run('radar',0)[0].fg,'t')
            compare(run('radar',24)[0].fg,'h')
            compare(run('radar',24)[4].char,' ')
            rgb = [[255,0,0],[0,255,0],[0,0,255]]
            var list3 = _k_.list(Object.keys(spinner.animations))
            for (var _14_ = 0; _14_ < list3.length; _14_++)
            {
                name = list3[_14_]
                var list4 = [1,5,9]
                for (var _15_ = 0; _15_ < list4.length; _15_++)
                {
                    cols = list4[_15_]
                    var list5 = [0,7,13]
                    for (var _16_ = 0; _16_ < list5.length; _16_++)
                    {
                        step = list5[_16_]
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
            var list6 = ['file.open','file.new','goto.line']
            for (var _17_ = 0; _17_ < list6.length; _17_++)
            {
                name = list6[_17_]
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
            label = nutshell.titleLabel
            click = function (mods, col = 1)
            {
                ked.arrange()
                label.layout(nutshell.cells.x + 20,nutshell.cells.y,20,1)
                label.set('a title')
                nutshell.onMouse(Object.assign({type:'press',button:'left',cell:label.cells.screenForCell(col,0)},mods))
                return ked.arrange()
            }
            click({})
            compare(nutshell.height(),ked.t.rows())
            click({})
            compare(nutshell.height(),7)
            click({shift:true})
            compare(nutshell.height(),2)
            click({shift:true})
            compare(nutshell.height(),7)
            click({})
            compare(nutshell.height(),ked.t.rows())
            click({shift:true})
            compare(nutshell.height(),7)
            click({shift:true})
            compare(nutshell.height(),2)
            click({})
            compare(nutshell.height(),7)
            click({},15)
            compare(nutshell.height(),ked.t.rows())
            click({},15)
            compare(nutshell.height(),7)
            click({},25)
            compare(nutshell.height(),7)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQVE7O09BQ2xCLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxhQUFaO09BQW1CLGFBQW5CO09BQTBCLGNBQTFCOztPQUNZLGFBQVo7T0FBbUIsZUFBbkI7O09BQ1ksVUFBUDs7T0FDTyxpQkFBTjs7T0FDVSxXQUFYOztPQUNSLFNBQUE7O0FBRUosU0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJO0FBQ2YsUUFBVyxTQUFTO0FBQ3BCLFNBQVcsU0FBUztBQUNwQixTQUFXLE1BQU0sWUFBWTtBQUM3QixPQUFXLE9BQU87QUFDbEIsTUFBVyxJQUFJLE1BQU0sVUFBVTtBQUMvQixVQUFXLElBQUksU0FBUztBQUN4QixRQUFXLElBQUksT0FBTztBQUN0QixPQUFXLE9BQU8sYUFBYTtBQUMvQixPQUFXLE9BQU8sYUFBYTs7QUFFL0IsZ0JBQVMsTUFBSzs7V0FBUSxLQUFLLEtBQUssbUJBQW1CLEtBQUs7OztBQUN4RCxtQkFBUzs7V0FBSyxLQUFLLEtBQUssa0JBQWtCOzs7QUFDMUMsaUJBQVM7Ozs7U0FBUyxJQUFLLE9BQUk7O1FBQUksUUFBUTs7OztBQUN2QyxrQkFBUzs7V0FBUyxJQUFJLE1BQU0sTUFBTSxRQUFRLFNBQVM7OztBQUNuRDs7V0FBWSxJQUFJLE1BQU0sVUFBVSxJQUFJLFNBQVMsTUFBTSxTQUFTLEtBQUssS0FBSyxJQUFJOzs7QUFDMUUsa0JBQVMsS0FBSSxJQUFFOzs7O1NBQVMsSUFBSyxPQUFJOztRQUFJLE1BQU0sU0FBUSxLQUFLLFFBQVEsSUFBSSxJQUFJLE1BQU0sRUFBRSxNQUFNLE1BQU0sSUFBRTs7OztBQUM5RixrQkFBUzs7V0FBSyxNQUFNLE1BQU0sb0JBQVc7O2VBQVMsS0FBSyxRQUFPLE9BQVUsS0FBSzs7OztBQUV6RSxnQkFBVTs7a0RBQU0sT0FBSSxJQUFJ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
