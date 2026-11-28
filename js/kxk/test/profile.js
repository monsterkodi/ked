var toExport = {}
var back, cpuprofile, data, logged, out

import profile from "../profile.js"
import noon from "../noon.js"


cpuprofile = function ()
{
    return {nodes:[{id:1,callFrame:{functionName:'(root)',url:'',lineNumber:-1,columnNumber:-1},hitCount:0,children:[2]},{id:2,callFrame:{functionName:'work',url:'file:///a.js',lineNumber:4,columnNumber:2},hitCount:3}],startTime:1000,endTime:1030,samples:[2,2,2],timeDeltas:[10,10,10]}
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
    return lines.join('\n')
}
toExport["profile"] = async function ()
{
    await section("cpu logs the profile as noon", async function ()
    {
        out = logged(function ()
        {
            return profile.cpu(cpuprofile())
        })
        compare(out.includes('functionName'),true)
        compare(out.includes('work'),true)
        compare(out.includes('timeDeltas'),true)
    })
    await section("cpu logs what noon makes of it", async function ()
    {
        data = cpuprofile()
        back = noon.parse(logged(function ()
        {
            return profile.cpu(data)
        }))
        compare(back.startTime,1000)
        compare(back.nodes[1].callFrame.functionName,'work')
        compare(back.samples,[2,2,2])
    })
}
toExport["profile"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZmlsZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wcm9maWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFTLGNBQUE7T0FBUSxXQUFBOzs7QUFFakI7O1lBRUksUUFDSyxHQUFHLEVBQUUsV0FBVyxhQUFhLFNBQVMsSUFBSSxHQUFHLFdBQVcsR0FBRyxhQUFhLElBQUksU0FBUyxFQUFFLFVBQVUsS0FDakcsR0FBRyxFQUFFLFdBQVcsYUFBYSxPQUFPLElBQUksZUFBZSxXQUFXLEVBQUUsYUFBYSxHQUFHLFNBQVMsSUFFbEcsVUFBWSxLQUNaLFFBQVksS0FDWixTQUFhLEVBQUUsRUFBRSxHQUNqQixZQUFhLEdBQUcsR0FBRzs7O0FBRXZCLG1CQUFTOzs7O0lBRUw7SUFDQSxPQUFRLFFBQVE7SUFDaEIsUUFBUSxnQkFBTzs7ZUFBWSxNQUFNLEtBQUssS0FBSyxLQUFLOzs7O1FBRTVDOzs7O1FBRUEsUUFBUSxNQUFNOztXQUNsQixNQUFNLEtBQUs7Ozs7OztRQU1QLE1BQU07O21CQUFVLFFBQVEsSUFBSTs7UUFFQyxRQUE3QixJQUFJLFNBQVMsZ0JBQWtCO1FBQ0YsUUFBN0IsSUFBSSxTQUFTLFFBQWtCO1FBQ0YsUUFBN0IsSUFBSSxTQUFTLGNBQWtCOzs7O1FBSS9CLE9BQU87UUFDUCxPQUFPLEtBQUssTUFBTTs7bUJBQVUsUUFBUSxJQUFJOztRQUVqQixRQUF2QixLQUFLLFVBQW9CO1FBQ1ksUUFBckMsS0FBSyxNQUFNLEdBQUcsVUFBVSxhQUFlO1FBQ2hCLFFBQXZCLEtBQUssU0FBcUIsRUFBRSxFQUFFIn0=
//# sourceURL=../../../kode/kxk/test/profile.kode
