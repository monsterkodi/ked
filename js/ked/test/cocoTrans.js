var toExport = {}
var ai, body, dir, file, fixture, full, got, grab, i, line, lineInfo, msg, msgs, name, other, reader, ref, server, time, tool, user

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util
let post = kxk.post

import cocoTrans from "../util/cocoTrans.js"
import coco from "../util/coco.js"
import harness from "../util/harness.js"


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
toExport["cocoTrans"] = async function ()
{
    await section("the project folder of a working directory", async function ()
    {
        compare(cocoTrans.mangle('/home/kodi/s/ked'),'-home-kodi-s-ked')
        compare(cocoTrans.mangle('/a/b.c_d e'),'-a-b-c-d-e')
        compare(cocoTrans.projectDir('/home/kodi/s/ked').endsWith('/.claude/projects/-home-kodi-s-ked'),true)
        dir = util.testDir('cocoTrans-latest')
        fs.rmSync(dir,{recursive:true,force:true})
        fs.mkdirSync(dir,{recursive:true})
        compare(cocoTrans.latest(dir),undefined)
        var list = ['old.jsonl','new.jsonl','note.txt']
        for (i = 0; i < list.length; i++)
        {
            name = list[i]
            file = slash.path(dir,name)
            fs.writeFileSync(file,'{}\n')
            time = new Date(Date.now() - (10 - i) * 1000)
            fs.utimesSync(file,time,time)
        }
        compare(cocoTrans.latest(dir),slash.path(dir,'new.jsonl'))
        compare(cocoTrans.latest(slash.path(dir,'missing')),undefined)
        fs.rmSync(dir,{recursive:true,force:true})
    })
    await section("titles", async function ()
    {
        compare(cocoTrans.title('one line'),'one line')
        compare(cocoTrans.title('\n\n  first  \nsecond'),'first')
        compare(cocoTrans.title(''),'')
        compare(cocoTrans.title(5),'')
        compare(cocoTrans.toolTitle('Edit',{file_path:'/p/a.kode'}),'Edit a.kode')
        compare(cocoTrans.toolTitle('Bash',{description:'list',command:'ls'}),'Bash list')
        compare(cocoTrans.toolTitle('Bash',{command:'ls -la\nmore'}),'Bash ls -la')
        compare(cocoTrans.toolTitle('Grep',{pattern:'foo'}),'Grep foo')
        compare(cocoTrans.toolTitle('ToolSearch',{query:'x'}),'ToolSearch')
        compare(cocoTrans.toolTitle('Bash'),'Bash')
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
        msg = cocoTrans.turnOf(user('hello\nworld'),ref)
        compare(msg.text,'hello')
        compare(msg.type,'task')
        compare(msg.time,Date.parse('2026-12-11T05:00:00.000Z'))
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'prompt'})
        compare(cocoTrans.turnOf(user('what is this?'),ref).type,'ask')
        compare(cocoTrans.turnOf(user('do it. why not?\nok'),ref).type,'ask')
        compare(cocoTrans.isQuestion('how does this work?'),true)
        compare(cocoTrans.isQuestion('first. is it done? yes'),true)
        compare(cocoTrans.isQuestion('what (really)?'),true)
        compare(cocoTrans.isQuestion('why??'),true)
        compare(cocoTrans.isQuestion("a '?' is no question"),false)
        compare(cocoTrans.isQuestion('use ? here'),false)
        compare(cocoTrans.isQuestion('a ? b : c'),false)
        compare(cocoTrans.isQuestion('open a.com/x?y=1 now'),false)
        compare(cocoTrans.isQuestion('x = a?.b'),false)
        compare(cocoTrans.isQuestion('the `a ok?` call'),false)
        compare(cocoTrans.isQuestion('see\n```\nok?\n```\ndone'),false)
        compare(cocoTrans.isQuestion(''),false)
        compare(cocoTrans.turnOf(user([{type:'text',text:'as list'}]),ref).text,'as list')
        compare(cocoTrans.turnOf(user('<system-reminder>x</system-reminder>'),ref),null)
        compare(cocoTrans.turnOf(user('\n\n<pasted_content id="1">\nfirst line\nsecond\n</pasted_content id="1">'),ref).text,'first line')
        compare(cocoTrans.turnOf(user([{type:'text',text:'[Request interrupted by user]'}]),ref),null)
        compare(cocoTrans.turnOf(user('x',{isMeta:true}),ref),null)
        compare(cocoTrans.turnOf(user('   '),ref),null)
        compare(cocoTrans.turnOf(user([{type:'tool_result',tool_use_id:'t',content:'r'}]),ref),null)
        msg = cocoTrans.turnOf(ai({type:'text',text:'Answer.\nMore'}),ref)
        compare(msg.text,'Answer.')
        compare(msg.type,'answer')
        msg = cocoTrans.turnOf(ai({type:'tool_use',id:'t1',name:'Edit',input:{file_path:'/a/b.kode'}}),ref)
        compare(msg.text,'Edit b.kode')
        compare(msg.type,'edit')
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'tool',id:'t1'})
        tool = function (name)
        {
            return cocoTrans.turnOf(ai({type:'tool_use',id:'t',name:name,input:{}}),ref).type
        }
        compare(tool('Read'),'read')
        compare(tool('Write'),'edit')
        compare(tool('MultiEdit'),'edit')
        compare(tool('NotebookEdit'),'edit')
        compare(tool('Bash'),'tool')
        compare(tool('Grep'),'tool')
        compare(cocoTrans.turnOf(ai({type:'thinking',thinking:'x'}),ref),null)
        compare(cocoTrans.turnOf(ai({type:'text',text:' '}),ref),null)
        compare(cocoTrans.turnOf(ai({type:'tool_use',id:'t',name:'mcp__ked__sendKeys',input:{}}),ref),null)
        compare(cocoTrans.turnOf(ai({type:'text',text:'x'},{isSidechain:true}),ref),null)
        compare(cocoTrans.turnOf({type:'permission-mode'},ref),null)
        compare(cocoTrans.turnOf(null,ref),null)
        compare(cocoTrans.turnOf({type:'assistant',message:{content:'str'}},ref),null)
    })
    await section("a transcript is read from the start", async function ()
    {
        file = fixture()
        reader = new cocoTrans(file,0)
        msgs = reader.read()
        compare(msgs.map(function (m)
        {
            return m.type
        }),['task','tool','edit','answer','task','read'])
        compare(msgs.map(function (m)
        {
            return m.text
        }),['first prompt','Bash list files','Edit a.kode','All done.','prompt as a list','Read name.kode'])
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
        reader = new cocoTrans(file,0)
        msgs = reader.read()
        body = function (i)
        {
            return cocoTrans.bodyOf(msgs[i].ref)
        }
        compare(body(0),'first prompt\nsecond line')
        compare(body(1),'ls -la\n\nfile1\nfile2')
        compare(body(2),'/p/a.kode\n\nx\n\ny\n\nedited\ntwice')
        compare(body(3),'All done.\n\nMore detail below.')
        compare(body(4),'prompt as a list')
        compare(body(5),'/p/long/path/name.kode')
        compare(cocoTrans.bodyOf(undefined),'')
        compare(cocoTrans.bodyOf({file:'/nope/none',offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:-1,length:5}),'')
        compare(cocoTrans.bodyOf({file:5,offset:0,length:5}),'')
    })
    await section("the language of every part of a body", async function ()
    {
        compare(cocoTrans.langOf('/a/b.kode'),'kode')
        compare(cocoTrans.langOf('/a/b.js'),'js')
        compare(cocoTrans.langOf('/a/b.sh'),'sh')
        compare(cocoTrans.langOf('/a/b.xyz'),'txt')
        compare(cocoTrans.langOf('/a/Makefile'),'txt')
        compare(cocoTrans.langOf(undefined),'txt')
        compare(cocoTrans.langOf('/a.b/c'),'txt')
        compare(cocoTrans.resultLang('cat kode/ked/a.kode','x = 1'),'kode')
        compare(cocoTrans.resultLang('cd ~/s && head -20 js/a.js | wc','x'),'js')
        compare(cocoTrans.resultLang('sed -n 1,5p a.noon','x'),'noon')
        compare(cocoTrans.resultLang('cat a.txt','x'),'txt')
        compare(cocoTrans.resultLang('ls a.kode','a.kode'),'txt')
        compare(cocoTrans.resultLang('grep -n x a.kode','1:x'),'txt')
        compare(cocoTrans.resultLang('curl -s http://x/y','{"a":1}'),'json')
        compare(cocoTrans.resultLang('echo','[1 2'),'txt')
        compare(cocoTrans.resultLang('echo',''),'txt')
        compare(cocoTrans.resultLang(undefined,undefined),'txt')
        ref = function (i)
        {
            return new cocoTrans(fixture(),0).read()[i].ref
        }
        compare(cocoTrans.partsOf(ref(0)),[{text:'first prompt\nsecond line',ext:'md'}])
        compare(cocoTrans.partsOf(ref(1)),[{text:'ls -la',ext:'sh'},{text:'file1\nfile2',ext:'txt'}])
        compare(cocoTrans.partsOf(ref(2)),[{text:'/p/a.kode',ext:'txt'},{text:'x',ext:'kode'},{text:'y',ext:'kode'},{text:'edited\ntwice',ext:'txt'}])
        compare(cocoTrans.partsOf(ref(3)),[{text:'All done.\n\nMore detail below.',ext:'md'}])
        compare(cocoTrans.partsOf(ref(5)),[{text:'/p/long/path/name.kode',ext:'txt'}])
        compare(cocoTrans.partsOf(undefined),[])
        tool = function (name, input)
        {
            return cocoTrans.toolParts(name,input,'')
        }
        compare(tool('Write',{file_path:'/a/b.py',content:'print(1)'}),[{text:'/a/b.py',ext:'txt'},{text:'print(1)',ext:'py'}])
        compare(tool('Grep',{pattern:'x'}),[{text:JSON.stringify({pattern:'x'},null,2),ext:'json'}])
        compare(tool('Bash',{command:'ls'}),[{text:'ls',ext:'sh'}])
        compare(tool('Bash',{}),[])
    })
    await section("a growing transcript is read in pieces", async function ()
    {
        file = util.testFile('cocoTrans/grow.jsonl')
        full = fs.readFileSync(fixture()).toString().split('\n')
        fs.writeFileSync(file,'')
        reader = new cocoTrans(file)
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
        }),['Bash list files'])
        compare(cocoTrans.bodyOf(msgs[0].ref),'ls -la')
        fs.appendFileSync(file,full[5] + '\n')
        compare(reader.read(),[])
        compare((msgs[0].ref.resOffset != null),true)
        compare(cocoTrans.bodyOf(msgs[0].ref),'ls -la\n\nfile1\nfile2')
        fs.appendFileSync(file,'äö 😀 broken\n')
        fs.appendFileSync(file,full[6] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['Edit a.kode'])
        fs.writeFileSync(file,full[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        fs.rmSync(file,{force:true})
        compare(reader.read(),[])
    })
    await section("the reader starts at the end without a position", async function ()
    {
        file = util.testFile('cocoTrans/end.jsonl')
        fs.copyFileSync(fixture(),file)
        reader = new cocoTrans(file)
        compare(reader.pos,fs.statSync(file).size)
        compare(reader.read(),[])
        fs.appendFileSync(file,fs.readFileSync(fixture()).toString().split('\n')[2] + '\n')
        compare(reader.read().map(function (m)
        {
            return m.text
        }),['first prompt'])
        reader = new cocoTrans(file,10)
        compare(reader.pos,10)
        reader = new cocoTrans(slash.path(util.testDir('cocoTrans'),'missing.jsonl'))
        compare(reader.pos,0)
        compare(reader.read(),[])
    })
    await section("coco follows the transcript of its claude", async function ()
    {
        dir = util.testDir('cocoTrans-follow')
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
        server = new coco({dir:util.testDir('cocoTrans-coco')})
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
        }),['Bash list files'])
        other = slash.path(dir,'next.jsonl')
        fs.writeFileSync(other,full[2] + '\n')
        time = new Date(Date.now() + 5000)
        fs.utimesSync(other,time,time)
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['Bash list files','first prompt'])
        compare(got.slice(-1)[0][2],other)
        server.pollFeed()
        compare(got.length,2)
        server.unfollow()
        compare(server.feeding(),false)
        fs.appendFileSync(other,full[2] + '\n')
        server.pollFeed()
        compare(got.length,2)
        server.follow('/x/y')
        compare(server.feedDir,cocoTrans.projectDir('/x/y'))
        server.unfollow()
        post.removeListener('nutshell.message',grab)
        fs.rmSync(dir,{recursive:true,force:true})
    })
}
toExport["cocoTrans"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsZ0JBQVQ7T0FBbUIsV0FBbkI7T0FBd0IsY0FBeEI7OztBQUVQOztXQUFhLElBQUksU0FBUzs7O0FBRTFCLHFCQUFXLE1BQUs7Ozs7SUFDWixPQUFRLEdBQUcsYUFBYSxNQUFNO0lBQzlCLFFBQVEsS0FBSyxRQUFRO0lBQ3JCLE9BQVEsS0FBSyxZQUFZLEtBQUssU0FBUztJQUN2QyxLQUFRLEtBQUssUUFBUSxLQUFLO1lBQzFCLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxFQUFFLE9BQ3ZDLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxLQUFLOzs7Ozs7UUFNRCxRQUFyQyxVQUFVLE9BQU8sb0JBQXNCO1FBQ0YsUUFBckMsVUFBVSxPQUFPLGNBQXNCO1FBQ2lELFFBQXhGLFVBQVUsV0FBVyxvQkFBb0IsU0FBUyxzQ0FBd0M7UUFFMUYsTUFBTSxLQUFLLFFBQVE7UUFDbkIsR0FBRyxPQUFPLEtBQUksVUFBVSxLQUFLLE1BQU07UUFDbkMsR0FBRyxVQUFVLEtBQUksVUFBVTtRQUNMLFFBQXRCLFVBQVUsT0FBTyxLQUFPO29CQUNULFlBQVksWUFBWTthQUE5Qjs7WUFBTDtZQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7WUFDdEIsR0FBRyxjQUFjLEtBQUs7WUFDdEIsV0FBVyxLQUFLLEtBQUssU0FBTyxLQUFHLEtBQUc7WUFDbEMsR0FBRyxXQUFXLEtBQUssS0FBSzs7UUFDTixRQUF0QixVQUFVLE9BQU8sS0FBTyxNQUFNLEtBQUssSUFBSTtRQUNLLFFBQTVDLFVBQVUsT0FBTyxNQUFNLEtBQUssSUFBSSxZQUFjO1FBQzlDLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNOzs7O1FBS0ssUUFBeEMsVUFBVSxNQUFNLFlBQTBCO1FBQ0QsUUFBekMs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
