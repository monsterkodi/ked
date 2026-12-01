var toExport = {}
var ked

import harness from "../util/harness.js"

ked = await harness.ked()
toExport["files"] = async function ()
{
    await section("load", async function ()
    {
        ked.load(ked.files('text/ipsum.txt'))
    })
}
toExport["files"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsY0FBUDs7QUFFUCxZQUFRLFFBQVE7Ozs7O1FBTVIsSUFBSSxLQUFLLElBQUksTUFBTSJ9
//# sourceURL=../../../kode/ked/test/files.kode
