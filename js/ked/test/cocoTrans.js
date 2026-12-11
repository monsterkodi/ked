var toExport = {}
var ai, body, dir, file, fixture, full, got, grab, i, line, lineInfo, msg, msgs, name, other, reader, ref, server, time, user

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
        compare(cocoTrans.title('x'.repeat(80)),'x'.repeat(59) + '…')
        compare(cocoTrans.title(''),'')
        compare(cocoTrans.title(5),'')
        compare(cocoTrans.toolTitle('Edit',{file_path:'/p/a.kode'}),'tool: Edit a.kode')
        compare(cocoTrans.toolTitle('Bash',{description:'list',command:'ls'}),'tool: Bash list')
        compare(cocoTrans.toolTitle('Bash',{command:'ls -la\nmore'}),'tool: Bash ls -la')
        compare(cocoTrans.toolTitle('Grep',{pattern:'foo'}),'tool: Grep foo')
        compare(cocoTrans.toolTitle('ToolSearch',{query:'x'}),'tool: ToolSearch')
        compare(cocoTrans.toolTitle('Bash'),'tool: Bash')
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
        compare(msg.symbol,'❯')
        compare(msg.level,'info')
        compare(msg.kind,'prompt')
        compare(msg.time,Date.parse('2026-12-11T05:00:00.000Z'))
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'prompt'})
        compare(cocoTrans.turnOf(user([{type:'text',text:'as list'}]),ref).text,'as list')
        compare(cocoTrans.turnOf(user('<system-reminder>x</system-reminder>'),ref),null)
        compare(cocoTrans.turnOf(user([{type:'text',text:'[Request interrupted by user]'}]),ref),null)
        compare(cocoTrans.turnOf(user('x',{isMeta:true}),ref),null)
        compare(cocoTrans.turnOf(user('   '),ref),null)
        compare(cocoTrans.turnOf(user([{type:'tool_result',tool_use_id:'t',content:'r'}]),ref),null)
        msg = cocoTrans.turnOf(ai({type:'text',text:'Answer.\nMore'}),ref)
        compare(msg.text,'Answer.')
        compare(msg.symbol,'❮')
        compare(msg.kind,'answer')
        msg = cocoTrans.turnOf(ai({type:'tool_use',id:'t1',name:'Edit',input:{file_path:'/a/b.kode'}}),ref)
        compare(msg.text,'tool: Edit b.kode')
        compare(msg.symbol,'⚙')
        compare(msg.kind,'tool')
        compare(msg.ref,{file:'f',offset:5,length:7,kind:'tool',id:'t1'})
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
            return m.kind
        }),['prompt','tool','tool','answer','prompt','tool'])
        compare(msgs.map(function (m)
        {
            return m.text
        }),['first prompt','tool: Bash list files','tool: Edit a.kode','All done.','prompt as a list','tool: Read name.kode'])
        compare(msgs.map(function (m)
        {
            return m.symbol
        }),['❯','⚙','⚙','❮','❯','⚙'])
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
        compare(body(2),JSON.stringify({file_path:'/p/a.kode',old_string:'x',new_string:'y'},null,2) + '\n\nedited\ntwice')
        compare(body(3),'All done.\n\nMore detail below.')
        compare(body(4),'prompt as a list')
        compare(body(5),JSON.stringify({file_path:'/p/long/path/name.kode'},null,2))
        compare(cocoTrans.bodyOf(undefined),'')
        compare(cocoTrans.bodyOf({file:'/nope/none',offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:0,length:5}),'')
        compare(cocoTrans.bodyOf({file:file,offset:-1,length:5}),'')
        compare(cocoTrans.bodyOf({file:5,offset:0,length:5}),'')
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
        }),['tool: Bash list files'])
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
        }),['tool: Edit a.kode'])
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
            return got.push([text,opt.kind,opt.symbol,(opt.ref != null ? opt.ref.file : undefined)])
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
        }),['tool: Bash list files'])
        other = slash.path(dir,'next.jsonl')
        fs.writeFileSync(other,full[2] + '\n')
        time = new Date(Date.now() + 5000)
        fs.utimesSync(other,time,time)
        server.pollFeed()
        compare(got.map(function (g)
        {
            return g[0]
        }),['tool: Bash list files','first prompt'])
        compare(got.slice(-1)[0][3],other)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsZ0JBQVQ7T0FBbUIsV0FBbkI7T0FBd0IsY0FBeEI7OztBQUVQOztXQUFhLElBQUksU0FBUzs7O0FBRTFCLHFCQUFXLE1BQUs7Ozs7SUFDWixPQUFRLEdBQUcsYUFBYSxNQUFNO0lBQzlCLFFBQVEsS0FBSyxRQUFRO0lBQ3JCLE9BQVEsS0FBSyxZQUFZLEtBQUssU0FBUztJQUN2QyxLQUFRLEtBQUssUUFBUSxLQUFLO1lBQzFCLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxFQUFFLE9BQ3ZDLE9BQVEsT0FBTyxXQUFXLEtBQUssTUFBTSxLQUFLOzs7Ozs7UUFNRCxRQUFyQyxVQUFVLE9BQU8sb0JBQXNCO1FBQ0YsUUFBckMsVUFBVSxPQUFPLGNBQXNCO1FBQ2lELFFBQXhGLFVBQVUsV0FBVyxvQkFBb0IsU0FBUyxzQ0FBd0M7UUFFMUYsTUFBTSxLQUFLLFFBQVE7UUFDbkIsR0FBRyxPQUFPLEtBQUksVUFBVSxLQUFLLE1BQU07UUFDbkMsR0FBRyxVQUFVLEtBQUksVUFBVTtRQUNMLFFBQXRCLFVBQVUsT0FBTyxLQUFPO29CQUNULFlBQVksWUFBWTthQUE5Qjs7WUFBTDtZQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7WUFDdEIsR0FBRyxjQUFjLEtBQUs7WUFDdEIsV0FBVyxLQUFLLEtBQUssU0FBTyxLQUFHLEtBQUc7WUFDbEMsR0FBRyxXQUFXLEtBQUssS0FBSzs7UUFDTixRQUF0QixVQUFVLE9BQU8sS0FBTyxNQUFNLEtBQUssSUFBSTtRQUNLLFFBQTVDLFVBQVUsT0FBTyxNQUFNLEtBQUssSUFBSSxZQUFjO1FBQzlDLEdBQUcsT0FBTyxLQUFJLFVBQVUsS0FBSyxNQUFNOzs7O1FBSUssUUFBeEMsVUFBVSxNQUFNLFlBQTBCO1FBQ0QsUUFBekMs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
