var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var again, all, b, began, big, both, call, choices, coloredRows, combo, delta, diffed, differ, dir, fast, file, found, gamma, gmodes, got, head, hideAll, id, infos, input, inst, inverted, jsFile, k, kodeFile, lines, main, mark, max, mid, modes, n, names, one, only, onlyBg, onlyFg, over, patch, plain, projects, query, queryEd, rel, reply, result, s, same, saved, seen, send, sent, server, shown, single, slow, small, socket, sources, stat, state, sx, tab, tail, take, text, texts, title, turns, two, was, zero

import config from "../util/config.js"

import coco from "../coco/coco.js"
import kedbridge from "../coco/kedbridge.js"
import kitty from "../coco/kitty.js"
import kedmcp from "../coco/kedmcp.js"
import status from "../coco/status.js"

import prjcts from "../index/prjcts.js"

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

import differfile from "../view/menu/differfile.js"

import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

import fs from "fs"
import net from "net"
import stream from "stream"
import readline from "readline"


function request (id, method, params)
{
    return {jsonrpc:'2.0',id:id,method:method,params:params}
}

function bridged (dir, cwd, opt)
{
    var b, input, output, queue, replies, waiting

    input = new stream.PassThrough
    output = new stream.PassThrough
    replies = readline.createInterface({input:output})
    queue = []
    waiting = []
    replies.on('line',function (line)
    {
        var msg

        msg = JSON.parse(line)
        if (waiting.length)
        {
            return waiting.shift()(msg)
        }
        else
        {
            return queue.push(msg)
        }
    })
    b = new kedbridge(Object.assign({dir:dir,cwd:cwd,pid:4242,session:'s42',input:input,output:output,retryMs:10},opt))
    return {send:function (msg)
    {
        return input.push(JSON.stringify(msg) + '\n')
    },raw:function (text)
    {
        return input.push(text + '\n')
    },next:function ()
    {
        return (queue.length ? Promise.resolve(queue.shift()) : new Promise(function (resolve)
        {
            return waiting.push(resolve)
        }))
    },close:function ()
    {
        input.push(null)
        return b.close()
    },bridge:b}
}

async function bridgeCall (b, id, name, args)
{
    var reply

    b.send(request(id,'tools/call',{name:name,arguments:args}))
    reply = await b.next()
    return reply.result
}

async function serving (name, opt)
{
    var server

    server = new coco(Object.assign({dir:util.testDir(name),folders:['/work']},opt))
    await server.start()
    return server
}

function writeLock (dir, pid, folders)
{
    fs.mkdirSync(dir,{recursive:true})
    return fs.writeFileSync(slash.path(dir,`${pid}.json`),JSON.stringify({pid:pid,folders:folders}))
}

async function findPid (dir, cwd)
{
    var b, lock

    b = new kedbridge({dir:dir,cwd:cwd,input:new stream.PassThrough})
    lock = await b.findKed()
    return (lock != null ? lock.pid : undefined)
}

function textOf (result)
{
    return result.content[0].text
}

function leave ()
{
    ked.title.titletabs.clear()
    return ked.newFile()
}

function kittyWin (id, pid, cmd)
{
    return {id:id,pid:pid,foreground_processes:[{pid:pid,cmdline:[cmd]}]}
}

function fakeKitty (windows)
{
    var calls, dir, fake, name, run

    dir = util.testDir('kitty')
    var list = _k_.list(Object.keys(windows).concat(['other.txt']))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        name = list[_a_]
        fs.writeFileSync(slash.path(dir,name),'')
    }
    calls = []
    run = function (args, input)
    {
        var wins

        calls.push({args:args,input:input})
        if (args[2] === 'ls')
        {
            wins = windows[slash.file(args[1])]
            return Promise.resolve(JSON.stringify([{tabs:[{windows:wins}]}]))
        }
        return Promise.resolve('')
    }
    fake = new kitty({dir:dir,run:run})
    return {kitty:fake,calls:calls,dir:dir}
}

