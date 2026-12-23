var toExport = {}
var a, arr, b, def, dir, number, obj, pid, root, text, time

import util from "../util.js"
import slash from "../slash.js"

import os from "os"
import fs from "fs"
import child_process from "child_process"

toExport["util"] = async function ()
{
    await section("isEqual", async function ()
    {
        compare(util.isEqual([1,2],[1,2]),true)
        compare(util.isEqual([1,2],[1,3]),false)
        compare(util.isEqual([1,2],[2,1]),false)
        compare(util.isEqual({a:1},{a:1}),true)
        compare(util.isEqual({a:1},{a:2}),false)
        compare(util.isEqual({a:1,b:2,c:3},{a:1,b:2,c:3}),true)
        compare(util.isEqual({a:1,b:2,c:3},{c:3,b:2,a:1}),false)
        compare(util.isEqual({a:1,b:2,c:'3',d:[[1],[2]]},{a:1,b:2,c:'3',d:[[1],[2]]}),true)
        compare(util.isEqual({b:2,a:1,c:'3',d:[[1],[2]]},{a:1,b:2,c:'3',d:[[1],[2]]}),false)
        compare(util.isEqual({b:1,a:2,c:'3',d:[[1],[2]]},{a:1,b:2,c:'3',d:[[1],[2]]}),false)
        compare(util.isEqual({a:1,b:2,c:'3',d:[[2],[1]]},{a:1,b:2,c:'3',d:[[1],[2]]}),false)
        compare(util.isEqual({a:1,b:2,c:'2',d:[[2],[1]]},{a:1,b:2,c:'3',d:[[1],[2]]}),false)
    })
    await section("isSame", async function ()
    {
        compare(util.isSame({a:1,b:[2,3]},{b:[2,3],a:1}),true)
        compare(util.isSame({},{}),true)
        compare(util.isSame({a:1},{a:2}),false)
        compare(util.isSame({a:1},{a:1,b:2}),false)
        compare(util.isSame({a:1,b:2},{a:1}),false)
        compare(util.isSame({a:undefined},{b:1}),false)
        compare(util.isSame({a:[2,3]},{a:[3,2]}),false)
        compare(util.isSame({a:{x:1,y:2}},{a:{y:2,x:1}}),false)
        compare(util.isSame(['a','b'],['a','b']),true)
        compare(util.isSame(['a','b'],['b','a']),false)
        compare(util.isSame('a','a'),true)
        compare(util.isSame('7',7),false)
        compare(util.isSame({},[]),false)
        compare(util.isSame({},null),false)
        compare(util.isSame(undefined,undefined),true)
    })
    await section("zip", async function ()
    {
        compare(util.zip(),[])
        a = [1,2,4]
        b = ['c','d','e']
        compare(util.zip(a,b),[[1,'c'],[2,'d'],[4,'e']])
    })
    await section("fold", async function ()
    {
        a = [1,2,3,4,5,6]
        compare(util.fold(2,a),[[1,2],[3,4],[5,6]])
        compare(util.fold(3,a),[[1,2,3],[4,5,6]])
    })
    await section("reversed", async function ()
    {
        arr = [1,2,3]
        compare(util.reversed(arr),[3,2,1])
        compare(arr,[1,2,3])
    })
    await section("max", async function ()
    {
        arr = [1,2,3]
        compare(util.max(arr),3)
    })
    await section("min", async function ()
    {
        arr = [1,2,3]
        compare(util.min(arr),1)
    })
    await section("pull", async function ()
    {
        arr = [1,2,3]
        compare(util.pull(arr,2),[1,3])
        compare(arr,[1,3])
        compare(util.pull(['a','b'],'a'),['b'])
        compare(util.pull(['a','b'],'c'),['a','b'])
        compare(util.pull([1,4],2),[1,4])
        compare(util.pull([],2),[])
        compare(util.pull({}),{})
        compare(util.pull(1),1)
        compare(util.pull(null),null)
    })
    await section("pullIf", async function ()
    {
        arr = [1,2,3]
        compare(util.pullIf(arr,function (i)
        {
            return i === 2
        }),[1,3])
        compare(arr,[1,3])
    })
    await section("keepIf", async function ()
    {
        arr = [1,2,3]
        compare(util.keepIf(arr,function (i)
        {
            return i >= 2
        }),[2,3])
        compare(arr,[2,3])
    })
    await section("splitWith", async function ()
    {
        arr = [1,2,3]
        compare(util.splitWith(arr,function (i)
        {
            return i >= 2
        }),[[2,3],[1]])
        compare(arr,[1,2,3])
    })
    await section("findIf", async function ()
    {
        arr = [1,2,3]
        compare(util.findIf(arr,function (i)
        {
            return i >= 2
        }),2)
        compare(util.findIf(arr,function (i)
        {
            return i <= 2
        }),1)
        compare(util.findIf(arr,function (i)
        {
            return i >= 8
        }),undefined)
    })
    await section("pullAll", async function ()
    {
        arr = [1,2,3]
        compare(util.pullAll(arr,[1,3]),[2])
        compare(arr,[2])
        arr = [1,9,9,2,8,3,7]
        compare(util.pullAll(arr,[3,5],function (a, b)
        {
            return a >= b
        }),[1,2])
        compare(arr,[1,2])
        compare(util.pullAll([],[],null),[])
        compare(util.pullAll([],[1,3],null),[])
        compare(util.pullAll([]),[])
    })
    await section("uniq", async function ()
    {
        arr = [3,3,5,3,2]
        compare(util.uniq(arr),[3,5,2])
        compare(arr,[3,3,5,3,2])
        compare(util.uniq([]),[])
        compare(util.uniq([1,2]),[1,2])
        compare(util.uniq([2,1]),[2,1])
        compare(util.uniq([0,null,'',undefined,[]]),[0,null,'',undefined,[]])
        compare(util.uniq([0,0,null,null,'','',null,undefined,undefined]),[0,null,'',undefined])
        compare(util.uniq(['ab','abc','abd','ab']),['ab','abc','abd'])
    })
    await section("uniqEqual", async function ()
    {
        a = [[1,2,3],[1,2,3],[1,2,3,4]]
        compare(util.uniqEqual(a),[[1,2,3],[1,2,3,4]])
    })
    await section("uniqBy", async function ()
    {
        a = [{name:'a',age:1},{name:'a',age:2},{name:'c',age:1}]
        compare(util.uniqBy(a,'name'),[{name:'a',age:1},{name:'c',age:1}])
        compare(util.uniqBy(a,'age'),[{name:'a',age:1},{name:'a',age:2}])
        a = [{name:'a',age:1},{name:'a',age:2},{name:'c',age:1},{name:'c',age:'1'}]
        compare(util.uniqBy(a,function (o)
        {
            return o.name + o.age
        }),[{name:'a',age:1},{name:'a',age:2},{name:'c',age:1}])
    })
    await section("pickBy", async function ()
    {
        obj = {a:1,b:2,c:4,d:8}
        compare(util.pickBy(obj,function (k, v)
        {
            return k === 'a' || v > 3
        }),{a:1,c:4,d:8})
    })
    await section("toPairs", async function ()
    {
        compare(util.toPairs({a:1,b:2,c:3}),[['a',1],['b',2],['c',3]])
        compare(util.toPairs([1,2,3,4,5]),[[1,2],[3,4]])
    })
    await section("fromPairs", async function ()
    {
        compare(util.fromPairs([['a',1],['b',2],['c',3]]),{a:1,b:2,c:3})
    })
    await section("defaults", async function ()
    {
        def = {c:3,b:4}
        obj = {a:1,b:2}
        compare(util.defaults(obj,def),{a:1,b:2,c:3})
        compare(util.defaults({},def),{c:3,b:4})
        obj = {a:1,b:2}
        compare(util.defaults(obj,obj),{a:1,b:2})
        compare(util.defaults({},{}),{})
        compare(util.defaults({}),{})
        compare(util.defaults({a:1}),{a:1})
    })
    await section("floatOrString", async function ()
    {
        for (text in {'42':42,'-1.5':-1.5,'0':0,'007':7,'1.50':1.5})
        {
            number = {'42':42,'-1.5':-1.5,'0':0,'007':7,'1.50':1.5}[text]
            compare(util.floatOrString(text),number)
        }
        var list = ['',' ','-','.5','1.','1.2.3','+5','50%','1e5','0x10','4 2','Infinity','2026-12-23','en_US']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            text = list[_a_]
            compare(util.floatOrString(text),text)
        }
    })
    await section("testDir", async function ()
    {
        root = util.testDir()
        compare(fs.existsSync(root),true)
        compare(slash.dir(root),slash.tmpdir())
        compare(util.testDir(),util.testDir())
        dir = util.testDir('some-name')
        compare(dir,slash.path(util.testDir(),'some-name'))
        compare(fs.existsSync(dir),true)
    })
    await section("sessionId", async function ()
    {
        ;[time,pid] = util.sessionId().split('-')
        compare(time.length,6)
        compare(pid,String(process.pid))
        compare((util.sessionId() > '1'),true)
    })
}
toExport["util"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNTLFdBQUE7T0FBSyxZQUFBOztPQUNWLFNBQUE7T0FBRyxTQUFBO09BQUcsb0JBQUE7Ozs7OztRQU13QixRQUExQixLQUFLLFNBQVMsRUFBRSxJQUFLLEVBQUUsSUFBSztRQUNGLFFBQTFCLEtBQUssU0FBUyxFQUFFLElBQUssRUFBRSxJQUFLO1FBQ0YsUUFBMUIsS0FBSyxTQUFTLEVBQUUsSUFBSyxFQUFFLElBQUs7UUFDRixRQUExQixLQUFLLFNBQVMsRUFBRSxJQUFLLEVBQUUsSUFBSztRQUNGLFFBQTFCLEtBQUssU0FBUyxFQUFFLElBQUssRUFBRSxJQUFLO1FBQ2MsUUFBMUMsS0FBSyxTQUFTLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxJQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxJQUFLO1FBQ0YsUUFBMUMsS0FBSyxTQUFTLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxJQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxJQUFLO1FBQzBCLFFBQXRFLEtBQUssU0FBUyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksTUFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksTUFBTztRQUNGLFFBQXRFLEtBQUssU0FBUyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksTUFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksTUFBTztRQUNGLFFBQXRFLEtBQUssU0FBUyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksTUFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFBSSxJQUFJLElBQUksTUFBTztRQUNGLFFBQXRFLEtBQUssU0FBUyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsSUFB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
