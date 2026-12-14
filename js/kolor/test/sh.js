var toExport = {}
var clsses

import kxk from "../../kxk.js"
let kstr = kxk.kstr

import kulur from "../kulur.js"


clsses = function (line)
{
    return kulur.dissect([line],'sh')[0].map(function (c)
    {
        return c.clss
    })
}
toExport["sh"] = async function ()
{
    await section("properties are no files", async function ()
    {
        compare(clsses("kulur.dissect(a)"),['text','punct','text','punct minor','text','punct minor'])
        compare(clsses("d.map(c => c.match)"),['text','punct','text','punct minor','text','punct','punct','text','punct','text','punct minor'])
    })
    await section("known extensions are files", async function ()
    {
        compare(clsses("cat file.kode"),['keyword','file_kode','file_punct_kode','file_ext_kode'])
    })
}
toExport["sh"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2guanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29sb3IvdGVzdC9zaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsWUFBQTs7O0FBRWhCLG1CQUFTOztXQUFRLE1BQU0sU0FBUyxNQUFNLE1BQU0sR0FBRyxjQUFLOztlQUFNLEVBQUU7Ozs7Ozs7UUFNdkIsUUFBN0IsT0FBTyxxQkFBeUIsT0FBTyxRQUFRLE9BQU8sY0FBYyxPQUFPO1FBQzdDLFFBQTlCLE9BQU8sd0JBQTBCLE9BQU8sUUFBUSxPQUFPLGNBQWMsT0FBTyxRQUFRLFFBQVEsT0FBTyxRQUFRLE9BQU87Ozs7UUFJckYsUUFBN0IsT0FBTyxrQkFBeUIsVUFBVSxZQUFZLGtCQUFrQiJ9