function sentTo (calls)
{
    return calls.filter(function (c)
    {
        return c.args[2] !== 'ls'
    }).map(function (c)
    {
        return c.args.slice(2).concat((c.input ? [c.input] : []))
    })
}
toExport["coco"] = async function ()
{
    await section("socket and lock", async function ()
    {
        dir = util.testDir('coco-lock')
        fs.writeFileSync(slash.path(dir,`${process.pid}.sock`),'stale')
        server = await serving('coco-lock')
        compare(server.socketFile,slash.path(dir,`${process.pid}.sock`))
        compare(JSON.parse(fs.readFileSync(server.lockFile,'utf8')),{pid:process.pid,folders:['/work']})
        await server.setFolders(['/other','/work'])
        compare(JSON.parse(fs.readFileSync(server.lockFile,'utf8')).folders,['/other','/work'])
        await server.stop()
        compare(fs.existsSync(server.socketFile),false)
        compare(fs.existsSync(server.lockFile),false)
    })
    await section("the status of a session", async function ()
    {
        dir = util.testDir('coco-status')
        id = '9676c99d-c416-4c98-835f-b981fb4318e5'
        file = slash.path(dir,`${id}.noon`)
        got = []
        take = function (stats)
        {
            return got.push(stats)
        }
        post.on('coco.status',take)
        stat = new status({dir:dir})
        fs.writeFileSync(file,`session_id  ${id}\ncontext_window\n    used_percentage  11\n`)
        await stat.onFileChange({path:file,change:'modify'})
        compare(got,[{session_id:id,context_window:{used_percentage:11}}])
        await stat.onFileChange({path:file,change:'delete'})
        await stat.onFileChange({path:slash.path(dir,'data.noon'),change:'modify'})
        await stat.onFileChange({path:slash.path(dir,`other/${id}.noon`),change:'modify'})
        compare(got.length,1)
        fs.writeFileSync(file,'')
        await stat.onFileChange({path:file,change:'modify'})
        compare(got.length,1)
        post.removeListener('coco.status',take)
    })
    await section("the tests never reach a real kitty", async function ()
    {
        compare((await kitty.run(['ls'])),null)
        compare((await new kitty().prompt('typed by a test',{startTurn:true})),false)
    })
    await section("the kitty window of claude", async function ()
    {
        k = fakeKitty({'kitty-1':[kittyWin(3,50,'bash'),kittyWin(4,77,'/usr/bin/claude')]})
        socket = `unix:${slash.path(k.dir,'kitty-1')}`
        compare((await k.kitty.findWindow()),{socket:socket,id:4,pid:77})
        compare((await k.kitty.findWindow(50)),{socket:socket,id:3,pid:50})
        await k.kitty.prompt('hi',{startTurn:true})
        compare(sentTo(k.calls),[['send-text','--match','id:4','--stdin','--bracketed-paste','enable','hi'],['send-key','--match','id:4','enter']])
    })
    await section("the prompt text of ked", async function ()
    {
        file = ked.testFile('coco/prompt.txt')
        fs.writeFileSync(file,'one\nalpha\nbeta\n')
        await ked.load('coco/prompt.txt')
        state = ked.editor.state
        state.setCursors([[1,1]])
        compare(kedmcp.promptText(),'alpha')
        state.setSelections([[0,0,2,2]])
        compare(kedmcp.promptText(),'one\nalpha\nbe')
        ked.newFile()
        state.insert('first\nsecond\nthird')
        state.setCursors([[1,1]])
        compare(kedmcp.promptText(),'first\nsecond\nthird')
        state.setSelections([[0,0,3,0]])
        compare(kedmcp.promptText(),'first\nsecond\nthird')
        ked.addMessageTab('note','body one\nbody two\n')
        await ked.loadTab(ked.title.titletabs.tabs[0],'drop')
        state.setCursors([[1,0]])
        compare(kedmcp.promptText(),'body one\nbody two')
        compare(kedmcp.cleanPrompt('\n\n  lead  \n\n\n\npara   \n \n\t\nlast  \n\n\n'),'  lead\n\npara\n\nlast')
        compare(kedmcp.cleanPrompt('a\n\nb'),'a\n\nb')
        compare(kedmcp.cleanPrompt('a\n\n\n\nb'),'a\n\nb')
        compare(kedmcp.cleanPrompt('a  \nb'),'a\nb')
        compare(kedmcp.cleanPrompt('\n \n\t\n'),'')
        compare(kedmcp.cleanPrompt(''),'')
        compare(kedmcp.cleanPrompt('x\r\n\r\n\r\ny'),'x\n\ny')
    })
    await section("hexPrivate", async function ()
    {
        compare(kedmcp.hexPrivate('a\u{F075} b'),'aU+F075 b')
        compare(kedmcp.hexPrivate('\u{E000}\u{F8FF}'),'U+E000U+F8FF')
        compare(kedmcp.hexPrivate('\u{F0361}'),'U+0F0361')
        compare(kedmcp.hexPrivate('\u{10FFFD}'),'U+10FFFD')
        compare(kedmcp.hexPrivate('plain ✔ 🗩 text'),'plain ✔ 🗩 text')
    })
    await section("unhexPrivate", async function ()
    {
        compare(kedmcp.unhexPrivate('aU+F075 b'),'a\u{F075} b')
        compare(kedmcp.unhexPrivate('U+E000U+F8FF'),'\u{E000}\u{F8FF}')
        compare(kedmcp.unhexPrivate('U+0F0361'),'\u{F0361}')
        compare(kedmcp.unhexPrivate('U+F0361'),'\u{F0361}')
        compare(kedmcp.unhexPrivate('U+10FFFD'),'\u{10FFFD}')
        compare(kedmcp.unhexPrivate('U+1F5E9 U+41 U+D800 U+F075'),'U+1F5E9 U+41 U+D800 \u{F075}')
        var list = ['a\u{F075}b','\u{F0361}','\u{10FFFD}\u{E000}','x']
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            s = list[_b_]
            compare(kedmcp.unhexPrivate(kedmcp.hexPrivate(s)),s)
        }
        ked.addMessageTab('messy','\n\n  lead  \n\n\n\npara   \n \n\t\nlast  \n\n\n')
        await ked.loadTab(ked.title.titletabs.tabs[0],'drop')
        compare(kedmcp.promptText(),'  lead\n\npara\n\nlast')
        leave()
    })
    await section("the files opened in ked", async function ()
    {
        one = ked.testFile('coco/one.txt')
        two = ked.testFile('coco/two.txt')
        fs.writeFileSync(one,'one\nalpha\nbeta\n')
        fs.writeFileSync(two,'two\ngamma\ndelta\n')
        server = new coco({dir:util.testDir('coco-query')})
        server.claudeCwd = ked.testDir()
        state = ked.editor.state
        query = async function (args)
        {
            var result

            result = await server.call('queryKedFiles',args)
            return textOf(result)
        }
        await ked.load('coco/two.txt')
        state.setCursors([[0,0]])
        state.insert('x')
        ked.newTab()
        await ked.load('coco/one.txt')
        state.setSelections([])
        state.setCursors([[2,1]])
        text = await query({})
        compare(text,'current  coco/one.txt  line 2')
        state.setSelections([[1,1,2,2]])
        state.setCursors([[2,2]])
        text = await query({})
        compare(text,'current  coco/one.txt  line 3  selected 2-3\n\nselected text:\nlpha\nbe')
        text = await query({tabs:true})
        compare(text,'current  coco/one.txt  line 3  selected 2-3\ntab      coco/two.txt  unsaved\n\nselected text:\nlpha\nbe')
        state.setSelections([])
        text = await query({unsavedChanges:true})
        compare(text,['current  coco/one.txt  line 3','','--- coco/two.txt','+++ coco/two.txt (unsaved)','@@ -1,3 +1,3 @@','-two','+xtwo',' gamma',' delta'].join('\n'))
        state.insert('y')
        text = await query({unsavedChanges:true})
        compare(text.split('\n')[0],'current  coco/one.txt  line 3  unsaved')
        compare(text.includes('+bey'),true)
        compare(text.includes('+xtwo'),true)
        ked.addMessageTab('hello','body')
        text = await query({tabs:true})
        compare(text.split('\n').slice(-1),['tab      message hello'])
        ked.title.titletabs.tabs.pop()
        leave()
    })
    await section("the overlays of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-overlays')})
        query = async function (args)
        {
            var result

            result = await server.call('queryKedOverlays',args)
            return JSON.parse(textOf(result))
        }
        names = ['menu','quicky','browse','saveas','droop','macro','clippo','context','poplist','finder','searcher','replacer','differ']
        hideAll = function ()
        {
            var name

            var list1 = _k_.list(names)
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                name = list1[_c_]
                ked[name].hide()
            }
        }
        file = ked.testFile('coco/overlay.txt')
        fs.writeFileSync(file,'zebra\nquagga\nzebra\nzebra again\n')
        await ked.load('coco/overlay.txt')
        hideAll()
        shown = await query({})
        compare(shown,[])
        ked.quicky.show()
        shown = await query({})
        compare(shown,['quicky'])
        ked.quicky.hide()
        ked.poplist.show({items:['a','b'],pos:[1,1]})
        shown = await query({})
        compare(shown,['poplist'])
        ked.poplist.hide()
        ked.finder.show('zebra')
        shown = await query({})
        compare(shown,['finder'])
        one = await query({overlays:['finder','quicky']})
        compare(Object.keys(one),['finder','quicky'])
        compare(one.quicky,{visible:false})
        compare(one.finder.visible,true)
        compare(one.finder.input,'zebra')
        compare(one.finder.total,3)
        compare(one.finder.filtered,3)
        compare(one.finder.current.row,0)
        compare(one.finder.current.text,' zebra')
        compare(one.finder.rows,[' zebra',' zebra',' zebra again'])
        one = await query({overlays:['finder'],rows:2})
        compare(one.finder.rows,[' zebra',' zebra'])
        compare(one.finder.total,3)
        one = await query({overlays:['finder'],rows:0})
        compare((one.finder.rows != null),false)
        result = await server.call('queryKedOverlays',{overlays:['finder','nope','nada']})
        compare(result.isError,true)
        compare(textOf(result),'no such overlay: nope, nada')
        hideAll()
        leave()
    })
    await section("the posts of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-posts')})
        query = async function (args)
        {
            result = await server.call('queryKedPosts',args)
            return textOf(result)
        }
        post.emit('test.qp.a','one',{n:2})
        post.emit('test.qp.b')
        post.emit('test.qp.c',3)
        text = await query({match:'test.qp'})
        lines = text.split('\n')
        compare(lines.length,3)
        compare(/^#\d+ \d\d:\d\d:\d\d\.\d{3} test\.qp\.a one \{n:2\}$/.test(lines[0]),true)
        compare(/^#\d+ \d\d:\d\d:\d\d\.\d{3} test\.qp\.b$/.test(lines[1]),true)
        compare(/^#\d+ \d\d:\d\d:\d\d\.\d{3} test\.qp\.c 3$/.test(lines[2]),true)
        text = await query({match:'test.qp',amount:1})
        compare(text.split('\n').length,1)
        compare(text.includes('test.qp.c'),true)
        mark = parseInt(lines[0].split(' ')[0].slice(1))
        text = await query({match:'test.qp',since:mark})
        compare(text.split('\n').map(function (l)
        {
            return l.split(' ')[2]
        }),['test.qp.b','test.qp.c'])
        text = await query({match:'test.qp',since:mark + 99999})
        compare(text,`no posts after #${mark + 99999}`)
        text = await query({match:'test.nothing.here'})
        compare(text,'no posts')
        text = await query({amount:3})
        compare(text.split('\n').length,3)
    })
    await section("the keys sent to ked", async function ()
    {
        file = ked.testFile('coco/keys.txt')
        fs.writeFileSync(file,'zebra\nquagga')
        server = new coco({dir:util.testDir('coco-keys')})
        send = async function (args)
        {
            result = await server.call('sendKeys',args)
            return textOf(result)
        }
        state = ked.editor.state
        await ked.load('coco/keys.txt')
        state.setCursors([[0,0]])
        text = await send({keys:['cmd+f','type:zebra']})
        compare(text,'sent 2 keys')
        compare(ked.finder.visible(),true)
        compare(ked.finder.input.current(),'zebra')
        text = await send({keys:['type: x'],screen:true})
        compare(text.includes('zebra x'),true)
        compare(ked.finder.input.current(),'zebra x')
        text = await send({keys:['esc']})
        compare(ked.finder.visible(),false)
        began = Date.now()
        text = await send({keys:['cmd+f','type:ab'],delay:60})
        slow = Date.now() - began
        compare((slow >= 3 * 60),true)
        compare(ked.finder.input.current(),'ab')
        began = Date.now()
        text = await send({keys:['esc','cmd+f','type:abc','esc'],delay:-5})
        fast = Date.now() - began
        compare((fast < 500),true)
        compare(ked.finder.visible(),false)
        text = await send({keys:['esc'],delay:'x'})
        compare(text,'sent 1 keys')
        text = await send({keys:['type:Hi','return','type:you']})
        compare(text,'sent 3 keys')
        compare(state.getText(),'Hi\nyouzebra\nquagga')
        result = await server.call('sendKeys',{keys:['type:no']})
        compare(result.isError,true)
        compare(textOf(result),'unsaved changes')
        var list1 = ['cmd+q','alt+q','ctrl+q','cmd+s','ctrl+s','shift+cmd+s','shift+ctrl+s']
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            combo = list1[_d_]
            result = await server.call('sendKeys',{keys:['type:a',combo]})
            compare(result.isError,true)
            compare(textOf(result),`not allowed: ${combo}`)
        }
        compare(state.getText(),'Hi\nyouzebra\nquagga')
        leave()
    }, true)
    await section("the editors of ked", async function ()
    {
        file = ked.testFile('coco/editors.txt')
        fs.writeFileSync(file,'zebra\nquagga\nzebra again')
        server = new coco({dir:util.testDir('coco-editors')})
        server.claudeCwd = ked.testDir()
        call = async function (name, args)
        {
            result = await server.call(name,args)
            return textOf(result)
        }
        queryEd = async function (args)
        {
            return JSON.parse(await call('queryKedEditor',args))
        }
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'}]
        await ked.load('coco/editors.txt')
        ked.finder.show('zebra')
        main = await queryEd({})
        compare(main.name,'editor')
        compare(main.visible,true)
        same = await queryEd({editor:'editor'})
        compare(same.name,'editor')
        input = await queryEd({editor:'finder_input',from:1,to:1})
        compare(input.name,'finder_input')
        compare(input.file,null)
        compare(input.visible,true)
        compare(input.text,{from:1,to:1,lines:['zebra']})
        choices = await queryEd({editor:'finder_choices',lines:true})
        compare(choices.name,'finder_choices')
        compare(choices.text.lines.includes(' zebra'),true)
        text = await call('queryKedEditor',{editor:'nope'})
        compare(/^no such editor: nope, known: .*\beditor\b/.test(text),true)
        compare(text.includes('finder_input'),true)
        ked.finder.hide()
        differ.show()
        differ.showDiff(patch,'/work',sources,false)
        diffed = await queryEd({editor:'differ_diffed',from:1,to:5})
        compare(diffed.name,'differ_diffed')
        compare(diffed.text.lines.slice(2),['one','TWO','three'])
        gamma = await queryEd({editor:'differ_diffed_gamma',from:1,to:5})
        compare(gamma.name,'differ_diffed_gamma')
        compare(gamma.text.lines.slice(2),['one','two','three'])
        modes = JSON.parse(await call('queryKedModes',{editor:'differ_diffed',modes:['delta','gamma']}))
        compare(modes.delta.active,true)
        compare(modes.delta.solo,false)
        compare(modes.gamma,{active:false})
        gmodes = JSON.parse(await call('queryKedModes',{editor:'differ_diffed_gamma'}))
        compare(gmodes.gamma,true)
        compare(gmodes.delta,false)
        text = await call('queryKedModes',{editor:'nope'})
        compare(text.startsWith('no such editor: nope, known: '),true)
        one = JSON.parse(await call('queryKedOverlays',{overlays:['differ','finder']}))
        compare(one.differ.editors,['differ_input','differ_input2','differ_choices','differ_diffed','differ_diffed_gamma'])
        compare(one.finder.visible,false)
        ked.finder.show('zebra')
        one = JSON.parse(await call('queryKedOverlays',{overlays:['finder']}))
        compare(one.finder.editors,['finder_input','finder_input2','finder_choices'])
        ked.finder.hide()
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        leave()
    })
    await section("the editor of ked", async function ()
    {
        file = ked.testFile('coco/editor.kode')
        fs.writeFileSync(file,'■box\n    go: a ->\n        a + 1')
        server = new coco({dir:util.testDir('coco-editor')})
        server.claudeCwd = ked.testDir()
        query = async function (args)
        {
            result = await server.call('queryKedEditor',args)
            return JSON.parse(textOf(result))
        }
        await ked.load('coco/editor.kode')
        state = ked.editor.state
        state.setSelections([])
        state.setHighlights([])
        state.setCursors([[3,1]])
        one = await query({})
        compare(one.file,'coco/editor.kode')
        compare(one.name,ked.editor.name)
        compare(one.dirty,false)
        compare(one.readOnly,false)
        compare(one.lines,3)
        compare(one.view,{x:0,line:1})
        compare(one.cursor,{line:2,col:4})
        compare(one.cursors,1)
        compare(one.selections,0)
        compare(one.highlights,0)
        compare(one.undo,state.h.length - 1)
        compare(one.redo,0)
        compare(one.wrap,{wrappable:state.wrappable,word:state.wrap.word,ranges:0})
        compare(one.scaling,state.scaling)
        compare(one.features,Object.keys(ked.editor.feats).filter(function (f)
        {
            return ked.editor.feats[f]
        }))
        compare(one.rows,ked.editor.cells.rows)
        compare(one.cols,ked.editor.cells.cols)
        compare(one.totalRows,state.totalRows())
        compare((one.text != null),false)
        compare((one.syntax != null),false)
        state.setCursors([[3,1],[0,2]])
        state.setSelections([[0,0,3,0],[4,2,7,2]])
        state.setHighlights([[1,1,3]])
        one = await query({cursors:true,selections:true,highlights:true})
        compare(one.cursors,[[2,4],[3,1]])
        compare(one.selections,[[1,1,1,4],[3,5,3,8]])
        compare(one.highlights,[[2,2,4]])
        one = await query({})
        compare(one.cursors,2)
        compare(one.selections,2)
        compare(one.highlights,1)
        one = await query({lines:true})
        compare(one.text,{from:1,to:3,lines:['■box','    go: a ->','        a + 1']})
        one = await query({from:2,to:2})
        compare(one.text,{from:2,to:2,lines:['    go: a ->']})
        one = await query({from:2})
        compare(one.text,{from:2,to:3,lines:['    go: a ->','        a + 1']})
        one = await query({from:0,to:99})
        compare(one.text,{from:1,to:3,lines:['■box','    go: a ->','        a + 1']})
        one = await query({from:5})
        compare(one.text,{from:5,to:3,lines:[]})
        state.setCursors([[0,0]])
        sx = ked.editor.syntaxAtPos([0,0])
        one = await query({syntax:true})
        compare(one.syntax,{line:1,col:1,class:sx.class,color:sx.color})
        state.setCursors([[2,1]])
        sx = ked.editor.syntaxAtPos([2,1])
        one = await query({syntax:true})
        compare(one.syntax,{line:2,col:3,class:sx.class,color:sx.color})
        state.setCursors([[4,0]])
        sx = ked.editor.syntaxAtPos([3,0])
        one = await query({syntax:true})
        compare(one.syntax,{line:1,col:4,class:sx.class,color:sx.color})
        state.setCursors([[20,0]])
        one = await query({syntax:true})
        compare(one.syntax,null)
        state.setSelections([])
        state.setHighlights([])
        state.setCursors([[0,0]])
        leave()
    })
    await section("the index of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-index')})
        server.claudeCwd = ked.testDir()
        query = async function (args)
        {
            result = await server.call('queryKedIndex',args)
            return textOf(result)
        }
        dir = util.testDir('coco-idx')
        kodeFile = slash.path(dir,'a.kode')
        jsFile = slash.path(dir,'a.js')
        fs.writeFileSync(kodeFile,`■zalpha□base
    zgo: a ->
        post.emit 'idx.one' a b
    zlater: ◯->
    @zmake: ->

ztop = x -> x

post.on 'idx.two' zalpha.zgo
post.on 'other.three' zalpha.zgo`)
        fs.writeFileSync(jsFile,"class zalpha\n{\n    zgo() {}\n}\n")
        await ked.indexer.index(kodeFile)
        await ked.indexer.index(jsFile)
        rel = slash.relative(dir,ked.testDir())
        saved = config.data
        config.data = {searcher:{exclude:['js']}}
        text = await query({classes:['zalpha']})
        compare(text,`class zalpha ${rel}/a.kode:1 □base\n  2 zgo\n  4 ◯zlater\n  5 @zmake`)
        text = await query({classes:['zalpha','nope'],all:true})
        compare(text.includes(`class zalpha ${rel}/a.js:1`),true)
        compare(text.includes(`class zalpha ${rel}/a.kode:1`),true)
        compare(text.endsWith('no class: nope'),true)
        text = await query({funcs:['zgo','ztop','nope']})
        compare(text,`zgo ${rel}/a.kode:2 zalpha\nztop ${rel}/a.kode:7\nno func: nope`)
        text = await query({funcs:['zlater','zmake']})
        compare(text,`zlater ${rel}/a.kode:4 zalpha ◯\nzmake ${rel}/a.kode:5 zalpha @`)
        text = await query({posts:['idx.']})
        compare(text,`emit idx.one ${rel}/a.kode:3 a b\non idx.two ${rel}/a.kode:9 zalpha.zgo`)
        text = await query({posts:['idx.two','zzz']})
        compare(text,`on idx.two ${rel}/a.kode:9 zalpha.zgo\nno post: zzz`)
        text = await query({})
        compare(text.includes(`${rel}/a.kode: zalpha`),true)
        compare(text.includes(`${rel}/a.js`),false)
        text = await query({all:true})
        compare(text.includes(`${rel}/a.js: zalpha`),true)
        prjcts.projects[dir] = {dir:dir,files:[kodeFile,jsFile,slash.path(dir,'b.md')]}
        prjcts.allFiles[kodeFile] = dir
        prjcts.allFiles[jsFile] = dir
        text = await query({files:kodeFile})
        compare(text,'a.kode\nb.md')
        text = await query({files:kodeFile,all:true})
        compare(text,'a.kode\na.js\nb.md')
        text = await query({files:kodeFile,match:'.js'})
        compare(text,'')
        text = await query({files:kodeFile,match:'.js',all:true})
        compare(text,'a.js')
        text = await query({dir:kodeFile})
        compare(text,dir)
        text = await query({files:kodeFile,dir:kodeFile})
        compare(text,`a.kode\nb.md\n${dir}`)
        result = await server.call('queryKedIndex',{dir:'/nowhere/at/all'})
        compare(result.isError,true)
        compare(textOf(result),'no project for /nowhere/at/all')
        delete prjcts.projects[dir]
        delete prjcts.allFiles[kodeFile]
        delete prjcts.allFiles[jsFile]
        ked.indexer.removeFile(kodeFile)
        ked.indexer.removeFile(jsFile)
        config.data = saved
    })
    await section("the diff in the differ overlay", async function ()
    {
        server = new coco({dir:util.testDir('coco-differ')})
        query = async function (args)
        {
            result = await server.call('queryKedOverlays',args)
            return JSON.parse(textOf(result))
        }
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'}]
        differ.hide()
        differ.show()
        one = await query({overlays:['differ']})
        compare(one.differ.view,'list')
        compare((one.differ.diff != null),false)
        differ.showDiff(patch,'/work',sources,false)
        one = await query({overlays:['differ']})
        compare(one.differ.view,'diff')
        compare(one.differ.diff.variant,'commit')
        compare(one.differ.diff.solo,false)
        compare(one.differ.diff.side,'new')
        compare(one.differ.diff.files,['f.txt'])
        compare(one.differ.diff.cursor,0)
        compare(one.differ.diff.top,0)
        compare(one.differ.diff.new,['   f.txt ','','one','TWO','three'])
        compare(one.differ.diff.old,['   f.txt ','','one','two','three'])
        one = await query({overlays:['differ'],rows:3})
        compare(one.differ.diff.new,['   f.txt ','','one'])
        compare(one.differ.diff.old,['   f.txt ','','one'])
        one = await query({overlays:['differ'],rows:0})
        compare((one.differ.diff.new != null),false)
        compare((one.differ.diff.old != null),false)
        differ.showDiff(patch,'/work',sources,true)
        one = await query({overlays:['differ']})
        compare(one.differ.diff.solo,true)
        compare((one.differ.diff.old != null),false)
        differ.diffOnly = true
        one = await query({overlays:['differ']})
        compare(one.differ.diff.variant,'file')
        differ.diffOnly = false
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        one = await query({overlays:['differ']})
        compare(one.differ,{visible:false})
    })
    await section("the differ leaves keys to the focused view", async function ()
    {
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'}]
        differ.show()
        differ.showDiff(patch,'/work',sources,false)
        differ.diffed.grabFocus()
        compare(differ.onKey('down',{combo:'down'}),true)
        ked.editor.grabFocus()
        compare(differ.onKey('down',{combo:'down'}),false)
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        leave()
    })
    await section("the differ counts files and ghunks", async function ()
    {
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three','diff --git a/g.txt b/g.txt','--- a/g.txt','+++ b/g.txt','@@ -1,1 +1,1 @@','-a','+b','@@ -9,1 +9,1 @@','-c','+d'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'},{old:'a\n',new:'b\n'}]
        texts = function ()
        {
            return differ.mainInfo().map(function (b)
            {
                return b.text
            })
        }
        differ.show()
        differ.input.set('▸')
        differ.showDiff(patch,'/work',sources,false)
        ked.editor.grabFocus()
        compare(texts(),['2 files','3 ghunks'])
        differ.diffed.grabFocus()
        compare(texts(),['1/2 files','1/3 ghunks'])
        differ.diffed.state.setCursors([[0,differ.diffed.state.s.lines.length - 1]])
        compare(texts(),['2/2 files','3/3 ghunks'])
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        leave()
    })
    await section("the differ jumps from a file header", async function ()
    {
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/src/f.txt b/src/f.txt','--- a/src/f.txt','+++ b/src/f.txt','@@ -1,1 +1,1 @@','-a','+b'].join('\n'))
        sources = [{old:'a\n',new:'b\n'}]
        sent = []
        differ.show()
        differ.showDiff(patch,'/work',sources,false)
        differ.diffed.grabFocus()
        differ.draw()
        delta = mode.get(differ.diffed.state,'delta')
        delta.activate = function (action, path)
        {
            return sent.push([action,path])
        }
        state = differ.diffed.state
        state.setCursors([[differfile.bubbleCol('src/f.txt'),0]])
        differ.onKey('return',{combo:'return'})
        state.setCursors([[4,0]])
        differ.onKey('return',{combo:'return'})
        delete delta.activate
        compare(sent,[['file','/work/src/f.txt'],['dir','/work/src']])
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        leave()
    })
    await section("the differ searches its delta pane", async function ()
    {
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three','diff --git a/g.txt b/g.txt','--- a/g.txt','+++ b/g.txt','@@ -1,1 +1,1 @@','-a','+one more','@@ -9,1 +9,1 @@','-c','+d'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'},{old:'a\n',new:'one more\n'}]
        tab = function ()
        {
            return differ.onKey('tab',{combo:'tab'})
        }
        infos = function ()
        {
            return differ.subInfo().map(function (b)
            {
                return b.text
            })
        }
        differ.show()
        differ.diffOnly = true
        differ.input.set('▸')
        differ.showDiff(patch,'/work',sources,false)
        differ.input.grabFocus()
        tab()
        compare(differ.input2.hasFocus(),true)
        ked.type('TWO',differ.input2)
        compare(differ.diffed.state.s.highlights.length,1)
        compare(differ.diffed.state.mainCursor(),[0,3])
        compare(infos(),['1/1'])
        differ.input2.set('')
        differ.diffed.state.setCursors([[0,0]])
        ked.type('one',differ.input2)
        compare(differ.diffed.state.s.highlights.length,2)
        compare(differ.diffed.state.mainCursor()[1],2)
        compare(infos(),['1/2'])
        differ.onInput2Action('down','one')
        compare(differ.diffed.state.mainCursor()[1] > 2,true)
        compare(infos(),['2/2'])
        differ.onInput2Action('up','one')
        compare(infos(),['1/2'])
        tab()
        compare(differ.diffed.hasFocus(),true)
        tab()
        compare(differ.input.hasFocus(),true)
        differ.diffOnly = false
        differ.input2.set('')
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        leave()
    })
    await section("the differ history leaves keys to the focused view", async function ()
    {
        differ = ked.differ
        differ.show()
        compare(differ.diffed.hidden(),true)
        compare(differ.onKey('down',{combo:'down'}),true)
        differ.choices.grabFocus()
        compare(differ.onKey('down',{combo:'down'}),true)
        differ.input2.grabFocus()
        compare(differ.onKey('down',{combo:'down'}),true)
        ked.editor.grabFocus()
        compare(differ.onKey('down',{combo:'down'}),false)
        ked.dircol.dirtree.grabFocus()
        compare(differ.onKey('down',{combo:'down'}),false)
        differ.hide()
        leave()
    })
    await section("the modes of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-modes')})
        query = async function (args)
        {
            result = await server.call('queryKedModes',args)
            return JSON.parse(textOf(result))
        }
        state = ked.editor.state
        was = mode.isActive(state,'novim')
        if (was)
        {
            mode.stop(state,'novim')
        }
        all = await query({})
        compare(Object.keys(all),mode.names())
        compare(all.novim,false)
        mode.start(state,'novim')
        all = await query({})
        compare(all.novim,true)
        one = await query({modes:['novim']})
        compare(Object.keys(one),['novim'])
        compare(one.novim.active,true)
        compare(one.novim.searchText,'')
        compare(one.novim.name,'novim')
        compare((one.novim.state != null),false)
        compare((one.novim.exHistory != null),false)
        mode.get(state,'novim').searchText = 'x'.repeat(500)
        one = await query({modes:['novim']})
        compare(one.novim.searchText,'…502 chars')
        inst = mode.get(state,'novim')
        inst.searchText = ''
        inst.nested = {a:[1,'b'],c:{d:true}}
        inst.mixed = [1,{e:new Map}]
        inst.deep = {a:{b:{c:1}}}
        inst.holes = {a:null}
        one = await query({modes:['novim']})
        compare(one.novim.nested,{a:[1,'b'],c:{d:true}})
        compare((one.novim.mixed != null),false)
        compare((one.novim.deep != null),false)
        compare((one.novim.holes != null),false)
        mode.stop(state,'novim')
        one = await query({modes:['novim']})
        compare(one.novim.active,false)
        compare(one.novim.name,'novim')
        result = await server.call('queryKedModes',{modes:['novim','nope','nada']})
        compare(result.isError,true)
        compare(textOf(result),'no such mode: nope, nada')
        if (was)
        {
            mode.start(state,'novim')
        }
    })
    await section("the config of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-config')})
        query = async function (args)
        {
            result = await server.call('queryKedConfig',args)
            return textOf(result)
        }
        saved = config.data
        config.data = {zen:{enable:true},fishy:{ipc:false},name:'ked',list:['a','b'],sourceFileExtensions:['kode','js']}
        text = await query({})
        compare(text,'{"zen":{"enable":true},"fishy":{"ipc":false},"name":"ked","list":["a","b"]}')
        text = await query({value:'sourceFileExtensions'})
        compare(text,'["kode","js"]')
        text = await query({values:['name','sourceFileExtensions']})
        compare(text,'{"name":"ked","sourceFileExtensions":["kode","js"]}')
        text = await query({value:'zen.enable'})
        compare(text,'true')
        text = await query({value:'name'})
        compare(text,'"ked"')
        text = await query({value:'zen'})
        compare(text,'{"enable":true}')
        text = await query({values:['name','fishy.ipc']})
        compare(text,'{"name":"ked","fishy.ipc":false}')
        text = await query({value:'list',values:['name']})
        compare(text,'{"list":["a","b"],"name":"ked"}')
        result = await server.call('queryKedConfig',{value:'nope'})
        compare(result.isError,true)
        compare(textOf(result),'no such key: nope')
        result = await server.call('queryKedConfig',{values:['name','a.b','zen.x']})
        compare(result.isError,true)
        compare(textOf(result),'no such key: a.b, zen.x')
        config.data = saved
    })
    await section("the screen of ked", async function ()
    {
        file = ked.testFile('coco/screen.txt')
        fs.writeFileSync(file,'zebra\nquagga\n')
        server = new coco({dir:util.testDir('coco-screen')})
        query = async function (args)
        {
            result = await server.call('queryKedScreen',args)
            return textOf(result)
        }
        await ked.load('coco/screen.txt')
        ked.draw()
        plain = await query({})
        compare(plain.includes('zebra'),true)
        compare(plain.includes('quagga'),true)
        compare(plain.includes('\x1b'),false)
        compare(plain.split('\n').length,ked.t.rows())
        both = await query({fg:true,bg:true})
        compare(both.includes('\x1b[48;2;'),true)
        compare(both.includes('\x1b[38;2;'),true)
        all = plain.split('\n')
        head = await query({from:1,to:2})
        compare(head.split('\n'),all.slice(0,2))
        tail = await query({from:all.length - 1})
        compare(tail.split('\n'),all.slice(all.length - 2))
        mid = await query({from:2,to:2})
        compare(mid,all[1])
        over = await query({from:all.length - 1,to:9999})
        compare(over.split('\n'),all.slice(all.length - 2))
        inverted = await query({from:5,to:2})
        compare(inverted,'')
        coloredRows = await query({fg:true,from:1,to:1})
        compare(coloredRows.split('\n').length,1)
        compare(coloredRows.includes('\x1b[38;2;'),true)
        zero = await query({from:0,to:1})
        compare(zero,all[0])
        max = kedmcp.SCREEN_MAX
        kedmcp.SCREEN_MAX = coloredRows.length + 1
        big = await query({fg:true})
        compare(big.startsWith('screen too large'),true)
        compare(big.includes('from and to'),true)
        small = await query({fg:true,from:1,to:1})
        compare(small.startsWith('screen too large'),false)
        kedmcp.SCREEN_MAX = max
        onlyFg = await query({fg:true})
        compare(onlyFg.includes('\x1b[38;2;'),true)
        compare(onlyFg.includes('\x1b[48;2;'),false)
        onlyBg = await query({bg:true})
        compare(onlyBg.includes('\x1b[48;2;'),true)
        compare(onlyBg.includes('\x1b[38;2;'),false)
        compare(plain.includes('\nimages\n'),false)
        ked.t.write('\x1b_Gq=2,a=d,d=A\x1b\\')
        text = await query({img:true})
        compare(text.endsWith('\n\nimages\nnone'),true)
        ked.t.setCursor(4,2)
        ked.t.write('\x1b_Gq=1,a=p,i=9,p=1,X=1,Y=2,w=40,h=20,z=5,C=1\x1b\\')
        ked.t.setCursor(0,0)
        ked.t.write('\x1b_Gq=1,a=p,i=10,p=3,X=0,Y=0,w=8,h=16,z=1,C=1\x1b\\')
        ked.t.imgNames[9] = 'testimg'
        text = await query({img:true})
        compare(text.endsWith('\n\nimages\nimage id 10 pl 3 row 1 col 1 8x16px +0,0 z1\ntestimg id 9 pl 1 row 3 col 5 40x20px +1,2 z5'),true)
        text = await query({img:true,fg:true})
        compare(text.includes('\x1b[38;2;'),true)
        compare(text.endsWith('z1\ntestimg id 9 pl 1 row 3 col 5 40x20px +1,2 z5'),true)
        ked.t.imgNames[20] = 'strip'
        for (n = 0; n < 5; n++)
        {
            ked.t.setCursor(7,4 + n)
            ked.t.write(`\x1b_Gq=1,a=p,i=20,p=${n + 1},X=0,Y=${n},z=0,C=1\x1b\\`)
        }
        ked.t.setCursor(8,4)
        ked.t.write('\x1b_Gq=1,a=p,i=20,p=9,X=0,Y=0,z=0,C=1\x1b\\')
        text = await query({img:true})
        compare(text.endsWith('z1\ntestimg id 9 pl 1 row 3 col 5 40x20px +1,2 z5\nstrip ×6 rows 5-9 cols 8-9'),true)
        text = await query({imgs:['strip']})
        compare(text.endsWith('z5\nstrip id 20 pl 1 row 5 col 8 0x0px +0,0 z0\nstrip id 20 pl 9 row 5 col 9 0x0px +0,0 z0\nstrip id 20 pl 2 row 6 col 8 0x0px +0,1 z0\nstrip id 20 pl 3 row 7 col 8 0x0px +0,2 z0\nstrip id 20 pl 4 row 8 col 8 0x0px +0,3 z0\nstrip id 20 pl 5 row 9 col 8 0x0px +0,4 z0'),true)
        compare(text.includes('strip ×'),false)
        ked.t.write('\x1b_Gq=2,a=d,d=A\x1b\\')
        delete ked.t.imgNames[9]
        delete ked.t.imgNames[20]
        leave()
    })
}
toExport["coco"]._section_ = true
toExport["kedbridge"] = async function ()
{
    await section("finds its ked", async function ()
    {
        dir = util.testDir('coco-locks')
        writeLock(dir,process.pid,['/work'])
        writeLock(dir,process.ppid,['/work/deep'])
        writeLock(dir,2147483646,['/work/deep/x'])
        fs.writeFileSync(slash.path(dir,'junk.json'),'{oops')
        fs.writeFileSync(slash.path(dir,'other.txt'),'')
        fs.utimesSync(slash.path(dir,`${process.pid}.json`),1000,1000)
        compare((await findPid(dir,'/work/deep/x')),process.ppid)
        compare((await findPid(dir,'/work/deep')),process.ppid)
        compare((await findPid(dir,'/work/other')),process.pid)
        compare((await findPid(dir,'/workers')),process.ppid)
        compare((await findPid(dir,'/elsewhere')),process.ppid)
        compare((await findPid(slash.path(dir,'none'),'/work')),undefined)
        b = new kedbridge({dir:dir,cwd:'/work/deep',input:new stream.PassThrough})
        found = await b.findKed()
        compare(found.socket,slash.path(dir,`${process.ppid}.sock`))
    })
    await section("lists its tools without ked", async function ()
    {
        b = bridged(util.testDir('coco-empty'),'/work')
        b.send(request(1,'initialize',{protocolVersion:'2025-11-25'}))
        reply = await b.next()
        compare(reply.result.serverInfo.name,'ked')
        compare(reply.result.protocolVersion,'2025-11-25')
        compare(reply.result.capabilities,{tools:{listChanged:true}})
        b.send({jsonrpc:'2.0',method:'notifications/initialized'})
        b.send(request(2,'ping'))
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',id:2,result:{}})
        b.send(request(3,'tools/list'))
        reply = await b.next()
        b.send(request(4,'nope'))
        reply = await b.next()
        compare(reply.error,{code:-32601,message:'method not found: nope'})
        b.raw('{oops')
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',id:null,error:{code:-32700,message:'parse error'}})
        result = await bridgeCall(b,5,'revealFile',{filePath:'/work/a.kode'})
        compare(result,{content:[{type:'text',text:'ked is not running'}],isError:true})
        b.close()
    })
    await section("follows the tools of a restarted ked", async function ()
    {
        server = await serving('coco-restart')
        b = bridged(server.dir,'/work')
        b.send(request(1,'tools/list'))
        reply = await b.next()
        await server.stop()
        only = {only:{description:'the only tool',inputSchema:{type:'object'}}}
        again = await serving('coco-restart',{tools:only})
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        b.send(request(2,'tools/list'))
        reply = await b.next()
        compare(reply.result.tools,[{name:'only',description:'the only tool',inputSchema:{type:'object'}}])
        await again.stop()
        b.close()
    })
    await section("reconnects to a ked that comes back late", async function ()
    {
        server = await serving('coco-late')
        b = bridged(server.dir,'/work',{retries:2,slowMs:20})
        b.send(request(1,'tools/list'))
        reply = await b.next()
        await server.stop()
        await sleep(100)
        projects = util.testDir('coco-late-projects')
        fs.mkdirSync(slash.path(projects,'-work'),{recursive:true})
        fs.writeFileSync(slash.path(projects,'-work','s42.jsonl'),'')
        again = await serving('coco-late',{projects:projects,tools:{only:{description:'the only tool',inputSchema:{type:'object'}}}})
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        compare(again.claudeCwd,'/work')
        compare(again.claudeSession,'s42')
        await again.stop()
        b.close()
    })
    await section("names the session of the newest transcript", async function ()
    {
        projects = util.testDir('coco-newest')
        dir = slash.path(projects,'-work')
        fs.mkdirSync(dir,{recursive:true})
        fs.writeFileSync(slash.path(dir,'old.jsonl'),'')
        fs.writeFileSync(slash.path(dir,'fresh.jsonl'),'')
        fs.utimesSync(slash.path(dir,'old.jsonl'),1,1)
        server = await serving('coco-newest',{projects:projects})
        seen = []
        take = function (session)
        {
            if (_k_.isStr(session))
            {
                return seen.push(session)
            }
        }
        post.on('coco.session',take)
        server.follow('/work')
        server.pollFeed()
        server.pollFeed()
        compare(seen,['fresh'])
        server.unfollow()
        server.follow('/work','old')
        server.pollFeed()
        compare(seen,['fresh','old'])
        server.unfollow()
        post.removeListener('coco.session',take)
        await server.stop()
    })
    await section("calls the tools of ked", async function ()
    {
        await ked.load('files/text/multi.txt')
        file = ked.testPath('files/text/ipsum.txt')
        server = await serving('coco-ked')
        b = bridged(server.dir,'/work')
        result = await bridgeCall(b,1,'revealFile',{filePath:file,line:3,endLine:4})
        compare(result,{content:[{type:'text',text:`Revealed ${file}:3`}]})
        compare(server.claudePid,4242)
        compare(server.claudeCwd,'/work')
        compare(ked.currentFile,file)
        state = ked.editor.state
        compare(state.mainCursor(),[0,2])
        compare(state.s.selections,[[0,2,kseg.str(state.s.lines[3]).length,3]])
        result = await bridgeCall(b,2,'revealFile',{filePath:file,line:99})
        compare(state.mainCursor(),[0,state.s.lines.length - 1])
        compare(state.s.selections,[])
        result = await bridgeCall(b,3,'revealFile',{filePath:ked.testPath('files/text/nope.txt')})
        compare(result,{content:[{type:'text',text:`no such file: ${ked.testPath('files/text/nope.txt')}`}],isError:true})
        compare(ked.currentFile,file)
        single = ked.testPath('files/text/single.txt')
        result = await bridgeCall(b,9,'revealFiles',{files:[{filePath:ked.testPath('files/text/multi.txt'),line:2},{filePath:ked.testPath('files/text/nope.txt')},{filePath:single}]})
        compare(textOf(result).split('\n'),[`Revealed ${ked.testPath('files/text/multi.txt')}:2`,`no such file: ${ked.testPath('files/text/nope.txt')}`,`Revealed ${single}:1`])
        compare(ked.currentFile,single)
        compare(ked.title.titletabs.paths().map(function (f)
        {
            return slash.file(f)
        }).sort(),['ipsum.txt','multi.txt'])
        ked.title.titletabs.clear()
        result = await bridgeCall(b,10,'revealFiles',{files:[]})
        compare(result,{content:[{type:'text',text:'no files'}],isError:true})
        result = await bridgeCall(b,4,'nope',{})
        compare(result,{content:[{type:'text',text:'unknown tool: nope'}],isError:true})
        result = await bridgeCall(b,5,'showMessage',{title:'built'})
        compare(result,{content:[{type:'text',text:'message shown'}]})
        title = ked.title.msg
        compare(title.text,'built')
        compare(title.symbol,'')
        compare(ked.title.msgTimer,undefined)
        ked.title.clearMessage()
        turns = ked.nutshell.turns
        compare(turns.msgs.slice(-1)[0].text,'built')
        compare(turns.msgs.slice(-1)[0].symbol,title.symbol)
        turns.clear()
        result = await bridgeCall(b,6,'showMessage',{title:'long',body:'one\ntwo'})
        compare(title.text,undefined)
        compare(turns.msgs.length,1)
        compare(turns.msgs[0].text,'long')
        compare(turns.msgs[0].body,'one\ntwo')
        turns.clear()
        compare(ked.title.titletabs.tabs.map(function (t)
        {
            return t.label
        }),['long'])
        ked.title.titletabs.clear()
        result = await bridgeCall(b,7,'showDiff',{rev:'HEAD'})
        compare(result,{content:[{type:'text',text:'not in a git repo: /work'}],isError:true})
        await server.stop()
        result = await bridgeCall(b,8,'revealFile',{filePath:file})
        compare(textOf(result),'ked is not running')
        b.close()
        leave()
    }, true)
}
toExport["kedbridge"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQW1CLGFBQVo7O09BQ1ksV0FBWjtPQUFpQixnQkFBakI7T0FBMkIsWUFBM0I7T0FBaUMsYUFBakM7T0FBd0MsYUFBeEM7O09BQ1ksYUFBWjs7T0FDWSxXQUFaOztPQUNZLFdBQVA7O09BQ08saUJBQU47O09BQ00sWUFBVDtPQUFlLFdBQWY7T0FBb0IsV0FBcEI7T0FBeUIsV0FBekI7O09BQ0EsVUFBQTtJQUFTOztPQUNmLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7OztTQUVsQixTQUFVLElBQUcsUUFBTzs7WUFBVSxRQUFRLE1BQU0sR0FBRyxHQUFHLE9BQU8sT0FBTyxPQUFPOzs7U0FFdkUsU0FBVSxLQUFJLEtBQUk7Ozs7SUFDZCxZQUFhLE9BQU87SUFDcEIsYUFBYSxPQUFPO0lBQ3BCLFVBQVUsU0FBUyxpQkFBZ0IsTUFBTTtJQUN6QztJQUNBO0lBQ0EsUUFBUSxHQUFHLGlCQUFROzs7O1FBQ2YsTUFBTSxLQUFLLE1BQU07WUFDZCxRQUFROzttQkFBUyxRQUFRLFFBQVE7Ozs7bUJBQVUsTUFBTSxLQUFLOzs7SUFDN0QsUUFBUSxVQUFVLE9BQU8sUUFBUSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxRQUFRLE1BQU0sTUFBTSxNQUFNLE9BQU8sT0FBTyxRQUFRLElBQUk7WUFDOUcsZUFBUTs7ZUFBUSxNQUFNLEtBQUssS0FBSyxVQUFVLE9BQU87TUFDakQsY0FBUTs7ZUFBUyxNQUFNLEtBQUssT0FBTztNQUNuQzs7Z0JBQVUsTUFBTSxTQUFTLFFBQVEsUUFBUSxNQUFNLGVBQWUsa0JBQVM7O21CQUFZLFFBQVEsS0FBSzs7TUFDaEc7O1FBQVUsTUFBTSxLQUFLO2VBQU8sRUFBRTtNQUM5QixPQUFROzs7ZUFFWixZQUFhLEdBQUUsSUFBRyxNQUFLOzs7O0lBQ25CLEVBQUUsS0FBSyxRQUFRLEdBQUcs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
