var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var answer, back, body, bottom, cached, capture, cells, char, chars, click, code, color, colors, cols, csz, deltaBody, down, draw, editor, end, enter, entries, fence, fg, file, flat, forget, free, grip, h, headFg, hidden, hide, i, indent, lines, long, m, many, map, mid, mouse, msgs, name, nutshell, open, opened, orig, out, outsideBody, overlay, pad, pal, place, placed, press, prompt, r, reader, ref, reset, ret, round, row, rows, run, saved, scroll, send, sent, sentOf, shown, spin, spinner, state, step, stored, text, top, turns, tx, types, x, x0, y, _914_38_

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let keyinfo = kxk.keyinfo
let noon = kxk.noon

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"

import cocoTools from "../util/cocoTools.js"
import cocoTrans from "../util/cocoTrans.js"
import config from "../util/config.js"
import syntax from "../util/syntax.js"
import harness from "../util/harness.js"

import msg from "../view/base/msg.js"

import differfile from "../view/menu/differfile.js"

import fs from "fs"

editor = ked.editor
nutshell = ked.nutshell
turns = nutshell.turns
prompt = nutshell.prompt
indent = turns.constructor.INDENT

reset = function ()
{
    nutshell.setActive(false)
    nutshell.hide()
    nutshell.spinner.setBusy(false)
    turns.clear()
    prompt.state.loadLines([''])
    prompt.state.clearHistory()
    delete nutshell.lastSent
    editor.grabFocus()
    return ked.arrange()
}

capture = function ()
{
    var orig, sent

    sent = []
    orig = post.emit
    post.emit = function (event, ...args)
    {
        sent.push([event].concat(args))
        return orig.apply(post,[event].concat(args))
    }
    return [sent,orig]
}

press = function (combo)
{
    return ked.onKey(combo,keyinfo.forCombo(combo))
}

open = function ()
{
    nutshell.setActive(true)
    nutshell.show()
    return ked.arrange()
}

row = function (y)
{
    return (function() { var r = []; for (var i = 0; i < ked.t.cols(); i++){ r.push(i); } return r; }).apply(this).map(function (x)
    {
        return ked.screen.get_char(x,y)
    }).join('')
}
fence = '`'.repeat(3)

