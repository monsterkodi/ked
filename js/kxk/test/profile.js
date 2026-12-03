var toExport = {}
var chainprofile, cpuprofile, data, file, frame, i, lines, plain, recursiveprofile, rows, session, treeprofile, twicecalled, x

import fs from "fs"

import profile from "../profile.js"
import util from "../util.js"


plain = function (lines)
{
    return lines.map(function (l)
    {
        return l.replace(/\x1b\[[0-9;]*m/g,'').replace(/\s+/g,' ').trim()
    })
}

cpuprofile = function ()
{
    return {nodes:[{id:1,callFrame:{functionName:'(root)',url:'',lineNumber:-1,columnNumber:-1},hitCount:0,children:[2,3]},{id:2,callFrame:{functionName:'work',url:'file:///a/b.js',lineNumber:4,columnNumber:2},hitCount:3},{id:3,callFrame:{functionName:'',url:'file:///c.js',lineNumber:0,columnNumber:0},hitCount:1}],startTime:1000,endTime:11000,samples:[2,3,2,2],timeDeltas:[2000,2000,2000,2000]}
}

frame = function (name, url, line)
{
    return {functionName:name,url:url,lineNumber:line,columnNumber:0}
}

treeprofile = function ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2]},{id:2,callFrame:frame('outer','file:///a.js',1),hitCount:2,children:[3,4]},{id:3,callFrame:frame('leaf','file:///b.js',9),hitCount:2,children:[]},{id:4,callFrame:frame('mid','file:///a.js',20),hitCount:1,children:[5]},{id:5,callFrame:frame('leaf','file:///b.js',9),hitCount:3,children:[]}],startTime:0,endTime:9000,samples:[2,3,3,4,5,5,5,2],timeDeltas:[1000,1000,1000,1000,1000,1000,1000,1000]}
}

chainprofile = function ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2]},{id:2,callFrame:frame('a','file:///a.js',1),hitCount:1,children:[3]},{id:3,callFrame:frame('b','file:///a.js',2),hitCount:2,children:[4]},{id:4,callFrame:frame('c','file:///a.js',3),hitCount:3,children:[]}],startTime:0,endTime:7000,samples:[2,3,3,4,4,4],timeDeltas:[1000,1000,1000,1000,1000,1000]}
}

twicecalled = function ()
{
    return {nodes:[{id:1,callFrame:frame('(root)','',-1),hitCount:0,children:[2,5]},{id:2,callFrame:frame('p','file:///a.js',1),hitCount:0,children:[3]},{id:3,callFrame:frame('a','file:///a.js',2),hitCount:1,children:[4]},{id:4,callFrame:frame('b','file:///a.js',3),hitCount:2,children:[]},{id:5,callFrame:frame('q','file:///a.js',4),hitCount:0,children:[6]},{id:6,callFrame:frame('a','file:///a.js',2),hitCount:4,children:[]}],startTime:0,endTime:8000,samples:[3,4,4,6,6,6,6],timeDeltas:[1000,1000,1000,1000,1000,1000,1000]}
}

recursiveprofile = function ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wcm9maWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7O09BQ0ssY0FBQTtPQUFRLFdBQUE7OztBQUVqQixrQkFBUTs7V0FBUyxNQUFNLGNBQUs7O2VBQU0sRUFBRSxRQUFRLGtCQUFrQixJQUFJLFFBQVEsT0FBTyxLQUFLOzs7O0FBRXRGOztZQUVJLFFBQ0ssR0FBRyxFQUFFLFdBQVcsYUFBYSxTQUFTLElBQUksR0FBRyxXQUFXLEdBQUcsYUFBYSxJQUFJLFNBQVMsRUFBRSxVQUFVLEVBQUUsS0FDbkcsR0FBRyxFQUFFLFdBQVcsYUFBYSxPQUFPLElBQUksaUJBQWlCLFdBQVcsRUFBRSxhQUFhLEdBQUcsU0FBUyxJQUMvRixHQUFHLEVBQUUsV0FBVyxhQUFhLEdBQUcsSUFBSSxlQUFlLFdBQVcsRUFBRSxhQUFhLEdBQUcsU0FBUyxJQUU5RixVQUFZLEtBQ1osUUFBWSxNQUNaLFNBQWEsRUFBRSxFQUFFLEVBQUUsR0FDbkIsWUFBYSxLQUFLLEtBQUssS0FBSzs7O0FBRWhDLGtCQUFRLE1BQUssS0FBSTs7WUFBUyxhQUFhLEtBQUssSUFBSSxJQUFJLFdBQVcsS0FBSyxhQUFhOzs7QUFFakY7O1lBRUksUUFDSyxHQUFHLEVBQUUsVUFBVSxNQUFNLFNBQVMsR0FBRyxJQUFhLFNBQVMsRUFBRSxVQUFVLEtBQ25FLEdBQUcsRUFBRSxVQUFVLE1BQU0sUUFBUSxlQUFlLEdBQUksU0FBUyxFQUFFLFVBQVUsRUFBRSxLQUN2RSxHQUFHLEVBQUUsVUFBVSxNQUFNLE9BQVEsZUFBZSxHQUFJLFNBQVMsRUFBRSxjQUMzRCxHQUFHLEVBQUUsVUFBVSxNQUFNLE1BQVEsZUFBZSxJQUFJLFNBQVMsRUFBRSxVQUFVLEtBQ3JFLEdBQUcsRUFBRSxVQUFVLE1BQU0sT0FBUSxlQUFlLEdBQUksU0FBUyxFQUFFLGNBRWhFLFVBQVksRUFDWixRQUFZLEtBQ1osU0FBYSxFQUFFLEVBQUUsRUFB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
//# sourceURL=../../../kode/kxk/test/profile.kode
