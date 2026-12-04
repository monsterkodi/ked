var toExport = {}
var a, b, c, items, loads, map, quicky, saved, savedPosl, watchLoads

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util
let kseg = kxk.kseg

import config from "../util/config.js"

import filepos from "../edit/mode/filepos.js"

quicky = ked.quicky
map = quicky.choices.mapscr

items = function ()
{
    var dir

    dir = util.testDir('quicky')
    return ['a','b','c'].map(function (name)
    {
        var path

        path = slash.path(dir,`${name}.kode`)
        fs.writeFileSync(path,`${name} = 1\n`)
        return {path:path,type:'file'}
    })
}

watchLoads = function ()
{
    var loads, set

    loads = []
    set = map.setSyntaxSegls
    map.setSyntaxSegls = function (ext, segls)
    {
        loads.push(kseg.str(segls[0]))
        return set(ext,segls)
    }
    loads.restore = function ()
    {
        return map.setSyntaxSegls = set
    }
    return loads
}
toExport["quicky"] = async function ()
{
    saved = config.data
    config.data = {sourceFileExtensions:['kode']}
    await section("preview", async function ()
    {
        await section("only the latest selection is loaded", async function ()
        {
            ;[a,b,c] = items()
            loads = watchLoads()
            await Promise.all([quicky.preview(a),quicky.preview(b),quicky.preview(c)])
            loads.restore()
            compare(loads,['c = 1'])
            compare(kseg.str(map.segls[0]),'c = 1')
            compare(map.hidden(),false)
            await quicky.preview(b)
            compare(kseg.str(map.segls[0]),'b = 1')
        })
        await section("a directory after a file hides the map", async function ()
        {
            ;[a] = items()
            await Promise.all([quicky.preview(a),quicky.preview({path:slash.dir(a.path),type:'dir'})])
            compare(map.hidden(),true)
        })
    })
    await section("recent files", async function ()
    {
        await section("visited files come first without the current one", async function ()
        {
            savedPosl = filepos.fileposl.splice(0)
            filepos.offset = 0
            await ked.openFile(ked.testFile('files/text/ipsum.txt'))
            await ked.openFile(ked.testFile('files/text/multi.txt'))
            await ked.openFile(ked.testFile('files/text/single.txt'))
            ked.key('alt+cmd+p')
            compare(quicky.choices.items.slice(0,2).map(function (i)
            {
                return slash.file(i.path)
            }),['multi.txt','ipsum.txt'])
            compare(quicky.choices.items.map(function (i)
            {
                return slash.file(i.path)
            }).includes('single.txt'),false)
            filepos.fileposl.splice(0,(function() { var r = []; for (var i = filepos.fileposl.length; i < savedPosl; i++){ r.push(i); } return r; }).apply(this))
        })
    })
    quicky.hide()
    config.data = saved
}
toExport["quicky"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVpY2t5LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3F1aWNreS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsYUFBVDs7T0FDWSxjQUFOOztBQUViLFNBQVMsSUFBSTtBQUNiLE1BQVMsT0FBTyxRQUFROztBQUV4Qjs7OztJQUNJLE1BQU0sS0FBSyxRQUFRO1lBQ2xCLElBQUksSUFBSSxLQUFLLGNBQUs7Ozs7UUFDZixPQUFPLE1BQU0sS0FBSyxPQUFPO1FBQ3pCLEdBQUcsY0FBYyxRQUFRO2dCQUN4QixLQUFLLEtBQUssS0FBSzs7OztBQUV4Qjs7OztJQUNJO0lBQ0EsTUFBTSxJQUFJO0lBQ1YsSUFBSSwyQkFBa0IsS0FBSTs7UUFBVSxNQUFNLEtBQUssS0FBSyxJQUFJLE1BQU07ZUFBTSxJQUFJLElBQUk7O0lBQzVFLE1BQU07O2VBQWEsSUFBSSxpQkFBaUI7O1dBQ3hDOzs7O0lBSUEsUUFBUSxPQUFPO0lBQ2YsT0FBTyxRQUFPLHNCQUFzQjs7Ozs7Y0FNM0IsRUFBRSxFQUFFLEtBQUs7WUFDVixRQUFRO2tCQUVOLFFBQVEsS0FBSyxPQUFPLFFBQVEsR0FBRyxPQUFPLFFBQVEsR0FBRyxPQUFPLFFBQVE7WUFFbEUsTUFBTTtZQUNrQixRQUF4QixPQUEyQjtZQUNILFFBQXhCLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBTztZQUNGLFFBQXhCLElBQUksU0FBc0I7a0JBRXhCLE9BQU8sUUFBUTtZQUNPLFFBQXhCLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBTzs7OztjQUl6QixLQUFLO2tCQUVKLFFBQVEsS0FBSyxPQUFPLFFBQVEsR0FBRyxPQUFPLFNBQVEsS0FBSyxNQUFNLElBQUksRUFBRSxNQUFNLEtBQUs7WUFFL0QsUUFBYixJQUFJLFNBQVc7Ozs7Ozs7WUFNZixZQUFZLFFBQVEsU0FBUyxPQUFPO1lBQ3BDLFFBQVEsU0FBUztrQkFFZixJQUFJLFNBQVMsSUFBSSxTQUFTO2tCQUMxQixJQUFJLFNBQVMsSUFBSSxTQUFTO2tCQUMxQixJQUFJLFNBQVMsSUFBSSxTQUFTO1lBRTVCLElBQUksSUFBSTtZQUVzRCxRQUE5RCxPQUFPLFFBQVEsTUFBTSxNQUFNLEVBQUUsR0FBRyxjQUFLOzt1QkFBTSxNQUFNLEtBQUssRUFBRTtnQkFBUyxZQUFZO1lBQ0gsUUFBMUUsT0FBTyxRQUFRLE1BQU0sY0FBSzs7dUJBQU0sTUFBTSxLQUFLLEVBQUU7ZUFBTSxTQUFTLGNBQWdCO1lBRTVFLFFBQVEsU0FBUyxPQUFPLHlDQUFFLFFBQVEsU0FBUyxZQUFVOzs7SUFFN0QsT0FBTztJQUNQLE9BQU8sT0FBTyJ9
//# sourceURL=../../../kode/ked/test/quicky.kode
