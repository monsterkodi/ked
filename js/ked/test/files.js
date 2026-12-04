var toExport = {}
var editor, imagePlacements, makeImage, path, saved, state

import harness from "../util/harness.js"
import config from "../util/config.js"

import sue from "../edit/tool/sue.js"

import util from "../../kxk/util.js"

import child_process from "child_process"
import fs from "fs"

editor = ked.editor
state = editor.state

makeImage = function (path)
{
    var img

    img = ked.testDir(path)
    console.log('img',img)
    child_process.spawnSync('magick',['-size','40x20','xc:red',img])
    return img
}

imagePlacements = function ()
{
    ked.draw()
    return Object.keys(ked.t.lastplImgs).filter(function (id)
    {
        return (ked.t.imgNames[id] != null ? ked.t.imgNames[id].endsWith('red.png') : undefined)
    }).length
}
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
    await section("images", async function ()
    {
        path = makeImage('files/image/red.png')
        saved = config.data
        config.data = {mapScroll:{enable:true}}
        editor.gutter.show()
        editor.mapscr.show()
        console.log('load',path)
        await ked.load(path)
        compare(state.readOnly,true)
        compare(state.s.sue[0].value[0],sue.IMAGE)
        compare(state.getText(),'')
        compare(editor.gutter.visible(),false)
        compare(editor.mapscr.visible(),false)
        compare(imagePlacements(),1)
        ked.quicky.show()
        compare(imagePlacements(),0)
        ked.quicky.hide()
        compare(imagePlacements(),1)
        await ked.load('text/ipsum.txt')
        compare(state.readOnly,false)
        compare(editor.gutter.visible(),true)
        compare(editor.mapscr.visible(),true)
        compare(imagePlacements(),0)
        config.data = saved
    })
}
toExport["files"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQW1CLGNBQVo7T0FBb0IsYUFBcEI7O09BQ1ksVUFBUDs7T0FDTyxXQUFUOztPQUNOLG9CQUFBO09BQWMsU0FBQTs7QUFFbEIsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPOztBQUVoQixzQkFBWTs7OztJQUNSLE1BQU0sSUFBSSxRQUFRO0lBQ2xCLFlBQUksTUFBTTtJQUNWLGNBQWMsVUFBVSxVQUFVLFFBQVEsUUFBUSxTQUFTO1dBQzNEOzs7QUFFSjs7SUFDSSxJQUFJO1dBQ0osT0FBTyxLQUFLLElBQUksRUFBRSxZQUFZLGlCQUFROztnQkFBTyxJQUFJLEVBQUUsU0FBUyxjQUFmLElBQUksRUFBRSxTQUFTLElBQUssU0FBUztPQUFXOzs7Ozs7Y0FNL0UsSUFBSSxLQUFLO1FBRThCLFFBQXpDLE1BQU0sVUFBVSxXQUFXLGVBQWdCO1FBQ0YsUUFBekMsSUFBSSxZQUFZLFNBQVMsYUFBa0I7UUFFM0MsSUFBSTtRQUVZLFFBQWhCLE1BQU0sVUFBWTtRQUNGLFFBQWhCLElBQUksWUFBYzs7OztRQUlsQixPQUFRLFVBQVU7UUFDbEIsUUFBUSxPQUFPO1FBQ2YsT0FBTyxRQUFPLFdBQVcsT0FBTztRQUNoQyxPQUFPLE9BQU87UUFDZCxPQUFPLE9BQU87UUFDZCxZQUFJLE9BQU87Y0FDVCxJQUFJLEtBQUs7UUFFYyxRQUF6QixNQUFNLFNBQXFCO1FBQ0YsUUFBekIsTUFBTSxFQUFFLElBQUksR0FBRyxNQUFNLEdBQU0sSUFBSTtRQUNOLFFBQXpCLE1BQU0sVUFBcUI7UUFDRixRQUF6QixPQUFPLE9BQU8sVUFBYTtRQUNGLFFBQXpCLE9BQU8sT0FBTyxVQUFhO1FBQ0YsUUFBekIsa0JBQTJCO1FBRTNCLElBQUksT0FBTztRQUNjLFFBQXpCLGtCQUEyQjtRQUUzQixJQUFJLE9BQU87UUFDYyxRQUF6QixrQkFBMkI7Y0FFekIsSUFBSSxLQUFLO1FBRWMsUUFBekIsTUFBTSxTQUFxQjtRQUNGLFFBQXpCLE9BQU8sT0FBTyxVQUFhO1FBQ0YsUUFBekIsT0FBTyxPQUFPLFVBQWE7UUFDRixRQUF6QixrQkFBMkI7UUFFM0IsT0FBTyxPQUFPIn0=
//# sourceURL=../../../kode/ked/test/files.kode
