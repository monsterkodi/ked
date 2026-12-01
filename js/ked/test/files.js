var toExport = {}
var editor, state

import harness from "../util/harness.js"

editor = ked.editor
state = editor.state
toExport["files"] = async function ()
{
    await section("load and new", async function ()
    {
        await ked.load('text/ipsum.txt')
        compare(state.getText().startsWith('Lorem ipsum'),true)
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        ked.newFile()
        compare(state.getText(),'')
        compare(ked.currentFile,undefined)
    })
}
toExport["files"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsY0FBUDs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87Ozs7O2NBTU4sSUFBSSxLQUFLO1FBRThCLFFBQXpDLE1BQU0sVUFBVSxXQUFXLGVBQWdCO1FBQ0YsUUFBekMsSUFBSSxZQUFZLFNBQVMsYUFBa0I7UUFFM0MsSUFBSTtRQUVZLFFBQWhCLE1BQU0sVUFBWTtRQUNGLFFBQWhCLElBQUksWUFBYyJ9
//# sourceURL=../../../kode/ked/test/files.kode
