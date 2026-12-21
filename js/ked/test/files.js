var toExport = {}
var editor, first, gate, missing, second, single, state

import kxk from "../../kxk.js"
let nfs = kxk.nfs

import fs from "fs"

editor = ked.editor
state = editor.state

function tick ()
{
    return new Promise(function (resolve)
    {
        return setTimeout(resolve,0)
    })
}

function gated (path)
{
    var gate, orig

    orig = nfs.fileExists
    gate = {}
    gate.done = new Promise(function (resolve)
    {
        return gate.open = resolve
    })
    nfs.fileExists = function (p)
    {
        return (p === path ? gate.done : orig(p))
    }
    gate.restore = function ()
    {
        return nfs.fileExists = orig
    }
    return gate
}
toExport["files"] = async function ()
{
    await section("a missing file does not cancel the next load", async function ()
    {
        missing = ked.testPath('files/text/missing.txt')
        single = ked.testPath('files/text/single.txt')
        gate = gated(missing)
        first = ked.loadFile(missing)
        await tick()
        second = ked.loadFile(single)
        await tick()
        gate.open(false)
        await first
        await second
        gate.restore()
        compare(ked.currentFile,single)
        compare(state.getText(),fs.readFileSync(single,'utf8').replace(/\n$/,''))
        compare(((ked.loadingFile != null)),false)
        ked.newFile()
    })
}
toExport["files"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQVUsVUFBQTtJQUFNOztPQUNaLFNBQUE7O0FBRUosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPOztTQUVoQjs7ZUFBYyxrQkFBUzs7ZUFBWSxXQUFXLFFBQVE7Ozs7U0FFdEQsT0FBUTs7OztJQUNKLE9BQU8sSUFBSTtJQUNYO0lBQ0EsS0FBSyxXQUFXLGtCQUFTOztlQUFZLEtBQUssT0FBTzs7SUFDakQsSUFBSSx1QkFBYzs7Z0JBQU0sTUFBSyxPQUFPLEtBQUssT0FBTyxLQUFLOztJQUNyRCxLQUFLOztlQUFhLElBQUksYUFBYTs7V0FDbkM7Ozs7OztRQU1JLFVBQVUsSUFBSSxTQUFTO1FBQ3ZCLFNBQVUsSUFBSSxTQUFTO1FBQ3ZCLE9BQVUsTUFBTTtRQUVoQixRQUFRLElBQUksU0FBUztjQUNuQjtRQUNGLFNBQVMsSUFBSSxTQUFTO2NBQ3BCO1FBQ0YsS0FBSyxLQUFLO2NBQ1I7Y0FDQTtRQUNGLEtBQUs7UUFFYyxRQUFuQixJQUFJLFlBQWlCO1FBQ0YsUUFBbkIsTUFBTSxVQUFlLEdBQUcsYUFBYSxPQUFPLFFBQVEsUUFBUSxNQUFNO1FBQy9DLFVBQWxCLElBQUksc0JBQWdCO1FBRXJCLElBQUkifQ==
