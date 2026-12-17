var toExport = {}
var data, file, i, lines, rows, session, x

import fs from "fs"

import profile from "../profile.js"
import util from "../util.js"


function plain (lines)
{
    return lines.map(function (l)
    {
        return l.replace(/\x1b\[[0-9;]*m/g,'').replace(/\s+/g,' ').trim()
    })
}

function cpuprofile ()
{
    return {nodes:[{id:1,callFrame:{functionName:'(root)',url:'',lineNumber:-1,columnNumber:-1},hitCount:0,children:[2,3]},{id:2,callFrame:{functionName:'work',url:'file:///a/b.js',lineNumber:4,columnNumber:2},hitCount:3},{id:3,callFrame:{functionName:'',url:'file:///c.js',lineNumber:0,columnNumber:0},hitCount:1}],startTime:1000,endTime:11000,samples:[2,3,2,2],timeDeltas:[2000,2000,2000,2000]}
}

function frame (name, url, line)
{
    return {functionName:name,url:url,lineNumber:line,columnNumber:0}
}

function treeprofile ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2]},{id:2,callFrame:frame('outer','file:///a.js',1),hitCount:2,children:[3,4]},{id:3,callFrame:frame('leaf','file:///b.js',9),hitCount:2,children:[]},{id:4,callFrame:frame('mid','file:///a.js',20),hitCount:1,children:[5]},{id:5,callFrame:frame('leaf','file:///b.js',9),hitCount:3,children:[]}],startTime:0,endTime:9000,samples:[2,3,3,4,5,5,5,2],timeDeltas:[1000,1000,1000,1000,1000,1000,1000,1000]}
}

function chainprofile ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2]},{id:2,callFrame:frame('a','file:///a.js',1),hitCount:1,children:[3]},{id:3,callFrame:frame('b','file:///a.js',2),hitCount:2,children:[4]},{id:4,callFrame:frame('c','file:///a.js',3),hitCount:3,children:[]}],startTime:0,endTime:7000,samples:[2,3,3,4,4,4],timeDeltas:[1000,1000,1000,1000,1000,1000]}
}

function twicecalled ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2,5]},{id:2,callFrame:frame('p','file:///a.js',1),hitCount:0,children:[3]},{id:3,callFrame:frame('a','file:///a.js',2),hitCount:1,children:[4]},{id:4,callFrame:frame('b','file:///a.js',3),hitCount:2,children:[]},{id:5,callFrame:frame('q','file:///a.js',4),hitCount:0,children:[6]},{id:6,callFrame:frame('a','file:///a.js',2),hitCount:4,children:[]}],startTime:0,endTime:8000,samples:[3,4,4,6,6,6,6],timeDeltas:[1000,1000,1000,1000,1000,1000,1000]}
}

