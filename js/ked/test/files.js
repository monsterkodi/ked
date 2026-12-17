var toExport = {}
var editor, path, saved, state

import harness from "../util/harness.js"
import config from "../util/config.js"

import sue from "../edit/tool/sue.js"

import util from "../../kxk/util.js"

import child_process from "child_process"
import fs from "fs"

editor = ked.editor
state = editor.state

function makeImage (path)
{
    var img

    img = ked.testFile(path)
    child_process.spawnSync('magick',['-size','40x20','xc:red',img])
    return img
}

function imagePlacements ()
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
        await ked.load('files/text/ipsum.txt')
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
        await ked.load('files/image/red.png')
        compare(state.readOnly,true)
        compare((state.s.sue[0] != null ? state.s.sue[0].value[0] : undefined),sue.IMAGE)
        compare(state.getText(),'')
        compare(editor.gutter.visible(),false)
        compare(editor.mapscr.visible(),false)
        compare(imagePlacements(),1)
        ked.quicky.show()
        compare(imagePlacements(),0)
        ked.quicky.hide()
        compare(imagePlacements(),1)
        await ked.load('files/text/ipsum.txt')
        compare(state.readOnly,false)
        compare(editor.gutter.visible(),true)
        compare(editor.mapscr.visible(),true)
        compare(imagePlacements(),0)
        config.data = saved
    }, true)
}
toExport["files"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQW1CLGNBQVo7T0FBb0IsYUFBcEI7O09BQ1ksVUFBUDs7T0FDTyxXQUFUOztPQUNOLG9CQUFBO09BQWMsU0FBQTs7QUFFbEIsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPOztTQUVoQixXQUFZOzs7O0lBQ1IsTUFBTSxJQUFJLFNBQVM7SUFDbkIsY0FBYyxVQUFVLFVBQVUsUUFBUSxRQUFRLFNBQVM7V0FDM0Q7OztTQUVKOztJQUNJLElBQUk7V0FDSixPQUFPLEtBQUssSUFBSSxFQUFFLFlBQVksaUJBQVE7O2dCQUFPLElBQUksRUFBRSxTQUFTLGNBQWYsSUFBSSxFQUFFLFNBQVMsSUFBSyxTQUFTO09BQVc7Ozs7OztjQU0vRSxJQUFJLEtBQUs7UUFFOEIsUUFBekMsTUFBTSxVQUFVLFdBQVcsZUFBZ0I7UUFDRixRQUF6QyxJQUFJLFlBQVksU0FBUyxhQUFrQjtRQUUzQyxJQUFJO1FBRVksUUFBaEIsTUFBTSxVQUFZO1FBQ0YsUUFBaEIsSUFBSSxZQUFjOzs7O1FBSWxCLE9BQVEsVUFBVTtRQUNsQixRQUFRLE9BQU87UUFDZixPQUFPLFFBQU8sV0FBVyxPQUFPO1FBQ2hDLE9BQU8sT0FBTztRQUNkLE9BQU8sT0FBTztjQUVaLElBQUksS0FBSztRQUVjLFFBQXpCLE1BQU0sU0FBcUI7UUFDRixTQUF6QixNQUFNLEVBQUUsSUFBSSxhQUFaLE1BQU0sRUFBRSxJQUFJLEdBQUksTUFBTSxnQkFBSyxJQUFJO1FBQ04sUUFBekIsTUFBTSxVQUFxQjtRQUNGLFFBQXpCLE9BQU8sT0FBTyxVQUFhO1FBQ0YsUUFBekIsT0FBTyxPQUFPLFVBQWE7UUFDRixRQUF6QixrQkFBMkI7UUFFM0IsSUFBSSxPQUFPO1FBQ2MsUUFBekIsa0JBQTJCO1FBRTNCLElBQUksT0FBTztRQUNjLFFBQXpCLGtCQUEyQjtjQUV6QixJQUFJLEtBQUs7UUFFYyxRQUF6QixNQUFNLFNBQXFCO1FBQ0YsUUFBekIsT0FBTyxPQUFPLFVBQWE7UUFDRixRQUF6QixPQUFPLE9BQU8sVUFBYTtRQUNGLFFBQXpCLGtCQUEyQjtRQUUzQixPQUFPLE9BQU8ifQ==
