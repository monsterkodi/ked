var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var after, before, compiler, copied, copy, copyCompiler, files, loaded, one, original, probe, two

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

compiler = util.testPath('files/compiler')

copyCompiler = async function (name)
{
    var f, text, to

    to = util.testDir(name)
    var list = _k_.list(await knrd.fingerprintFiles(compiler))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        f = list[_a_]
        text = await nfs.read(f)
        await nfs.write(slash.path(to,slash.relative(f,compiler)),text)
    }
    return to
}
toExport["fingerprint"] = async function ()
{
    await section("only the js of the compiler modules counts", async function ()
    {
        files = await knrd.fingerprintFiles(compiler)
        compare(files.map(function (f)
        {
            return slash.relative(f,compiler)
        }),['kode/kode.js','kolor/kolor.js','kxk/kxk.js'])
    })
    await section("a stable digest of the compiler", async function ()
    {
        one = await knrd.fingerprint(compiler)
        two = await knrd.fingerprint(compiler)
        compare(one,two)
        compare(one.length,40)
        compare(one !== knrd.hash(''),true)
    })
    await section("a faithful copy has the same fingerprint", async function ()
    {
        copy = await copyCompiler('compilerCopy')
        original = await knrd.fingerprint(compiler)
        copied = await knrd.fingerprint(copy)
        compare(copied,original)
    })
    await section("a changed compiler has moved, the loaded one stays", async function ()
    {
        loaded = await knrd.compilerFingerprint()
        probe = await copyCompiler('compilerProbe')
        before = await knrd.fingerprint(probe)
        await nfs.write(slash.path(probe,'kode','probe.js'),'// probe\n')
        after = await knrd.fingerprint(probe)
        compare(after !== before,true)
        compare(loaded.length,40)
        compare(await (knrd.compilerFingerprint()),await (loaded))
        compare(await (knrd.compilerMoved(probe)),await (true))
    })
}
toExport["fingerprint"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmluZ2VycHJpbnQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvZmluZ2VycHJpbnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOztBQUVWLFdBQVcsS0FBSyxTQUFTOztBQUV6QiwrQkFBZTs7OztJQUVYLEtBQUssS0FBSyxRQUFROzhCQUNQLEtBQUssaUJBQWlCOzs7UUFBN0I7UUFDQSxhQUFRLElBQUksS0FBSztjQUNmLElBQUksTUFBTSxNQUFNLEtBQUssR0FBSSxNQUFNLFNBQVMsRUFBRyxXQUFZOztXQUM3RDs7Ozs7O1FBTUksY0FBUyxLQUFLLGlCQUFpQjtRQUVjLFFBQTdDLE1BQU0sY0FBSzs7bUJBQU0sTUFBTSxTQUFTLEVBQUc7WUFBYSxlQUFlLGlCQUFpQjs7OztRQUloRixZQUFPLEtBQUssWUFBWTtRQUN4QixZQUFPLEtBQUssWUFBWTtRQUVGLFFBQXRCLElBQXdCO1FBQ0YsUUFBdEIsSUFBSSxPQUFvQjtRQUNGLFFBQXRCLFFBQU8sS0FBSyxLQUFLLElBQU87Ozs7UUFJeEIsYUFBUSxhQUFhO1FBRXJCLGlCQUFZLEtBQUssWUFBWTtRQUM3QixlQUFZLEtBQUssWUFBWTtRQUV0QixRQUFQLE9BQVM7Ozs7UUFJVCxlQUFVLEtBQUs7UUFDZixjQUFVLGFBQWE7UUFDdkIsZUFBVSxLQUFLLFlBQVk7Y0FFekIsSUFBSSxNQUFNLE1BQU0sS0FBSyxNQUFPLE9BQVEsWUFBYTtRQUVuRCxjQUFTLEtBQUssWUFBWTtRQUVZLFFBQXRDLFVBQVMsT0FBK0I7UUFDRixRQUF0QyxPQUFPLE9BQWlDO1FBQ0gsZUFBckMsS0FBSyw4QkFBbUM7UUFDSCxlQUFyQyxLQUFLLGNBQWMsZUFBcUIifQ==
//# sourceURL=../../../kode/konrad/test/fingerprint.kode
