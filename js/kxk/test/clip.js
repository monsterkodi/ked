var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var known, mac, tool

import clip from "../clip.js"

toExport["clip"] = async function ()
{
    await section("has", async function ()
    {
        compare(clip.has(''),false)
        compare(clip.has('definitely-not-a-tool'),false)
        compare(clip.has('sh'),true)
    })
    await section("detect", async function ()
    {
        tool = clip.detect()
        known = _k_.in(tool,['wl','xsel','xclip','pb','none'])
        compare(known,true)
        compare(clip.detect(),tool)
    })
    await section("macos", async function ()
    {
        mac = process.platform === 'darwin' && clip.has('pbcopy') && clip.has('pbpaste')
        compare((clip.detect() === 'pb'),mac)
    })
}
toExport["clip"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xpcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9reGsvdGVzdC9jbGlwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BSVMsV0FBQTs7Ozs7O1FBUWdDLFFBQWpDLEtBQUssSUFBSSxJQUEwQjtRQUNGLFFBQWpDLEtBQUssSUFBSSx5QkFBMEI7UUFDRixRQUFqQyxLQUFLLElBQUksTUFBMEI7Ozs7UUFJbkMsT0FBTyxLQUFLO1FBQ1osZUFBUSxNQUFTLEtBQUssT0FBTyxRQUFRLEtBQUs7UUFDcEMsUUFBTixNQUFRO1FBR00sUUFBZCxLQUFLLFNBQVc7Ozs7UUFJaEIsTUFBTSxRQUFRLGFBQVksWUFBYSxLQUFLLElBQUksYUFBYyxLQUFLLElBQUk7UUFDL0MsU0FBdkIsS0FBSyxhQUFZLE1BQVEifQ==
