var toExport = {}
var a, b, c, items, loads, map, quicky, saved, watchLoads

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util
let kseg = kxk.kseg

import config from "../util/config.js"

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
    quicky.hide()
    config.data = saved
}
toExport["quicky"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVpY2t5LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3F1aWNreS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFNO0lBQUs7O09BQ1gsYUFBVDs7QUFFUCxTQUFTLElBQUk7QUFDYixNQUFTLE9BQU8sUUFBUTs7QUFFeEI7Ozs7SUFDSSxNQUFNLEtBQUssUUFBUTtZQUNsQixJQUFJLElBQUksS0FBSyxjQUFLOzs7O1FBQ2YsT0FBTyxNQUFNLEtBQUssT0FBTztRQUN6QixHQUFHLGNBQWMsUUFBUTtnQkFDeEIsS0FBSyxLQUFLLEtBQUs7Ozs7QUFFeEI7Ozs7SUFDSTtJQUNBLE1BQU0sSUFBSTtJQUNWLElBQUksMkJBQWtCLEtBQUk7O1FBQVUsTUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNO2VBQU0sSUFBSSxJQUFJOztJQUM1RSxNQUFNOztlQUFhLElBQUksaUJBQWlCOztXQUN4Qzs7OztJQUlGLFFBQVEsT0FBTztJQUNmLE9BQU8sUUFBTyxzQkFBc0I7Ozs7O2NBTTdCLEVBQUUsRUFBRSxLQUFLO1lBQ1YsUUFBUTtrQkFFTixRQUFRLEtBQUssT0FBTyxRQUFRLEdBQUcsT0FBTyxRQUFRLEdBQUcsT0FBTyxRQUFRO1lBRWxFLE1BQU07WUFDa0IsUUFBeEIsT0FBMkI7WUFDSCxRQUF4QixLQUFLLElBQUksSUFBSSxNQUFNLElBQU87WUFDRixRQUF4QixJQUFJLFNBQXNCO2tCQUV4QixPQUFPLFFBQVE7WUFDTyxRQUF4QixLQUFLLElBQUksSUFBSSxNQUFNLElBQU87Ozs7Y0FJekIsS0FBSztrQkFFSixRQUFRLEtBQUssT0FBTyxRQUFRLEdBQUcsT0FBTyxTQUFRLEtBQUssTUFBTSxJQUFJLEVBQUUsTUFBTSxLQUFLO1lBRS9ELFFBQWIsSUFBSSxTQUFXOzs7SUFFckIsT0FBTztJQUNQLE9BQU8sT0FBTyJ9
//# sourceURL=../../../kode/ked/test/quicky.kode
