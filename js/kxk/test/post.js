var toExport = {}
var a, add, argsOf, big, calls, cb, entries, got, i, late, mark, names, remove, second

import post from "../post.js"

toExport["post"] = async function ()
{
    await section("arguments", async function ()
    {
        got = []
        post.on('test.args',function (a, b)
        {
            return got.push([a,b])
        })
        post.emit('test.args',1,'two')
        compare(got,[[1,'two']])
    })
    await section("every registration is called", async function ()
    {
        calls = 0
        cb = function ()
        {
            return calls += 1
        }
        post.on('test.twice',cb)
        post.on('test.twice',cb)
        post.emit('test.twice')
        compare(calls,2)
        post.removeListener('test.twice',cb)
        post.emit('test.twice')
        compare(calls,2)
    })
    await section("removeListener", async function ()
    {
        calls = 0
        cb = function ()
        {
            return calls += 1
        }
        post.on('test.remove',cb)
        post.emit('test.remove')
        compare(calls,1)
        post.removeListener('test.remove',cb)
        post.emit('test.remove')
        compare(calls,1)
    })
    await section("removing during an emit", async function ()
    {
        calls = 0
        second = function ()
        {
            return calls += 1
        }
        remove = function ()
        {
            return post.removeListener('test.during',second)
        }
        post.on('test.during',remove)
        post.on('test.during',second)
        post.emit('test.during')
        compare(calls,0)
    })
    await section("adding during an emit", async function ()
    {
        calls = 0
        late = function ()
        {
            return calls += 1
        }
        add = function ()
        {
            return post.on('test.adding',late)
        }
        post.on('test.adding',add)
        post.emit('test.adding')
        compare(calls,0)
        post.emit('test.adding')
        compare(calls,1)
    })
    await section("event names that are object keys", async function ()
    {
        calls = 0
        post.on('constructor',function ()
        {
            return calls += 1
        })
        post.emit('constructor')
        post.emit('toString')
        compare(calls,1)
    })
    await section("recent posts", async function ()
    {
        names = function (entries)
        {
            return entries.map(function (e)
            {
                return e.name
            })
        }
        argsOf = function (entries)
        {
            return entries.map(function (e)
            {
                return e.args
            })
        }
        post.emit('test.rec.a',1,'two',true,null)
        post.emit('test.rec.b')
        post.emit('test.other')
        post.emit('test.rec.c','x')
        compare(names(post.recent({match:'test.rec'})),['test.rec.a','test.rec.b','test.rec.c'])
        compare(names(post.recent({match:'test.rec',amount:2})),['test.rec.b','test.rec.c'])
        compare(argsOf(post.recent({match:'test.rec.a'})),['1 two true null'])
        compare(argsOf(post.recent({match:'test.rec.b'})),[''])
        compare(post.recent({match:'nothing.at.all'}),[])
    })
    await section("recent posts since a counter", async function ()
    {
        post.emit('test.since.a')
        mark = post.recent({match:'test.since'}).slice(-1)[0].n
        post.emit('test.since.b')
        post.emit('test.since.c')
        compare(post.recent({match:'test.since',since:mark}).map(function (e)
        {
            return e.name
        }),['test.since.b','test.since.c'])
        compare(post.recent({match:'test.since',since:mark + 2}),[])
        compare(post.recent({match:'test.since'})[0].n,mark)
        compare(post.counter() >= mark + 2,true)
        a = post.recent({match:'test.since'})
        compare(a[1].n - a[0].n,1)
        compare(a[0].time > 0,true)
    })
    await section("payload summaries", async function ()
    {
        argsOf = function (name)
        {
            return post.recent({match:name}).slice(-1)[0].args
        }
        post.emit('test.sum.str','a'.repeat(100))
        compare(argsOf('test.sum.str'),'a'.repeat(40) + '…')
        post.emit('test.sum.obj',{error:'restart refused',n:3,flag:false,nothing:null})
        compare(argsOf('test.sum.obj'),"{error:'restart refused' n:3 flag:false nothing:null}")
        post.emit('test.sum.nested',{list:[1,2,3],inner:{a:1},fn:(function ()
        {})})
        compare(argsOf('test.sum.nested'),"{list:[3] inner:{a} fn:ƒ}")
        post.emit('test.sum.many',{a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8})
        compare(argsOf('test.sum.many'),'{a:1 b:2 c:3 d:4 e:5 f:6 …}')
        post.emit('test.sum.arr',[1,2,3,4])
        compare(argsOf('test.sum.arr'),'[4]')
        post.emit('test.sum.inst',new Map)
        compare(argsOf('test.sum.inst'),'<Map>')
        post.emit('test.sum.undef',undefined,5)
        compare(argsOf('test.sum.undef'),'undefined 5')
        big = {}
        big.self = big
        post.emit('test.sum.cycle',big)
        compare(argsOf('test.sum.cycle'),'{self:{self}}')
    })
    await section("posts that are not recorded", async function ()
    {
        post.emit('redraw')
        post.emit('redraw',1)
        compare(post.recent({match:'redraw'}),[])
    })
    await section("the record keeps the last posts only", async function ()
    {
        for (i = 0; i < post.MEMORY + 10; i++)
        {
            post.emit('test.ring',i)
        }
        entries = post.recent({match:'test.ring',amount:post.MEMORY * 2})
        compare(entries.length,post.MEMORY)
        compare(entries.slice(-1)[0].args,`${post.MEMORY + 9}`)
    })
}
toExport["post"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wb3N0LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNTLFdBQUE7Ozs7OztRQU1EO1FBQ0EsS0FBSyxHQUFHLHNCQUFhLEdBQUU7O21CQUFNLElBQUksTUFBTSxFQUFFOztRQUN6QyxLQUFLLEtBQUssWUFBWSxFQUFFO1FBQ3BCLFFBQUosTUFBUSxFQUFFOzs7O1FBSVYsUUFBUTtRQUNSOzttQkFBUSxTQUFTOztRQUNqQixLQUFLLEdBQUcsYUFBYTtRQUNyQixLQUFLLEdBQUcsYUFBYTtRQUNyQixLQUFLLEtBQUs7UUFDSixRQUFOLE1BQVE7UUFFUixLQUFLLGVBQWUsYUFBYTtRQUNqQyxLQUFLLEtBQUs7UUFDSixRQUFOLE1BQVE7Ozs7UUFJUixRQUFRO1FBQ1I7O21CQUFRLFNBQVM7O1FBRWpCLEtBQUssR0FBRyxjQUFjO1FBQ3RCLEtBQUssS0FBSztRQUNKLFFBQU4sTUFBUTtRQUVSLEtBQUssZUFBZSxjQUFjO1FBQ2xDLEtBQUssS0FBSztRQUNKLFFBQU4sTUFBUTs7OztRQUlSLFFBQVE7UUFDUjs7bUJBQVksU0FBUzs7UUFDckI7O21CQUFZLEtBQUssZUFBZSxjQUFjOztRQUM5QyxLQUFLLEdBQUcsY0FBYztRQUN0QixLQUFLLEdBQUcsY0FBYztRQUN0QixLQUFLLEtBQUs7UUFDSixRQUFOLE1BQVE7Ozs7UUFJUixRQUFRO1FBQ1I7O21CQUFXLFNBQVM7O1FBQ3BCOzttQkFBVyxLQUFLLEdBQUcsY0FBYzs7UUFDakMsS0FBSyxHQUFHLGNBQWM7UUFDdEIsS0FBSyxLQUFLO1FBQ0osUUFBTixNQUFRO1FBQ1IsS0FBSyxLQUFLO1FBQ0osUUFBTixNQUFROzs7O1FBSVIsUUFBUTtRQUNSLEtBQUssR0FBRzs7bUJBQWlCLFNBQVM7O1FBQ2xDLEtBQUssS0FBSztRQUNWLEtBQUssS0FBSztRQUNKLFFBQU4sTUFBUTs7OztRQUlSLGtCQUFTOzttQkFBWSxRQUFRLGNBQUs7O3VCQUFNLEVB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
