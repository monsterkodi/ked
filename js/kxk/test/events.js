var toExport = {}
var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var a, add, b, calls, cb, e, emitter, got, late, remove, second

import events from "../events.js"


emitter = (function ()
{
    _k_.extend(emitter, events)
    function emitter ()
    {
        emitter.__super__.constructor.call(this)
    }

    return emitter
})()

toExport["events"] = async function ()
{
    await section("arguments", async function ()
    {
        e = new events
        got = []
        e.on('args',function (a, b)
        {
            return got.push([a,b])
        })
        e.emit('args',1,'two')
        compare(got,[[1,'two']])
    })
    await section("every registration is called", async function ()
    {
        e = new events
        calls = 0
        cb = function ()
        {
            return calls += 1
        }
        e.on('twice',cb)
        e.on('twice',cb)
        e.emit('twice')
        compare(calls,2)
        e.removeListener('twice',cb)
        e.emit('twice')
        compare(calls,2)
    })
    await section("removeListener", async function ()
    {
        e = new events
        calls = 0
        cb = function ()
        {
            return calls += 1
        }
        e.on('remove',cb)
        e.emit('remove')
        compare(calls,1)
        e.removeListener('remove',cb)
        e.emit('remove')
        compare(calls,1)
    })
    await section("removing during an emit", async function ()
    {
        e = new events
        calls = 0
        second = function ()
        {
            return calls += 1
        }
        remove = function ()
        {
            return e.removeListener('during',second)
        }
        e.on('during',remove)
        e.on('during',second)
        e.emit('during')
        compare(calls,0)
    })
    await section("adding during an emit", async function ()
    {
        e = new events
        calls = 0
        late = function ()
        {
            return calls += 1
        }
        add = function ()
        {
            return e.on('adding',late)
        }
        e.on('adding',add)
        e.emit('adding')
        compare(calls,0)
        e.emit('adding')
        compare(calls,1)
    })
    await section("event names that are object keys", async function ()
    {
        e = new events
        calls = 0
        e.on('constructor',function ()
        {
            return calls += 1
        })
        e.emit('constructor')
        e.emit('toString')
        compare(calls,1)
    })
    await section("instances are separate", async function ()
    {
        a = new emitter
        b = new emitter
        calls = 0
        a.on('x',function ()
        {
            return calls += 1
        })
        b.emit('x')
        compare(calls,0)
        a.emit('x')
        compare(calls,1)
    })
}
toExport["events"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXZlbnRzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2t4ay90ZXN0L2V2ZW50cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUNTLGFBQUE7OztBQUVSLFdBQUQ7O3dCQUFTO2FBRUw7Ozs7O1dBRkg7Ozs7Ozs7UUFRTyxRQUFRO1FBQ1I7UUFDQSxFQUFFLEdBQUcsaUJBQVEsR0FBRTs7bUJBQU0sSUFBSSxNQUFNLEVBQUU7O1FBQ2pDLEVBQUUsS0FBSyxPQUFPLEVBQUU7UUFDWixRQUFKLE1BQVEsRUFBRTs7OztRQUlWLFFBQVE7UUFDUixRQUFRO1FBQ1I7O21CQUFRLFNBQVM7O1FBQ2pCLEVBQUUsR0FBRyxRQUFRO1FBQ2IsRUFBRSxHQUFHLFFBQVE7UUFDYixFQUFFLEtBQUs7UUFDRCxRQUFOLE1BQVE7UUFFUixFQUFFLGVBQWUsUUFBUTtRQUN6QixFQUFFLEtBQUs7UUFDRCxRQUFOLE1BQVE7Ozs7UUFJUixRQUFRO1FBQ1IsUUFBUTtRQUNSOzttQkFBUSxTQUFTOztRQUVqQixFQUFFLEdBQUcsU0FBUztRQUNkLEVBQUUsS0FBSztRQUNELFFBQU4sTUFBUTtRQUVSLEVBQUUsZUFBZSxTQUFTO1FBQzFCLEVBQUUsS0FBSztRQUNELFFBQU4sTUFBUTs7OztRQUlSLFFBQVE7UUFDUixRQUFRO1FBQ1I7O21CQUFZLFNBQVM7O1FBQ3JCOzttQkFBWSxFQUFFLGVBQWUsU0FBUzs7UUFDdEMsRUFBRSxHQUFHLFNBQVM7UUFDZCxFQUFFLEdBQUcsU0FBUztRQUNkLEVBQUUsS0FBSztRQUNELFFBQU4sTUFBUTs7OztRQUlSLFFBQVE7UUFDUixRQUFRO1FBQ1I7O21CQUFVLFNBQVM7O1FBQ25COzttQkFBVSxFQUFFLEdBQUcsU0FBUzs7UUFDeEIsRUFBRSxHQUFHLFNBQVM7UUFDZCxFQUFFLEtBQUs7UUFDRCxRQUFOLE1BQVE7UUFDUixFQUFFLEtBQUs7UUFDRCxRQUFOLE1BQVE7Ozs7UUFJUixRQUFRO1FBQ1IsUUFBUTtRQUNSLEVBQUUsR0FBRzs7bUJBQWlCLFNBQVM7O1FBQy9CLEVBQUUsS0FBSztRQUNQLEVBQUUsS0FBSztRQUNELFFBQU4sTUFBUTs7OztRQUlSLFFBQVE7UUFDUixRQUFRO1FBQ1IsUUFBUTtRQUNSLEVBQUUsR0FBRzs7bUJBQU8sU0FBUzs7UUFDckIsRUFBRSxLQUFLO1FBQ0QsUUFBTixNQUFRO1FBQ1IsRUFBRSxLQUFLO1FBQ0QsUUFBTixNQUFRIn0=
//# sourceURL=../../../kode/kxk/test/events.kode
