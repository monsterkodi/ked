var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var again, all, b, began, big, both, bridgeCall, bridged, call, choices, coloredRows, combo, delta, diffed, differ, dir, fakeKitty, fast, file, findPid, found, gamma, gmodes, got, head, hideAll, id, infos, input, inst, inverted, jsFile, k, kittyWin, kodeFile, leave, lines, main, mark, max, mid, modes, n, names, one, only, onlyBg, onlyFg, over, patch, plain, projects, query, queryEd, rel, reply, request, result, s, same, saved, seen, send, sent, sentTo, server, serving, shown, single, slow, small, socket, sources, stat, state, sx, tab, tail, take, text, textOf, texts, title, turns, two, was, writeLock, zero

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


request = function (id, method, params)
{
    return {jsonrpc:'2.0',id:id,method:method,params:params}
}

bridged = function (dir, cwd, opt)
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

bridgeCall = async function (b, id, name, args)
{
    var reply

    b.send(request(id,'tools/call',{name:name,arguments:args}))
    reply = await b.next()
    return reply.result
}

serving = async function (name, opt)
{
    var server

    server = new coco(Object.assign({dir:util.testDir(name),folders:['/work']},opt))
    await server.start()
    return server
}

writeLock = function (dir, pid, folders)
{
    fs.mkdirSync(dir,{recursive:true})
    return fs.writeFileSync(slash.path(dir,`${pid}.json`),JSON.stringify({pid:pid,folders:folders}))
}

findPid = async function (dir, cwd)
{
    var b, lock

    b = new kedbridge({dir:dir,cwd:cwd,input:new stream.PassThrough})
    lock = await b.findKed()
    return (lock != null ? lock.pid : undefined)
}

textOf = function (result)
{
    return result.content[0].text
}

leave = function ()
{
    ked.title.titletabs.clear()
    return ked.newFile()
}

kittyWin = function (id, pid, cmd)
{
    return {id:id,pid:pid,foreground_processes:[{pid:pid,cmdline:[cmd]}]}
}

fakeKitty = function (windows)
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

sentTo = function (calls)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQW1CLGFBQVo7O09BQ1ksV0FBWjtPQUFpQixnQkFBakI7T0FBMkIsWUFBM0I7T0FBaUMsYUFBakM7T0FBd0MsYUFBeEM7O09BQ1ksYUFBWjs7T0FDWSxXQUFaOztPQUNZLFdBQVA7O09BQ08saUJBQU47O09BQ00sWUFBVDtPQUFlLFdBQWY7T0FBb0IsV0FBcEI7T0FBeUIsV0FBekI7O09BQ0EsVUFBQTtJQUFTOztPQUNmLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7OztBQUVsQixvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLEtBQUksS0FBSTs7OztJQUNkLFlBQWEsT0FBTztJQUNwQixhQUFhLE9BQU87SUFDcEIsVUFBVSxTQUFTLGlCQUFnQixNQUFNO0lBQ3pDO0lBQ0E7SUFDQSxRQUFRLEdBQUcsaUJBQVE7Ozs7UUFDZixNQUFNLEtBQUssTUFBTTtZQUNkLFFBQVE7O21CQUFTLFFBQVEsUUFBUTs7OzttQkFBVSxNQUFNLEtBQUs7OztJQUM3RCxRQUFRLFVBQVUsT0FBTyxRQUFRLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLFFBQVEsTUFBTSxNQUFNLE1BQU0sT0FBTyxPQUFPLFFBQVEsSUFBSTtZQUM5RyxlQUFROztlQUFRLE1BQU0sS0FBSyxLQUFLLFVBQVUsT0FBTztNQUNqRCxjQUFROztlQUFTLE1BQU0sS0FBSyxPQUFPO01BQ25DOztnQkFBVSxNQUFNLFNBQVMsUUFBUSxRQUFRLE1BQU0sZUFBZSxrQkFBUzs7bUJBQVksUUFBUSxLQUFLOztNQUNoRzs7UUFBVSxNQUFNLEtBQUs7ZUFBTyxFQUFFO01BQzlCLE9BQVE7OztBQUVaLDZCQUFhLEdBQUUsSUFBRyxNQUFLOzs7O0lBQ25CLEVBQUUsS0FBSyxRQUFRLEdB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
