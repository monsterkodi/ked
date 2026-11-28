var toExport = {}
var cpuprofile, data, i, lines, logged, rows, x

import profile from "../profile.js"


cpuprofile = function ()
{
    return {nodes:[{id:1,callFrame:{functionName:'(root)',url:'',lineNumber:-1,columnNumber:-1},hitCount:0,children:[2,3]},{id:2,callFrame:{functionName:'work',url:'file:///a/b.js',lineNumber:4,columnNumber:2},hitCount:3},{id:3,callFrame:{functionName:'',url:'file:///c.js',lineNumber:0,columnNumber:0},hitCount:1}],startTime:1000,endTime:11000,samples:[2,3,2,2],timeDeltas:[2000,2000,2000,2000]}
}

logged = function (f)
{
    var keep, lines

    lines = []
    keep = console.log
    console.log = function (...args)
    {
        return lines.push(args.join(' '))
    }
    try
    {
        f()
    }
    finally
    {
        console.log = keep
    }
    return lines
}
toExport["profile"] = async function ()
{
    await section("summary ranks functions by self time", async function ()
    {
        rows = profile.summary(cpuprofile())
        compare(rows.length,2)
        compare(rows[0].name,'work')
        compare(rows[0].ms,6)
        compare(rows[0].pct,75)
        compare(rows[0].file,'/a/b.js')
        compare(rows[0].line,5)
        compare(rows[1].name,'(anonymous)')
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
        compare(rows[0].name,'work')
        compare(rows[0].ms,6)
    })
    await section("report logs the ranked rows of a profile", async function ()
    {
        lines = logged(function ()
        {
            return profile.report(cpuprofile())
        })
        compare(lines.length,2)
        compare(lines[0].includes('work'),true)
        compare(lines[0].includes('6.0'),true)
        compare(lines[0].includes('75%'),true)
        compare(lines[0].includes('b.js:5'),true)
        compare(lines[1].includes('(anonymous)'),true)
        compare(lines[1].includes('25%'),true)
    })
    await section("report logs only the top rows", async function ()
    {
        lines = logged(function ()
        {
            return profile.report(cpuprofile(),1)
        })
        compare(lines.length,1)
        compare(lines[0].includes('work'),true)
    })
    await section("the profiler runs inside the process", async function ()
    {
        await profile.cpuStart()
        x = 0
        for (i = 0; i < 300000; i++)
        {
            x += Math.sqrt(i)
        }
        data = await profile.cpuStop()
        compare((data.nodes.length > 0),true)
        compare((data.samples.length > 0),true)
        compare(Object.keys(data).sort(),['endTime','nodes','samples','startTime','timeDeltas'])
    })
}
toExport["profile"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wcm9maWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFTLGNBQUE7OztBQUVUOztZQUVJLFFBQ0ssR0FBRyxFQUFFLFdBQVcsYUFBYSxTQUFTLElBQUksR0FBRyxXQUFXLEdBQUcsYUFBYSxJQUFJLFNBQVMsRUFBRSxVQUFVLEVBQUUsS0FDbkcsR0FBRyxFQUFFLFdBQVcsYUFBYSxPQUFPLElBQUksaUJBQWlCLFdBQVcsRUFBRSxhQUFhLEdBQUcsU0FBUyxJQUMvRixHQUFHLEVBQUUsV0FBVyxhQUFhLEdBQUcsSUFBSSxlQUFlLFdBQVcsRUFBRSxhQUFhLEdBQUcsU0FBUyxJQUU5RixVQUFZLEtBQ1osUUFBWSxNQUNaLFNBQWEsRUFBRSxFQUFFLEVBQUUsR0FDbkIsWUFBYSxLQUFLLEtBQUssS0FBSzs7O0FBRWhDLG1CQUFTOzs7O0lBRUw7SUFDQSxPQUFRLFFBQVE7SUFDaEIsUUFBUSxnQkFBTzs7ZUFBWSxNQUFNLEtBQUssS0FBSyxLQUFLOzs7O1FBRTVDOzs7O1FBRUEsUUFBUSxNQUFNOztXQUNsQjs7Ozs7O1FBTUksT0FBTyxRQUFRLFFBQVE7UUFFVixRQUFiLEtBQUssT0FBVTtRQUNGLFFBQWIsS0FBSyxHQUFHLEtBQU87UUFDRixRQUFiLEtBQUssR0FBRyxHQUFPO1FBQ0YsUUFBYixLQUFLLEdBQUcsSUFBTztRQUNGLFFBQWIsS0FBSyxHQUFHLEtBQU87UUFDRixRQUFiLEtBQUssR0FBRyxLQUFPO1FBQ0YsUUFBYixLQUFLLEdBQUcsS0FBTztRQUNGLFFBQWIsS0FBSyxHQUFHLEdBQU87UUFDRixRQUFiLEtBQUssR0FBRyxJQUFPOzs7O1FBSWYsT0FBTztRQUNQLEtBQUssTUFBTSxNQUFNLEdBQUcsRUFBRSxXQUFXLGFBQWEsT0FBTyxJQUFJLGlCQUFpQixXQUFXLEVBQUUsYUFBYSxHQUFHLFNBQVM7UUFDaEgsS0FBSyxXQUFXLEVBQUUsRUFBRSxFQUFFO1FBRXRCLE9BQU8sUUFBUSxRQUFRO1FBRVYsUUFBYixLQUFLLE9BQVU7UUFDRixRQUFiLEtBQUssR0FBRyxLQUFPO1FBQ0YsUUFBYixLQUFLLEdBQUcsR0FBTzs7OztRQUlmLFFBQVE7O21CQUFVLFFBQVEsT0FBTzs7UUFFcEIsUUFBYixNQUFNLE9BQVM7UUFDa0IsUUFBakMsTUFBTSxHQUFHLFNBQVMsUUFBaUI7UUFDRixRQUFqQyxNQUFNLEdBQUcsU0FBUyxPQUFpQjtRQUNGLFFBQWpDLE1BQU0sR0FBRyxTQUFTLE9BQWlCO1FBQ0YsUUFBakMsTUFBTSxHQUFHLFNBQVMsVUFBaUI7UUFDRixRQUFqQyxNQUFNLEdBQUcsU0FBUyxlQUFpQjtRQUNGLFFBQWpDLE1BQU0sR0FBRyxTQUFTLE9BQWlCOzs7O1FBSW5DLFFBQVE7O21CQUFVLFFBQVEsT0FBTyxhQUFhOztRQUVqQyxRQUFiLE1BQU0sT0FBUztRQUNXLFFBQTFCLE1BQU0sR0FBRyxTQUFTLFFBQVU7Ozs7Y0FJMUIsUUFBUTtRQUVWLElBQUk7YUFDQSxJQUFLLE9BQUk7O1lBQVMsS0FBSyxLQUFLLEtBQUs7O1FBRXJDLGFBQVEsUUFBUTtRQUVVLFNBQXpCLEtBQUssTUFBTSxTQUFTLEdBQU87UUFDRixTQUF6QixLQUFLLFFBQVEsU0FBUyxHQUFLO1FBQ0YsUUFBMUIsT0FBTyxLQUFLLE1BQU0sUUFBVyxVQUFVLFFBQVEsVUFBVSxZQUFZIn0=
//# sourceURL=../../../kode/kxk/test/profile.kode
