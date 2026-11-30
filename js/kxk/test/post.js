var toExport = {}
var calls, cb

import post from "../post.js"

toExport["post"] = async function ()
{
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
}
toExport["post"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9wb3N0LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNTLFdBQUE7Ozs7OztRQU1ELFFBQVE7UUFDUjs7bUJBQVEsU0FBUzs7UUFFakIsS0FBSyxHQUFHLGNBQWM7UUFDdEIsS0FBSyxLQUFLO1FBQ0osUUFBTixNQUFRO1FBRVIsS0FBSyxlQUFlLGNBQWM7UUFDbEMsS0FBSyxLQUFLO1FBQ0osUUFBTixNQUFRIn0=
//# sourceURL=../../../kode/kxk/test/post.kode