answer = function (text)
{
    var entry, file, m

    file = ked.testFile(`coco/answer${Date.now()}${Math.random()}.jsonl`)
    entry = {type:'assistant',timestamp:'2026-12-11T06:00:00.000Z',message:{content:[{type:'text',text:text}]}}
    fs.writeFileSync(file,JSON.stringify(entry) + '\n')
    var list = _k_.list(new cocoTrans(file,0).read())
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        m = list[_a_]
        post.emit('nutshell.message',m.text,m)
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
        reset()
        free = editor.cells.rows
        compare(nutshell.hidden(),true)
        open()
        compare(nutshell.cells.x,0)
        compare(nutshell.cells.cols,ked.t.cols())
        compare(nutshell.cells.rows,nutshell.height())
        compare(nutshell.cells.y + nutshell.cells.rows,ked.t.rows())
        compare(editor.cells.rows,free - nutshell.height())
        compare(turns.cells.y,nutshell.cells.y + 1)
        compare(turns.cells.rows,nutshell.height() - 2)
        compare(turns.cells.cols,ked.t.cols() - 2)
        compare(turns.cells.x,1)
        reset()
        compare(editor.cells.rows,free)
    })
    await section("toggle", async function ()
    {
        reset()
        ked.onKey('shift+alt+cmd+c',{})
        compare(nutshell.visible(),true)
        compare(nutshell.active,true)
        compare(ked.session.get('nutshell▸active'),true)
        ked.onKey('shift+alt+cmd+c',{})
        compare(nutshell.hidden(),true)
        compare(nutshell.active,false)
        compare(ked.session.get('nutshell▸active'),false)
        reset()
    })
    await section("messages", async function ()
    {
        reset()
        post.emit('nutshell.message','one')
        post.emit('nutshell.message',{error:'two',symbol:'✘'})
        post.emit('nutshell.message','three',{body:'more'})
        compare(turns.msgs.length,3)
        compare(turns.entries()[0],{type:'info',text:'one',time:turns.msgs[0].time})
        compare(turns.msgs[1].type,'error')
        compare(turns.msgs[1].symbol,'✘')
        compare(turns.msgs[2].body,'more')
        compare((turns.msgs[0].time <= Date.now()),true)
        compare((turns.msgs[0].time > 0),true)
        for (i = 0; i < 250; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        compare(turns.msgs.length,200)
        compare(turns.msgs[199].text,'m249')
        compare(turns.msgs[0].text,'m50')
        turns.clear()
        compare(turns.msgs.length,0)
    })
    await section("prompts and answers arrive expanded", async function ()
    {
        reset()
        post.emit('nutshell.message','ask',{type:'ask',body:'ask\nmore'})
        post.emit('nutshell.message','answer',{type:'answer',body:'answer\nmore'})
        post.emit('nutshell.message','tool',{type:'tool',body:'tool\nmore'})
        post.emit('nutshell.message','plain')
        compare(turns.msgs.map(function (m)
        {
            return m.item.expanded
        }),[true,true,false,false])
        compare(turns.rowList().length,4 + 3 + 3)
        compare(turns.rowList().map(function (i)
        {
            var _144_42_

            return ((_144_42_=i.line) != null ? _144_42_ : '')
        }),['','ask','more','','','answer','more','','',''])
        compare(turns.rowList()[3].msg === turns.msgs[0],true)
        turns.msgs[0].item.expanded = false
        compare(turns.rowList().length,4 + 3)
        post.emit('nutshell.message','task',{type:'task'})
        compare(turns.rowList().length,4 + 3 + 1)
        turns.setMsgs(turns.entries())
        compare(turns.msgs.map(function (m)
        {
            return m.item.expanded
        }),[true,true,false,false,true])
        turns.clear()
    })
    await section("the turns are a readonly editor", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','one')
        post.emit('nutshell.message','two',{body:'b1\nb2'})
        post.emit('nutshell.message','three')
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
        reset()
    })
    await section("the divider resizes the nutshell", async function ()
    {
        reset()
        delete config.data.nutshell
        open()
        grip = nutshell.resizer
        mouse = function (type, row, col = 10)
        {
            return grip.onMouse({type:type,cell:[col,row],button:'left'})
        }
        compare(grip.cells.y,nutshell.cells.y)
        compare(grip.cells.rows,1)
        compare(grip.cells.x,0)
        compare(grip.cells.cols,ked.t.cols())
        ked.screen.init()
        nutshell.draw()
        compare(row(grip.cells.y).trim(),'')
        mouse('move',grip.cells.y)
        compare(grip.hover,true)
        ked.screen.init()
        nutshell.draw()
        compare(row(grip.cells.y).includes('─ '),true)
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
        ked.screen.init()
        nutshell.draw()
        compare(row(nutshell.cells.y).trim(),'')
        delete nutshell.sized
        compare(nutshell.height(),10)
        nutshell.sized = 7
        compare(nutshell.height(),7)
        delete nutshell.sized
        ked.session.set('nutshell▸height',undefined)
        reset()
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
        reset()
        open()
        post.emit('nutshell.message','one',{symbol:'✔',fg:'#0f0'})
        post.emit('nutshell.message',{error:'two',body:'line a\nline b'})
        prompt.state.loadLines(['draft','  - not sent: yet','last'])
        nutshell.lastSent = 'was sent'
        nutshell.resize(7)
        prompt.grabFocus()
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
        reset()
    })
    await section("a new process takes the nutshell over from the old session", async function ()
    {
        ked.session.del('nutshell')
        post.emit('session.merge',{files:{},nutshell:{draft:'kept',active:true,height:9,turns:[{text:'t',type:'info',symbol:'',time:1}]}})
        compare(ked.session.get('nutshell▸draft'),'kept')
        compare(ked.session.get('nutshell▸active'),true)
        compare(ked.session.get('nutshell▸height'),9)
        compare(ked.session.get('nutshell▸turns').length,1)
        ked.session.del('nutshell')
        post.emit('session.merge',{files:{}})
        compare(ked.session.get('nutshell'),undefined)
        ked.session.del('nutshell')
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
        reset()
        turns.clear()
        var list = _k_.list(msgs)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            m = list[_b_]
            post.emit('nutshell.message',m.text,m)
        }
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
        reset()
    })
    await section("restored turns are sanitized", async function ()
    {
        reset()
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
        ked.session.del('nutshell')
        turns.clear()
        reset()
    })
    await section("the session of the nutshell is cleaned", async function ()
    {
        reset()
        ked.session.del('nutshell')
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
        ked.session.del('nutshell')
        reset()
    })
    await section("showMessage can skip the title", async function ()
    {
        reset()
        shown = ked.title.msg
        ked.title.clearMessage()
        cocoTools.showMessage({title:'both'})
        compare(shown.text,'both')
        compare(turns.msgs.length,1)
        ked.title.clearMessage()
        cocoTools.showMessage({title:'only here',nutshellOnly:true})
        compare(shown.text,undefined)
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['both','only here'])
        cocoTools.showMessage({title:'with body',body:'b',nutshellOnly:true})
        compare(ked.title.titletabs.tabs.length,0)
        compare(turns.msgs.slice(-1)[0].body,'b')
        reset()
    })
    await section("a toggle only splices the body rows", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','one')
        post.emit('nutshell.message','two',{body:'b1\nb2'})
        post.emit('nutshell.message','three')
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
            var _492_38_

            return ((_492_38_=i.line) != null ? _492_38_ : '')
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
        reset()
    })
    await section("a toggle keeps the view and moves the cursor", async function ()
    {
        reset()
        open()
        rows = turns.cells.rows
        post.emit('nutshell.message','top',{body:'b1\nb2\nb3'})
        for (i = 0; i < rows * 2; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        state = turns.state
        state.setView([0,0],0)
        state.setCursors([[0,5]],{adjust:false})
        turns.toggle(turns.msgs[0])
        compare(state.s.view,[0,0])
        compare(state.mainCursor(),[0,8])
        turns.toggle(turns.msgs[0])
        compare(state.s.view,[0,0])
        compare(state.mainCursor(),[0,5])
        reset()
    })
    await section("drawing", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','one')
        post.emit('nutshell.message',{error:'two'})
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(ked.screen.get_char(0,y),' ')
        compare(ked.screen.get_char(1,y),'')
        compare(ked.screen.get_char(2,y),'⦿')
        tx = turns.cells.x + turns.constructor.INDENT
        compare(row(y).slice(3, tx + 3),' '.repeat(tx - 3) + 'one')
        compare(ked.screen.get_char(tx + 3,y),'')
        compare(ked.screen.get_char(2,y + 1),'⚠')
        compare(row(y + 2).trim(),'')
        compare(ked.screen.get_bg(2,y),theme.message.info.bg)
        compare(ked.screen.get_bg(2,y + 1),theme.message.error.bg)
        compare(ked.screen.get_bg(0,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(1,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(30,y),theme.nutshell.bg)
        compare(ked.screen.get_bg(30,nutshell.cells.y),theme.nutshell.frame)
        reset()
        ked.screen.init()
        nutshell.draw()
        compare(row(nutshell.cells.y).trim(),'')
    })
    await section("a click expands the body below its bubble", async function ()
    {
        reset()
        open()
        click = function (y, col = 1)
        {
            var cell, ret

            cell = [turns.cells.x + col,y]
            ret = turns.onMouse({type:'press',button:'left',cell:cell})
            turns.onMouse({type:'release',button:'left',cell:cell})
            return ret
        }
        post.emit('nutshell.message','first')
        post.emit('nutshell.message','with body',{body:'one\ntwo\n\nfour'})
        post.emit('nutshell.message','last')
        y = turns.cells.y
        draw = function ()
        {
            ked.screen.init()
            return nutshell.draw()
        }
        draw()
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
        reset()
    })
    await section("an expanded bubble shrinks to cap icon space cap", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','with body',{body:'one'})
        m = turns.msgs[0]
        indent = turns.constructor.INDENT
        m.item.expanded = false
        compare(m.want(),indent + 'with body'.length + 1)
        m.item.expanded = true
        compare(m.want(),4)
        reset()
    })
    await section("a long body wraps and is cut", async function ()
    {
        reset()
        open()
        cols = turns.cells.cols
        post.emit('nutshell.message','big',{body:'x'.repeat(cols * 2)})
        post.emit('nutshell.message','next')
        y = turns.cells.y
        turns.toggle(turns.msgs[0])
        ked.screen.init()
        nutshell.draw()
        compare(row(y + 1).trim().length,cols - indent)
        compare(row(y + 2).trim().length,cols - indent)
        compare(row(y + 3).trim().length,2 * indent)
        compare(row(y + 4).includes('next'),true)
        turns.clear()
        saved = config.data
        config.data = {}
        post.emit('nutshell.message','huge',{body:(function() { var r = []; for (var i = 0; i < 1050; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList().length,1 + 1000 + 1)
        compare(turns.rowList().slice(-1)[0].line,'… 50 more lines')
        turns.clear()
        config.data = {nutshell:{maxMessageRows:100}}
        post.emit('nutshell.message','huge',{body:(function() { var r = []; for (var i = 0; i < 150; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList().length,1 + 100 + 1)
        compare(turns.rowList().slice(-1)[0].line,'… 50 more lines')
        config.data = saved
        turns.clear()
        post.emit('nutshell.message','tabs',{body:'a\tb'})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList()[1].line.includes('\t'),false)
        reset()
    })
    await section("the turns have a scrollbar in the right margin", async function ()
    {
        reset()
        open()
        scroll = turns.scroll
        csz = [10,20]
        rows = turns.cells.rows
        compare(scroll.cells.x,turns.cells.x + turns.cells.cols)
        compare(scroll.cells.y,turns.cells.y)
        compare(scroll.cells.cols,1)
        compare(scroll.cells.rows,rows)
        compare(scroll.isActive(),false)
        compare(scroll.knobHeight(csz),0)
        for (i = 0; i < rows * 3; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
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
        ked.screen.init()
        nutshell.draw()
        turns.clear()
        compare(scroll.isActive(),false)
        reset()
    })
    await section("body rows wrap at words", async function ()
    {
        reset()
        open()
        long = (function () { var r_c_ = []; for (i = 0; i < 60; i++)  { r_c_.push('word')  } return r_c_ }).bind(this)().join(' ')
        post.emit('nutshell.message','wrapped',{body:long})
        post.emit('nutshell.message','after')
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
        post.emit('nutshell.message','more')
        compare(turns.state.lineRows(1),1)
        turns.msgs[1].item.expanded = false
        turns.toggle(turns.msgs[0])
        turns.toggle(turns.msgs[0])
        compare(turns.state.lineRows(1),1)
        turns.state.toggleWrapAll()
        compare(turns.state.lineRows(1),rows)
        post.emit('nutshell.message','again')
        compare(turns.state.lineRows(1),rows)
        reset()
    })
    await section("expanded bodies are highlighted by the language of their part", async function ()
    {
        reset()
        open()
        file = ked.testFile('coco/hl.jsonl')
        fs.copyFileSync(ked.testPath('files/coco/session.jsonl'),file)
        var list1 = _k_.list(new cocoTrans(file,0).read())
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            m = list1[_d_]
            post.emit('nutshell.message',m.text,m)
        }
        y = turns.cells.y
        x = turns.cells.x + indent
        fg = function (cx, cy)
        {
            return ked.screen.get_fg(cx,cy)
        }
        draw = function ()
        {
            ked.screen.init()
            return nutshell.draw()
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
        post.emit('nutshell.message','plain',{body:'one'})
        turns.msgs[0].item.expanded = true
        turns.sync()
        draw()
        compare(fg(x,y + 1),theme.message.info.fg)
        compare((turns.msgs[0].item.bodyRows != null),true)
        turns.msgs[0].item.expanded = false
        compare(turns.rowList().length,1)
        compare(turns.msgs[0].item.bodyRows,undefined)
        turns.clear()
        var list2 = _k_.list(new cocoTrans(file,0).read())
        for (var _e_ = 0; _e_ < list2.length; _e_++)
        {
            m = list2[_e_]
            post.emit('nutshell.message',m.text,m)
        }
        turns.msgs[2].item.expanded = true
        turns.rowList()
        cached = turns.msgs[2].item.bodyRows
        turns.rowList()
        compare(turns.msgs[2].item.bodyRows === cached,true)
        fs.rmSync(file,{force:true})
        reset()
    })
    await section("expanded rows scroll like bubbles", async function ()
    {
        reset()
        open()
        rows = turns.cells.rows
        post.emit('nutshell.message','top',{body:'b1\nb2\nb3'})
        for (i = 0; i < rows; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        y = turns.cells.y
        turns.msgs[0].item.expanded = true
        turns.sync(true)
        compare(turns.rowList().length,1 + 3 + rows)
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes(`m${rows - 1}`),true)
        for (i = 0; i < 50; i++)
        {
            turns.onWheel({type:'wheel',dir:'up',cell:[3,y + 1]})
        }
        ked.screen.init()
        nutshell.draw()
        compare(row(y).includes('top'),false)
        compare(row(y + 1).trim(),'b1')
        reset()
    })
    await section("an expanded body scrolls into view", async function ()
    {
        reset()
        open()
        rows = turns.cells.rows
        for (i = 0; i < rows * 2; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        turns.sync(true)
        top = turns.state.viewTopRow()
        m = turns.msgs[rows * 2 - 3]
        m.body = 'b1\nb2\nb3\nb4'
        turns.toggle(m)
        bottom = turns.state.viewTopRow() + turns.cells.rows
        y = turns.items.findIndex(function (item)
        {
            return item.msg === m && !(item.line != null)
        })
        compare(bottom,turns.state.rowsBeforeLine(y + 1 + 4))
        compare(turns.state.viewTopRow(),top + 2)
        turns.toggle(m)
        m = turns.msgs[rows * 2 - 1]
        m.body = (function() { var r = []; for (var i = 0; i < rows * 3; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')
        turns.toggle(m)
        y = turns.items.findIndex(function (item)
        {
            return item.msg === m && !(item.line != null)
        })
        compare(turns.state.viewTopRow(),turns.state.rowsBeforeLine(y))
        turns.toggle(m)
        turns.state.setView([0,0],0)
        m = turns.msgs[0]
        m.body = 'b1'
        turns.toggle(m)
        compare(turns.state.viewTopRow(),0)
        m = turns.msgs[rows]
        m.body = 'b1'
        y = turns.items.findIndex(function (item)
        {
            return item.msg === m && !(item.line != null)
        })
        turns.state.setView([0,y + 1],0)
        turns.toggle(m)
        compare(turns.state.viewTopRow(),turns.state.rowsBeforeLine(y))
        reset()
    })
    await section("the newest message stays at the bottom", async function ()
    {
        reset()
        open()
        rows = turns.cells.rows
        for (i = 0; i < rows + 5; i++)
        {
            post.emit('nutshell.message',`m${i}`)
        }
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(row(y + rows - 1).includes(`m${rows + 4}`),true)
        compare(row(y).includes("m5"),true)
        turns.onWheel({type:'wheel',dir:'up',cell:[3,y + 1]})
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes(`m${rows + 3}`),true)
        compare(row(y).includes("m4"),true)
        for (i = 0; i < 50; i++)
        {
            turns.onWheel({type:'wheel',dir:'up',cell:[3,y + 1]})
        }
        ked.screen.init()
        nutshell.draw()
        compare(row(y).includes("m0"),true)
        for (i = 0; i < 50; i++)
        {
            turns.onWheel({type:'wheel',dir:'down',cell:[3,y + 1]})
        }
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes(`m${rows + 4}`),true)
        compare(turns.onWheel({type:'wheel',dir:'up',cell:[3,0]}),undefined)
        post.emit('nutshell.message','fresh')
        ked.screen.init()
        nutshell.draw()
        compare(row(y + rows - 1).includes('fresh'),true)
        reset()
    })
    await section("md bodies", async function ()
    {
        await section("answers are drawn with markd", async function ()
        {
            reset()
            open()
            answer(`# Head
some **bold** text
- item
${fence}js
x = 1
${fence}
end`)
            compare(turns.msgs[0].text,'Head')
            turns.state.setView([0,0],0)
            ked.screen.init()
            nutshell.draw()
            y = turns.cells.y
            x0 = turns.cells.x + indent
            body = function (r)
            {
                return row(y + r).slice(x0).trimEnd()
            }
            compare([1,2,3,4,5,6,7].map(body),['Head','some bold text','• item','','x = 1','','end'])
            compare(kseg.str(turns.state.s.lines[2]),' '.repeat(indent) + 'some **bold** text')
            compare(turns.state.syntax.lineExt(2),'md')
            compare(turns.state.syntax.lineExt(0),'txt')
            code = ((_914_38_=theme.markd['code js']) != null ? _914_38_ : theme.markd.code)
            compare(ked.screen.get_bg(x0,y + 5),code)
            compare(ked.screen.get_bg(turns.cells.x + 1,y + 5),theme.nutshell.bg)
            compare(ked.screen.get_bg(x0 - 2,y + 5),code)
            compare(ked.screen.get_bg(x0 - 3,y + 5),theme.nutshell.bg)
            compare(ked.screen.get_bg(x0 - 2,y + 4),code)
            turns.state.setCursors([[0,2]])
            ked.screen.init()
            nutshell.draw()
            compare(body(2),'some bold text')
            reset()
        })
        await section("plain bodies keep their level color around the markup", async function ()
        {
            reset()
            open()
            post.emit('nutshell.message','plain',{body:'a **b** c'})
            turns.toggle(turns.msgs[0])
            ked.screen.init()
            nutshell.draw()
            y = turns.cells.y
            x0 = turns.cells.x + indent
            compare(row(y + 1).slice(x0).trimEnd(),'a b c')
            compare(ked.screen.get_fg(x0,y + 1),theme.message.info.fg)
            compare(ked.screen.get_fg(x0 + 4,y + 1),theme.message.info.fg)
            compare(ked.screen.get_fg(x0 + 2,y + 1) !== theme.message.info.fg,true)
            reset()
        })
        await section("tables are framed", async function ()
        {
            reset()
            open()
            post.emit('nutshell.message','table',{body:'| a | b |\n|---|---|\n| 1 | 2 |'})
            turns.toggle(turns.msgs[0])
            ked.screen.init()
            nutshell.draw()
            y = turns.cells.y
            x0 = turns.cells.x + indent
            compare((turns.state.markd.tables()[1] != null),true)
            compare(row(y + 1).slice(x0).trimEnd(),'│ a │ b │')
            compare(row(y + 3).slice(x0).trimEnd(),'│ 1 │ 2 │')
            reset()
        })
        await section("an open fence ends with its body", async function ()
        {
            reset()
            open()
            answer(fence + '\nopen')
            answer('- next')
            ked.screen.init()
            nutshell.draw()
            y = turns.cells.y
            compare(row(y + 5).slice(turns.cells.x + indent).trimEnd(),'• next')
            reset()
        })
    })
    await section("delta", async function ()
    {
        await section("the bubble goes before the last answer of the turn", async function ()
        {
            reset()
            open()
            types = function ()
            {
                return turns.msgs.map(function (m)
                {
                    return m.type
                })
            }
            post.emit('nutshell.message','do',{type:'task'})
            post.emit('nutshell.message','ok',{type:'answer'})
            post.emit('nutshell.message','a.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(types(),['task','delta','answer'])
            post.emit('nutshell.message','next',{type:'task'})
            post.emit('nutshell.message','b.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(types(),['task','delta','answer','task','delta'])
            turns.clear()
            post.emit('nutshell.message','c.kode',{type:'delta',body:deltaBody,root:'/r'})
            compare(types(),['delta'])
            compare(turns.msgs[0].text,'c.kode')
            compare(turns.msgs[0].item.expanded,false)
            compare(turns.msgs[0].mark,'▸')
            reset()
        })
        await section("the rows of the solo diff", async function ()
        {
            reset()
            open()
            post.emit('nutshell.message','a.kode',{type:'delta',body:deltaBody,root:'/r'})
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
            ked.screen.init()
            nutshell.draw()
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
            ked.screen.init()
            nutshell.draw()
            compare(turns.files[0].visible(),false)
            reset()
        })
        await section("return opens the file at the row", async function ()
        {
            reset()
            open()
            post.emit('nutshell.message','a.kode',{type:'delta',body:deltaBody,root:'/r'})
            turns.toggle(turns.msgs[0])
            turns.grabFocus()
            opened = []
            orig = post.emit
            post.emit = function (event, ...args)
            {
                if (event === 'file.open')
                {
                    return opened.push(args)
                }
                else
                {
                    return orig.apply(post,[event].concat(args))
                }
            }
            var list3 = [5,4,1]
            for (var _f_ = 0; _f_ < list3.length; _f_++)
            {
                y = list3[_f_]
                turns.state.setCursors([[0,y]])
                turns.onKey('return',{})
            }
            compare(opened,[['/r/src/a.kode',1,0],['/r/src/a.kode',1,0],['/r/src/a.kode',0,0]])
            turns.state.setCursors([[0,0]])
            turns.onKey('return',{})
            compare(turns.msgs[0].item.expanded,false)
            turns.clear()
            post.emit('nutshell.message','x.txt',{type:'delta',body:outsideBody,root:'/r'})
            turns.toggle(turns.msgs[0])
            opened = []
            turns.state.setCursors([[0,3]])
            turns.onKey('return',{})
            post.emit = orig
            compare(opened,[['/x/x.txt',0,0]])
            reset()
        })
        await section("an update fills an edit bubble", async function ()
        {
            reset()
            open()
            ref = {file:'/t.jsonl',offset:0,length:5,kind:'tool',id:'t1'}
            post.emit('nutshell.message','a.kode',{type:'edit',ref:ref})
            post.emit('nutshell.update',{update:'t1',resOffset:10,resLength:3})
            compare(turns.msgs[0].ref.resOffset,10)
            compare(turns.msgs[0].ref.resLength,3)
            post.emit('nutshell.update',{update:'t1',body:deltaBody,root:'/r'})
            compare(turns.msgs[0].body,deltaBody)
            compare(turns.msgs[0].root,'/r')
            turns.toggle(turns.msgs[0])
            compare(turns.items.map(function (i)
            {
                return (i.drow != null ? i.drow.kind : undefined)
            }),[undefined,'file','ghunk','ctx','del','add','ctx'])
            post.emit('nutshell.update',{update:'t1',body:outsideBody,root:'/r'})
            compare(turns.items.map(function (i)
            {
                return (i.drow != null ? i.drow.kind : undefined)
            }),[undefined,'file','ghunk','add'])
            post.emit('nutshell.update',{update:'nope',body:'x'})
            compare(turns.msgs.length,1)
            turns.setMsgs(turns.entries())
            compare(turns.msgs[0].body,outsideBody)
            compare(turns.msgs[0].ref.resOffset,10)
            reset()
        })
        await section("the final answer gets its own icon", async function ()
        {
            reset()
            open()
            post.emit('nutshell.message','first',{type:'answer',ref:{file:'/t.jsonl',offset:0,length:5,kind:'answer'}})
            post.emit('nutshell.message','last',{type:'answer',ref:{file:'/t.jsonl',offset:9,length:5,kind:'answer'}})
            post.emit('nutshell.update',{final:true,file:'/t.jsonl',offset:9})
            compare(turns.msgs.map(function (m)
            {
                return m.symbol
            }),[undefined,msg.FINAL])
            post.emit('nutshell.update',{final:true,file:'/other.jsonl',offset:0})
            compare(turns.msgs[0].symbol,undefined)
            turns.setMsgs(turns.entries())
            compare(turns.msgs[1].symbol,msg.FINAL)
            reset()
        })
        await section("the session keeps the diff and the root", async function ()
        {
            reset()
            open()
            post.emit('nutshell.message','a.kode',{type:'delta',body:deltaBody,root:'/r'})
            entries = turns.entries()
            compare(entries[0].root,'/r')
            compare(entries[0].body,deltaBody)
            turns.setMsgs(noon.parse(noon.stringify(entries)))
            compare(turns.msgs[0].type,'delta')
            compare(turns.msgs[0].root,'/r')
            compare(turns.msgs[0].body,deltaBody)
            turns.setMsgs([{text:'x',type:'delta',root:5}])
            compare(turns.msgs[0].root,undefined)
            reset()
        })
    })
    await section("narrow bubbles are cut", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','x'.repeat(ked.t.cols() + 20))
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(ked.screen.get_char(ked.t.cols() - 2,y),'')
        compare(ked.screen.get_char(ked.t.cols() - 3,y),'…')
        compare(ked.screen.get_char(ked.t.cols() - 1,y),' ')
        reset()
    })
    await section("prompt", async function ()
    {
        await section("the prompt is a wrapped markdown editor", async function ()
        {
            reset()
            open()
            compare(prompt.state.wrappable,true)
            prompt.state.loadLines(['a','b'])
            ked.arrange()
            compare(prompt.state.wrap.ranges,[[0,1]])
            prompt.state.insert('\nc')
            ked.arrange()
            compare(prompt.state.wrap.ranges,[[0,prompt.state.s.lines.length - 1]])
            compare(prompt.state.syntax.ext,'md')
            compare(mode.isActive(prompt.state,'markd'),true)
            reset()
        })
        await section("the prompt gets a different background while it has the focus", async function ()
        {
            reset()
            open()
            y = prompt.cells.y
            x = prompt.cells.x
            r = x + prompt.cells.cols - 1
            ked.screen.init()
            nutshell.draw()
            compare(ked.screen.get_bg(x,y),theme.nutshell.prompt)
            compare(ked.screen.get_bg(r,y),theme.nutshell.prompt)
            prompt.grabFocus()
            ked.screen.init()
            nutshell.draw()
            compare(ked.screen.get_bg(x,y),theme.nutshell.promptFocus)
            compare(ked.screen.get_bg(r,y),theme.nutshell.promptFocus)
            compare(ked.screen.get_bg(x - 1,y),theme.nutshell.promptFocus)
            compare(ked.screen.get_bg(r + 1,y),theme.nutshell.promptFocus)
            compare(theme.nutshell.promptFocus,theme.message.task.bg)
            editor.grabFocus()
            ked.screen.init()
            nutshell.draw()
            compare(ked.screen.get_bg(x,y),theme.nutshell.prompt)
            compare(ked.screen.get_bg(x - 1,y),theme.nutshell.prompt)
            reset()
        })
        await section("the prompt text starts in the column of the turns body texts", async function ()
        {
            reset()
            open()
            compare(prompt.cells.x,turns.cells.x + indent)
            compare(prompt.cells.x + prompt.cells.cols,nutshell.cells.x + nutshell.cells.cols - 1)
            reset()
        })
        await section("the spinner shows the turn activity", async function ()
        {
            reset()
            open()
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
            ked.screen.init()
            nutshell.draw()
            compare(chars().join('').trim(),'')
            post.emit('nutshell.update',{turn:'start'})
            compare(spin.busy,true)
            ked.screen.init()
            nutshell.draw()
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
            ;[sent,orig] = capture()
            ked.t.out = []
            spin.tick()
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'redraw'
            }),[])
            out = ked.t.written()
            compare(out.includes(`\x1b[${spin.cells.y + 1};${spin.cells.x + 1}H`),true)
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
            saved = config.data
            headFg = function ()
            {
                var cells

                ked.screen.init()
                nutshell.draw()
                cells = spin.animation()({step:spin.step,t:0,cols:spin.cells.cols,colors:['h','b','t']})
                x = cells.findIndex(function (c)
                {
                    return c.fg === 'h'
                })
                return ked.screen.get_fg(spin.cells.x + x,spin.cells.y)
            }
            config.data = {nutshell:{spinnerFollowsAction:false}}
            post.emit('nutshell.update',{action:'read',tool:'Read'})
            compare(spin.action,'read')
            compare(spin.tool,'Read')
            compare(headFg(),theme.nutshell.spinnerHead)
            config.data = {}
            compare(headFg(),theme.message.read.symbol)
            post.emit('nutshell.update',{action:null,tool:null})
            compare(headFg(),theme.nutshell.spinnerHead)
            post.emit('nutshell.update',{action:'edit',tool:'Edit'})
            compare(headFg(),theme.message.edit.symbol)
            post.emit('nutshell.update',{turn:'end'})
            compare(spin.busy,false)
            compare(spin.action,null)
            post.emit('nutshell.update',{action:null})
            compare(spin.busy,false)
            post.emit('nutshell.update',{action:'tool'})
            compare(spin.busy,true)
            compare(spin.action,'tool')
            post.emit('nutshell.update',{turn:'end'})
            config.data = saved
            ked.screen.init()
            nutshell.draw()
            compare(chars().join('').trim(),'')
            reset()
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
            compare(spinner.path(5).length,24)
            compare(spinner.path(5)[0],[0,0])
            compare(spinner.path(5)[10],[9,1])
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
            compare(Object.keys(spinner.animations),['comet','bolide','pulse','raider','radar'])
            var list4 = _k_.list(Object.keys(spinner.animations))
            for (var _10_ = 0; _10_ < list4.length; _10_++)
            {
                name = list4[_10_]
                var list5 = [1,5,9]
                for (var _11_ = 0; _11_ < list5.length; _11_++)
                {
                    cols = list5[_11_]
                    var list6 = [0,7,13]
                    for (var _12_ = 0; _12_ < list6.length; _12_++)
                    {
                        step = list6[_12_]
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
        await section("the animation follows the action", async function ()
        {
            spin = nutshell.spinner
            saved = config.data
            name = function (action, tool)
            {
                spin.setAction(action,tool)
                return spin.animationName()
            }
            config.data = {}
            compare(name(null,null),'raider')
            compare(name('tool','Bash'),'comet')
            compare(name('edit','Edit'),'pulse')
            compare(name('edit','MultiEdit'),'pulse')
            compare(name('read','Read'),'raider')
            compare(name('tool','Grep'),'raider')
            config.data = {nutshell:{spinner:{animation:{thinking:'pulse',read:'radar',bash:'nope'}}}}
            compare(name(null,null),'pulse')
            compare(name('read','Read'),'radar')
            compare(name('edit','Edit'),'pulse')
            compare(name('tool','Bash'),'nope')
            compare(spin.animation() === spinner.animations.comet,true)
            spin.setAction(null,null)
            config.data = saved
        })
        await section("the turns scroll with the prompt when it grows and shrinks", async function ()
        {
            reset()
            open()
            rows = turns.cells.rows
            for (i = 0; i < rows * 2; i++)
            {
                post.emit('nutshell.message',`m${i}`)
            }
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
            for (i = 0; i < rows; i++)
            {
                turns.onWheel({type:'wheel',dir:'up',cell:[3,turns.cells.y + 1]})
            }
            mid = bottom()
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            compare(bottom(),mid)
            reset()
        })
        await section("the turns don't scroll above their top when the prompt shrinks", async function ()
        {
            reset()
            open()
            rows = turns.cells.rows
            for (i = 0; i < rows * 2; i++)
            {
                post.emit('nutshell.message',`m${i}`)
            }
            prompt.grabFocus()
            prompt.state.loadLines(['a','b','c'])
            ked.arrange()
            turns.state.setView([0,1],0)
            prompt.state.loadLines(['a'])
            ked.arrange()
            compare(turns.state.viewTopRow(),0)
            reset()
        })
        await section("keys go to the prompt while it has the focus", async function ()
        {
            reset()
            open()
            prompt.grabFocus()
            compare(prompt.hasFocus(),true)
            compare(editor.hasFocus(),false)
            text = editor.state.getText()
            press('x')
            press('y')
            compare(prompt.state.getText(),'xy')
            compare(editor.state.getText(),text)
            ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
            press('z')
            compare(prompt.state.getText(),'xy\nz')
            editor.grabFocus()
            press('q')
            compare(prompt.state.getText(),'xy\nz')
            reset()
        })
        await section("the cursor after return is drawn where the next key lands", async function ()
        {
            reset()
            open()
            prompt.grabFocus()
            ret = function ()
            {
                return ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
            }
            press('a')
            press('b')
            ret()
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
            ret()
            ret()
            ked.draw()
            compare(prompt.state.mainCursor(),[0,3])
            compare(prompt.cursorCell(prompt.state.mainCursor()),[0,_k_.min(3,prompt.cells.rows - 1)])
            reset()
        })
        await section("alt+cmd+c fills the prompt and focuses it", async function ()
        {
            reset()
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,0)
            ked.title.titletabs.active = {text:''}
            text = cocoTools.promptText()
            compare(text,'alpha\nbeta')
            compare(nutshell.hidden(),true)
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(nutshell.visible(),true)
            compare(nutshell.active,true)
            compare(prompt.state.getText(),text)
            compare(prompt.hasFocus(),true)
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            prompt.state.loadLines(['old'])
            editor.grabFocus()
            press('alt+cmd+c')
            compare(prompt.state.getText(),text)
            compare(prompt.hasFocus(),true)
            prompt.state.undo()
            compare(prompt.state.getText(),'old')
            reset()
        })
        await section("alt+cmd+c without a selection only opens the prompt", async function ()
        {
            reset()
            ked.title.titletabs.active = null
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,0)
            compare(cocoTools.promptText(false),'')
            compare(cocoTools.promptText(),'alpha')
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
            compare(cocoTools.promptText(false),'beta')
            press('alt+cmd+c')
            compare(prompt.state.getText(),'beta')
            compare(prompt.state.mainCursor(),[4,0])
            compare(prompt.hasFocus(),true)
            reset()
            ked.title.titletabs.active = {text:''}
            reset()
        })
        await section("ctrl+alt+cmd+c keeps the cursor lines as the fallback", async function ()
        {
            reset()
            ked.title.titletabs.active = null
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,1)
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),'beta')
            compare(nutshell.hidden(),true)
            compare(editor.hasFocus(),true)
            editor.state.setSelections([[0,0,3,0]])
            press('ctrl+alt+cmd+c')
            compare(prompt.state.getText(),'beta\n\nalp')
            ked.title.titletabs.active = {text:''}
            reset()
        })
        await section("alt+cmd+c in the prompt sends it", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.state.loadLines(['hello','','','world','',''])
            prompt.grabFocus()
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[['coco.prompt','hello\n\nworld',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.length,1)
            compare(turns.msgs[0].text,'hello')
            compare(turns.msgs[0].body,'hello\n\nworld')
            compare(nutshell.lastSent,'hello\n\nworld')
            compare(prompt.hasFocus(),true)
            compare(nutshell.spinner.busy,true)
            delete ked.coco
            reset()
        })
        await section("the prompt bubble comes from the transcript while coco follows it", async function ()
        {
            reset()
            open()
            ked.coco = {feeding:(function ()
            {
                return true
            })}
            prompt.state.loadLines(['from the feed'])
            prompt.grabFocus()
            press('alt+cmd+c')
            compare(turns.msgs.length,0)
            compare(nutshell.lastSent,'from the feed')
            delete ked.coco
            reset()
        })
        await section("a body is read from the transcript by its reference", async function ()
        {
            reset()
            open()
            file = ked.testFile('coco/body.jsonl')
            fs.copyFileSync(ked.testPath('files/coco/session.jsonl'),file)
            reader = new cocoTrans(file,0)
            var list7 = _k_.list(reader.read())
            for (var _13_ = 0; _13_ < list7.length; _13_++)
            {
                m = list7[_13_]
                post.emit('nutshell.message',m.text,m)
            }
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
            post.emit('nutshell.message','plain',{body:'direct'})
            compare(turns.bodyOf(turns.msgs.slice(-1)[0]),'direct')
            turns.setMsgs([{text:'x',type:'info',ref:'junk'},{text:'y',type:'info',ref:{file:5}}])
            compare(turns.msgs.map(function (m)
            {
                return m.ref
            }),[undefined,undefined])
            fs.rmSync(file,{force:true})
            reset()
        })
        await section("esc gives the focus back", async function ()
        {
            reset()
            open()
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
            reset()
        })
        await section("the focus returns to the last view that is still there", async function ()
        {
            reset()
            open()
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
            reset()
        })
        await section("return in a blank row below a blank row sends the prompt", async function ()
        {
            reset()
            open()
            ked.coco = {}
            enter = function ()
            {
                return ked.onKey('return',{key:'return',combo:'return',char:'\n',mod:''})
            }
            sentOf = function ()
            {
                ;[sent,orig] = capture()
                enter()
                post.emit = orig
                return sent.filter(function (s)
                {
                    return s[0] === 'coco.prompt'
                })
            }
            prompt.state.loadLines(['hello'])
            prompt.toEnd()
            prompt.grabFocus()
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
            delete ked.coco
            reset()
        })
        await section("cmd+return sends the prompt as well", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.state.loadLines(['via return'])
            prompt.grabFocus()
            ;[sent,orig] = capture()
            press('cmd+return')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[['coco.prompt','via return',{startTurn:true}]])
            compare(prompt.state.getText(),'')
            compare(turns.msgs.slice(-1)[0].text,'via return')
            prompt.state.loadLines(['stay'])
            editor.state.loadLines(['alpha','beta'])
            editor.grabFocus()
            ;[sent,orig] = capture()
            press('cmd+return')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            compare(prompt.state.getText(),'stay')
            nutshell.hide()
            prompt.grabFocus()
            ;[sent,orig] = capture()
            press('cmd+return')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            delete ked.coco
            reset()
        })
        await section("the same prompt is not sent twice", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.grabFocus()
            send = function (text)
            {
                prompt.state.loadLines(text.split('\n'))
                ;[sent,orig] = capture()
                press('alt+cmd+c')
                post.emit = orig
                return sent.filter(function (s)
                {
                    return s[0] === 'coco.prompt'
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
            delete ked.coco
            reset()
        })
        await section("an empty prompt is not sent", async function ()
        {
            reset()
            open()
            ked.coco = {}
            prompt.grabFocus()
            prompt.state.loadLines(['  ',''])
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            compare(turns.msgs.length,0)
            delete ked.coco
            reset()
        })
        await section("without coco the prompt stays", async function ()
        {
            reset()
            open()
            delete ked.coco
            prompt.grabFocus()
            prompt.state.loadLines(['keep me'])
            ;[sent,orig] = capture()
            press('alt+cmd+c')
            post.emit = orig
            compare(sent.filter(function (s)
            {
                return s[0] === 'coco.prompt'
            }),[])
            compare(sent.filter(function (s)
            {
                return s[0] === 'message'
            }).length,1)
            compare(prompt.state.getText(),'keep me')
            compare(nutshell.lastSent,undefined)
            reset()
        })
        await section("ctrl+alt+cmd+c in the prompt maximizes the nutshell and restores it", async function ()
        {
            reset()
            delete config.data.nutshell
            nutshell.sized = 7
            open()
            prompt.grabFocus()
            prompt.state.loadLines(['draft'])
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
            delete nutshell.sized
            reset()
        })
        await section("ctrl+alt+cmd+c appends without focus", async function ()
        {
            reset()
            editor.state.loadLines(['alpha','beta'])
            editor.state.setMainCursor(0,0)
            text = cocoTools.promptText()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQVE7O09BQ2xCLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxnQkFBWjtPQUFzQixnQkFBdEI7T0FBZ0MsYUFBaEM7T0FBdUMsYUFBdkM7T0FBOEMsY0FBOUM7O09BQ1ksVUFBUDs7T0FDTyxpQkFBTjs7T0FDVCxTQUFBOztBQUVKLFNBQVcsSUFBSTtBQUNmLFdBQVcsSUFBSTtBQUNmLFFBQVcsU0FBUztBQUNwQixTQUFXLFNBQVM7QUFDcEIsU0FBVyxNQUFNLFlBQVk7O0FBRTdCOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO0lBQ1QsU0FBUyxRQUFRLFFBQVE7SUFDekIsTUFBTTtJQUNOLE9BQU8sTUFBTSxXQUFXO0lBQ3hCLE9BQU8sTUFBTTtXQUNOLFNBQVM7SUFDaEIsT0FBTztXQUNQLElBQUk7OztBQUVSOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O1FBQ2YsS0FBSyxNQUFNLE9BQU8sT0FBTztlQUN6QixLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU87O1lBQ2xDLEtBQUs7OztBQUVWLGtCQUFROztXQUNKLElBQUksTUFBTSxNQUFNLFFBQVEsU0FBUzs7O0FBRXJDOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO1dBQ1QsSUFBSTs7O0FBRVIsZ0JBQU07O2tEQUNELE9BQUksSUFBSSxFQUFFLG9EQUFRLGNBQUs7O2VBQU0sSUFBSSxPQUFPLFNBQVMsRUFBRTtPQUFHLEtBQUs7O0FBRWhFLFFBQVEsSUFBSSxPQUFPOztBQUVuQixtQkFBUzs7OztJQUNMLE9BQU8sSUFBSSx1QkFBdUIsS0FBSyxRQUFRLEtBQUs7SUFDcEQsU0FBUSxLQUFLLFlBQVksVUFBVSwyQkFBMkIsU0FBUyxVQUFVLEtBQUssT0FBTyxLQUFLO0lBQ2xHLEdBQUcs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
