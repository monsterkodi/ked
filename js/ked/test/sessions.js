var toExport = {}
var acts, ai, answer, bash, body, dir, done, edit, file, fixture, full, got, grab, grabSession, grabUpdate, hunks, i, line, lineInfo, live, msg, msgs, name, named, old, one, other, proj, prompt, reader, ref, result, root, server, spare, src, stop, summary, time, tool, touch, two, ups, user, write

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util
let post = kxk.post

import harness from "../util/harness.js"

import sessions from "../coco/sessions.js"
import coco from "../coco/coco.js"


fixture = function ()
{
    return ked.testPath('files/coco/session.jsonl')
}

lineInfo = function (file, needle)
{
    var from, index, text, to

    text = fs.readFileSync(file).toString()
    index = text.indexOf(needle)
    from = text.lastIndexOf('\n',index) + 1
    to = text.indexOf('\n',index)
    return {offset:Buffer.byteLength(text.slice(0,from)),length:Buffer.byteLength(text.slice(from,to))}
}
toExport["sessions"] = async function ()
{
    await section("the project folder of a working directory", async function ()
    {
        compare(sessions.mangle('/home/kodi/s/ked'),'-home-kodi-s-ked')
        compare(sessions.mangle('/a/b.c_d e'),'-a-b-c-d-e')
        compare(sessions.projectDir('/home/kodi/s/ked').endsWith('/.claude/projects/-home-kodi-s-ked'),true)
        dir = util.testDir('sessions-latest')
        fs.rmSync(dir,{recursive:true,force:true})
        fs.mkdirSync(dir,{recursive:true})
        compare(sessions.latest(dir),undefined)
        var list = ['old.jsonl','new.jsonl','note.txt']
        for (i = 0; i < list.length; i++)
        {
            name = list[i]
            file = slash.path(dir,name)
            fs.writeFileSync(file,'{}\n')
            time = new Date(Date.now() - (10 - i) * 1000)
            fs.utimesSync(file,time,time)
        }
        compare(sessions.latest(dir),slash.path(dir,'new.jsonl'))
        compare(sessions.latest(slash.path(dir,'missing')),undefined)
        fs.rmSync(dir,{recursive:true,force:true})
    })
    await section("titles", async function ()
    {
        compare(sessions.title('one line'),'one line')
        compare(sessions.title('\n\n  first  \nsecond'),'first')
        compare(sessions.title(''),'')
        compare(sessions.title(5),'')
        compare(sessions.toolTitle('Edit',{file_path:'/p/a.kode'}),'a.kode')
        compare(sessions.toolTitle('Bash',{description:'list',command:'ls'}),'list')
        compare(sessions.toolTitle('Bash',{command:'ls -la\nmore'}),'ls -la')
        compare(sessions.toolTitle('Grep',{pattern:'foo'}),'foo')
        compare(sessions.toolTitle('ToolSearch',{query:'x'}),'ToolSearch')
        compare(sessions.toolTitle('Bash'),'Bash')
    })
    await section("the entries that become turns", async function ()
    {
        user = function (content, extra)
        {
            return Object.assign({type:'user',uuid:'u',timestamp:'2026-12-11T05:00:00.000Z',message:{content:content}},((extra != null ? extra : {})))
        }
        ai = function (block, extra)
        {
            return Object.assign({type:'assistant',uuid:'a',timestamp:'2026-12-11T05:00:00.000Z',message:{content:[block]}},((extra != null ? extra : {})))
        }
        ref = {file:'f',offset:5,length:7}
        msg = sessions.turnOf(user('hello\nworld'),ref)
        compare(msg.text,'hello')
        compare(msg.type,'task')
        compare(msg.time,Date.parse('2026-12-11T05:00:00.000Z'))
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'prompt'})
        compare(sessions.turnOf(user('what is this?'),ref).type,'ask')
        compare(sessions.turnOf(user('do it. why not?\nok'),ref).type,'ask')
        compare(sessions.isQuestion('how does this work?'),true)
        compare(sessions.isQuestion('first. is it done? yes'),true)
        compare(sessions.isQuestion('what (really)?'),true)
        compare(sessions.isQuestion('why??'),true)
        compare(sessions.isQuestion("a '?' is no question"),false)
        compare(sessions.isQuestion('use ? here'),false)
        compare(sessions.isQuestion('a ? b : c'),false)
        compare(sessions.isQuestion('open a.com/x?y=1 now'),false)
        compare(sessions.isQuestion('x = a?.b'),false)
        compare(sessions.isQuestion('the `a ok?` call'),false)
        compare(sessions.isQuestion('see\n```\nok?\n```\ndone'),false)
        compare(sessions.isQuestion(''),false)
        compare(sessions.turnOf(user([{type:'text',text:'as list'}]),ref).text,'as list')
        compare(sessions.turnOf(user('<system-reminder>x</system-reminder>'),ref),null)
        compare(sessions.turnOf(user('\n\n<pasted_content id="1">\nfirst line\nsecond\n</pasted_content id="1">'),ref).text,'first line')
        compare(sessions.turnOf(user([{type:'text',text:'[Request interrupted by user]'}]),ref),null)
        compare(sessions.turnOf(user('x',{isMeta:true}),ref),null)
        compare(sessions.turnOf(user('   '),ref),null)
        compare(sessions.turnOf(user([{type:'tool_result',tool_use_id:'t',content:'r'}]),ref),null)
        msg = sessions.turnOf(ai({type:'text',text:'Answer.\nMore'}),ref)
        compare(msg.text,'Answer.')
        compare(msg.type,'answer')
        msg = sessions.turnOf(ai({type:'tool_use',id:'t1',name:'Edit',input:{file_path:'/a/b.kode'}}),ref)
        compare(msg.text,'b.kode')
        compare(msg.type,'edit')
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'tool',id:'t1'})
        tool = function (name)
        {
            return sessions.turnOf(ai({type:'tool_use',id:'t',name:name,input:{}}),ref).type
        }
        compare(tool('Read'),'read')
        compare(tool('Write'),'write')
        compare(tool('MultiEdit'),'edit')
        compare(tool('NotebookEdit'),'edit')
        compare(tool('Bash'),'tool')
        compare(tool('Grep'),'tool')
        compare(sessions.turnOf(ai({type:'thinking',thinking:'x'}),ref),null)
        compare(sessions.turnOf(ai({type:'text',text:' '}),ref),null)
        compare(sessions.turnOf(ai({type:'tool_use',id:'t',name:'mcp__ked__sendKeys',input:{}}),ref),null)
        compare(sessions.turnOf(ai({type:'text',text:'x'},{isSidechain:true}),ref),null)
        compare(sessions.turnOf({type:'permission-mode'},ref),null)
        compare(sessions.turnOf(null,ref),null)
        compare(sessions.turnOf({type:'assistant',message:{content:'str'}},ref),null)
    })
    await section("a transcript is read from the start", async function ()
    {
        file = fixture()
        reader = new sessions(file,0)
        msgs = reader.read()
        compare(msgs.map(function (m)
        {
            return m.type
        }),['task','tool','edit','answer','task','read'])
        compare(msgs.map(function (m)
        {
            return m.text
        }),['first prompt','list files','a.kode','All done.','prompt as a list','name.kode'])
        compare(msgs[0].time,Date.parse('2026-12-11T05:00:01.000Z'))
        line = lineInfo(file,'"uuid":"u1"')
        compare(msgs[0].ref.file,file)
        compare(msgs[0].ref.offset,line.offset)
        compare(msgs[0].ref.length,line.length)
        compare(msgs[1].ref.id,'toolu_1')
        compare(reader.read(),[])
        compare(reader.pos,fs.statSync(file).size)
    })
    await section("the body is read from the transcript", async function ()
    {
        file = fixture()
        reader = new sessions(file,0)
        msgs = reader.read()
        body = function (i)
        {
            return sessions.bodyOf(msgs[i].ref)
        }
        compare(body(0),'first prompt\nsecond line')
        compare(body(1),'ls -la\n\nfile1\nfile2')
        compare(body(3),'All done.\n\nMore detail below.')
        compare(body(4),'prompt as a list')
        compare(body(5),'/p/long/path/name.kode')
        compare(sessions.bodyOf(undefined),'')
        compare(sessions.bodyOf({file:'/nope/none',offset:0,length:5}),'')
        compare(sessions.bodyOf({file:file,offset:0,length:5}),'')
        compare(sessions.bodyOf({file:file,offset:-1,length:5}),'')
        compare(sessions.bodyOf({file:5,offset:0,length:5}),'')
    })
    await section("the language of every part of a body", async function ()
    {
        compare(sessions.langOf('/a/b.kode'),'kode')
        compare(sessions.langOf('/a/b.js'),'js')
        compare(sessions.langOf('/a/b.sh'),'sh')
        compare(sessions.langOf('/a/b.xyz'),'txt')
        compare(sessions.langOf('/a/Makefile'),'txt')
        compare(sessions.langOf(undefined),'txt')
        compare(sessions.langOf('/a.b/c'),'txt')
        compare(sessions.resultLang('cat kode/ked/a.kode','x = 1'),'kode')
        compare(sessions.resultLang('cd ~/s && head -20 js/a.js | wc','x'),'js')
        compare(sessions.resultLang('sed -n 1,5p a.noon','x'),'noon')
        compare(sessions.resultLang('cat a.txt','x'),'txt')
        compare(sessions.resultLang('ls a.kode','a.kode'),'txt')
        compare(sessions.resultLang('grep -n x a.kode','1:x'),'txt')
        compare(sessions.resultLang('curl -s http://x/y','{"a":1}'),'json')
        compare(sessions.resultLang('echo','[1 2'),'txt')
        compare(sessions.resultLang('echo',''),'txt')
        compare(sessions.resultLang(undefined,undefined),'txt')
        ref = function (i)
        {
            return new sessions(fixture(),0).read()[i].ref
        }
        compare(sessions.partsOf(ref(0)),[{text:'first prompt\nsecond line',ext:'md'}])
        compare(sessions.partsOf(ref(1)),[{text:'ls -la',ext:'sh'},{text:'file1\nfile2',ext:'txt'}])
        compare(sessions.partsOf(ref(2)),[{text:'/p/a.kode',ext:'txt'},{text:'x',ext:'kode'},{text:'y',ext:'kode'}])
        compare(sessions.partsOf(ref(3)),[{text:'All done.\n\nMore detail below.',ext:'md'}])
        compare(sessions.partsOf(ref(5)),[{text:'/p/long/path/name.kode',ext:'txt'}])
        compare(sessions.partsOf(undefined),[])
        tool = function (name, input)
        {
            return sessions.toolParts(name,input,'')
        }
        compare(tool('Write',{file_path:'/a/b.py',content:'print(1)'}),[{text:'/a/b.py',ext:'txt'},{text:'print(1)',ext:'py'}])
        compare(tool('Grep',{pattern:'x'}),[{text:JSON.stringify({pattern:'x'},null,2),ext:'json'}])
        compare(tool('Bash',{command:'ls'}),[{text:'ls',ext:'sh'}])
        compare(tool('Bash',{}),[])
    })
    await section("a growing transcript is read in pieces", async function ()
    {
        file = util.testFile('sessions/grow.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        fs.writeFileSync(file,'')
        reader = new sessions(file)
        compare(reader.pos,0)
        compare(reader.read(),[])
        fs.writeFileSync(file,full.slice(0,3).join('\n') + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        fs.appendFileSync(file,full[3] + '\n')
        fs.appendFileSync(file,full[4])
        compare(reader.read(),[])
        fs.appendFileSync(file,'\n')
        msgs = reader.read()
        compare(msgs.map(function (m)
        {
            return m.text
        }),['list files'])
        compare(sessions.bodyOf(msgs[0].ref),'ls -la')
        fs.appendFileSync(file,full[5] + '\n')
        compare(reader.read(),[])
        compare((msgs[0].ref.resOffset != null),true)
        compare(sessions.bodyOf(msgs[0].ref),'ls -la\n\nfile1\nfile2')
        fs.appendFileSync(file,'äö 😀 broken\n')
        fs.appendFileSync(file,full[6] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['a.kode'])
        fs.writeFileSync(file,full[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        fs.rmSync(file,{force:true})
        compare(reader.read(),[])
    })
    await section("a turn with edits ends with a delta", async function ()
    {
        root = util.testDir('sessions-delta')
        src = slash.path(root,'a.kode')
        fs.writeFileSync(src,'a\nB\nc\n')
        file = util.testFile('sessions/delta.jsonl')
        time = '2026-12-11T06:00:00.000Z'
        prompt = function (text)
        {
            return {type:'user',timestamp:time,cwd:root,message:{content:text}}
        }
        answer = function (text)
        {
            return {type:'assistant',timestamp:time,message:{content:[{type:'text',text:text}]}}
        }
        edit = function (id, path = src)
        {
            return {type:'assistant',timestamp:time,message:{content:[{type:'tool_use',id:id,name:'Edit',input:{file_path:path}}]}}
        }
        bash = function (id)
        {
            return {type:'assistant',timestamp:time,message:{content:[{type:'tool_use',id:id,name:'Bash',input:{command:'ls'}}]}}
        }
        result = function (id, res)
        {
            return {type:'user',timestamp:time,cwd:root,toolUseResult:res,message:{content:[{type:'tool_result',tool_use_id:id,content:'ok'}]}}
        }
        hunks = [{oldStart:1,oldLines:3,newStart:1,newLines:3,lines:[' a','-b','+B',' c']}]
        done = {type:'system',subtype:'turn_duration',timestamp:time,cwd:root}
        write = function (entries)
        {
            return fs.writeFileSync(file,entries.map(function (e)
            {
                return JSON.stringify(e)
            }).join('\n') + '\n')
        }
        write([prompt('change it'),edit('t1'),result('t1',{filePath:src,structuredPatch:hunks}),answer('changed'),done])
        msgs = new sessions(file,0).read()
        compare(msgs.map(function (m)
        {
            return m.type
        }),['task','edit','answer','delta'])
        compare(msgs.slice(-1)[0].text,'a.kode')
        compare(msgs.slice(-1)[0].root,root)
        compare(msgs.slice(-1)[0].time,Date.parse(time))
        compare(msgs.slice(-1)[0].body.split('\n')[0],'diff --git a/a.kode b/a.kode')
        compare(msgs.slice(-1)[0].body.includes('-b\n+B'),true)
        write([prompt('first'),edit('t1'),result('t1',{filePath:src,structuredPatch:hunks}),prompt('second'),answer('ok'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.type
        }),['task','edit','delta','task','answer'])
        write([prompt('nothing'),answer('ok'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.type
        }),['task','answer'])
        write([prompt('same'),edit('t1'),result('t1',{filePath:src,structuredPatch:[],originalFile:'a\nB\nc\n'}),answer('ok'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.type
        }),['task','edit','answer'])
        fs.writeFileSync(src,'a\nB\nc\nD\n')
        one = [{oldStart:1,oldLines:3,newStart:1,newLines:3,lines:[' a','-b','+B',' c']}]
        two = [{oldStart:3,oldLines:2,newStart:3,newLines:2,lines:[' c','-d','+D']}]
        write([prompt('twice'),edit('t1'),result('t1',{filePath:src,structuredPatch:one}),edit('t2'),result('t2',{filePath:src,structuredPatch:two}),answer('ok'),done])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','edit','answer','delta'])
        ups = reader.takeUpdates().filter(function (u)
        {
            return u.update
        })
        compare(ups.map(function (u)
        {
            return u.update
        }),['t1','t1'])
        compare(Number.isInteger(ups[0].resOffset),true)
        compare(ups[1].resOffset,undefined)
        compare(ups.slice(-1)[0].root,root)
        compare(ups[0].body.includes('-d'),false)
        compare(ups.slice(-1)[0].body.includes('-b\n+B'),true)
        compare(ups.slice(-1)[0].body.includes('-d\n+D'),true)
        compare(reader.takeUpdates(),[])
        write([prompt('apart'),edit('t1'),result('t1',{filePath:src,structuredPatch:one}),bash('b1'),result('b1'),edit('t2'),result('t2',{filePath:src,structuredPatch:two}),done])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','edit','tool','edit','delta'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.update
        }).map(function (u)
        {
            return u.update
        }),['t1','b1','t2'])
        write([prompt('end'),answer('first'),answer('last'),done])
        reader = new sessions(file,0)
        msgs = reader.read()
        ups = reader.takeUpdates().filter(function (u)
        {
            return !u.turn
        })
        compare(ups.length,1)
        compare(ups[0].final,true)
        compare(ups[0].file,file)
        compare(ups[0].offset,msgs[2].ref.offset)
        write([prompt('silent'),done])
        reader = new sessions(file,0)
        reader.read()
        compare(reader.takeUpdates(),[{turn:'start'},{turn:'end'}])
        stop = {type:'user',timestamp:time,cwd:root,message:{content:[{type:'text',text:'[Request interrupted by user]'}]}}
        summary = {type:'user',timestamp:time,cwd:root,isCompactSummary:true,message:{content:'This session is being continued'}}
        write([prompt('stopped'),bash('b1'),stop,summary,prompt('again')])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','tool','compact','task'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.turn
        }).map(function (u)
        {
            return u.turn
        }),['start','end','end','start'])
        acts = function (r)
        {
            return r.takeUpdates().filter(function (u)
            {
                return u.hasOwnProperty('action')
            }).map(function (u)
            {
                return `${u.action} ${u.tool}`
            })
        }
        write([prompt('act'),bash('b1'),result('b1'),edit('t1'),edit('t2'),result('t1',{filePath:src,structuredPatch:one}),result('t2'),answer('ok'),done])
        reader = new sessions(file,0)
        reader.read()
        compare(acts(reader),['tool Bash','null null','edit Edit','edit Edit','edit Edit','null null'])
        write([prompt('parallel'),bash('b1'),edit('t1'),result('t1'),result('b1'),done])
        reader = new sessions(file,0)
        reader.read()
        compare(acts(reader),['tool Bash','edit Edit','tool Bash','null null'])
        write([prompt('two files'),edit('t1'),edit('t2',slash.path(root,'b.kode')),edit('t3'),done])
        compare(new sessions(file,0).read().map(function (m)
        {
            return m.text
        }),['two files','a.kode','b.kode','a.kode'])
        write([prompt('failed'),edit('t1'),result('t1'),edit('t2'),result('t2'),done])
        reader = new sessions(file,0)
        compare(reader.read().map(function (m)
        {
            return m.type
        }),['task','edit'])
        compare(reader.takeUpdates().filter(function (u)
        {
            return u.update
        }).map(function (u)
        {
            return [u.update,u.body]
        }),[['t1',undefined]])
        fs.rmSync(root,{recursive:true,force:true})
        fs.rmSync(file,{force:true})
    })
    await section("the reader starts at the end without a position", async function ()
    {
        file = util.testFile('sessions/end.jsonl')
        fs.copyFileSync(fixture(),file)
        reader = new sessions(file)
        compare(reader.pos,fs.statSync(file).size)
        compare(reader.read(),[])
        fs.appendFileSync(file,fs.readFileSync(fixture()).toString().split('\n')[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        reader = new sessions(file,10)
        compare(reader.pos,10)
        reader = new sessions(slash.path(util.testDir('sessions'),'missing.jsonl'))
        compare(reader.pos,0)
        compare(reader.read(),[])
    })
    await section("coco follows the transcript of its claude", async function ()
    {
        dir = util.testDir('sessions-follow')
        fs.rmSync(dir,{recursive:true,force:true})
        fs.mkdirSync(dir,{recursive:true})
        file = slash.path(dir,'session.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        got = []
        grab = function (text, opt)
        {
            return got.push([text,opt.type,(opt.ref != null ? opt.ref.file : undefined)])
        }
        post.on('nutshell.message',grab)
        ups = []
        grabUpdate = function (u)
        {
            var _352_46_

            if (u.update || u.turn)
            {
                return ups.push(((_352_46_=u.update) != null ? _352_46_ : u.turn))
            }
        }
        post.on('nutshell.update',grabUpdate)
        server = new coco({dir:util.testDir('sessions-coco')})
        compare(server.feeding(),false)
        server.pollFeed()
        compare(got,[])
        server.feedDir = dir
        server.pollFeed()
        compare(server.feeding(),false)
        fs.writeFileSync(file,full.slice(0,3).join('\n') + '\n')
        server.pollFeed()
        compare(server.feeding(),true)
        compare(got,[])
        fs.appendFileSync(file,full.slice(3,6).join('\n') + '\n')
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['list files'])
        compare(ups,['toolu_1'])
        other = slash.path(dir,'next.jsonl')
        fs.writeFileSync(other,full[2] + '\n')
        time = new Date(Date.now() + 5000)
        fs.utimesSync(other,time,time)
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['list files','first prompt'])
        compare(got.slice(-1)[0][2],other)
        server.pollFeed()
        compare(got.length,2)
        server.unfollow()
        compare(server.feeding(),false)
        compare(ups.slice(-1)[0],'end')
        fs.appendFileSync(other,full[2] + '\n')
        server.pollFeed()
        compare(got.length,2)
        server.follow('/x/y')
        compare(server.feedDir,sessions.projectDir('/x/y'))
        server.unfollow()
        got = []
        server.feedDir = dir
        server.feedSession = 'session'
        server.pollFeed()
        compare(server.feed.file,file)
        fs.appendFileSync(file,full[2] + '\n')
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[2]
        }),[file])
        server.feedSession = 'gone'
        server.pollFeed()
        compare(server.feed.file,other)
        server.unfollow()
        server.useClaude({pid:1,cwd:'/x/y',session:'abc'})
        compare(server.feedDir,sessions.projectDir('/x/y'))
        compare(server.feedSession,'abc')
        server.unfollow()
        compare(server.feedSession,undefined)
        server = new coco({dir:util.testDir('sessions-coco'),folders:['/x/z'],kitty:{prompt:(async function ()
        {
            return true
        })}})
        await server.onPrompt('hi',{startTurn:true})
        compare(server.feedDir,sessions.projectDir('/x/z'))
        server.useClaude({pid:1,cwd:'/x/w'})
        await server.onPrompt('hi',{})
        compare(server.feedDir,sessions.projectDir('/x/w'))
        server.unfollow()
        post.removeListener('nutshell.message',grab)
        post.removeListener('nutshell.update',grabUpdate)
        fs.rmSync(dir,{recursive:true,force:true})
    })
    await section("coco stays with the claude whose transcript is alive", async function ()
    {
        server = new coco({dir:util.testDir('sessions-own-coco'),projects:util.testDir('sessions-own')})
        proj = server.projectDir('/w')
        compare(proj,slash.path(util.testDir('sessions-own'),sessions.mangle('/w')))
        fs.mkdirSync(proj,{recursive:true})
        touch = function (session, time)
        {
            var f

            f = slash.path(proj,`${session}.jsonl`)
            fs.writeFileSync(f,'')
            return fs.utimesSync(f,time,time)
        }
        touch('old',1000)
        touch('live',2000)
        spare = {pid:1,cwd:'/w',session:'spare'}
        old = {pid:2,cwd:'/w',session:'old'}
        live = {pid:3,cwd:'/w',session:'live'}
        named = []
        grabSession = function (s)
        {
            return named.push(s)
        }
        post.on('coco.session',grabSession)
        compare(server.adopts(spare),true)
        server.useClaude(spare)
        server.useClaude(spare)
        compare(named,['spare'])
        post.removeListener('coco.session',grabSession)
        compare(server.feedDir,proj)
        compare(server.adopts(old),true)
        server.useClaude(old)
        compare(server.adopts(spare),false)
        compare(server.adopts(live),true)
        server.useClaude(live)
        compare(server.adopts(old),false)
        compare(server.adopts(live),true)
        await server.onLine({},JSON.stringify(old))
        await server.onLine({},JSON.stringify(spare))
        compare(server.claudeSession,'live')
        compare(ked.nutshell.claude,'live')
        touch('old',3000)
        await server.onLine({},JSON.stringify(old))
        compare(server.claudeSession,'old')
        server.unfollow()
    })
}
toExport["sessions"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2Vzc2lvbnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTtJQUFLOztPQUNYLGNBQVQ7O09BQ1MsZUFBVDtPQUFrQixXQUFsQjs7O0FBRVA7O1dBQWEsSUFBSSxTQUFTOzs7QUFFMUIscUJBQVcsTUFBSzs7OztJQUNaLE9BQVEsR0FBRyxhQUFhLE1BQU07SUFDOUIsUUFBUSxLQUFLLFFBQVE7SUFDckIsT0FBUSxLQUFLLFlBQVksS0FBSyxTQUFTO0lBQ3ZDLEtBQVEsS0FBSyxRQUFRLEtBQUs7WUFDMUIsT0FBUSxPQUFPLFdBQVcsS0FBSyxNQUFNLEVBQUUsT0FDdkMsT0FBUSxPQUFPLFdBQVcsS0FBSyxNQUFNLEtBQUs7Ozs7OztRQU1GLFFBQXBDLFNBQVMsT0FBTyxvQkFBc0I7UUFDRixRQUFwQyxTQUFTLE9BQU8sY0FBc0I7UUFDaUQsUUFBdkYsU0FBUyxXQUFXLG9CQUFvQixTQUFTLHNDQUF3QztRQUV6RixNQUFNLEtBQUssUUFBUTtRQUNuQixHQUFHLE9BQU8sS0FBSSxVQUFVLEtBQUssTUFBTTtRQUNuQyxHQUFHLFVBQVUsS0FBSSxVQUFVO1FBQ04sUUFBckIsU0FBUyxPQUFPLEtBQU87b0JBQ1IsWUFBWSxZQUFZO2FBQTlCOztZQUFMO1lBQ0EsT0FBTyxNQUFNLEtBQUssSUFBSTtZQUN0QixHQUFHLGNBQWMsS0FBSztZQUN0QixXQUFXLEtBQUssS0FBSyxTQUFPLEtBQUcsS0FBRztZQUNsQyxHQUFHLFdBQVcsS0FBSyxLQUFLOztRQUNQLFFBQXJCLFNBQVMsT0FBTyxLQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ0ssUUFBM0MsU0FBUyxPQUFPLE1BQU0sS0FBSyxJQUFJLFlBQWM7UUFDN0MsR0FBRyxPQUFPLEtBQUksVUFBVSxLQUFLLE1BQU07Ozs7UUFLSSxRQUF2QyxTQUFTLE1BQU0sWUFBMEI7UUFDRCxRQUF4QyxTQUFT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