function recursiveprofile ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2]},{id:2,callFrame:frame('rec','file:///r.js',3),hitCount:1,children:[3]},{id:3,callFrame:frame('rec','file:///r.js',3),hitCount:2,children:[]}],startTime:0,endTime:4000,samples:[2,3,3],timeDeltas:[1000,1000,1000]}
}
toExport["profile"] = async function ()
{
    await section("summary ranks functions by self time", async function ()
    {
        rows = profile.summary(cpuprofile())
        compare(rows.length,2)
        compare(rows[0].func,'work')
        compare(rows[0].ms,6)
        compare(rows[0].pct,75)
        compare(rows[0].file,'/a/b.js')
        compare(rows[0].line,5)
        compare(rows[1].func,'(anonymous)')
        compare(rows[1].ms,2)
        compare(rows[1].pct,25)
    })
    await section("summary adds up samples of the same function", async function ()
    {
        data = cpuprofile()
        data.nodes.push({id:4,callFrame:{functionName:'work',url:'file:///a/b.js',lineNumber:4,columnNumber:2},hitCount:1})
        data.samples = [2,4,3,2]
        rows = profile.summary(data)
        compare(rows.length,2)
        compare(rows[0].func,'work')
        compare(rows[0].ms,6)
    })
    await section("summary adds the time of the callees", async function ()
    {
        rows = profile.summary(treeprofile())
        compare(rows.map(function (r)
        {
            return r.func
        }),['leaf','outer','mid'])
        compare(rows.map(function (r)
        {
            return r.ms
        }),[5,2,1])
        compare(rows.map(function (r)
        {
            return r.total
        }),[5,8,4])
    })
    await section("summary names the caller with the most time", async function ()
    {
        rows = profile.summary(treeprofile())
        compare(rows[0].caller,'mid')
        compare(rows[0].callerMs,3)
        compare(rows[1].caller,'(root)')
        compare(rows[2].caller,'outer')
    })
    await section("summary adds up a chain of callees", async function ()
    {
        rows = profile.summary(chainprofile())
        compare(rows.map(function (r)
        {
            return r.func
        }),['c','b','a'])
        compare(rows.map(function (r)
        {
            return r.total
        }),[3,5,6])
        compare(rows.map(function (r)
        {
            return r.caller
        }),['b','a','(root)'])
    })
    await section("summary counts a function once per call path", async function ()
    {
        rows = profile.summary(twicecalled())
        compare(rows.map(function (r)
        {
            return r.func
        }),['a','b'])
        compare(rows.map(function (r)
        {
            return r.ms
        }),[5,2])
        compare(rows.map(function (r)
        {
            return r.total
        }),[7,2])
        compare(rows.map(function (r)
        {
            return r.caller
        }),['q','a'])
    })
    await section("summary does not count recursion twice", async function ()
    {
        rows = profile.summary(recursiveprofile())
        compare(rows.length,1)
        compare(rows[0].ms,3)
        compare(rows[0].total,3)
        compare(rows[0].caller,'(root)')
    })
    await section("report returns a header, the sum and the top rows", async function ()
    {
        lines = plain(profile.report(cpuprofile()))
        compare(lines.length,4)
        compare(lines[0],'total self file function caller')
        compare(lines[1],'8.0 8.0')
        compare(lines[2],'6.0 6.0 /a/b.js:5 work')
        compare(lines[3],'2.0 2.0 /c.js:1 ➜')
        compare(profile.report(cpuprofile(),1).length,3)
    })
    await section("save writes the profile as json", async function ()
    {
        file = util.testPath('some.cpuprofile')
        await profile.save(cpuprofile(),file)
        compare(JSON.parse(fs.readFileSync(file,'utf8')),cpuprofile())
    })
    await section("the profiler runs inside the process", async function ()
    {
        session = await profile.cpuStart()
        x = 0
        for (i = 0; i < 300000; i++)
        {
            x += Math.sqrt(i)
        }
        data = await profile.cpuStop(session)
        compare((data.nodes.length > 0),true)
        compare((data.samples.length > 0),true)
        compare(Object.keys(data).sort(),['endTime','nodes','samples','startTime','timeDeltas'])
    })
}
toExport["profile"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wcm9maWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7O09BQ0ssY0FBQTtPQUFRLFdBQUE7OztTQUVqQixPQUFROztXQUFTLE1BQU0sY0FBSzs7ZUFBTSxFQUFFLFFBQVEsa0JBQWtCLElBQUksUUFBUSxPQUFPLEtBQUs7Ozs7U0FFdEY7O1lBRUksUUFDSyxHQUFHLEVBQUUsV0FBVyxhQUFhLFNBQVMsSUFBSSxHQUFHLFdBQVcsR0FBRyxhQUFhLElBQUksU0FBUyxFQUFFLFVBQVUsRUFBRSxLQUNuRyxHQUFHLEVBQUUsV0FBVyxhQUFhLE9BQU8sSUFBSSxpQkFBaUIsV0FBVyxFQUFFLGFBQWEsR0FBRyxTQUFTLElBQy9GLEdBQUcsRUFBRSxXQUFXLGFBQWEsR0FBRyxJQUFJLGVBQWUsV0FBVyxFQUFFLGFBQWEsR0FBRyxTQUFTLElBRTlGLFVBQVksS0FDWixRQUFZLE1BQ1osU0FBYSxFQUFFLEVBQUUsRUFBRSxHQUNuQixZQUFhLEtBQUssS0FBSyxLQUFLOzs7U0FFaEMsT0FBUSxNQUFLLEtBQUk7O1lBQVMsYUFBYSxLQUFLLElBQUksSUFBSSxXQUFXLEtBQUssYUFBYTs7O1NBRWpGOztZQUVJLFFBQ0ssR0FBRyxFQUFFLFVBQVUsTUFBTSxTQUFTLEdBQUcsSUFBYSxTQUFTLEVBQUUsVUFBVSxLQUNuRSxHQUFHLEVBQUUsVUFBVSxNQUFNLFFBQVEsZUFBZSxHQUFJLFNBQVMsRUFBRSxVQUFVLEVBQUUsS0FDdkUsR0FBRyxFQUFFLFVBQVUsTUFBTSxPQUFRLGVBQWUsR0FBSSxTQUFTLEVBQUUsY0FDM0QsR0FBRyxFQUFFLFVBQVUsTUFBTSxNQUFRLGVBQWUsSUFBSSxTQUFTLEVBQUUsVUFBVSxLQUNyRSxHQUFHLEVBQUUsVUFBVSxNQUFNLE9BQVEsZUFBZSxHQUFJLFNBQVMsRUFBRSxjQUVoRSxVQUFZLEVBQ1osUUFBWSxLQUNaLFNBQWEsRUFBRSxFQUFFLEVBQUUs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
