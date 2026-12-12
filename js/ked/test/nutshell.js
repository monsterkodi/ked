var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var back, bottom, cached, capture, click, color, colors, cols, csz, deltaBody, down, draw, editor, enter, entries, fg, file, flat, forget, free, grip, h, i, indent, lines, long, m, many, mouse, msgs, nutshell, open, opened, orig, outsideBody, pad, press, prompt, reader, reset, ret, round, row, rows, saved, scroll, send, sent, sentOf, shown, state, stored, text, top, turns, tx, types, x, y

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
        compare(turns.rowList().length,4 + 2 + 2)
        turns.msgs[0].item.expanded = false
        compare(turns.rowList().length,4 + 2)
        turns.setMsgs(turns.entries())
        compare(turns.msgs.map(function (m)
        {
            return m.item.expanded
        }),[true,true,false,false])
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
        compare(nutshell.height(),ked.t.rows() - 3)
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
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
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
            var _440_38_

            return ((_440_38_=i.line) != null ? _440_38_ : '')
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
        state.setView([0,2],0)
        state.setCursors([[0,5]],{adjust:false})
        turns.toggle(turns.msgs[0])
        compare(state.s.view,[0,2])
        compare(state.mainCursor(),[0,8])
        turns.toggle(turns.msgs[0])
        compare(state.s.view,[0,2])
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
        post.emit('nutshell.message','huge',{body:(function() { var r = []; for (var i = 0; i < 150; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return `l${i}`
        }).join('\n')})
        turns.toggle(turns.msgs[0])
        compare(turns.rowList().length,1 + 100 + 1)
        compare(turns.rowList().slice(-1)[0].line,'… 50 more lines')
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
        long = (function () { var r_b_ = []; for (i = 0; i < 60; i++)  { r_b_.push('word')  } return r_b_ }).bind(this)().join(' ')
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
        for (var _c_ = 0; _c_ < list1.length; _c_++)
        {
            m = list1[_c_]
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
        for (var _d_ = 0; _d_ < list2.length; _d_++)
        {
            m = list2[_d_]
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
            for (var _e_ = 0; _e_ < list3.length; _e_++)
            {
                y = list3[_e_]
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
            var list4 = _k_.list(reader.read())
            for (var _f_ = 0; _f_ < list4.length; _f_++)
            {
                m = list4[_f_]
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQVE7O09BQ2xCLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxnQkFBWjtPQUFzQixnQkFBdEI7T0FBZ0MsYUFBaEM7T0FBdUMsYUFBdkM7T0FBOEMsY0FBOUM7O09BQ1ksVUFBUDs7T0FDTyxpQkFBTjs7T0FDVCxTQUFBOztBQUVKLFNBQVcsSUFBSTtBQUNmLFdBQVcsSUFBSTtBQUNmLFFBQVcsU0FBUztBQUNwQixTQUFXLFNBQVM7QUFDcEIsU0FBVyxNQUFNLFlBQVk7O0FBRTdCOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO0lBQ1QsTUFBTTtJQUNOLE9BQU8sTUFBTSxXQUFXO0lBQ3hCLE9BQU8sTUFBTTtXQUNOLFNBQVM7SUFDaEIsT0FBTztXQUNQLElBQUk7OztBQUVSOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O1FBQ2YsS0FBSyxNQUFNLE9BQU8sT0FBTztlQUN6QixLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU87O1lBQ2xDLEtBQUs7OztBQUVWLGtCQUFROztXQUNKLElBQUksTUFBTSxNQUFNLFFBQVEsU0FBUzs7O0FBRXJDOztJQUNJLFNBQVMsVUFBVTtJQUNuQixTQUFTO1dBQ1QsSUFBSTs7O0FBRVIsZ0JBQU07O2tEQUNELE9BQUksSUFBSSxFQUFFLG9EQUFRLGNBQUs7O2VBQU0sSUFBSSxPQUFPLFNBQVMsRUFBRTtPQUFHLEtBQUs7O0FBRWhFLFlBQVk7Ozs7Ozs7OztBQVlaLGNBQWM7Ozs7Ozs7Ozs7O1FBY047UUFDQSxPQUFPLE9BQU8sTUFBTTtRQUNGLFFBQWxCLFNBQVMsU0FBVztRQUVwQjtRQUNvQixRQUFwQixTQUFTLE1BQU0sRUFBTztRQUNGLFFBQXBCLFNBQVMsTUFBTSxLQUFPLElBQUksRUFBRTtRQUNSLFFBQXBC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
