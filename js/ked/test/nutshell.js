var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var back, bottom, cached, capture, click, color, colors, cols, csz, down, draw, editor, enter, fg, file, flat, forget, free, grip, h, i, m, many, mouse, msgs, nutshell, open, orig, press, prompt, reader, reset, ret, round, row, rows, saved, scroll, send, sent, sentOf, shown, state, stored, text, top, turns, x, y

import kxk from "../../kxk.js"
let post = kxk.post
let keyinfo = kxk.keyinfo
let noon = kxk.noon
let kseg = kxk.kseg

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"

import cocoTools from "../util/cocoTools.js"
import cocoTrans from "../util/cocoTrans.js"
import config from "../util/config.js"
import syntax from "../util/syntax.js"

import fs from "fs"

import harness from "../util/harness.js"

import msg from "../view/base/msg.js"

editor = ked.editor
nutshell = ked.nutshell
turns = nutshell.turns
prompt = nutshell.prompt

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
        }),['','','   b1','   b2',''])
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
        compare(state.textOfSelection(),'   b2\n')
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
        grip = nutshell.grip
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
        compare(row(grip.cells.y).includes('╌╌╌'),true)
        compare(row(grip.cells.y).trim().length,ked.t.cols())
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
        post.emit('session.merge',{files:{},nutshell:{draft:'kept',active:true,height:9,turns:[{text:'t',level:'info',symbol:'',time:1}]}})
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
        ked.session.set('nutshell▸turns',[{text:'a',level:'info',symbol:'⦿',fg:'undefined',body:'undefined',timeout:0,time:1},{text:'b',level:'error',symbol:'⚠',fg:[1,2],body:'',time:2},{text:'c',level:'info',symbol:'x',fg:[1,2,'z'],body:5,time:'x'},{text:'d',level:'info',symbol:'x',fg:[1,2,3],body:'real',timeout:5,time:4}])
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
        ked.session.set('nutshell▸turns',[{text:5},'x',{text:'ok',level:'info',symbol:'⦿',time:1},null,{level:'info'}])
        nutshell.restore()
        compare(turns.msgs.map(function (m)
        {
            return m.text
        }),['ok'])
        many = (function() { var r = []; for (var i = 0; i < 300; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return {text:`m${i}`,level:'info',symbol:'⦿',time:i}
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
            var _417_38_

            return ((_417_38_=i.line) != null ? _417_38_ : '')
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
        compare(ked.screen.get_char(1,y),msg.CAP_L)
        compare(ked.screen.get_char(2,y),'⦿')
        compare(row(y).slice(3, 7),' one')
        compare(ked.screen.get_char(7,y),msg.CAP_R)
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
        click = function (y, col = 3)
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
        compare(row(y + 1).includes('with body'),true)
        compare(row(y + 1).includes('▸'),true)
        compare(row(y).includes('▸'),false)
        compare(row(y + 2).includes('last'),true)
        click(y)
        click(y + 2)
        draw()
        compare(row(y + 2).includes('last'),true)
        compare(click(y + 1),{redraw:true})
        draw()
        compare(row(y + 1).includes(String.fromCharCode(0x25be)),true)
        compare(row(y + 2).trim(),'one')
        compare(row(y + 3).trim(),'two')
        compare(row(y + 4).trim(),'')
        compare(row(y + 5).trim(),'four')
        compare(row(y + 6).includes('last'),true)
        compare(row(y + 2).indexOf('one'),turns.cells.x + 3)
        compare(ked.screen.get_char(turns.cells.x + 3,y + 2),'o')
        click(y + 2)
        click(y + 6)
        draw()
        compare(row(y + 6).includes('last'),true)
        compare(click(y + 1),{redraw:true})
        draw()
        compare(row(y + 1).includes('▸'),true)
        compare(row(y + 2).includes('last'),true)
        compare(turns.entries().map(function (e)
        {
            return e.expanded
        }),[undefined,undefined,undefined])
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
        compare(row(y + 1).trim().length,cols - 3)
        compare(row(y + 2).trim().length,cols - 3)
        compare(row(y + 3).trim().length,6)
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
    await section("expanded bodies are highlighted by the language of their part", async function ()
    {
        reset()
        open()
        file = ked.testFile('coco/hl.jsonl')
        fs.copyFileSync(ked.testPath('files/coco/session.jsonl'),file)
        var list1 = _k_.list(new cocoTrans(file,0).read())
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            m = list1[_b_]
            post.emit('nutshell.message',m.text,m)
        }
        y = turns.cells.y
        x = turns.cells.x + 3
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
        compare(row(y).includes('Bash list files'),true)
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
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            m = list2[_c_]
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
        compare(row(y).includes('top'),true)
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
    await section("narrow bubbles are cut", async function ()
    {
        reset()
        open()
        post.emit('nutshell.message','x'.repeat(ked.t.cols() + 20))
        ked.screen.init()
        nutshell.draw()
        y = turns.cells.y
        compare(ked.screen.get_char(ked.t.cols() - 2,y),msg.CAP_R)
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
            var list3 = _k_.list(reader.read())
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                m = list3[_d_]
                post.emit('nutshell.message',m.text,m)
            }
            compare(turns.msgs.map(function (m)
            {
                return m.text
            }),['first prompt','Bash list files','Edit a.kode','All done.','prompt as a list','Read name.kode'])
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
            turns.setMsgs([{text:'x',level:'info',ref:'junk'},{text:'y',level:'info',ref:{file:5}}])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBSztJQUFRO0lBQUs7O09BQ2xCLFdBQVo7O09BQ1ksWUFBWjs7T0FDWSxnQkFBWjtPQUFzQixnQkFBdEI7T0FBZ0MsYUFBaEM7T0FBdUMsYUFBdkM7O09BQ0gsU0FBQTs7T0FDZSxjQUFaOztPQUNZLFVBQVA7O0FBRVosU0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJO0FBQ2YsUUFBVyxTQUFTO0FBQ3BCLFNBQVcsU0FBUzs7QUFFcEI7O0lBQ0ksU0FBUyxVQUFVO0lBQ25CLFNBQVM7SUFDVCxNQUFNO0lBQ04sT0FBTyxNQUFNLFdBQVc7SUFDeEIsT0FBTyxNQUFNO1dBQ04sU0FBUztJQUNoQixPQUFPO1dBQ1AsSUFBSTs7O0FBRVI7Ozs7SUFDSTtJQUNBLE9BQU8sS0FBSztJQUNaLEtBQUssaUJBQVEsT0FBTTs7UUFDZixLQUFLLE1BQU0sT0FBTyxPQUFPO2VBQ3pCLEtBQUssTUFBTSxNQUFNLE9BQU8sT0FBTzs7WUFDbEMsS0FBSzs7O0FBRVYsa0JBQVE7O1dBQ0osSUFBSSxNQUFNLE1BQU0sUUFBUSxTQUFTOzs7QUFFckM7O0lBQ0ksU0FBUyxVQUFVO0lBQ25CLFNBQVM7V0FDVCxJQUFJOzs7QUFFUixnQkFBTTs7a0RBQ0QsT0FBSSxJQUFJLEVBQUUsb0RBQVEsY0FBSzs7ZUFBTSxJQUFJLE9BQU8sU0FBUyxFQUFFO09BQUcsS0FBSzs7Ozs7O1FBTXhEO1FBQ0EsT0FBTyxPQUFPLE1BQU07UUFDRixRQUFsQixTQUFTLFNBQVc7UUFFcEI7UUFDb0IsUUFBcEIsU0FBUyxNQUFNLEVBQU87UUFDRixRQUFwQixTQUFTLE1BQU0sS0FBTyxJQUFJLEVBQUU7UUFDUixRQUFwQixTQUFTLE1BQU0sS0FBTyxTQUFTO1FBQ1EsUUFBdkMsU0FBUyxNQUFNLElBQUksU0FBUyxNQUFNLEtBQU8sSUFBSSxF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
