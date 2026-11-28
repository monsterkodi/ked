var toExport = {}
import utils from "./utils.js"
let kc = utils.kc

toExport["section"] = async function ()
{
    await section("a slow top section is marked", async function ()
    {
        compare(kc("▸▸ top\n    1 ▸ 1\n").includes('toExport["top"]._slow_ = true'),true)
        compare(kc("▸▸ a b c\n    1 ▸ 1\n").includes('toExport["a b c"]._slow_ = true'),true)
    })
    await section("a plain section is not marked", async function ()
    {
        compare(kc("▸ top\n    1 ▸ 1\n").includes('_slow_'),false)
        compare(kc("▸ top\n    ▸ sub\n        1 ▸ 1\n").includes('true)'),false)
    })
    await section("a slow subsection passes the mark to section", async function ()
    {
        compare(kc("▸ top\n    ▸▸ sub\n        1 ▸ 1\n").includes('await section("sub", async function ()'),true)
        compare(kc("▸ top\n    ▸▸ sub\n        1 ▸ 1\n").includes('}, true)'),true)
        compare(kc("▸ top\n    ▸▸ sub\n        1 ▸ 1\n").includes('_slow_'),false)
    })
    await section("a slow section is still a section", async function ()
    {
        compare(kc("▸▸ top\n    1 ▸ 1\n").includes('toExport["top"]._section_ = true'),true)
        compare(kc("▸▸ top\n    1 ▸ 1\n").includes('compare(1,1)'),true)
    })
}
toExport["section"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VjdGlvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rb2RlL3Rlc3Qvc2VjdGlvbi5rb2RlIl0sIm1hcHBpbmdzIjoiO09BQU0sWUFBQTtJQUFROzs7Ozs7UUFNOEQsUUFBcEUsR0FBRyx1QkFBdUIsU0FBUyxpQ0FBbUM7UUFDRSxRQUF4RSxHQUFHLHlCQUF5QixTQUFTLG1DQUFxQzs7OztRQUk5QixRQUE1QyxHQUFHLHNCQUFzQixTQUFTLFVBQVk7UUFDWSxRQUExRCxHQUFHLHFDQUFxQyxTQUFTLFNBQVc7Ozs7UUFJZ0MsUUFBNUYsR0FBRyxzQ0FBc0MsU0FBUywwQ0FBNEM7UUFDaEMsUUFBOUQsR0FBRyxzQ0FBc0MsU0FBUyxZQUFjO1FBQ0osUUFBNUQsR0FBRyxzQ0FBc0MsU0FBUyxVQUFZOzs7O1FBSVMsUUFBdkUsR0FBRyx1QkFBdUIsU0FBUyxvQ0FBc0M7UUFDdEIsUUFBbkQsR0FBRyx1QkFBdUIsU0FBUyxnQkFBa0IifQ==
//# sourceURL=../../../kode/kode/test/section.kode
