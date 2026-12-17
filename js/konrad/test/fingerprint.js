var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var after, before, compiler, copied, copy, files, loaded, one, original, probe, two

import knrd from "../knrd.js"

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

compiler = util.testPath('files/compiler')

async function copyCompiler (name)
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
    await section("a changed compiler has moved the loaded one stays", async function ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmluZ2VycHJpbnQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29ucmFkL3Rlc3QvZmluZ2VycHJpbnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDTyxXQUFBOztPQUNTLFVBQU47T0FBVSxZQUFWO09BQWdCLFdBQWhCOztBQUVWLFdBQVcsS0FBSyxTQUFTOztlQUV6QixjQUFlOzs7O0lBRVgsS0FBSyxLQUFLLFFBQVE7OEJBQ1AsS0FBSyxpQkFBaUI7OztRQUE3QjtRQUNBLGFBQVEsSUFBSSxLQUFLO2NBQ2YsSUFBSSxNQUFNLE1BQU0sS0FBSyxHQUFHLE1BQU0sU0FBUyxFQUFFLFdBQVc7O1dBQzFEOzs7Ozs7UUFNSSxjQUFTLEtBQUssaUJBQWlCO1FBRWEsUUFBNUMsTUFBTSxjQUFLOzttQkFBTSxNQUFNLFNBQVMsRUFBRTtZQUFhLGVBQWUsaUJBQWlCOzs7O1FBSS9FLFlBQU8sS0FBSyxZQUFZO1FBQ3hCLFlBQU8sS0FBSyxZQUFZO1FBRUYsUUFBdEIsSUFBd0I7UUFDRixRQUF0QixJQUFJLE9BQW9CO1FBQ0YsUUFBdEIsUUFBTyxLQUFLLEtBQUssSUFBTzs7OztRQUl4QixhQUFRLGFBQWE7UUFFckIsaUJBQVksS0FBSyxZQUFZO1FBQzdCLGVBQVksS0FBSyxZQUFZO1FBRXRCLFFBQVAsT0FBUzs7OztRQUlULGVBQVUsS0FBSztRQUNmLGNBQVUsYUFBYTtRQUN2QixlQUFVLEtBQUssWUFBWTtjQUV6QixJQUFJLE1BQU0sTUFBTSxLQUFLLE1BQU0sT0FBTyxZQUFZO1FBRWhELGNBQVMsS0FBSyxZQUFZO1FBRVksUUFBdEMsVUFBUyxPQUErQjtRQUNGLFFBQXRDLE9BQU8sT0FBaUM7UUFDSCxlQUFyQyxLQUFLLDhCQUFtQztRQUNILGVBQXJDLEtBQUssY0FBYyxlQUFxQiJ9
