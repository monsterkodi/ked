var toExport = {}
var patch, repo, root, text

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let util = kxk.util

import belt from "../edit/tool/belt.js"

import git from "../util/git.js"


repo = async function (name)
{
    var opt, root

    root = util.testDir(name)
    fs.mkdirSync(slash.path(root,'src'),{recursive:true})
    fs.writeFileSync(slash.path(root,'src/a.txt'),'a\n')
    opt = {cwd:root}
    await git.exec('init -q',opt)
    await git.exec('config diff.mnemonicPrefix true',opt)
    await git.exec('add .',opt)
    await git.exec('-c user.name=t -c user.email=t@t commit -q -m init',opt)
    fs.writeFileSync(slash.path(root,'src/a.txt'),'b\n')
    return root
}
toExport["git"] = async function ()
{
    await section("diff prefixes", async function ()
    {
        root = await repo('git-prefixes')
        text = await git.exec('--no-pager diff HEAD --no-color --no-ext-diff -U3 -M',{cwd:root})
        patch = belt.patchForGitDiff(text)
        compare([patch[0].oldPath,patch[0].newPath],['src/a.txt','src/a.txt'])
    })
}
toExport["git"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2l0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2dpdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBUztJQUFNOztPQUNOLFdBQVA7O09BQ08sVUFBWjs7O0FBRVAsdUJBQU87Ozs7SUFDSCxPQUFPLEtBQUssUUFBUTtJQUNwQixHQUFHLFVBQVUsTUFBTSxLQUFLLEtBQUssUUFBTyxVQUFVO0lBQzlDLEdBQUcsY0FBYyxNQUFNLEtBQUssS0FBSyxhQUFhO0lBQzlDLE9BQU0sSUFBSTtVQUNSLElBQUksS0FBSyxVQUFVO1VBQ25CLElBQUksS0FBSyxrQ0FBa0M7VUFDM0MsSUFBSSxLQUFLLFFBQVE7VUFDakIsSUFBSSxLQUFLLHFEQUFxRDtJQUNoRSxHQUFHLGNBQWMsTUFBTSxLQUFLLEtBQUssYUFBYTtXQUM5Qzs7Ozs7O1FBTUksYUFBUSxLQUFLO1FBQ2IsYUFBUSxJQUFJLEtBQUssd0RBQXVELElBQUk7UUFDNUUsUUFBUSxLQUFLLGdCQUFnQjtRQUNPLFNBQW5DLE1BQU0sR0FBRyxRQUFRLE1BQU0sR0FBRyxVQUFZLFlBQVkifQ==
