var toExport = {}
var add, calls, cb, got, late, remove, second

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
}
toExport["post"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wb3N0LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNTLFdBQUE7Ozs7OztRQU1EO1FBQ0EsS0FBSyxHQUFHLHNCQUFhLEdBQUU7O21CQUFNLElBQUksTUFBTSxFQUFFOztRQUN6QyxLQUFLLEtBQUssWUFBWSxFQUFFO1FBQ3BCLFFBQUosTUFBUSxFQUFFOzs7O1FBSVYsUUFBUTtRQUNSOzttQkFBUSxTQUFTOztRQUNqQixLQUFLLEdBQUcsYUFBYTtRQUNyQixLQUFLLEdBQUcsYUFBYTtRQUNyQixLQUFLLEtBQUs7UUFDSixRQUFOLE1BQVE7UUFFUixLQUFLLGVBQWUsYUFBYTtRQUNqQyxLQUFLLEtBQUs7UUFDSixRQUFOLE1BQVE7Ozs7UUFJUixRQUFRO1FBQ1I7O21CQUFRLFNBQVM7O1FBRWpCLEtBQUssR0FBRyxjQUFjO1FBQ3RCLEtBQUssS0FBSztRQUNKLFFBQU4sTUFBUTtRQUVSLEtBQUssZUFBZSxjQUFjO1FBQ2xDLEtBQUssS0FBSztRQUNKLFFBQU4sTUFBUTs7OztRQUlSLFFBQVE7UUFDUjs7bUJBQVksU0FBUzs7UUFDckI7O21CQUFZLEtBQUssZUFBZSxjQUFjOztRQUM5QyxLQUFLLEdBQUcsY0FBYztRQUN0QixLQUFLLEdBQUcsY0FBYztRQUN0QixLQUFLLEtBQUs7UUFDSixRQUFOLE1BQVE7Ozs7UUFJUixRQUFRO1FBQ1I7O21CQUFXLFNBQVM7O1FBQ3BCOzttQkFBVyxLQUFLLEdBQUcsY0FBYzs7UUFDakMsS0FBSyxHQUFHLGNBQWM7UUFDdEIsS0FBSyxLQUFLO1FBQ0osUUFBTixNQUFRO1FBQ1IsS0FBSyxLQUFLO1FBQ0osUUFBTixNQUFROzs7O1FBSVIsUUFBUTtRQUNSLEtBQUssR0FBRzs7bUJBQWlCLFNBQVM7O1FBQ2xDLEtBQUssS0FBSztRQUNWLEtBQUssS0FBSztRQUNKLFFBQU4sTUFBUSJ9
//# sourceURL=../../../kode/kxk/test/post.kode
