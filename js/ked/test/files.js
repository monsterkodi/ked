var toExport = {}
var editor, ked, state

import harness from "../util/harness.js"

ked = await harness.ked()
editor = ked.editor
state = editor.state
toExport["files"] = async function ()
{
    await section("load and new", async function ()
    {
        await ked.load('text/ipsum.txt')
        compare(state.getText().startsWith('Lorem ipsum'),true)
        compare(editor.currentFile.endsWith('ipsum.txt'),true)
        ked.newFile()
        compare(state.getText(),'')
        compare(editor.currentFile,undefined)
    })
}
toExport["files"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsY0FBUDs7QUFFUCxZQUFRLFFBQVE7QUFFaEIsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPOzs7OztjQU1OLElBQUksS0FBSztRQUU4QixRQUF6QyxNQUFNLFVBQVUsV0FBVyxlQUFnQjtRQUNGLFFBQXpDLE9BQU8sWUFBWSxTQUFTLGFBQWU7UUFFM0MsSUFBSTtRQUVZLFFBQWhCLE1BQU0sVUFBWTtRQUNDLFFBQW5CLE9BQU8sWUFBYyJ9
//# sourceURL=../../../kode/ked/test/files.kode
