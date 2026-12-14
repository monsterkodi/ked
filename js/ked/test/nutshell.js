var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var answer, back, base, bodyRow, bottom, cached, capL, capR, cells, char, chars, click, code, color, colors, cols, csz, deltaBody, down, draw, edge, editor, end, enter, entries, fence, fg, fill, fixture, flat, forget, free, g, grip, h, headFg, heads, hidden, hide, i, indent, lines, long, m, many, map, menu, mid, mix, mouse, msgs, name, nutshell, open, outsideBody, overlay, pad, pal, pick, place, placed, posted, press, prompt, r, reset, retAt, round, row, rowOf, rows, run, saved, say, scroll, send, sentOf, session, setup, shown, spin, spinner, state, status, step, stored, tab, text, top, turns, tx, types, update, wheel, x, x0, y, _983_38_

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
    var m, _96_21_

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
    var list = ((_96_21_=(o != null ? o.msgs : undefined)) != null ? _96_21_ : [])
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
            var _225_42_

            return ((_225_42_=i.line) != null ? _225_42_ : '')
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
        draw()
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
            var _638_38_

            return ((_638_38_=i.line) != null ? _638_38_ : '')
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
            code = ((_983_38_=theme.markd['code js']) != null ? _983_38_ : theme.markd.code)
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
                for (var _10_ = 0; _10_ < list2.length; _10_++)
                {
                    y = list2[_10_]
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
            compare(spinner.braille([[0,0,0],[1,3,2],[2,1,1]],2,pal),[{char:char(0x2881),fg:'h'},{char:char(0x2802),fg:'b'}])
            compare(spinner.braille([],1,pal),[{char:' ',fg:'t'}])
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
            compare(run('radar',0)[4].fg,'h')
            compare(run('radar',0)[0].fg,'t')
            compare(run('radar',24)[0].fg,'h')
            compare(run('radar',24)[4].char,' ')
            var list2 = _k_.list(Object.keys(spinner.animations))
            for (var _11_ = 0; _11_ < list2.length; _11_++)
            {
                name = list2[_11_]
                var list3 = [1,5,9]
                for (var _12_ = 0; _12_ < list3.length; _12_++)
                {
                    cols = list3[_12_]
                    var list4 = [0,7,13]
                    for (var _13_ = 0; _13_ < list4.length; _13_++)
                    {
                        step = list4[_13_]
                        cells = run(name,step,cols)
                        compare(cells.length,cols)
                        compare(cells.every(function (c)
                        {
                            return c.char.length === 1 && _k_.in(c.fg,pal)
                        }),true)
                    }
                }
                compare(JSON.stringify(run(name,0)) === JSON.stringify(run(name,5)),false)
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
        await section("alt+cmd+c in the prompt sends it", async function ()
        {
            setup({coco:{},prompt:['hello','','','world','',''],focus:'prompt'})
            compare(posted('coco.prompt',function ()
            {
                return press('alt+cmd+c')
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
            press('alt+cmd+c')
            compare(nutshell.spinner.animationName(),'pulse')
            nutshell.spinner.setBusy(false)
            compare(nutshell.spinner.animationName(),'raider')
            nutshell.prompt.setText('compact it')
            press('alt+cmd+c')
            compare(nutshell.spinner.animationName(),'raider')
        })
        await section("the prompt bubble shows at once and adopts the transcript echo", async function ()
        {
            setup({coco:{feeding:(function ()
            {
                return true
            })},prompt:['from the feed'],focus:'prompt'})
            press('alt+cmd+c')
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
                    return press('alt+cmd+c')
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
                return press('alt+cmd+c')
            }),[])
            compare(turns.msgs.length,0)
        })
        await section("without coco the prompt stays", async function ()
        {
            setup({prompt:['keep me'],focus:'prompt'})
            compare(posted(['coco.prompt','message'],function ()
            {
                return press('alt+cmd+c')
            }).map(function (s)
            {
                return s[0]
            }),['message'])
            compare(prompt.state.getText(),'keep me')
            compare(nutshell.lastSent,undefined)
        })
        await section("ctrl+alt+cmd+c in the prompt maximizes the nutshell and restores it", async function ()
        {
            setup({sized:7,prompt:['draft'],focus:'prompt'})
            press('ctrl+alt+cmd+c')
            ked.arrange()
            compare(nutshell.height(),ked.t.rows())
            compare(nutshell.cells.y,0)
            compare(prompt.state.getText(),'draft')
            compare(prompt.hasFocus(),true)
            press('ctrl+alt+cmd+c')
            ked.arrange()
            compare(nutshell.height(),7)
            compare(ked.session.get('nutshell▸height'),7)
            nutshell.resize(ked.t.rows())
            press('ctrl+alt+cmd+c')
            compare(nutshell.height(),10)
            compare(prompt.state.getText(),'draft')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQVE7O09BQ2xCLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxhQUFaO09BQW1CLGFBQW5CO09BQTBCLGNBQTFCOztPQUNZLGFBQVo7T0FBbUIsZUFBbkI7O09BQ1ksVUFBUDs7T0FDTyxpQkFBTjs7T0FDVCxTQUFBOztBQUVKLFNBQVcsSUFBSTtBQUNmLFdBQVcsSUFBSTtBQUNmLFFBQVcsU0FBUztBQUNwQixTQUFXLFNBQVM7QUFDcEIsU0FBVyxNQUFNLFlBQVk7QUFDN0IsT0FBVyxPQUFPO0FBQ2xCLE1BQVcsSUFBSSxNQUFNLFVBQVU7QUFDL0IsVUFBVyxJQUFJLFNBQVM7QUFDeEIsUUFBVyxJQUFJLE9BQU87QUFDdEIsT0FBVyxPQUFPLGFBQWE7QUFDL0IsT0FBVyxPQUFPLGFBQWE7O0FBRS9CLGdCQUFTLE1BQUs7O1dBQVEsS0FBSyxLQUFLLG1CQUFtQixLQUFLOzs7QUFDeEQsbUJBQVM7O1dBQUssS0FBSyxLQUFLLGtCQUFrQjs7O0FBQzFDLGlCQUFTOzs7O1NBQVMsSUFBSyxPQUFJOztRQUFJLFFBQVE7Ozs7QUFDdkMsa0JBQVM7O1dBQVMsSUFBSSxNQUFNLE1BQU0sUUFBUSxTQUFTOzs7QUFDbkQ7O1dBQVksSUFBSSxNQUFNLFVBQVUsSUFBSSxTQUFTLE1BQU0sU0FBUyxLQUFLLEtBQUssSUFBSTs7O0FBQzFFLGtCQUFTLEtBQUksSUFBRTs7OztTQUFTLElBQUssT0FBSTs7UUFBSSxNQUFNLFNBQVEsS0FBSyxRQUFRLElBQUksSUFBSSxNQUFNLEVBQUUsTUFBTSxNQUFNLElBQUU7Ozs7QUFDOUYsa0JBQVM7O1dBQUssTUFBTSxNQUFNLG9CQUFXOztlQUFTLEtBQUssUUFBTyxPQUFVLEtBQUs7Ozs7QUFFekUsZ0JBQVU7O2tEQUFNLE9BQUksSUFBSSxFQUFFLG9EQUFRLGNBQUs7O2VBQU0sSUFBSSxPQUFPLFNBQVMsRUFBRTtPQUFHLEtBQUs7OztBQUMzRSxvQkFBVTs7V0FBSyxJQUFJLE1BQU0sTUFBTSxJQUFFLFNBQUcsTUFBTSxNQUFNLElBQUUsUUFBVTs7O0FBRTVEOztJQUNJLElBQUksT0FBTztXQUNYLFNBQVM7OztBQUViLG1CQUFTLFFBQU87Ozs7SUFDWjtJQUNBLFlBQVksT0FBTztJQUNuQixPQUFTLEtBQUs7SUFDZCxLQUFLLGlCQUFRLE9BQU07O21CQUFlLE1BQVM7O21CQUFTLEtBQUssTUFBTSxPQUFPLE9BQU87Ozs7bUJBQVcsS0FBSyxNQUFNLE1BQU0sT0FBTyxPQUFPOzs7SUFDdkg7SUFDQSxLQUFLLE9BQU87V0FDWjs7O0FBRUo7Ozs7NEJBQTBCLFNBQVMsUUFBUSxHQUFHOzs7UUFBN0I7UUFBc0MsSUFBSSxFQUFFLEtBQUs7Ozs7QUFFbEUsbUJBQVM7Ozs7SUFDTCxPQUFPLElBQUksdUJBQXVCLEtBQUssUUFBUSxLQUFLO0lBQ3BELFNBQVEsS0FBSyxZQUFZLFVBQVUsMkJBQTJCLFNBQVMsVUFBVSxLQUFLLE9BQU8sS0FBSztJQUNsRyxHQUFHLGNBQWMsS0FBSyxLQUFLLFVBQVUsU0FBUzs0QkFDakMsU0FBUyxLQUFLLEdBQUc7OztRQUExQjtRQUFtQyxJQUFJLEVBQUUsS0FBSzs7O0FBRXRELE9BQVEsU0FBUztBQUNqQixTQUFTLE1BQU0sT0FBTyxTQUFTLE9BQU8sUUFBUSxPQUFPOztBQUNyRCxpQkFBUSxRQUFPOztJQUNYLEtBQUssT0FBTyxZQUFZLEtBQUssWUFBWSxRQUFRLFFBQVE7V0FDekQsS0FBSyxPQUFPLFlBQVksS0FBSyxZQUFZLFFBQVEsUUFBUTs7O0FBQzdEOztXQUFXLE1BQU0sTUFBTSxpQkFBUTs7aUJBQVUsRUFBRTtPQUFPLGNBQUs7O2VBQU0sRUFBRSxJQUFJOzs7O0FBQ25FOztXQUFXLE1BQU0sS0FBSyxjQUFLOztlQUFNLEVBQUUsS0FBSzs7OztBQUN4Qzs7V0FBVyxPQUFNLEtBQUssTUFBTSxjQUFLOztnQkFBTyxHQUFHLEtBQUssRUFBRSxLQUFLO09BQU8sUUFBUTs7O0FBRXRFOztJQUNJLEtBQUs7SUFDTCxTQUFTLFVBQVU7SUFDbkIsU0FBUztJQUNULFNBQVMsUUFBUSxRQUFRO0lBQ3pCLE1BQU07SUFDTixPQUFPLE1BQU0sV0FBVztJQUN4QixPQUFPLE1BQU07V0FDTixTQUFTO1dBQ1QsU0FBUztXQUNULFNBQVM7V0FDVCxTQUFTO1dBQ1QsU0FBUztXQUNULElBQUk7SUFDWCxJQUFJLFFBQVEsSUFBSTtJQUNoQixJQUFJLE1BQU0sVUFBVSxTQUFTO0lBQzdCLE9BQU8sT0FBTztJQUNkLE9BQU87V0FDUCxJQUFJOzs7QUFFUixrQkFBUTs7OztJQUNKO0lBQ0EsT0FBTyxPQUFPLE9BQU8sVUFBVSxNQUFNLFVBQVMsWUFBQSxFQUFHO1NBQzVCLFlBQUEsRUFBRzs7UUFBeEIsSUFBSSxPQUFPLEVBQUU7O1NBQ2UsWUFBQSxFQUFHOztRQUEvQixTQUFTLFFBQVEsRUFBRTs7U0FDbUIsWUFBQSxFQUFHLHFCQUFPOztRQUFoRCxJQUFJLE1BQU0sVUFBVSxTQUFTLEVBQUU7O1NBQzVCLFlBQUEsRUFBRzs7UUFDRixPQUFPLE1BQU0sVUFBVSxFQUFFO1FBQ3pCLE9BQU8sTUFBTSxjQUFjLEVBQUU7O1VBQzFCLFlBQUEsRUFBRzs7UUFDTixTQUFTLFVBQVU7UUFDbkIsU0FBUztRQUNULElBQUk7OzBCQUNDLFlBQUEsRUFBRzs7O1FBQVI7Y0FDcUIsVUFBTDs7WUFBaEIsS0FBSzs7UUFDTCxJQUFJLEVBQUUsR0FBRyxFQUFFOztTQUNGLFlBQUEsRUFBRzs7UUFBaEI7O1NBQ0csWUFBQSxFQUFHOztRQUNGLE9BQU8sTUFBTSxVQUFVLEVBQUU7UUFDekIsSUFBSTs7U0FDYyxZQUFBLEVBQUcsdUJBQVM7O1FBQWxDLE9BQU87O1NBQ2UsWUFBQSxFQUFHLHVCQUFTOztRQUFsQyxNQUFNOztTQUNJLFlBQUEsRUFBRzs7ZUFBYjs7O0FBRUosWUFBWTs7Ozs7Ozs7O0FBWVosY0FBYzs7Ozs7Ozs7Ozs7UUFjTixPQUFNLE9BQU87UUFDYixPQUFPLE9BQU8sTUFBTTtRQUNGLFFBQWxCLFNBQVMsU0FBVztRQUVwQjtRQUNvQixRQUFwQixTQUFTLE1BQU0sRUFBTztRQUNGLFFBQXBCLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtRQUNSLFFBQXBCLFNBQVMsTUFBTSxLQUFPLFNBQVM7UUFDUSxRQUF2QyxTQUFTLE1BQU0sSUFBSSxTQUFTLE1BQU0sS0FBTyxJQUFJLEVBQUU7UUFDM0IsUUFBcEIsT0FBTyxNQUFNLEtBQVMsT0FBTyxTQUFTO1FBQ2xCLFFBQXBCLE1BQU0sTUFBTSxFQUFVLFNBQVMsTUFBTSxJQUFJO1FBQ3JCLFFBQXBCLE1BQU0sTUFBTSxLQUFVLFNBQVMsV0FBVztRQUN0QixRQUFwQixNQUFNLE1BQU0sS0FBVSxJQUFJLEVBQUUsU0FBUztRQUNqQixRQUFwQixNQUFNLE1BQU0sRUFBVTtRQUV0QixPQUFNLE9BQU87UUFDSyxRQUFsQixPQUFPLE1BQU0sS0FBTzs7OztRQUlwQixPQUFNLE9BQU87UUFDYixJQUFJLE1BQU07UUFDUyxRQUFuQixTQUFTLFVBQVk7UUFDRixRQUFuQixTQUFTLE9BQVk7UUFDYyxRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDckMsSUFBSSxNQUFNO1FBQ1MsUUFBbkIsU0FBUyxTQUFZO1FBQ0YsUUFBbkIsU0FBUyxPQUFZO1FBQ2MsUUFBbkMsSUFBSSxRQUFRLElBQUksbUJBQXFCOzs7O1FBSXJDLFNBQVMsT0FBTztRQUNoQixLQUFLLEtBQUssZUFBYyxXQUFXLEtBQUssZ0JBQWdCLGdCQUFnQjtRQUN4RSxLQUFLLEtBQUssZUFBYyxXQUFXLEtBQUssZ0JBQWdCLGdCQUFnQjtRQUN4RSxLQUFLLEtBQUssZUFBYyxXQUFXLEtBQUssZ0JBQWdCLGdCQUFnQjtRQUN4RSxLQUFLLEtBQUs7UUFDOEMsUUFBeEQsU0FBUyxPQUFPLE1BQU0sR0FBRyxlQUFlLGdCQUFrQjtRQUNGLFFBQXhELFNBQVMsT0FBTyxNQUFNLEdBQUcsZUFBZSxnQkFBa0I7UUFDaEIsUUFBMUMsT0FBTyxLQUFLLFNBQVMsT0FBTyxPQUFPLE9BQVM7UUFDNUMsU0FBUyxPQUFPOzs7O1FBSWhCO1FBQ0EsU0FBUyxTQUFTOzRCQUNULE9BQU87OztZQUFaO1lBQXFCLEVBQUUsSUFBSTs7UUFFL0IsT0FBTyxPQUFPLEVBQUUsRUFBRSxFQUFFO1FBQ3BCO1FBQ2tCLFFBQWxCLElBQUksR0FBRyxNQUFNLEVBQUUsR0FBSztRQUVwQixPQUFPLE9BQU8sRUFBRSxFQUFFLEVBQUU7UUFDcEI7UUFDa0IsUUFBbEIsSUFBSSxHQUFHLE1BQU0sRUFBRSxHQUFLO1FBRXBCLE9BQU8sT0FBTyxFQUFFLEVBQUUsRUFBRTtRQUNwQjtRQUNrQixRQUFsQixJQUFJLEdBQUcsTUFBTSxFQUFFLEdBQUs7NkJBRVgsT0FBTzs7O1lBQVo7WUFBcUIsRUFBRSxJQUFJOztRQUMvQixJQUFJOzs7O1FBSUosT0FBTSxPQUFPLEtBQUssTUFBTSxPQUFPLE1BQU0sTUFBTSxPQUFPLE1BQU0sU0FBUyxLQUFLO1FBQ3BELFFBQWxCLE1BQU0sS0FBSyxPQUFTO1FBQ0QsUUFBbkIsTUFBTSxVQUFVLElBQUssS0FBSyxPQUFPLEtBQUssTUFBTSxLQUFLLE1BQU0sS0FBSyxHQUFHO1FBQzFDLFFBQXJCLE1BQU0sS0FBSyxHQUFHLEtBQVM7UUFDRixRQUFyQixNQUFNLEtBQUssR0FBRyxPQUFTO1FBQ0YsUUFBckIsTUFBTSxLQUFLLEdBQUcsS0FBUztRQUNZLFNBQWxDLE1BQU0sS0FBSyxHQUFHLFFBQVEsS0FBSyxPQUFTO1FBQ1osU0FBeEIsTUFBTSxLQUFLLEdBQUcsT0FBTyxHQUFLO1FBRTNCLEtBQUs7UUFDYSxRQUFsQixNQUFNLEtBQUssT0FBUztRQUNDLFFBQXJCLE1BQU0sS0FBSyxLQUFLLEtBQU87UUFDRixRQUFyQixNQUFNLEtBQUssR0FBRyxLQUFTO1FBRXZCLE1BQU07UUFDWSxRQUFsQixNQUFNLEtBQUssT0FBUzs7OztRQUlwQixPQUFNLE9BQU8sS0FBSyxPQUNiLE9BQVUsS0FBSyxNQUFTLEtBQUssZUFDN0IsVUFBVSxLQUFLLFNBQVMsS0FBSyxrQkFDN0IsUUFBVSxLQUFLLE9BQVMsS0FBSyxlQUM5QjtRQUVtQyxRQUF2QyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRSxLQUFLO1lBQWEsS0FBSyxLQUFLLE1BQU07UUFDbkMsUUFBdkIsTUFBTSxVQUFVLE9BQVMsSUFBSSxJQUFJO1FBQ08sUUFBeEMsTUFBTSxVQUFVLGNBQUs7Ozs7OEJBQU0sRUFBRSwyQkFBTztZQUFPLEdBQUcsTUFBTSxPQUFPLEdBQUcsR0FBRyxTQUFTLE9BQU8sR0FBRyxHQUFHO1FBQy9DLFFBQXhDLE1BQU0sVUFBVSxHQUFHLFFBQU8sTUFBTSxLQUFLLEdBQUs7UUFFMUMsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQ1AsUUFBdkIsTUFBTSxVQUFVLE9BQVMsSUFBSTtRQUU3QixJQUFJLFFBQU8sS0FBSztRQUNPLFFBQXZCLE1BQU0sVUFBVSxPQUFTLElBQUksSUFBSTtRQUVqQyxNQUFNLFFBQVEsTUFBTTtRQUNtQixRQUF2QyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRSxLQUFLO1lBQWEsS0FBSyxLQUFLLE1BQU0sTUFBTTs7OztRQUloRSxPQUFNLE1BQU0sT0FBTyxPQUFPLEtBQUssV0FBVztRQUMxQyxRQUFRLE1BQU07UUFDZCxNQUFRLElBQUksT0FBTztRQUNKLFFBQWYsTUFBTSxTQUFXO1FBQ29CLFFBQXJDLE1BQU0sRUFBRSxNQUFNLGNBQUs7O21CQUFNLEtBQUssSUFBSTtZQUFNLEdBQUcsR0FBRztRQUNoQixRQUE5QixNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFTLEdBQUcsSUFBSTtRQUNyQixRQUFuQixNQUFNLGNBQWdCLEVBQUU7UUFFeEIsTUFBTTtRQUNOLE1BQU07UUFDYSxRQUFuQixNQUFNLGNBQWdCLEVBQUU7UUFDeEIsTUFBTTtRQUNzQixRQUE1QixNQUFNLEtBQUssR0FBRyxLQUFLLFNBQVc7UUFDOUIsT0FBTyxPQUFPLGFBQWE7UUFDUixRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPO1FBQ2dCLFFBQXJDLE1BQU0sRUFBRSxNQUFNLGNBQUs7O21CQUFNLEtBQUssSUFBSTtZQUFNLEdBQUcsTUFBTSxXQUFXLFFBQVE7UUFDakQsUUFBbkIsTUFBTSxjQUFnQixFQUFFO1FBRXhCLE1BQU07UUFDTixNQUFNO1FBQ3NCLFFBQTVCLE1BQU0sS0FBSyxHQUFHLEtBQUssU0FBVztRQUNYLFFBQW5CLE1BQU0sY0FBZ0IsRUFBRTtRQUNILFFBQXJCLE1BQU0sRUFBRSxNQUFNLE9BQVM7UUFFdkIsTUFBTTtRQUNOLE1BQU07UUFDTixNQUFNO1FBQ2EsUUFBbkIsTUFBTSxjQUFnQixFQUFFO1FBQ3hCLE1BQU07UUFDc0IsUUFBNUIsTUFBTSxLQUFLLEdBQUcsS0FBSyxTQUFXO1FBQ1gsUUFBbkIsTUFBTSxjQUFnQixFQUFFO1FBRXhCLE1BQU07UUFDTixNQUFNO1FBQ04sTUFBTTtRQUNOLE1BQU07UUFDTixNQUFNO1FBQ2tCLFFBQXhCLE1BQU0scUJBQXVCO1FBQzdCLE1BQU07UUFDb0IsUUFBMUIsTUFBTSxFQUFFLFdBQVcsT0FBUztRQUNYLFFBQWpCLE1BQU0sV0FBYTtRQUNuQixNQUFNO1FBQ1csUUFBakIsTUFBTSxXQUFhOzs7O1FBSW5CO1FBQ0EsT0FBTyxTQUFTO1FBQ2hCLGtCQUFRLE1BQUssS0FBSSxNQUFJOzttQkFBTSxLQUFLLFNBQVEsS0FBSyxLQUFLLE1BQU0sSUFBSSxLQUFLLE9BQU87O1FBRXhELFFBQWhCLEtBQUssTUFBTSxFQUFPLFNBQVMsTUFBTTtRQUNqQixRQUFoQixLQUFLLE1BQU0sS0FBTztRQUNGLFFBQWhCLEtBQUssTUFBTSxFQUFPO1FBQ0YsUUFBaEIsS0FBSyxNQUFNLEtBQU8sSUFBSSxFQUFFO1FBRXhCO1FBQ29DLFFBQXBDLElBQUksS0FBSyxNQUFNLEdBQUcsTUFBTSxFQUFFLEdBQUcsT0FBUztRQUV0QyxPQUFPLElBQUksRUFBRSxTQUFPO1FBQ3BCLE1BQU0sT0FBTyxLQUFLLE1BQU0sRUFBRTtRQUNmLFFBQVgsS0FBSyxNQUFRO1FBRWIsSUFBSSxTQUFTO1FBQ2IsSUFBSSxLQUFLLE1BQU07UUFDZixNQUFNLFFBQVE7UUFDZCxNQUFNLE9BQVEsSUFBRTtRQUNoQixJQUFJO1FBQ2lCLFFBQXJCLFNBQVMsU0FBYyxJQUFFO1FBQ0osUUFBckIsU0FBUyxNQUFNLEtBQVEsSUFBRTtRQUNVLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQixJQUFFO1FBRXZDLE1BQU0sT0FBTyxTQUFTLE1BQU0sSUFBRTtRQUM5QixJQUFJO1FBQ2lCLFFBQXJCLFNBQVMsU0FBYyxJQUFFLElBQUU7UUFFM0IsTUFBTSxPQUFPO1FBQ2IsSUFBSTtRQUNpQixRQUFyQixTQUFTLFNBQWMsSUFBSSxFQUFFO1FBQ1IsUUFBckIsU0FBUyxNQUFNLEVBQVE7UUFDRixRQUFyQixLQUFLLE1BQU0sRUFBWTtRQUNGLFFBQXJCLE9BQU8sTUFBTSxLQUFVO1FBQ3ZCLElBQUk7UUFDaUIsUUFBckIsSUFBSSxHQUFHLE9BQU8sR0FBUztRQUNBLFFBQXZCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBSyxNQUFNLFNBQVM7UUFFeEMsTUFBUyxJQUFJLEVBQUU7UUFDZixRQUFTLElBQUksRUFBRTtRQUNmO1FBQ0EsSUFBSSxFQUFFLFVBQVksR0FBRztRQUNyQixJQUFJLEVBQUUscUJBQVksS0FBSSxHQUFFOzttQkFBTSxPQUFPLE1BQU0sRUFBRTs7UUFDN0MsUUFBUSxPQUFPLE1BQU0sVUFBVSxNQUFNO1FBQ3JDLE9BQU8sTUFBTSx5R0FBb0IsY0FBSzs7dUJBQVU7O1FBQ2hELElBQUk7UUFDSixJQUFJLEVBQUUsV0FBVztRQUNqQixJQUFJLEVBQUUsU0FBVztRQUNqQixPQUFPLE1BQU0sVUFBVTtRQUNoQixRQUFQO1FBRUEsTUFBTSxPQUFPLFNBQVMsTUFBTSxJQUFFO1FBQzlCLElBQUk7UUFDSixNQUFVLE9BQU87UUFDakIsSUFBSTtRQUNKLE9BQVUsSUFBSSxFQUFFO1FBQ2hCLFVBQVUsSUFBSSxFQUFFO1FBQ2hCO1FBQ0EsSUFBSSxFQUFFLHNCQUFvQjs7bUJBQU8sT0FBTyxLQUFLOztRQUM3QyxJQUFJLEVBQUUsNkJBQW9COzttQkFBTyxPQUFPLEtBQUs7O1FBQzdDLElBQUksY0FBYyxHQUFHO1FBQ3JCLE1BQU0sT0FBTztRQUNiLElBQUk7UUFDSixJQUFJLEVBQUUsWUFBbUI7UUFDekIsSUFBSSxFQUFFLG1CQUFtQjtRQUN6QixJQUFJO1FBQ0csUUFBUCxRQUFVLEdBQUcsR0FBRztRQUNELFFBQWYsSUFBSTtRQUVKLE1BQU0sT0FBTyxJQUFJLEVBQUUsU0FBTztRQUMxQixJQUFJO1FBRUosTUFBTSxVQUFVLElBQUksRUFBRSxTQUFPO1FBQzdCLE1BQU0sT0FBTztRQUViLE1BQU0sT0FBTztRQUNGLFFBQVgsS0FBSyxNQUFRO1FBQ2I7UUFDNkIsUUFBN0IsSUFBSSxTQUFTLE1BQU0sR0FBRyxPQUFTO2VBRXhCLFNBQVM7UUFDRSxRQUFsQixTQUFTLFNBQVc7UUFDcEIsU0FBUyxRQUFRO1FBQ0MsUUFBbEIsU0FBUyxTQUFXOzs7O1FBSXBCOztZQUNJLE1BQU07WUFDTixPQUFPLE1BQU0sV0FBVzttQkFDakIsU0FBUzttQkFDVCxTQUFTO1lBQ2hCLFNBQVMsU0FBWTtZQUNyQixTQUFTLFlBQVk7WUFDckIsSUFBSSxRQUFRLElBQUk7bUJBQ2hCLE9BQU87O1FBRVgsT0FBTSxPQUFPLE9BQU8sT0FBTyxJQUFJLEdBQUcsVUFBVSxNQUFNLE1BQU0sS0FBSyxtQkFBbUIsUUFBUSxRQUFRLG9CQUFvQixRQUFRLE1BQU07UUFDbEksU0FBUyxXQUFXO1FBQ3BCLFNBQVMsT0FBTztRQUNoQixRQUFRLE1BQU07UUFDZCxTQUFTO1FBRTBCLFFBQW5DLElBQUksUUFBUSxJQUFJLGtCQUFxQjtRQUNGLFFBQW5DLElBQUksUUFBUSxJQUFJLGlCQUFxQjtRQUNGLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQjtRQUNGLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQjtRQUNGLFFBQW5DLElBQUksUUFBUSxJQUFJLGtCQUFxQjtRQUNJLFFBQXpDLElBQUksUUFBUSxJQUFJLGtCQUFrQixPQUFTO1FBRTNDO1FBQ0EsSUFBSSxRQUFRLElBQUksaUJBQWlCO1FBQ2pDLElBQUksUUFBUSxJQUFJLGlCQUFpQjtRQUNqQyxJQUFJLFFBQVEsSUFBSSxnQkFBaUI7UUFDakMsSUFBSSxRQUFRLElBQUksa0JBQWtCO1FBQ2xDLElBQUksUUFBUSxJQUFJLGtCQUFrQjtRQUNsQyxJQUFJLFFBQVEsSUFBSSxpQkFBa0I7UUFFbEMsU0FBUztRQUNtQixRQUE1QixTQUFTLFVBQXFCO1FBQ0YsUUFBNUIsU0FBUyxPQUFxQjtRQUNGLFFBQTVCLFNBQVMsU0FBcUI7UUFDOUIsaUJBQVE7O21CQUFTLEtBQUssY0FBSzs7d0JBQU8sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFOzs7UUFDM0MsUUFBNUIsS0FBSyxNQUFNLE1BQW1CLEtBQUs7UUFDUCxRQUE1QixPQUFPLE1BQU0sVUFBaUI7UUFDRixRQUE1QixPQUFPLE1BQU0sY0FBa0IsRUFBRTtRQUNMLFFBQTVCLE9BQU8sTUFBTSxVQUFpQjtRQUNGLFFBQTVCLFNBQVMsU0FBcUI7UUFDRixRQUE1QixPQUFPLFdBQXVCO1FBQzlCLFNBQVM7UUFDbUIsUUFBNUIsT0FBTyxXQUF1QjtRQUM5Qjs7OztRQUlBLE9BQU0sTUFBTSxNQUFNO1FBQ2xCLEtBQUssS0FBSyxlQUFlO1FBQ3pCLFNBQVM7UUFDMEIsUUFBbkMsSUFBSSxRQUFRLElBQUksbUJBQXFCO1FBQ3JDLFFBQVEsSUFBSSxRQUFRLElBQUk7UUFFeEIsTUFBTTtlQUNDLFNBQVM7UUFDaEIsU0FBUztRQUNFLFFBQVgsTUFBTTtRQUNOLFNBQVM7UUFDeUIsUUFBbEMsSUFBSSxRQUFRLElBQUksa0JBQW9CO1FBQ0QsUUFBbkMsSUFBSSxRQUFRLElBQUksbUJBQXFCO1FBQ3JDLEtBQUssS0FBSyxlQUFlO1FBQ0ssUUFBOUIsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxNQUFNO1FBRXZDLFNBQVM7UUFDVCxNQUFNO2VBQ0MsU0FBUztRQUNoQixTQUFTO1FBQ1QsS0FBSyxLQUFLLGVBQWU7UUFDZCxRQUFYLE1BQU07UUFDTixLQUFLLEtBQUssZUFBZTtRQUNkLFFBQVgsTUFBTTtRQUVOLEtBQUssS0FBSyxlQUFlO1FBQ3pCLFNBQVM7UUFDcUIsUUFBOUIsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxNQUFNO1FBQ3ZDLEtBQUssS0FBSyxlQUFlO1FBQ3pCLFNBQVM7UUFDRSxRQUFYLE1BQU07UUFFTixJQUFJO1FBQ0osS0FBSyxLQUFLLGVBQWU7UUFDUCxRQUFsQixNQUFNLEtBQUssT0FBUztRQUNwQixLQUFLLEtBQUssZUFBZTtRQUNkLFFBQVgsTUFBTTs7OztRQUlOLE9BQU0sT0FBTztRQUNiLEtBQUssS0FBSyxpQkFBaUIsU0FBUyxVQUFVLE1BQU0sT0FBTyxPQUFPLEtBQUssT0FBTyxFQUFFLFFBQVEsS0FBSyxJQUFJLEtBQUssT0FBTyxPQUFPLEdBQUcsS0FBSztRQUN6RixRQUFuQyxJQUFJLFFBQVEsSUFBSSxrQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDRixRQUFuQyxJQUFJLFFBQVEsSUFBSSxtQkFBcUI7UUFDSSxRQUF6QyxJQUFJLFFBQVEsSUFBSSxrQkFBa0IsT0FBUztRQUUzQyxJQUFJLFFBQVEsSUFBSTtRQUNoQixLQUFLLEtBQUssaUJBQWlCO1FBQ0MsUUFBNUIsSUFBSSxRQUFRLElBQUksWUFBYzs7OztRQUk5QixTQUNLLEtBQUssT0FBTyxLQUFLLE9BQU8sT0FBTyxLQUFLLElBQUksRUFBRSxJQUFJLEdBQUcsS0FBSyw0QkFBNEIsS0FBSyxJQUN2RixLQUFLLG1CQUFtQixLQUFLLFFBQVEsT0FBTyxJQUFJLEdBQUcsVUFBVSxLQUFLLFVBQVUsUUFBUSxFQUFFLEtBQUssSUFDM0YsS0FBSyxHQUFHLEtBQUssT0FBTyxPQUFPLEdBQUcsS0FBSztRQUV4QyxPQUFPLEtBQUssTUFBTSxLQUFLLFdBQVcsVUFBVSxNQUFNLFFBQVEsT0FBTyxFQUFFLFNBQVM7UUFDbkMsUUFBekMsS0FBSyxTQUFTLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFXLE9BQU8sbUJBQW1CO1FBQzdCLFFBQXpDLEtBQUssU0FBUyxNQUFNLEdBQXVCLEtBQUs7UUFDUCxRQUF6QyxLQUFLLFNBQVMsTUFBTSxHQUFHLFFBQW9CO1FBRTNDLE9BQU0sT0FBTyxLQUFLLEtBQUssS0FBSyxjQUFLOztvQkFBTyxFQUFFLEtBQUs7O1FBQy9DLFNBQVM7UUFDVCxTQUFTLElBQUksUUFBUSxJQUFJO1FBQ2tDLFFBQTNELE9BQU8sY0FBSzs7bUJBQU0sT0FBTyxLQUFLLEdBQUcsaUJBQVE7O3lCQUFVLEVBQUU7OztRQUNyRCxRQUFRLEtBQUssTUFBTSxLQUFLLFdBQVcsTUFBTSxTQUFTLE9BQU8sRUFBRSxTQUFTO1FBQ3JDLFFBQS9CLE1BQU0sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1lBQVMsT0FBTyxtQkFBbUI7UUFDN0IsUUFBL0IsTUFBTSxNQUFNLEdBQUcsS0FBa0IsS0FBSyxHQUFHO1FBQ1YsUUFBL0IsTUFBTSxNQUFNLEdBQUcsSUFBbUIsRUFBRSxJQUFJO1FBQ1QsUUFBL0IsTUFBTSxNQUFNLEdBQUcsS0FBa0I7UUFDRixRQUEvQixNQUFNLE1BQU0sR0FBRyxHQUFrQjs7OztRQUlqQyxPQUFNLE9BQU87UUFDYixJQUFJLFFBQVEsSUFBSSxtQkFDWCxLQUFLLElBQUksS0FBSyxPQUFPLE9BQU8sSUFBSSxHQUFHLFlBQVksS0FBSyxZQUFZLFFBQVEsRUFBRSxLQUFLLElBQy9FLEtBQUssSUFBSSxLQUFLLFFBQVEsT0FBTyxJQUFJLElBQUksRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLLElBQ3ZELEtBQUssSUFBSSxLQUFLLE9BQU8sT0FBTyxJQUFJLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxFQUFFLEtBQUssTUFDekQsS0FBSyxJQUFJLEtBQUssT0FBTyxPQUFPLElBQUksSUFBSSxFQUFFLEVBQUUsR0FBRyxLQUFLLE9BQU8sUUFBUSxFQUFFLEtBQUs7UUFFM0UsU0FBUztRQUN1QixRQUFoQyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFXLElBQUksSUFBSSxJQUFJO1FBQ2YsUUFBaEMsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVyxVQUFVLFVBQVUsV0FBVyxFQUFFLEVBQUU7UUFDdEMsUUFBaEMsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVyxVQUFVLFVBQVUsVUFBVTtRQUNqQyxRQUFoQyxNQUFNLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFXLEVBQUUsRUFBRSxFQUFFOzs7O1FBSXpDLE9BQU0sT0FBTztRQUNiLFNBQVM7UUFDeUIsUUFBbEMsSUFBSSxRQUFRLElBQUksa0JBQW9CO1FBQ0YsUUFBbEMsSUFBSSxRQUFRLElBQUksa0JBQW9CO1FBQ0YsUUFBbEMsSUFBSSxRQUFRLElBQUksaUJBQW9CO1FBRXBDLElBQUksUUFBUSxJQUFJLG1CQUFtQixLQUFLLEdBQUcsS0FBSyxLQUFLLEtBQUssS0FBSyxPQUFPLE9BQU8sSUFBSSxLQUFLLEdBQUcsTUFBTSxLQUFLO1FBQ3BHLFNBQVM7UUFDcUIsUUFBOUIsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBUztRQUVqQyxzR0FBaUIsY0FBSzs7b0JBQU8sU0FBUyxJQUFJLEtBQUssT0FBTyxPQUFPLElBQUksS0FBSzs7UUFDdEUsSUFBSSxRQUFRLElBQUksaUJBQWlCO1FBQ2pDLFNBQVM7UUFDUyxRQUFsQixNQUFNLEtBQUssT0FBUztRQUNELFFBQW5CLE1BQU0sS0FBSyxHQUFHLEtBQU87UUFFckIsSUFBSSxRQUFRLElBQUk7UUFDaEIsTUFBTTtRQUNOLFNBQVM7UUFDRSxRQUFYLE1BQU07UUFDWSxRQUFsQixTQUFTLFNBQVc7UUFDcEIsU0FBUztRQUNTLFFBQWxCLE9BQU8sV0FBYTtRQUVwQixJQUFJLFFBQVEsSUFBSSxpQkFBaUI7UUFDakMsU0FBUztRQUNULFNBQVM7UUFDUyxRQUFsQixPQUFPLFdBQWE7Ozs7UUFJcEIsT0FBTSxPQUFPO1FBQ2IsUUFBUSxJQUFJLE1BQU07UUFDbEIsSUFBSSxNQUFNO1FBRVYsT0FBTyxhQUFZLE1BQU07UUFDTixRQUFuQixNQUFNLEtBQWU7UUFDRixRQUFuQixNQUFNLEtBQUssT0FBVTtRQUNyQixJQUFJLE1BQU07UUFFVixPQUFPLGFBQVksTUFBTSxZQUFZLGFBQWE7UUFDL0IsUUFBbkIsTUFBTSxLQUFlO1FBQ1MsUUFBOUIsTUFBTSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBUyxPQUFPO1FBRXhDLE9BQU8sYUFBWSxNQUFNLFlBQVksS0FBSyxJQUFJLGFBQWE7UUFDM0IsUUFBaEMsSUFBSSxNQUFNLFVBQVUsS0FBSyxPQUFTO1FBQ2QsUUFBcEIsTUFBTSxrQkFBUyxLQUFPOzs7O1FBSWEsUUFBbkMsTUFBTSxZQUFZLFFBQVEsUUFBVztRQUNrQixTQUF0RCxPQUFPLFFBQVEsUUFBUSxJQUFJLE1BQU0sWUFBWSxVQUFZLE9BQU8sT0FBTztRQUN6QixTQUE5QyxPQUFPLFFBQVEsSUFBSSxNQUFNLFlBQVksVUFBWSxPQUFPOzs7O1FBSXpEO1FBQ08sUUFBUCxRQUFVLEtBQUssS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNLE1BQU07UUFFakQsS0FBSyxTQUFTO1FBQ2QsSUFBSSxTQUFRLEtBQUssT0FBTyxLQUFLO1FBQ2xCLFFBQVgsb0JBQWE7UUFDRixRQUFYLE9BQU8sR0FBTTtRQUViLEtBQUssU0FBUztRQUNkLElBQUksU0FBUSxLQUFLLE9BQU8sS0FBSztRQUNsQixRQUFYLG9CQUFhO1FBQ0YsUUFBWCxPQUFPLEdBQU07Ozs7UUFJYjtRQUNRLFFBQVIsU0FBVyxNQUFNLE9BQU8sU0FBUyxPQUFPLFFBQVEsT0FBTyxPQUFPO1FBRTlELEtBQUssU0FBUztRQUNOLFFBQVIsU0FBVyxTQUFTLE9BQU8sUUFBUSxPQUFPLE9BQU87UUFDSyxRQUF0RCxNQUFNLE1BQU0sZUFBTTs7MEJBQU0sRUFBRSxJQUFJLE1BQVMsTUFBTTtXQUFXO1FBRXhELEtBQUssU0FBUztRQUNOLFFBQVIsU0FBVyxTQUFTLE9BQU87UUFFM0IsS0FBSyxTQUFTO1FBQ2QsS0FBSyxTQUFTO1FBQ0MsUUFBZixRQUFRLE9BQVM7UUFDQyxRQUFsQixNQUFNLEtBQUssT0FBUztRQUNHLFFBQXZCLE1BQU0sVUFBVSxPQUFTOzs7O1FBSXpCO1FBQ0EsS0FBSyxPQUFPLFlBQVk7UUFDYyxRQUF0QyxLQUFLLE9BQU8sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1lBQVUsS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNO1FBRXJFLE1BQU0sT0FBTyxNQUFNLEtBQUs7UUFDeEI7UUFDc0MsUUFBdEMsS0FBSyxPQUFPLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtZQUFVLEtBQUssS0FBSyxNQUFNLE1BQU0sTUFBTTs7OztRQUlyRTtRQUNBLEtBQUssT0FBTyxZQUFZO1FBQ3hCLEtBQUssT0FBTyxZQUFZO1FBQ2pCLFFBQVAsUUFBVSxNQUFNLE1BQU0sS0FBSyxNQUFNLE1BQU0sTUFBTSxNQUFNO1FBQ00sUUFBekQsTUFBTSxNQUFNLGVBQU07O21CQUFNLEVBQUUsSUFBSSxTQUFRLFVBQVUsRUFBRTtXQUFTO1FBRTNELEtBQUssT0FBTyxZQUFZO1FBQ2pCLFFBQVAsUUFBVSxNQUFNLE1BQU0sS0FBSyxNQUFNLE1BQU0sTUFBTSxLQUFLO1FBRWxELEtBQUssT0FBTyxZQUFZO1FBQ2pCLFFBQVAsUUFBVSxNQUFNLE1BQU0sS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLOzs7O1FBSS9DLE9BQU0sTUFBTSxPQUFPLE9BQU8sS0FBSyxXQUFXO1FBQzFDLFFBQVEsTUFBTTtRQUNkLE1BQVMsTUFBTSxFQUFFLE1BQU07UUFDdkIsU0FBUyxNQUFNLEVBQUUsTUFBTTtRQUN2QixTQUFTLE1BQU0sT0FBTztRQUV0QixNQUFNLE9BQU8sTUFBTSxLQUFLO1FBQ00sUUFBOUIsTUFBTSxFQUFFLE1BQU0sT0FBa0I7UUFDRixRQUE5QixNQUFNLEVBQUUsTUFBTSxPQUFNLElBQVk7UUFDRixRQUE5QixNQUFNLEVBQUUsTUFBTSxPQUFNLE9BQVk7UUFDRixRQUE5QixNQUFNLE9BQU8sV0FBVSxPQUFTO1FBQ0YsUUFBOUIsTUFBTSxPQUFPLE9BQU8sT0FBWTtRQUNGLFFBQTlCLE1BQU0sTUFBTSxPQUFvQjtRQUNJLFFBQXBDLE1BQU0sTUFBTSxjQUFLOzs7OzhCQUFNLEVBQUUsMkJBQU87WUFBTyxHQUFHLEdBQUcsS0FBSyxLQUFLO1FBQ3pCLFFBQTlCLE1BQU0sY0FBMkIsRUFBRTtRQUVuQyxNQUFNLE9BQU8sTUFBTSxLQUFLO1FBQ00sUUFBOUIsTUFBTSxFQUFFLE1BQU0sT0FBa0I7UUFDRixRQUE5QixNQUFNLEVBQUUsTUFBTSxPQUFNLElBQVk7UUFDRixRQUE5QixNQUFNLEVBQUUsTUFBTSxPQUFNLE9BQVk7UUFDRixRQUE5QixNQUFNLE9BQU8sT0FBTyxPQUFZO1FBQ0YsUUFBOUIsTUFBTSxNQUFNLE9BQW9CO1FBQ0YsUUFBOUIsTUFBTSxjQUEyQixFQUFFO1FBRW5DLE1BQU0sT0FBTyxNQUFNLEtBQUs7UUFDTSxRQUE5QixNQUFNLEVBQUUsTUFBTSxPQUFrQjs7OztRQUloQyxPQUFNLE9BQU8sT0FBTyxLQUFLO1FBQ3pCLEtBQUssTUFBTSxNQUFNLE9BQUs7UUFDdEIsUUFBUSxNQUFNO1FBQ2QsTUFBTSxTQUFTLEVBQUUsR0FBRztRQUNwQixNQUFNLGFBQWEsRUFBRSxLQUFJLE9BQU87UUFDaEMsTUFBTSxPQUFPLE1BQU0sS0FBSztRQUNOLFFBQWxCLE1BQU0sRUFBRSxNQUFhLEVBQUU7UUFDSixRQUFuQixNQUFNLGNBQWdCLEVBQUU7UUFDeEIsTUFBTSxPQUFPLE1BQU0sS0FBSztRQUNOLFFBQWxCLE1BQU0sRUFBRSxNQUFhLEVBQUU7UUFDSixRQUFuQixNQUFNLGNBQWdCLEVBQUU7Ozs7UUFJeEIsT0FBTSxNQUFNLE9BQU8sTUFBTSxRQUFRLEtBQUs7UUFDdEMsSUFBSSxNQUFNLE1BQU07UUFDVyxRQUEzQixJQUFJLE9BQU8sU0FBUyxFQUFFLEdBQU87UUFDRixRQUEzQixJQUFJLE9BQU8sU0FBUyxFQUFFLEdBQU87UUFDRixRQUEzQixJQUFJLE9BQU8sU0FBUyxFQUFFLEdBQU87UUFDN0IsS0FBSyxNQUFNLE1BQU0sSUFBSTtRQUNNLFFBQTNCLElBQUksU0FBRyxHQUFJLEtBQUcsR0FBZSxJQUFJLE9BQU8sS0FBRyxLQUFLO1FBQ25CLFFBQTdCLElBQUksT0FBTyxTQUFTLEtBQUcsRUFBRSxHQUFNO1FBQ0osUUFBM0IsSUFBSSxPQUFPLFNBQVMsRUFBRSxJQUFFLEdBQUs7UUFDRixRQUEzQixJQUFJLElBQUUsR0FBRyxPQUFvQjtRQUNGLFFBQTNCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBUyxNQUFNLFFBQVEsS0FBSztRQUNyQixRQUEzQixJQUFJLE9BQU8sT0FBTyxFQUFFLElBQUUsR0FBTyxNQUFNLFFBQVEsTUFBTTtRQUN0QixRQUEzQixJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQVMsTUFBTSxTQUFTO1FBQ2pCLFFBQTNCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBUyxNQUFNLFNBQVM7UUFDakIsUUFBM0IsSUFBSSxPQUFPLE9BQU8sR0FBRyxHQUFRLE1BQU0sU0FBUztRQUNPLFFBQW5ELElBQUksT0FBTyxPQUFPLElBQUksRUFBRSxTQUFPLEVBQUUsU0FBUyxNQUFNLEdBQUssTUFBTSxTQUFTO1FBRXBFLE9BQU0sT0FBTyxLQUFLLEtBQUs7UUFDTSxRQUE3QixJQUFJLFNBQVMsTUFBTSxHQUFHLE9BQVM7Ozs7UUFJL0IsT0FBTSxNQUFNLFNBQVMsYUFBYSxLQUFLLHFCQUFxQixRQUFRLEtBQUs7UUFDekUsa0JBQVEsR0FBRSxNQUFJOzs7O1lBQ1YsUUFBUSxNQUFNLE1BQU0sSUFBRSxJQUFJO1lBQzFCLE1BQU0sTUFBTSxTQUFRLEtBQUssUUFBUSxPQUFPLE9BQU8sS0FBSztZQUNwRCxNQUFNLFNBQVEsS0FBSyxVQUFVLE9BQU8sT0FBTyxLQUFLO21CQUNoRDs7UUFDSixJQUFJLE1BQU0sTUFBTTtRQUNlLFFBQS9CLElBQUksSUFBRSxHQUFHLFNBQVMsUUFBZTtRQUVqQyxNQUFNO1FBQ04sTUFBTSxJQUFFO1FBQ1I7UUFDMEIsUUFBMUIsSUFBSSxJQUFFLEdBQUcsU0FBUyxRQUFVO1FBRWpCLFFBQVgsTUFBTSxJQUFFLElBQUssT0FBTztRQUNwQjtRQUMwQixRQUExQixJQUFJLElBQUUsR0FBRyxPQUFtQjtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLE9BQW1CO1FBQ0YsUUFBMUIsSUFBSSxJQUFFLEdBQUcsT0FBbUI7UUFDRixRQUExQixJQUFJLElBQUUsR0FBRyxPQUFtQjtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLFNBQVMsUUFBVTtRQUNGLFFBQTFCLElBQUksSUFBRSxHQUFHLFFBQVEsT0FBVyxNQUFNLE1BQU0sSUFBSTtRQUNFLFFBQTlDLElBQUksT0FBTyxTQUFTLE1BQU0sTUFBTSxJQUFFLE9BQU8sSUFBRSxHQUFLO1FBRWhELE1BQU0sSUFBRTtRQUNSLE1BQU0sSUFBRTtRQUNSO1FBQzBCLFFBQTFCLElBQUksSUFBRSxHQUFHLFNBQVMsUUFBVTtRQUVqQixRQUFYLE1BQU0sSUFBRSxJQUFLLE9BQU87UUFDcEI7UUFDMEIsUUFBMUIsSUFBSSxJQUFFLEdBQUcsU0FBUyxRQUFVO1FBQ1csUUFBdkMsTUFBTSxVQUFVLGNBQUs7O21CQUFNLEVBQUU7WUFBYSxVQUFVLFVBQVU7Ozs7UUFJOUQsT0FBTSxPQUFPLGFBQWEsS0FBSztRQUMvQixJQUFJLE1BQU0sS0FBSztRQUNmLEVBQUUsS0FBSyxXQUFXO1FBQ1QsUUFBVCxFQUFFLE9BQVMsU0FBUyxZQUFZLFNBQVM7UUFDekMsRUFBRSxLQUFLLFdBQVc7UUFDVCxRQUFULEVBQUUsT0FBUzs7OztRQUtYO1FBQ0EsT0FBTyxNQUFNLE1BQU07UUFDbkIsSUFBSSxPQUFNLEtBQUssSUFBSSxPQUFPLE9BQUs7UUFDL0IsSUFBSTtRQUNKLElBQUksTUFBTSxNQUFNO1FBQ2hCLE1BQU0sT0FBTyxNQUFNLEtBQUs7UUFDeEI7UUFDdUIsUUFBdkIsSUFBSSxJQUFFLEdBQUcsT0FBTyxPQUFTLE9BQUs7UUFDUCxRQUF2QixJQUFJLElBQUUsR0FBRyxPQUFPLE9BQVMsT0FBSztRQUNQLFFBQXZCLElBQUksSUFBRSxHQUFHLE9BQU8sT0FBUyxJQUFFO1FBQ0QsUUFBMUIsSUFBSSxJQUFFLEdBQUcsU0FBUyxRQUFVO1FBRTVCLE1BQU07UUFDTixJQUFJLFFBQU8scUdBQWdCLGNBQUs7O3VCQUFVO1dBQUssS0FBSztRQUNwRCxNQUFNLE9BQU8sTUFBTSxLQUFLO1FBQ0QsUUFBdkIsTUFBTSxVQUFVLE9BQVMsSUFBSSxPQUFPO1FBQ1gsUUFBekIsTUFBTSx1QkFBYyxLQUFPO1FBRTNCLE1BQU07UUFDTixPQUFPLEtBQUssWUFBVyxlQUFlO1FBQ3RDLElBQUksUUFBTyxvR0FBZSxjQUFLOzt1QkFBVTtXQUFLLEtBQUs7UUFDbkQsTUFBTSxPQUFPLE1BQU0sS0FBSztRQUNELFFBQXZCLE1BQU0sVUFBVSxPQUFTLElBQUksTUFBTTtRQUNWLFFBQXpCLE1BQU0sdUJBQWMsS0FBTztRQUUzQixNQUFNO1FBQ04sSUFBSSxRQUFPLEtBQUs7UUFDaEIsTUFBTSxPQUFPLE1BQU0sS0FBSztRQUNlLFFBQXZDLE1BQU0sVUFBVSxHQUFHLEtBQUssU0FBUyxNQUFROzs7O1FBSXpDO1FBQ0EsU0FBUyxNQUFNO1FBQ2YsT0FBVSxHQUFHO1FBQ2IsT0FBUyxNQUFNLE1BQU07UUFDSCxRQUFsQixPQUFPLE1BQU0sRUFBTyxNQUFNLE1BQU0sSUFBSSxNQUFNLE1BQU07UUFDOUIsUUFBbEIsT0FBTyxNQUFNLEVBQU8sTUFBTSxNQUFNO1FBQ2QsUUFBbEIsT0FBTyxNQUFNLEtBQU87UUFDRixRQUFsQixPQUFPLE1BQU0sS0FBTztRQUVGLFFBQWxCLE9BQU8sV0FBYTtRQUNHLFFBQXZCLE9BQU8sV0FBVyxLQUFPO1FBRXpCLEtBQUssT0FBSztRQUNlLFFBQXpCLE1BQU0sTUFBTSxZQUFlLE9BQUs7UUFDUCxRQUF6QixPQUFPLFdBQW9CO1FBQ0YsUUFBekIsTUFBTSxNQUFNLGFBQWUsT0FBSztRQUNULFFBQXZCLE9BQU8sV0FBVyxjQUFXLE9BQUssUUFBTSxPQUFLLEtBQUc7UUFDekIsUUFBdkIsT0FBTyxXQUFXLEtBQU8sT0FBSyxLQUFLLE9BQU8sV0FBVztRQUVyRCxNQUFNLE1BQU0sYUFBYTtRQUNBLFFBQXpCLE1BQU0sTUFBTSxhQUFlO1FBQ0osUUFBdkIsT0FBTyxXQUFXLEtBQU87UUFDekIsTUFBTSxNQUFNLGFBQWE7UUFDQSxRQUF6QixNQUFNLE1BQU0sYUFBZTtRQUMzQixNQUFNLE1BQU0sYUFBYTtRQUNBLFFBQXpCLE1BQU0sTUFBTSxhQUFlLE9BQUs7UUFDaEMsTUFBTSxNQUFNLGFBQWE7UUFDQSxRQUF6QixNQUFNLE1BQU0sYUFBZTtRQUUzQixJQUFJLEVBQUUsU0FBUztRQUNmLE9BQU8sUUFBUTtRQUNmLE9BQU8sU0FBUSxLQUFLLFFBQVEsT0FBTyxPQUFPLE1BQU0sT0FBTyxNQUFNLEVBQUUsT0FBTyxNQUFNLEdBQUcsT0FBTyxPQUFPLE1BQU0sSUFBRSxHQUFHLE9BQU8sTUFBTSxJQUFFLEtBQUc7UUFDNUcsUUFBZCxPQUFPLE9BQVM7UUFDUyxRQUF6QixNQUFNLE1BQU0sYUFBZTtRQUMzQixPQUFPLFNBQVEsS0FBSyxPQUFPLE9BQU8sT0FBTyxNQUFNLE9BQU8sTUFBTSxFQUFFLE9BQU8sTUFBTSxJQUFFLE9BQUssR0FBRyxPQUFPLE9BQU8sTUFBTSxJQUFFLElBQUksT0FBTyxNQUFNLElBQUUsUUFBTSxLQUFHO1FBQzlHLFFBQXpCLE1BQU0sTUFBTSxhQUFlLE9BQUs7UUFDaEMsT0FBTyxTQUFRLEtBQUssVUFBVSxPQUFPLE9BQU8sTUFBTSxPQUFPLE1BQU0sRUFBRSxPQUFPLE1BQU0sSUFBRSxPQUFLO1FBQ3ZFLFFBQWQsT0FBTyxPQUFTO1FBRWhCO1FBQ0EsTUFBTTtRQUNZLFFBQWxCLE9BQU8sV0FBYTs7OztRQUlwQiwwQ0FBbUIsSUFBSyxPQUFJLHNCQUFwQix1Q0FBd0IsS0FBSztRQUNyQyxPQUFNLE9BQU8sV0FBVyxLQUFLLE9BQU87UUFDcEMsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQzlCLE1BQU0sS0FBSztRQUNYO1FBQzJCLFFBQTNCLE1BQU0sTUFBTSxFQUFFLE1BQU0sT0FBUztRQUM3QixPQUFPLE1BQU0sTUFBTSxTQUFTO1FBQ2pCLFNBQVYsT0FBTyxHQUFLO1FBQzJDLFNBQXZELG1CQUFjLFNBQU8sS0FBSyxVQUFVLE1BQU0sTUFBTSxPQUFTO1FBQ2xDLFFBQXhCLE1BQU0sTUFBTSxZQUFjLElBQUk7UUFFOUIsTUFBTSxNQUFNO1FBQ1ksUUFBeEIsTUFBTSxNQUFNLFNBQVMsR0FBSztRQUMxQixJQUFJO1FBQ29CLFFBQXhCLE1BQU0sTUFBTSxTQUFTLEdBQUs7UUFDMUIsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQzlCLE1BQU0sT0FBTyxNQUFNLEtBQUs7UUFDeEIsTUFBTSxPQUFPLE1BQU0sS0FBSztRQUNBLFFBQXhCLE1BQU0sTUFBTSxTQUFTLEdBQUs7UUFFMUIsTUFBTSxNQUFNO1FBQ1ksUUFBeEIsTUFBTSxNQUFNLFNBQVMsR0FBSztRQUMxQixJQUFJO1FBQ29CLFFBQXhCLE1BQU0sTUFBTSxTQUFTLEdBQUs7Ozs7UUFJMUIsT0FBTSxRQUFRO1FBQ2QsSUFBSyxNQUFNLE1BQU07UUFDakIsSUFBSyxNQUFNLE1BQU0sSUFBSTtRQUNyQixlQUFNLElBQUc7O21CQUFPLElBQUksT0FBTyxPQUFPLEdBQUc7O1FBQ3JDLGtCQUFROzttQkFBUSxPQUFPLFdBQVc7O1FBRWxDLE1BQU0sUUFBUSxNQUFNLEtBQUs7UUFDekIsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQzlCLE1BQU07UUFDTjtRQUM4QixRQUE5QixJQUFJLEdBQUcsU0FBUyxjQUFnQjtRQUNoQixRQUFoQixJQUFJLElBQUUsR0FBRyxPQUFTO1FBQ04sUUFBWixHQUFHLEVBQUksSUFBRSxHQUFLLE1BQU07UUFDUixRQUFaLEdBQUcsSUFBRSxFQUFFLElBQUUsR0FBSyxNQUFNO1FBQ0osUUFBaEIsSUFBSSxJQUFFLEdBQUcsT0FBUztRQUNGLFFBQWhCLElBQUksSUFBRSxHQUFHLE9BQVM7UUFDUixRQUFWLEdBQUcsRUFBRSxJQUFFLEdBQUssTUFBTTtRQUNLLFFBQXZCLEdBQUcsRUFBRSxJQUFFLE9BQU0sR0FBRyxFQUFFLElBQUUsR0FBSztRQUV6QixNQUFNO1FBQ04sSUFBSSxTQUFRLEtBQUs7UUFDakIsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQzlCLE1BQU07UUFDTjtRQUNVLFFBQVYsR0FBRyxFQUFFLElBQUUsR0FBSyxNQUFNLFFBQVEsS0FBSztRQUNGLFNBQTdCLE1BQU0sS0FBSyxHQUFHLEtBQUssa0JBQVk7UUFDL0IsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQ1AsUUFBdkIsTUFBTSxVQUFVLE9BQVM7UUFDRyxRQUE1QixNQUFNLEtBQUssR0FBRyxLQUFLLFNBQVc7UUFFOUIsTUFBTTtRQUNOO1FBQ0EsTUFBTSxLQUFLLEdBQUcsS0FBSyxXQUFXO1FBQzlCLE1BQU07UUFDTixTQUFTLE1BQU0sS0FBSyxHQUFHLEtBQUs7UUFDNUIsTUFBTTtRQUNnQyxRQUF0QyxNQUFNLEtBQUssR0FBRyxLQUFLLGFBQVksT0FBUzs7OztRQUl4QyxPQUFNLE9BQU8sT0FBTyxLQUFLO1FBQ3pCLE9BQU8sTUFBTSxNQUFNO1FBQ25CLEtBQUs7UUFDTCxJQUFJLE1BQU0sTUFBTTtRQUNoQixNQUFNLEtBQUssR0FBRyxLQUFLLFdBQVc7UUFDOUIsTUFBTSxLQUFLO1FBQ1ksUUFBdkIsTUFBTSxVQUFVLE9BQVMsSUFBSSxJQUFJO1FBRWpDO1FBQ3FDLFFBQXJDLElBQUksSUFBRSxPQUFLLEdBQUcsYUFBYSxPQUFLLEtBQU87UUFFdkMsTUFBTSxLQUFLO1FBQ1g7UUFDdUIsUUFBdkIsSUFBSSxHQUFHLFNBQVMsT0FBUztRQUNGLFFBQXZCLElBQUksSUFBRSxHQUFHLE9BQWdCOzs7O1FBSXpCO1FBQ0EsT0FBTyxNQUFNLE1BQU07UUFDbkIsS0FBSyxPQUFLO1FBQ1YsTUFBTSxLQUFLO1FBQ1gsTUFBTSxNQUFNLE1BQU07UUFFbEIsSUFBSSxNQUFNLEtBQUssT0FBSyxJQUFFO1FBQ3RCLEVBQUUsT0FBTztRQUNULE1BQU0sT0FBTztRQUNiLFNBQVMsTUFBTSxNQUFNLGVBQWUsTUFBTSxNQUFNO1FBQ3pDLFFBQVAsT0FBUyxNQUFNLE1BQU0sZUFBZSxNQUFNLEtBQUcsSUFBRTtRQUN0QixRQUF6QixNQUFNLE1BQU0sYUFBZSxNQUFNO1FBRWpDLE1BQU0sT0FBTztRQUNiLElBQUksTUFBTSxLQUFLLE9BQUssSUFBRTtRQUN0QixFQUFFLDhDQUFRLE9BQUksT0FBSywrQ0FBRyxjQUFLOzt1QkFBVTtXQUFLLEtBQUs7UUFDL0MsTUFBTSxPQUFPO1FBQ1ksUUFBekIsTUFBTSxNQUFNLGFBQWUsTUFBTSxNQUFNLGVBQWUsTUFBTTtRQUU1RCxNQUFNLE9BQU87UUFDYixNQUFNLE1BQU0sU0FBUyxFQUFFLEdBQUc7UUFDMUIsSUFBSSxNQUFNLEtBQUs7UUFDZixFQUFFLE9BQU87UUFDVCxNQUFNLE9BQU87UUFDWSxRQUF6QixNQUFNLE1BQU0sYUFBZTtRQUUzQixJQUFJLE1BQU0sS0FBSztRQUNmLEVBQUUsT0FBTztRQUNULElBQUksTUFBTTtRQUNWLE1BQU0sTUFBTSxTQUFTLEVBQUUsSUFBRSxHQUFHO1FBQzVCLE1BQU0sT0FBTztRQUNZLFFBQXpCLE1BQU0sTUFBTSxhQUFlLE1BQU0sTUFBTSxlQUFlOzs7O1FBSXREO1FBQ0EsT0FBTyxNQUFNLE1BQU07UUFDbkIsS0FBSyxPQUFLO1FBQ1Y7UUFDQSxJQUFJLE1BQU0sTUFBTTtRQUNxQixRQUFyQyxJQUFJLElBQUUsT0FBSyxHQUFHLGFBQWEsT0FBSyxLQUFPO1FBQ0gsUUFBcEMsSUFBSSxHQUFHLFNBQVMsTUFBc0I7UUFFdEMsTUFBTTtRQUNOO1FBQ3FDLFFBQXJDLElBQUksSUFBRSxPQUFLLEdBQUcsYUFBYSxPQUFLLEtBQU87UUFDSCxRQUFwQyxJQUFJLEdBQUcsU0FBUyxNQUFzQjtRQUV0QyxNQUFNLEtBQUs7UUFDWDtRQUNzQixRQUF0QixJQUFJLEdBQUcsU0FBUyxNQUFRO1FBRXhCLE1BQU0sT0FBTztRQUNiO1FBQ3FDLFFBQXJDLElBQUksSUFBRSxPQUFLLEdBQUcsYUFBYSxPQUFLLEtBQU87UUFFUyxRQUFoRCxNQUFNLFNBQVEsS0FBSyxRQUFRLElBQUksS0FBSyxNQUFNLEVBQUUsS0FBTTtRQUNsRCxJQUFJO1FBQ0o7UUFDZ0MsUUFBaEMsSUFBSSxJQUFFLE9BQUssR0FBRyxTQUFTLFNBQVc7Ozs7OztZQU1sQztZQUNBOzs7RUFJTTs7RUFFQTs7WUFHYSxRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPO1lBQ3JCLE1BQU0sTUFBTSxTQUFTLEVBQUUsR0FBRztZQUMxQjtZQUNBLElBQUssTUFBTSxNQUFNO1lBQ2pCLEtBQUssTUFBTSxNQUFNLElBQUk7WUFDRCx3QkFBYixJQUFJLFVBQVksT0FBTyxpQkFBaUIsU0FBUyxHQUFHLFFBQVEsR0FBRztZQUNyQyxRQUFqQyxLQUFLLElBQUksTUFBTSxNQUFNLEVBQUUsTUFBTSxJQUFNLElBQUksT0FBTyxVQUFVO1lBQzFCLFFBQTlCLE1BQU0sTUFBTSxPQUFPLFFBQVEsR0FBSztZQUNGLFFBQTlCLE1BQU0sTUFBTSxPQUFPLFFBQVEsR0FBSztZQUVoQyxrQkFBTyxNQUFNLE1BQU0saUNBQWEsTUFBTSxNQUFNO1lBQ0gsUUFBekMsSUFBSSxPQUFPLE9BQU8sR0FBRyxJQUFFLEdBQW9CO1lBQ0YsUUFBekMsSUFBSSxPQUFPLE9BQU8sTUFBTSxNQUFNLElBQUUsRUFBRSxJQUFFLEdBQU8sTUFBTSxTQUFTO1lBQ2pCLFFBQXpDLElBQUksT0FBTyxPQUFPLEtBQUcsRUFBRSxJQUFFLEdBQWtCO1lBQ0YsUUFBekMsSUFBSSxPQUFPLE9BQU8sS0FBRyxFQUFFLElBQUUsR0FBa0IsTUFBTSxTQUFTO1lBQ2pCLFFBQXpDLElBQUksT0FBTyxPQUFPLEtBQUcsRUFBRSxJQUFFLEdBQWtCO1lBRTNDLE1BQU0sTUFBTSxhQUFhLEVBQUU7WUFDM0I7WUFDVyxRQUFYLFFBQVEsR0FBSzs7OztZQUliLE9BQU0sT0FBTyxTQUFTLEtBQUs7WUFDM0IsTUFBTSxPQUFPLE1BQU0sS0FBSztZQUN4QjtZQUNBLElBQUssTUFBTSxNQUFNO1lBQ2pCLEtBQUssTUFBTSxNQUFNLElBQUk7WUFDUyxRQUE5QixRQUFRLEdBQXdCO1lBQ0YsUUFBOUIsSUFBSSxPQUFPLE9BQU8sR0FBRyxJQUFFLEdBQVMsTUFBTSxRQUFRLEtBQUs7WUFDckIsUUFBOUIsSUFBSSxPQUFPLE9BQU8sS0FBRyxFQUFFLElBQUUsR0FBTyxNQUFNLFFBQVEsS0FBSztZQUNFLFFBQXJELElBQUksT0FBTyxPQUFPLEtBQUcsRUFBRSxJQUFFLE9BQU0sTUFBTSxRQUFRLEtBQUssR0FBSzs7OztZQUl2RCxPQUFNLE9BQU8sU0FBUyxLQUFLO1lBQzNCLE1BQU0sT0FBTyxNQUFNLEtBQUs7WUFDeEI7WUFDK0IsU0FBL0IsTUFBTSxNQUFNLE1BQU0sU0FBUyxZQUFNO1lBQ3RCLFFBQVgsUUFBUSxHQUFLO1lBQ0YsUUFBWCxRQUFRLEdBQUs7Ozs7WUFJYjtZQUNBLE9BQU8sUUFBUTtZQUNmLE9BQU87WUFDUDtZQUNXLFFBQVgsUUFBUSxHQUFLOzs7Ozs7O1lBTWI7WUFDQTs7dUJBQVcsTUFBTSxLQUFLLGNBQUs7OzJCQUFNLEVBQUU7OztZQUNuQyxJQUFJLE1BQUssS0FBSztZQUNkLElBQUksTUFBSyxLQUFLO1lBQ2QsSUFBSSxVQUFTLEtBQUssUUFBUSxLQUFLLFVBQVUsS0FBSztZQUN0QyxRQUFSLFNBQVcsT0FBTyxRQUFRO1lBRTFCLElBQUksUUFBTyxLQUFLO1lBQ2hCLElBQUksVUFBUyxLQUFLLFFBQVEsS0FBSyxVQUFVLEtBQUs7WUFDdEMsUUFBUixTQUFXLE9BQU8sUUFBUSxTQUFTLE9BQU87WUFFMUMsTUFBTTtZQUNOLElBQUksVUFBUyxLQUFLLFFBQVEsS0FBSyxVQUFVLEtBQUs7WUFDdEMsUUFBUixTQUFXO1lBQ2tCLFFBQTdCLE1BQU0sS0FBSyxHQUFHLEtBQWlCO1lBQ0YsUUFBN0IsTUFBTSxLQUFLLEdBQUcsS0FBSyxTQUFZO1lBQ0YsUUFBN0IsTUFBTSxLQUFLLEdBQUcsS0FBaUI7Ozs7WUFJL0IsT0FBTSxPQUFPLFVBQVUsS0FBSyxRQUFRLEtBQUssVUFBVSxLQUFLO1lBQ3hELE1BQU0sT0FBTyxNQUFNLEtBQUs7WUFDeEIsTUFBTSxJQUFJLE9BQU87WUFDakIsUUFBUSxNQUFNLE1BQU0sRUFBRSxNQUFNLGNBQUs7O3VCQUFNLEtBQUssSUFBSTs7WUFDdkMsUUFBVCxNQUFNLEdBQUssTUFBTSxXQUFXLFlBQVk7WUFDL0IsUUFBVCxNQUFNLEdBQUssTUFBTTtZQUNGLFFBQWYsTUFBTSxNQUFNLElBQU0sVUFBVSxNQUFNLFFBQVEsY0FBYztZQUNuQixRQUFyQyxNQUFNLE1BQU0sY0FBSzs7d0JBQU0sRUFBRSxlQUFGLEVBQUUsS0FBTTtnQkFBUyxVQUFVLE9BQU8sUUFBUSxNQUFNLE1BQU0sTUFBTTtZQUVwRSxRQUFmLE1BQU0sTUFBTSxHQUFLO1lBQ0YsUUFBZixNQUFNLE1BQU0sR0FBSyxNQUFNLEtBQUs7WUFDYixRQUFmLE1BQU0sTUFBTSxHQUFLLE1BQU0sS0FBSztZQUNiLFFBQWYsTUFBTSxNQUFNLEdBQUs7WUFDRixRQUFmLE1BQU0sTUFBTSxHQUFLLE1BQU0sS0FBSztZQUNiLFFBQWYsTUFBTSxNQUFNLEdBQUssTUFBTSxLQUFLO1lBQ1gsUUFBakIsTUFBTSxRQUFRO1lBQ0csUUFBakIsTUFBTSxRQUFRLEtBQU8sRUFBRSxPQUFPLE1BQU0sU0FBUyxLQUFLLFNBQU8sRUFBRSxTQUFPLEVBQUUsTUFBTSxLQUFLO1lBRS9FO1lBQ0EsSUFBSSxNQUFNLE1BQU07WUFDaEIsSUFBSSxNQUFNLE1BQU07WUFDa0IsUUFBbEMsSUFBSSxPQUFPLE9BQU8sSUFBRSxTQUFPLEVBQUUsSUFBRSxHQUFLLE1BQU0sS0FBSztZQUNiLFFBQWxDLElBQUksT0FBTyxPQUFPLElBQUUsU0FBTyxFQUFFLElBQUUsR0FBSyxNQUFNLEtBQUs7WUFDYixRQUFsQyxJQUFJLE9BQU8sT0FBTyxJQUFFLFNBQU8sRUFBRSxJQUFFLEdBQUssTUFBTSxLQUFLO1lBQ2IsUUFBbEMsSUFBSSxPQUFPLE9BQU8sSUFBRSxFQUFFLElBQUUsR0FBWSxNQUFNLFNBQVM7WUFDZixRQUFwQyxJQUFJLE9BQU8sU0FBUyxJQUFFLFNBQU8sRUFBRSxJQUFFLEdBQUs7WUFDSixRQUFsQyxJQUFJLElBQUUsR0FBRyxTQUFTLFVBQWtCO1lBQ0YsUUFBbEMsTUFBTSxNQUFNLEdBQUcsVUFBcUI7WUFDRixRQUFsQyxNQUFNLE1BQU0sR0FBRyxNQUFNLEVBQWUsSUFBRTtZQUV0QyxNQUFNLE9BQU8sTUFBTSxLQUFLO1lBQ3hCO1lBQ2tDLFFBQWxDLE1BQU0sTUFBTSxHQUFHLFVBQXFCOzs7O1lBSXBDLE9BQU0sT0FBTyxVQUFVLEtBQUssUUFBUSxLQUFLLFVBQVUsS0FBSyxRQUFRLE1BQU07WUFDdEUsTUFBTSxPQUFPLE1BQU0sS0FBSztZQUN4QixrQkFBUTs7Z0JBQ0osTUFBTSxNQUFNLGFBQWEsRUFBRTt1QkFDM0IsTUFBTSxNQUFNOztZQUNrQyxRQUFsRCxPQUFPOzs2QkFBeUIsRUFBRSxFQUFFOzs7b0JBQVY7b0JBQWUsTUFBTTs7aUJBQU8sWUFBWSxnQkFBZ0IsRUFBRSxJQUFJLFlBQVksZ0JBQWdCLEVBQUUsSUFBSSxZQUFZLGdCQUFnQixFQUFFO1lBRXhKLE1BQU07WUFDc0IsUUFBNUIsTUFBTSxLQUFLLEdBQUcsS0FBSyxTQUFXO1lBRTlCLE1BQU07WUFDTixJQUFJLFNBQVEsS0FBSyxRQUFRLEtBQUssWUFBWSxLQUFLO1lBQy9DLE1BQU0sT0FBTyxNQUFNLEtBQUs7WUFDTyxRQUEvQixPQUFPOzt1QkFBZSxNQUFNO2lCQUFPLFlBQVksV0FBVyxFQUFFOzs7O1lBSTVELE9BQU0sT0FBTyxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUssV0FBVyxPQUFPLEVBQUUsT0FBTyxFQUFFLEtBQUssT0FBTyxHQUFHO1lBQ3pGLFFBQU8sT0FBTyxLQUFLLFVBQVUsR0FBRyxVQUFVO1lBQ2QsUUFBNUIsTUFBTSxLQUFLLEdBQUcsSUFBSSxVQUFZO1lBQ0YsUUFBNUIsTUFBTSxLQUFLLEdBQUcsSUFBSSxVQUFZO1lBQzlCLFFBQU8sT0FBTyxLQUFLLEtBQUssVUFBVSxLQUFLO1lBQ3BCLFFBQW5CLE1BQU0sS0FBSyxHQUFHLEtBQU87WUFDRixRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPO1lBQ3JCLE1BQU0sT0FBTyxNQUFNLEtBQUs7WUFDYSxRQUFyQyxNQUFNLE1BQU0sY0FBSzs7d0JBQU0sRUFBRSxlQUFGLEVBQUUsS0FBTTtnQkFBUyxVQUFVLE9BQU8sUUFBUSxNQUFNLE1BQU0sTUFBTTtZQUNuRixRQUFPLE9BQU8sS0FBSyxLQUFLLFlBQVksS0FBSztZQUNKLFFBQXJDLE1BQU0sTUFBTSxjQUFLOzt3QkFBTSxFQUFFLGVBQUYsRUFBRSxLQUFNO2dCQUFTLFVBQVUsT0FBTyxRQUFRO1lBQ2pFLFFBQU8sT0FBTyxPQUFPLEtBQUs7WUFDUixRQUFsQixNQUFNLEtBQUssT0FBUztZQUNwQixNQUFNLFFBQVEsTUFBTTtZQUNELFFBQW5CLE1BQU0sS0FBSyxHQUFHLEtBQU87WUFDTyxRQUE1QixNQUFNLEtBQUssR0FBRyxJQUFJLFVBQVk7Ozs7WUFJOUIsT0FBTSxPQUNELFNBQVMsS0FBSyxTQUFTLEtBQUssS0FBSyxXQUFXLE9BQU8sRUFBRSxPQUFPLEVBQUUsS0FBSyxhQUNuRSxRQUFTLEtBQUssU0FBUyxLQUFLLEtBQUssV0FBVyxPQUFPLEVBQUUsT0FBTyxFQUFFLEtBQUs7WUFFeEUsUUFBTyxNQUFNLEtBQUssS0FBSyxXQUFXLE9BQU87WUFDVCxRQUFoQyxNQUFNLEtBQUssY0FBSzs7dUJBQU0sRUFBRTtnQkFBVyxVQUFVLElBQUk7WUFDakQsUUFBTyxNQUFNLEtBQUssS0FBSyxlQUFlLE9BQU87WUFDeEIsUUFBckIsTUFBTSxLQUFLLEdBQUcsT0FBUztZQUN2QixNQUFNLFFBQVEsTUFBTTtZQUNDLFFBQXJCLE1BQU0sS0FBSyxHQUFHLE9BQVMsSUFBSTs7OztZQUkzQixPQUFNLE9BQU8sVUFBVSxLQUFLLFFBQVEsS0FBSyxVQUFVLEtBQUs7WUFDeEQsVUFBVSxNQUFNO1lBQ0EsUUFBaEIsUUFBUSxHQUFHLEtBQU87WUFDRixRQUFoQixRQUFRLEdBQUcsS0FBTztZQUNsQixNQUFNLFFBQVEsS0FBSyxNQUFNLEtBQUssVUFBVTtZQUNyQixRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPO1lBQ0YsUUFBbkIsTUFBTSxLQUFLLEdBQUcsS0FBTztZQUNGLFFBQW5CLE1BQU0sS0FBSyxHQUFHLEtBQU87WUFDckIsTUFBTSxVQUFVLEtBQUssSUFBSSxLQUFLLFFBQVEsS0FBSztZQUN4QixRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPOzs7OztRQUlyQixPQUFNLE1BQU0sSUFBSSxPQUFPLElBQUksRUFBRSxTQUFPLEtBQUssS0FBSztRQUM5QyxJQUFJLE1BQU0sTUFBTTtRQUNzQixRQUF0QyxJQUFJLE9BQU8sU0FBUyxJQUFJLEVBQUUsU0FBTyxFQUFFLEdBQUs7UUFDRixRQUF0QyxJQUFJLE9BQU8sU0FBUyxJQUFJLEVBQUUsU0FBTyxFQUFFLEdBQUs7UUFDRixRQUF0QyxJQUFJLE9BQU8sU0FBUyxJQUFJLEVBQUUsU0FBTyxFQUFFLEdBQUs7Ozs7OztZQU14QyxPQUFNLFFBQVEsSUFBSTtZQUNLLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ0EsUUFBekIsT0FBTyxNQUFNLEtBQUssU0FBVyxFQUFFO1lBQy9CLE9BQU8sTUFBTSxPQUFPO1lBQ3BCLElBQUk7WUFDcUIsUUFBekIsT0FBTyxNQUFNLEtBQUssU0FBVyxFQUFFLE9BQU8sTUFBTSxFQUFFLE1BQU0sU0FBTztZQUNuQyxRQUF4QixPQUFPLE1BQU0sT0FBTyxJQUFNO1lBQ1UsUUFBcEMsS0FBSyxTQUFTLE9BQU8sTUFBTSxTQUFXOzs7O1lBSXRDLE9BQU0sS0FBSztZQUNYLElBQUksT0FBTyxNQUFNO1lBQ2pCLElBQUksT0FBTyxNQUFNO1lBQ2pCLElBQUksSUFBSSxPQUFPLE1BQU0sT0FBTztZQUNMLFFBQXZCLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBSyxNQUFNLFNBQVM7WUFDakIsUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxHQUFLLE1BQU0sU0FBUztZQUN4QyxPQUFPO1lBQ1A7WUFDdUIsUUFBdkIsSUFBSSxPQUFPLE9BQU8sRUFBRSxHQUFLLE1BQU0sU0FBUztZQUNqQixRQUF2QixJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQUssTUFBTSxTQUFTO1lBQ2YsUUFBekIsSUFBSSxPQUFPLE9BQU8sSUFBRSxFQUFFLEdBQUssTUFBTSxTQUFTO1lBQ2pCLFFBQXpCLElBQUksT0FBTyxPQUFPLElBQUUsRUFBRSxHQUFLLE1BQU0sU0FBUztZQUNmLFFBQTNCLE1BQU0sU0FBUyxZQUFjLE1BQU0sUUFBUSxLQUFLO1lBQ2hELE9BQU87WUFDUDtZQUN1QixRQUF2QixJQUFJLE9BQU8sT0FBTyxFQUFFLEdBQUssTUFBTSxTQUFTO1lBQ2YsUUFBekIsSUFBSSxPQUFPLE9BQU8sSUFBRSxFQUFFLEdBQUssTUFBTSxTQUFTOzs7O1lBSTFDO1lBQ2UsUUFBZixPQUFPLE1BQU0sRUFBSSxNQUFNLE1BQU0sSUFBSTtZQUNFLFFBQW5DLE9BQU8sTUFBTSxJQUFJLE9BQU8sTUFBTSxLQUFPLFNBQVMsTUFBTSxJQUFJLFNBQVMsTUFBTSxPQUFPOzs7O1lBSTlFO1lBQ0EsT0FBUSxTQUFTO1lBQ2pCOzs4REFBWSxPQUFJLEtBQUssTUFBTSxrREFBTSxjQUFLOzsyQkFBTSxJQUFJLE9BQU8sU0FBUyxLQUFLLE1BQU0sSUFBRSxFQUFFLEtBQUssTUFBTTs7O1lBQzFFLFFBQWhCLEtBQUssTUFBTSxFQUFPLFNBQVMsTUFBTSxJQUFJO1lBQ3JCLFFBQWhCLEtBQUssTUFBTSxLQUFPLE9BQU8sTUFBTSxJQUFJLFNBQVMsTUFBTSxJQUFJO1lBQ3RDLFFBQWhCLEtBQUssTUFBTSxLQUFPLFNBQVM7WUFDWCxRQUFoQixLQUFLLE1BQU0sRUFBTyxPQUFPLE1BQU07WUFDZixRQUFoQixLQUFLLE1BQU0sS0FBTztZQUNsQixPQUFPLE1BQU0sV0FBVyxJQUFJLElBQUk7WUFDaEMsSUFBSTtZQUNZLFFBQWhCLEtBQUssTUFBTSxFQUFPLE9BQU8sTUFBTTtZQUVyQixRQUFWLEtBQUssS0FBTztZQUNaO1lBQ3dCLFFBQXhCLFFBQVEsS0FBSyxJQUFJLE9BQVM7WUFFMUIsUUFBTyxLQUFLO1lBQ0YsUUFBVixLQUFLLEtBQU87WUFDWjtZQUNtQyxRQUFuQyxRQUFRLEtBQUssSUFBSSxPQUFPLFNBQVMsRUFBSTtZQUNpQyxRQUF0RSxRQUFRLGdCQUFPOzt1QkFBTSxNQUFLLFFBQU8sVUFBVSxFQUFFLFdBQVcsTUFBYixFQUFFLFdBQVcsTUFBTTtlQUFVO1lBQ3BCLFFBQXBELElBQUksT0FBTyxTQUFTLFNBQVMsTUFBTSxFQUFFLEtBQUssTUFBTSxHQUFNO1lBQ0YsUUFBcEQsSUFBSSxPQUFPLFNBQVMsT0FBTyxNQUFNLElBQUUsRUFBRSxLQUFLLE1BQU0sR0FBTTtZQUNGLFFBQXBELElBQUksT0FBTyxPQUFPLEtBQUssTUFBTSxFQUFFLEtBQUssTUFBTSxHQUFZLE9BQU87WUFDVCxRQUFwRCxJQUFJLE9BQU8sT0FBTyxLQUFLLE1BQU0sRUFBRSxLQUFLLE1BQU0sR0FBWSxNQUFNLFNBQVM7WUFDMUMsUUFBM0IsTUFBTSxTQUFTLFlBQWMsTUFBTSxRQUFRLE9BQU87WUFDdkIsUUFBM0IsTUFBTSxTQUFTLFlBQWMsTUFBTSxRQUFRLE9BQU87WUFDdkIsUUFBM0IsTUFBTSxTQUFTLGFBQWUsS0FBSyxLQUFLO1lBQ3hDLFFBQVEsUUFBUSxLQUFLO1lBRXJCLElBQUksRUFBRTtZQUMwQixRQUFoQyxPQUFPOzt1QkFBWSxLQUFLOztZQUM4QyxRQUF0RSxJQUFJLEVBQUUsVUFBVSxpQkFBaUIsS0FBSyxNQUFNLElBQUUsS0FBSyxLQUFLLE1BQU0sSUFBRSxNQUFRO1lBQ3hFLEtBQUs7WUFDcUIsUUFBMUIsUUFBUSxLQUFLLFFBQU8sTUFBUTtZQUU1QixJQUFJLE9BQU8sSUFBSSxLQUFLLE1BQU0sRUFBRSxLQUFLLE1BQU0sRUFBRTtZQUN6QyxJQUFJLEVBQUU7WUFDTixLQUFLO1lBQ2lFLFFBQXRFLElBQUksRUFBRSxVQUFVLGlCQUFpQixLQUFLLE1BQU0sSUFBRSxLQUFLLEtBQUssTUFBTSxJQUFFLE1BQVE7WUFDekIsUUFBL0MsSUFBSSxPQUFPLFNBQVMsS0FBSyxNQUFNLEVBQUUsS0FBSyxNQUFNLEdBQUs7WUFFakQsU0FBUztZQUNULElBQUksRUFBRTtZQUNOLEtBQUs7WUFDVyxRQUFoQixJQUFJLEVBQUUsVUFBWTtZQUNsQixTQUFTO1lBQ1QsSUFBSTtZQUVKOzs7O2dCQUNJO2dCQUNBLFFBQVEsS0FBSyxhQUFZLEtBQUssS0FBSyxLQUFLLEVBQUUsRUFBRSxLQUFLLEtBQUssTUFBTSxLQUFLLFFBQVEsSUFBSSxJQUFJO2dCQUNqRixJQUFJLE1BQU0sb0JBQVc7OzJCQUFNLEVBQUUsT0FBTTs7dUJBQ25DLElBQUksT0FBTyxPQUFPLEtBQUssTUFBTSxJQUFFLEVBQUUsS0FBSyxNQUFNOztZQUNoRCxPQUFPLEtBQUssWUFBVyxxQkFBcUI7WUFDNUMsUUFBTyxPQUFPLE9BQU8sS0FBSztZQUNkLFFBQVosS0FBSyxPQUFTO1lBQ0YsUUFBWixLQUFLLEtBQVM7WUFDTCxRQUFULFNBQVcsTUFBTSxTQUFTO1lBQzFCLE9BQU8sS0FBSztZQUNILFFBQVQsU0FBVyxNQUFNLFFBQVEsS0FBSztZQUM5QixRQUFPLE9BQU8sS0FBSyxLQUFLO1lBQ2YsUUFBVCxTQUFXLE1BQU0sU0FBUztZQUMxQixRQUFPLE9BQU8sT0FBTyxLQUFLO1lBQ2pCLFFBQVQsU0FBVyxNQUFNLFFBQVEsS0FBSztZQUU5QixRQUFPLEtBQUs7WUFDQSxRQUFaLEtBQUssS0FBUztZQUNGLFFBQVosS0FBSyxPQUFTO1lBQ2QsUUFBTyxPQUFPO1lBQ0YsUUFBWixLQUFLLEtBQVM7WUFDZCxRQUFPLE9BQU87WUFDRixRQUFaLEtBQUssS0FBUztZQUNGLFFBQVosS0FBSyxPQUFTO1lBQ2QsUUFBTyxLQUFLO1lBQ1o7WUFDd0IsUUFBeEIsUUFBUSxLQUFLLElBQUksT0FBUzs7OztZQUkxQixVQUFVLFNBQVMsUUFBUTtZQUMzQixPQUFRLElBQUksSUFBSTtZQUNoQixnQkFBUSxNQUFLLE1BQUssT0FBSzs7dUJBQU0sUUFBUSxXQUFXLE9BQU0sS0FBSyxLQUFLLEVBQUUsT0FBSyxHQUFHLEtBQUssS0FBSyxPQUFPOztZQUMzRixpQkFBUTs7dUJBQU0sT0FBTyxhQUFhOztZQUVlLFFBQWpELFFBQVEsVUFBVSxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSSxFQUFFLE9BQVMsS0FBSyxLQUFLLFFBQVEsR0FBRyxNQUFNLEtBQUssS0FBSyxRQUFRLEdBQUc7WUFDM0UsUUFBMUIsUUFBUSxXQUFXLEVBQUUsT0FBUyxLQUFLLElBQUksR0FBRztZQUVSLFFBQWxDLElBQUksUUFBUSxHQUFHLGNBQUs7O3VCQUFNLEVBQUU7Z0JBQVMsS0FBSyxRQUFRLEtBQUssUUFBUSxLQUFLLFFBQVEsSUFBSTtZQUM5QyxRQUFsQyxJQUFJLFFBQVEsR0FBRyxjQUFLOzt1QkFBTSxFQUFFO2dCQUFTLElBQUksSUFBSSxJQUFJLElBQUk7WUFDN0IsUUFBeEIsSUFBSSxRQUFRLEdBQUcsR0FBRyxLQUFRLEtBQUs7WUFDUCxRQUF4QixJQUFJLFFBQVEsSUFBSSxJQUFXLEtBQUssS0FBSyxRQUFRLEdBQUc7WUFDeEIsUUFBeEIsSUFBSSxRQUFRLElBQUksR0FBRyxLQUFPO1lBQ0YsUUFBeEIsSUFBSSxRQUFRLElBQWMsSUFBSSxRQUFRO1lBRUgsUUFBbkMsSUFBSSxTQUFTLEdBQUcsY0FBSzs7dUJBQU0sRUFBRTtnQkFBUyxLQUFLLFFBQVEsS0FBSyxRQUFRLEtBQUssUUFBUSxJQUFJO1lBQzlDLFFBQW5DLElBQUksU0FBUyxHQUFHLGNBQUs7O3VCQUFNLEVBQUU7Z0JBQVMsSUFBSSxJQUFJLElBQUksSUFBSTtZQUNyQyxRQUFqQixJQUFJLFNBQVMsSUFBTSxJQUFJLFNBQVM7WUFFVCxRQUF2QixJQUFJLFNBQVMsS0FBYyxLQUFLLEtBQUssUUFBUSxHQUFHLE1BQU0saUJBQWM7O3dCQUFPLEtBQUssSUFBSSxHQUFHOztZQUNoRSxRQUF2QixJQUFJLFNBQVMsR0FBRyxJQUFVLEtBQUssS0FBSyxRQUFRLEdBQUc7WUFDeEIsUUFBdkIsSUFBSSxTQUFTLEdBQUcsSUFBVSxLQUFLLEtBQUssUUFBUSxHQUFHO1lBQ3hCLFFBQXZCLElBQUksU0FBUyxJQUFJLElBQVMsS0FBSyxLQUFLLFFBQVEsR0FBRztZQUN4QixRQUF2QixJQUFJLFNBQVMsSUFBSSxJQUFTLEtBQUssSUFBSSxHQUFHO1lBQ2YsUUFBdkIsSUFBSSxTQUFTLElBQVksSUFBSSxTQUFTO1lBRWYsUUFBdkIsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFPO1lBQ0YsUUFBdkIsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFPO1lBQ0YsUUFBdkIsSUFBSSxRQUFRLElBQUksR0FBRyxHQUFNO1lBQ0QsUUFBeEIsSUFBSSxRQUFRLElBQUksR0FBRyxLQUFPO2lDQUVkLE9BQU8sS0FBSyxRQUFROzs7Z0JBQTVCOzZCQUNhLEVBQUUsRUFBRTs7O29CQUFiO2lDQUNhLEVBQUUsRUFBRTs7O3dCQUFiO3dCQUNBLFFBQVEsSUFBSSxLQUFLLEtBQUs7d0JBQ1QsUUFBYixNQUFNLE9BQVM7d0JBQ3dDLFFBQXZELE1BQU0sZ0JBQU87O21DQUFNLEVBQUUsS0FBSyxXQUFVLFlBQU0sRUFBRSxHQUFNOzJCQUFPOzs7Z0JBQ04sUUFBM0QsS0FBSyxVQUFVLElBQUksS0FBSyxRQUFPLEtBQUssVUFBVSxJQUFJLEtBQUssSUFBTTs7Ozs7WUFJakU7WUFDQSxPQUFPLE1BQU0sTUFBTTtZQUNuQixLQUFLLE9BQUs7WUFDVixNQUFNLEtBQUs7WUFDWDs7dUJBQVksTUFBTSxNQUFNLGVBQWUsTUFBTSxNQUFNOztZQUNuRCxNQUFTO1lBQ0wsUUFBSixJQUFNLE1BQU0sTUFBTTtZQUVsQixPQUFPO1lBQ1AsT0FBTyxNQUFNLFdBQVcsSUFBSSxJQUFJO1lBQ2hDLElBQUk7WUFDYSxRQUFqQixNQUFNLE1BQU0sS0FBTyxPQUFLO1lBQ2YsUUFBVCxTQUFXO1lBRVgsT0FBTyxNQUFNLFdBQVc7WUFDeEIsSUFBSTtZQUNhLFFBQWpCLE1BQU0sTUFBTSxLQUFPO1lBQ1YsUUFBVCxTQUFXO1lBRVgsTUFBTSxLQUFLO1lBQ1gsTUFBTTtZQUNOLE9BQU8sTUFBTSxXQUFXLElBQUksSUFBSTtZQUNoQyxJQUFJO1lBQ0ssUUFBVCxTQUFXOzs7O1lBSVg7WUFDQSxLQUFLLE1BQU0sTUFBTSxPQUFLO1lBQ3RCLE9BQU87WUFDUCxPQUFPLE1BQU0sV0FBVyxJQUFJLElBQUk7WUFDaEMsSUFBSTtZQUNKLE1BQU0sTUFBTSxTQUFTLEVBQUUsR0FBRztZQUMxQixPQUFPLE1BQU0sV0FBVztZQUN4QixJQUFJO1lBQ3FCLFFBQXpCLE1BQU0sTUFBTSxhQUFlOzs7O1lBSTNCLE9BQU0sTUFBTTtZQUNNLFFBQWxCLE9BQU8sV0FBYTtZQUNGLFFBQWxCLE9BQU8sV0FBYTtZQUNwQixPQUFPLE9BQU8sTUFBTTtZQUVwQixNQUFNO1lBQ04sTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNGLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBRXpCO1lBQ0EsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixPQUFPO1lBQ1AsTUFBTTtZQUNpQixRQUF2QixPQUFPLE1BQU0sVUFBWTs7OztZQUl6QixPQUFNLE1BQU07WUFDWixNQUFNO1lBQ04sTUFBTTtZQUNOO1lBQ0EsSUFBSTtZQUNzQixRQUExQixPQUFPLE1BQU0sY0FBZ0IsRUFBRTtZQUNvQixRQUFuRCxPQUFPLE1BQU0sd0JBQXdCLEdBQUcsTUFBTSxFQUFFLElBQU0sRUFBRTtZQUNMLFFBQW5ELE9BQU8sV0FBVyxPQUFPLE1BQU0sZUFBdUIsRUFBRTtZQUNMLFFBQW5ELE9BQU8sTUFBTSxFQUFFLE1BQXVDLEVBQUU7WUFFeEQsTUFBTTtZQUNOLElBQUk7WUFDbUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDQyxRQUExQixPQUFPLE1BQU0sY0FBZ0IsRUFBRTtZQUNvQixRQUFuRCxPQUFPLFdBQVcsT0FBTyxNQUFNLGVBQXVCLEVBQUU7WUFDTCxRQUFuRCxPQUFPLE1BQU0sRUFBRSxNQUF1QyxFQUFFO1lBRXhEO1lBQ0E7WUFDQSxJQUFJO1lBQ3NCLFFBQTFCLE9BQU8sTUFBTSxjQUFnQixFQUFFO1lBQ29CLFFBQW5ELE9BQU8sV0FBVyxPQUFPLE1BQU0sZUFBdUIsVUFBTSxFQUFFLE9BQU8sTUFBTSxPQUFLOzs7O1lBSWhGLE9BQU0sT0FBTyxLQUFLLFFBQVEsUUFBUSxRQUFRLEtBQUssS0FBSztZQUNwRCxPQUFPLE9BQU87WUFDVCxRQUFMLEtBQU87WUFDVyxRQUFsQixTQUFTLFNBQVc7WUFFdUIsUUFBM0MsT0FBTzs7dUJBQWlCLE1BQU07O1lBQ0YsUUFBNUIsU0FBUyxVQUFxQjtZQUNGLFFBQTVCLFNBQVMsT0FBcUI7WUFDRixRQUE1QixPQUFPLE1BQU0sVUFBaUI7WUFDRixRQUE1QixPQUFPLFdBQXVCO1lBRTlCLE9BQU8sTUFBTSxXQUFXO1lBQ3hCLE9BQU87WUFDUCxNQUFNO1lBQ2lCLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ0YsUUFBdkIsT0FBTyxXQUFrQjtZQUN6QixPQUFPLE1BQU07WUFDVSxRQUF2QixPQUFPLE1BQU0sVUFBWTs7OztZQUl6QixPQUFNLE9BQU8sS0FBSyxRQUFRLFFBQVEsUUFBUSxJQUFJO1lBQ3JCLFFBQXpCLE9BQU8sV0FBVyxPQUFTO1lBQ0YsUUFBekIsT0FBTyxhQUFvQjtZQUNULFFBQWxCLFNBQVMsU0FBVztZQUVwQixPQUFPLE1BQU0sV0FBVyxRQUFRO1lBQ2hDLE9BQU8sTUFBTSxjQUFjLEVBQUU7WUFDN0IsTUFBTTtZQUV1QixRQUE3QixTQUFTLFVBQXNCO1lBQ0YsUUFBN0IsT0FBTyxXQUF3QjtZQUNGLFFBQTdCLE9BQU8sTUFBTSxVQUFrQjtZQUNGLFFBQTdCLE9BQU8sTUFBTSxjQUFtQixFQUFFO1lBQ0wsUUFBN0IsT0FBTyxNQUFNLFVBQWtCO1lBRS9CLE9BQU87WUFDUCxPQUFPLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1lBQ1YsUUFBekIsT0FBTyxXQUFXLE9BQVM7WUFDM0IsTUFBTTtZQUN1QixRQUE3QixPQUFPLE1BQU0sVUFBa0I7WUFDRixRQUE3QixPQUFPLE1BQU0sY0FBbUIsRUFBRTtZQUNMLFFBQTdCLE9BQU8sV0FBd0I7Ozs7WUFJL0IsT0FBTSxPQUFPLEtBQUssUUFBUSxRQUFRLFFBQVEsSUFBSTtZQUM5QyxPQUFPLE1BQU0sY0FBYyxFQUFFO1lBQzdCLE1BQU07WUFDaUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDRixRQUF2QixTQUFTLFNBQWdCO1lBQ0YsUUFBdkIsT0FBTyxXQUFrQjtZQUV6QixPQUFPLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1lBQ25DLE1BQU07WUFDaUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7Ozs7WUFJekIsT0FBTSxRQUFRLFFBQVEsUUFBUSxHQUFHLEdBQUcsUUFBUSxHQUFHLElBQUksTUFBTTtZQUNkLFFBQTNDLE9BQU87O3VCQUFpQixNQUFNO2lCQUFpQixjQUFjLGtCQUFrQixVQUFVO1lBQ2xFLFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ0YsUUFBdkIsTUFBTSxLQUFLLE9BQWM7WUFDRixRQUF2QixNQUFNLEtBQUssR0FBRyxLQUFXO1lBQ0YsUUFBdkIsTUFBTSxLQUFLLEdBQUcsS0FBVztZQUNGLFFBQXZCLFNBQVMsU0FBZ0I7WUFDRixRQUF2QixPQUFPLFdBQWtCO1lBQ0YsUUFBdkIsU0FBUyxRQUFRLEtBQVE7Ozs7WUFJekIsT0FBTSxRQUFRLFFBQVEsWUFBWSxNQUFNO1lBQ3hDLE1BQU07WUFDMkIsUUFBakMsU0FBUyxRQUFRLGdCQUFrQjtZQUNuQyxTQUFTLFFBQVEsUUFBUTtZQUNRLFFBQWpDLFNBQVMsUUFBUSxnQkFBa0I7WUFDbkMsU0FBUyxPQUFPLFFBQVE7WUFDeEIsTUFBTTtZQUMyQixRQUFqQyxTQUFTLFFBQVEsZ0JBQWtCOzs7O1lBSW5DLE9BQU0sTUFBTTs7dUJBQVk7Z0JBQU8sUUFBUSxpQkFBaUIsTUFBTTtZQUM5RCxNQUFNO1lBQ1ksUUFBbEIsTUFBTSxLQUFLLE9BQVM7WUFDQSxRQUFwQixNQUFNLEtBQUssR0FBRyxNQUFRO1lBQ0osUUFBbEIsU0FBUyxTQUFXO1lBQ3BCLEtBQUssS0FBSyxtQkFBbUIsaUJBQWdCLEtBQUssT0FBTyxLQUFLLEtBQUssSUFBSSxPQUFPLEVBQUUsT0FBTyxFQUFFLEtBQUs7WUFDNUUsUUFBbEIsTUFBTSxLQUFLLE9BQVM7WUFDQSxRQUFwQixNQUFNLEtBQUssR0FBRyxNQUFRO1lBQ0MsUUFBdkIsTUFBTSxLQUFLLEdBQUcsSUFBSSxLQUFPOzs7O1lBSXpCLE9BQU0sUUFBUTtZQUNnQixRQUE5QixNQUFNLEtBQUssY0FBSzs7dUJBQU0sRUFBRTtnQkFBUyxlQUFlLGFBQWEsU0FBUyxZQUFZLG1CQUFtQjtZQUNsRixRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPLEtBQUssTUFBTTtZQUNiLFFBQW5CLE1BQU0sS0FBSyxHQUFHLEtBQU87WUFDTyxRQUE1QixNQUFNLE9BQU8sTUFBTSxLQUFLLElBQU07WUFDRixRQUE1QixNQUFNLE9BQU8sTUFBTSxLQUFLLElBQU07WUFDWCxRQUFuQixNQUFNLEtBQUssR0FBRyxLQUFPO1lBRXJCLE1BQU0sUUFBUSxNQUFNO1lBQ1EsUUFBNUIsTUFBTSxPQUFPLE1BQU0sS0FBSyxJQUFNO1lBQ1AsUUFBdkIsTUFBTSxLQUFLLEdBQUcsSUFBSSxLQUFPO1lBRXpCLE1BQU0sS0FBSyxHQUFHLElBQUksT0FBTztZQUNHLFFBQTVCLE1BQU0sT0FBTyxNQUFNLEtBQUssSUFBTTtZQUM5QixJQUFJLFNBQVEsS0FBSztZQUNZLFFBQTdCLE1BQU0sT0FBTyxNQUFNLG1CQUFZO1lBQy9CLE1BQU0sVUFBVSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksU0FBUyxLQUFLLElBQUksS0FBSyxPQUFPLEtBQUssS0FBSztZQUNwRCxRQUE3QixNQUFNLEtBQUssY0FBSzs7dUJBQU0sRUFBRTtnQkFBUSxVQUFVOzs7O1lBSTFDO1lBQ0EsSUFBSTtZQUNKLE9BQU87WUFDTyxRQUFkLElBQUksVUFBWTtZQUVoQixPQUFPO1lBQ1UsUUFBakIsSUFBSSxVQUFlO1lBQ0YsUUFBakIsSUFBSSxjQUFnQjtZQUVwQixNQUFNO1lBQ1csUUFBakIsSUFBSSxVQUFlO1lBQ0QsUUFBbEIsT0FBTyxXQUFhO1lBQ0YsUUFBbEIsT0FBTyxXQUFhO1lBQ0gsUUFBakIsSUFBSSxjQUFnQjtZQUVwQixPQUFPO1lBQ1AsTUFBTTtZQUNRLFFBQWQsSUFBSSxVQUFZO1lBRWhCLE9BQU87WUFDUCxPQUFPLE1BQU0sV0FBVztZQUN4QixPQUFPLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1lBQ25DLE1BQU07WUFDUSxRQUFkLElBQUksVUFBWTtZQUNVLFFBQTFCLE9BQU8sTUFBTSxFQUFFO1lBQ2YsTUFBTTtZQUNRLFFBQWQsSUFBSSxVQUFZOzs7O1lBSWhCO1lBQ0EsSUFBSTtZQUNKLEtBQUssS0FBSyxRQUFRO1lBQ2xCLEtBQUssS0FBSyxRQUFRO1lBQ0QsUUFBakIsSUFBSSxjQUFnQixTQUFTO1lBQzdCLE1BQU07WUFDUSxRQUFkLElBQUksVUFBWTtZQUVoQixJQUFJO1lBQ0osT0FBTztZQUNQLE9BQU87WUFDUCxJQUFJLGdCQUFnQixrQkFBa0IsWUFBWTtZQUNsRCxNQUFNO1lBQ1EsUUFBZCxJQUFJLFVBQVk7WUFFaEIsSUFBSTtZQUNKLE9BQU87WUFDTyxRQUFkLElBQUksVUFBWTtZQUNoQixJQUFJO1lBQ0osTUFBTTtZQUNRLFFBQWQsSUFBSSxVQUFZO1lBRWhCLE9BQU87aUJBQ0gsSUFBSyxPQUFJOztnQkFDVCxLQUFLLEtBQUssWUFBWTs7WUFDRixRQUF4QixJQUFJLGFBQWEsT0FBUztZQUNGLFFBQXhCLElBQUksMEJBQXNCO1lBQzFCLE9BQU87Ozs7WUFJUCxPQUFNLFFBQVEsUUFBUSxTQUFTLE1BQU07WUFDckM7O3VCQUFZLE9BQU8sY0FBYzs7WUFDakMsT0FBTztZQUVFLFFBQVQ7WUFDdUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDaEIsUUFBVDtZQUN1QixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNoQixRQUFULFdBQWEsY0FBYyxTQUFTLFVBQVU7WUFDdkIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDRixRQUF2QixNQUFNLGtCQUFTLEtBQVU7WUFDRixRQUF2QixPQUFPLFdBQWtCO21CQUVsQixTQUFTO1lBQ2hCLE9BQU8sTUFBTSxXQUFXLElBQUksR0FBRztZQUMvQixPQUFPO1lBQ0UsUUFBVDtZQUN1QixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixPQUFPLE1BQU0sV0FBVyxJQUFJLEdBQUcsR0FBRztZQUNsQyxPQUFPLE1BQU0sYUFBYSxFQUFFO1lBQ25CLFFBQVQ7WUFFQSxPQUFPLE1BQU0sV0FBVyxJQUFJLEdBQUc7WUFDL0IsT0FBTyxNQUFNLGFBQWEsRUFBRTtZQUNuQixRQUFUO1lBQ0EsT0FBTyxNQUFNLGFBQWEsRUFBRSxJQUFJLEVBQUU7WUFDekIsUUFBVDtZQUVBLE9BQU8sTUFBTSxXQUFXLEdBQUcsR0FBRztZQUM5QixPQUFPO1lBQ0UsUUFBVDtZQUVBLE9BQU8sTUFBTSxXQUFXLElBQUksR0FBRztZQUMvQixPQUFPO1lBQ1AsT0FBTyxNQUFNLFdBQVc7WUFDeEIsT0FBTztZQUNFLFFBQVQ7WUFDdUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDekIsT0FBTyxNQUFNLFdBQVc7Ozs7WUFJeEIsT0FBTSxRQUFRLFFBQVEsY0FBYyxNQUFNO1lBQ0UsUUFBNUMsT0FBTzs7dUJBQWlCLE1BQU07aUJBQWtCLGNBQWMsY0FBYyxVQUFVO1lBQy9ELFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ0YsUUFBdkIsTUFBTSxrQkFBUyxLQUFVO1lBRXpCLE9BQU8sTUFBTSxXQUFXO1lBQ3hCLE9BQU8sTUFBTSxXQUFXLFFBQVE7WUFDaEMsT0FBTztZQUNxQyxRQUE1QyxPQUFPOzt1QkFBaUIsTUFBTTs7WUFDUCxRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUV6QixTQUFTO1lBQ1QsT0FBTztZQUNxQyxRQUE1QyxPQUFPOzt1QkFBaUIsTUFBTTs7Ozs7WUFJOUIsT0FBTSxRQUFRLE1BQU07WUFDcEIsaUJBQU87O2dCQUNILE9BQU8sTUFBTSxVQUFVLEtBQUssTUFBTTt1QkFDbEMsT0FBTzs7MkJBQWlCLE1BQU07bUJBQWE7O1lBRWpDLFFBQWQsS0FBSyxRQUFXO1lBQ0YsUUFBZCxLQUFLLFFBQVc7WUFDRixRQUFkLEtBQUssU0FBVztZQUNGLFFBQWQsS0FBSyxRQUFXO1lBQ0YsUUFBZCxLQUFLLFFBQVc7WUFDTyxRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNlLFFBQXhDLE1BQU0sS0FBSyxjQUFLOzt1QkFBTSxFQUFFO2VBQU0sTUFBTSxLQUFPOzs7O1lBSTNDLE9BQU0sUUFBUSxRQUFRLEtBQUssSUFBSSxNQUFNO1lBQ00sUUFBM0MsT0FBTzs7dUJBQWlCLE1BQU07O1lBQ1osUUFBbEIsTUFBTSxLQUFLLE9BQVM7Ozs7WUFJcEIsT0FBTSxRQUFRLFdBQVcsTUFBTTtZQUN5QyxRQUF4RSxRQUFRLGNBQWM7O3VCQUFjLE1BQU07ZUFBYSxjQUFLOzt1QkFBTSxFQUFFO2dCQUFPO1lBQ3BELFFBQXZCLE9BQU8sTUFBTSxVQUFZO1lBQ1AsUUFBbEIsU0FBUyxTQUFXOzs7O1lBSXBCLE9BQU0sTUFBTSxFQUFFLFFBQVEsU0FBUyxNQUFNO1lBQ3JDLE1BQU07WUFDTixJQUFJO1lBQ21CLFFBQXZCLFNBQVMsU0FBZ0IsSUFBSSxFQUFFO1lBQ1IsUUFBdkIsU0FBUyxNQUFNLEVBQVU7WUFDRixRQUF2QixPQUFPLE1BQU0sVUFBWTtZQUNGLFFBQXZCLE9BQU8sV0FBa0I7WUFFekIsTUFBTTtZQUNOLElBQUk7WUFDbUIsUUFBdkIsU0FBUyxTQUFnQjtZQUNVLFFBQW5DLElBQUksUUFBUSxJQUFJLG1CQUFxQjtZQUVyQyxTQUFTLE9BQU8sSUFBSSxFQUFFO1lBQ3RCLE1BQU07WUFDaUIsUUFBdkIsU0FBUyxTQUFnQjtZQUNGLFFBQXZCLE9BQU8sTUFBTSxVQUFZOzs7O1lBSXpCLE9BQU0sT0FBTyxLQUFLLFFBQVEsUUFBUTtZQUNsQyxPQUFPLE9BQU87WUFDRixvQkFBTixPQUFRO1lBQ0ksUUFBbEIsU0FBUyxTQUFXO1lBRXBCLE1BQU07WUFDaUIsUUFBdkIsT0FBTyxNQUFNLFVBQVk7WUFDRixRQUF2QixTQUFTLFNBQWdCO1lBQ0YsUUFBdkIsT0FBTyxXQUFrQjtZQUV6QixNQUFNO1lBQ2lCLFFBQXZCLE9BQU8sTUFBTSxhQUFlLFdBQVc7WUFDaEIsUUFBdkIsT0FBTyxXQUFrQjtZQUN6QiJ9
