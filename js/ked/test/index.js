var toExport = {}
var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var file, files, gone, idx, indexed, info, listed, names, one, parsed, result, root, second, text, zero

import fs from "fs"

import kxk from "../../kxk.js"
let nfs = kxk.nfs
let slash = kxk.slash
let sleep = kxk.sleep
let post = kxk.post

import testdir from "../../kxk/testdir.js"

import index_kode from "../index/index_kode.js"
import index_hpp from "../index/index_hpp.js"
import index_noon from "../index/index_noon.js"
import index_json from "../index/index_json.js"
import index_utils from "../index/index_utils.js"
import indexer from "../index/indexer.js"

import fileutil from "../util/fileutil.js"
import walker from "../util/walker.js"


parsed = function (klass, text)
{
    var idx

    idx = new klass
    return idx.parse(text)
}

indexed = async function (name, content, ext = 'kode')
{
    var file, idx, root

    root = testdir(`ked-index-${name}`)
    file = slash.path(root,`index.${ext}`)
    fs.rmSync(root,{recursive:true,force:true})
    fs.mkdirSync(root,{recursive:true})
    fs.writeFileSync(file,content)
    idx = new indexer
    await idx.index(file)
    fs.rmSync(root,{recursive:true,force:true})
    return [idx,idx.files[file],file]
}
toExport["index"] = async function ()
{
    await section("class names", async function ()
    {
        compare(index_utils.classNameInLine('class Foo'),'Foo')
        compare(index_utils.classNameInLine('function foo'),'foo')
        compare(index_utils.classNameInLine('Foo = class Bar'),'Bar')
        compare(index_utils.classNameInLine('classFoo'),undefined)
        compare(index_utils.classNameInLine('■'),undefined)
        compare(index_utils.classNameInLine('■Class'),'Class')
        compare(index_utils.classNameInLine('■ Class'),'Class')
        compare(index_utils.classNameInLine('Foo = ■Bar'),'Bar')
    })
    await section("kode", async function ()
    {
        result = parsed(index_kode,`■Foo
    method: -> 1
■ Bar
    other: -> 2`)
        compare(result.classes.length,2)
        compare(result.classes[0].name,'Foo')
        compare(result.classes[0].line,0)
        compare(result.classes[1].name,'Bar')
        compare(result.classes[1].line,2)
        text = ['■Before','    method: -> 1',"taken = 'class InsideSingle'",'other = "■InsideDouble"','quoted = """','    class InsideTriple','    ■ ShortcutInsideTriple','    """','■After','    other: -> 2'].join('\n')
        result = parsed(index_kode,text)
        compare(result.classes.length,2)
        compare(result.classes[0].name,'Before')
        compare(result.classes[0].line,0)
        compare(result.classes[1].name,'After')
        compare(result.classes[1].line,8)
        compare(result.words.includes('InsideSingle'),false)
        compare(result.words.includes('InsideDouble'),false)
        compare(result.words.includes('InsideTriple'),false)
        compare(result.words.includes('ShortcutInsideTriple'),false)
        compare(result.words.includes('After'),true)
        result = parsed(index_kode,"post.on 'quit' -> 1")
        compare(result.funcs.length,1)
        compare(result.funcs[0].name,'quit')
        compare(result.funcs[0].post,true)
        text = ['▸ bad','    ke  """','        hello','        """ ▸ """','        world','        """'].join('\n')
        result = parsed(index_kode,text)
        compare(result.funcs.length,1)
        compare(result.funcs[0].name,'▸ bad')
    })
    await section("kode callbacks", async function ()
    {
        result = parsed(index_kode,`sorted = o -> o
run = ->
    files = list.map (item) -> item.path
    out = 'x' + parts.map((s) -> s.text).join('')
    sorted = o -> o`)
        compare(result.funcs.map(function (f)
        {
            return f.name
        }).join(' '),'sorted sorted run')
    })
    await section("kode args", async function ()
    {
        compare(index_utils.argsInLine('f = ->'),[])
        compare(index_utils.argsInLine('f = a ->'),['a'])
        compare(index_utils.argsInLine('f = (a b) ->'),['a','b'])
        compare(index_utils.argsInLine('f = a, b ◯->'),['a','b'])
        compare(index_utils.argsInLine('knrd = files=[] opt={x:1 y:2} ◯->'),['files','opt'])
        compare(index_utils.argsInLine('    @run: p ...rest =>'),['p','...rest'])
        compare(index_utils.argsInLine('    method: -> 1'),[])
        result = parsed(index_kode,`func = (c) -> 1
■Foo
    method: a b ->
    @stat: x ->`)
        compare(result.funcs.map(function (f)
        {
            return f.name + ':' + f.args.join(',')
        }).join(' '),'func:c method:a,b @stat:x')
    })
    await section("kode after class", async function ()
    {
        result = parsed(index_kode,`■Foo
    method: a ->
#!section
    other: b ->
###
not code
###
    third: ->
get = (x) -> x
■Bar
    last: y ->
set = (z) -> z
done = 1`)
        compare(result.funcs.map(function (f)
        {
            var _146_56_

            return f.name + ':' + (((_146_56_=f.class) != null ? _146_56_ : '-'))
        }).join(' '),'method:Foo other:Foo third:Foo get:- last:Bar set:-')
    })
    await section("kode mixins", async function ()
    {
        result = parsed(index_kode,`■Foo
    @: ->
        for act in [del insert select]
            for k,v of act
                @[k] = v.bind @
for mod in [text cell]
    for key,val of mod
        belt[key] = val
for x in [a b]
    log x`)
        compare(result.mixins.length,2)
        compare(result.mixins[0].target,'Foo')
        compare(result.mixins[0].mods,['del','insert','select'])
        compare(result.mixins[0].line,2)
        compare(result.mixins[1].target,'belt')
        compare(result.mixins[1].mods,['text','cell'])
    })
    await section("noon", async function ()
    {
        result = parsed(index_noon,`name      ked
scripts
          build     pnpm run build
# comment
version   ^0.1.2`)
        compare(result.funcs.length,3)
        compare(result.funcs[0].name,'name')
        compare(result.funcs[0].line,0)
        compare(result.funcs[1].name,'scripts')
        compare(result.funcs[1].line,1)
        compare(result.funcs[2].name,'version')
        compare(result.funcs[2].line,4)
        ;[idx,info,file] = await indexed('noon','alpha\n    beta  1\ngamma  2\n','noon')
        compare(info.funcs.length,2)
        compare(info.funcs[0].name,'alpha')
        compare(info.funcs[0].line,1)
        compare(info.funcs[1].name,'gamma')
        compare(info.funcs[1].line,3)
    })
    await section("json", async function ()
    {
        result = parsed(index_json,`{
    "name": "ked",
    "scripts": {
        "build": "pnpm run build",
        "test":  "node js/test.js"
    },
    "url": "http://example.com",
    "version": "0.1.2"
}`)
        compare(result.funcs.length,4)
        compare(result.funcs[0].name,'name')
        compare(result.funcs[0].line,1)
        compare(result.funcs[1].name,'scripts')
        compare(result.funcs[1].line,2)
        compare(result.funcs[2].name,'url')
        compare(result.funcs[2].line,6)
        compare(result.funcs[3].name,'version')
        compare(result.funcs[3].line,7)
        result = parsed(index_json,'{"a": 1, "b": {"c": 2}, "d": [3]}')
        compare(result.funcs.length,3)
        compare(result.funcs[0].name,'a')
        compare(result.funcs[1].name,'b')
        compare(result.funcs[2].name,'d')
        compare(result.funcs[0].line,0)
        ;[idx,info,file] = await indexed('json','{\n  "alpha": 1,\n  "beta": {"gamma": 2}\n}\n','json')
        compare(info.funcs.length,2)
        compare(info.funcs[0].name,'alpha')
        compare(info.funcs[0].line,2)
        compare(info.funcs[1].name,'beta')
        compare(info.funcs[1].line,3)
    })
    await section("cpp", async function ()
    {
        result = parsed(index_hpp,`struct Win
{
    void show (int x);
    int width () const;
};`)
        compare(result.classes.map(function (c)
        {
            return c.name
        }),['Win'])
        compare(result.funcs.map(function (f)
        {
            return f.method
        }),['show','width'])
        compare(result.funcs.map(function (f)
        {
            return f.class
        }),['Win','Win'])
        result = parsed(index_hpp,`static JsonNode* route_info (const fs::path& path)
{
    struct stat st;
    if (::stat(path.c_str(), &st) != 0)
    {
        return node_null();
    }
}

int main (int argc, char** argv)
{
    return 0;
}`)
        compare(result.classes.length,0)
        compare(result.funcs.map(function (f)
        {
            return (f != null ? f.name : undefined)
        }),['route_info','main'])
        ;[idx,info,file] = await indexed('cpp',`struct Win
{
    void show (int x);
};

static JsonNode* route_info (const fs::path& path)
{
    struct stat st;
    if (::stat(path.c_str(), &st) != 0)
    {
        return node_null();
    }
}`,'cpp')
        compare(info.classes.map(function (c)
        {
            return c.name
        }),['Win'])
        compare(info.funcs.filter(function (f)
        {
            return !(f != null ? f.name : undefined)
        }).length,0)
        compare(info.funcs.map(function (f)
        {
            return f.name
        }),['show','route_info'])
        compare(info.funcs[0].class,'Win')
        compare(info.funcs[0].async,false)
        compare(info.funcs[0].bound,false)
    })
    await section("files", async function ()
    {
        ;[idx,info,file] = await indexed('waits','x = 1')
        compare((!_k_.empty(info)),true)
        ;[idx,info,file] = await indexed('base',`■Root
    gamma: -> 3
■Base□Root
    alpha: -> 1
    beta: => 2
■Child□Base`)
        compare(idx.classInfo('Base').file,file)
        compare(idx.classInfo('Base').line,3)
        compare(idx.classInfo('Base').base,'Root')
        compare(idx.classInfo('Child').base,'Base')
        compare(idx.methodsOfClass('Base').map(function (f)
        {
            return f.name
        }),['alpha','beta'])
        compare(idx.methodsOfClass('Child').length,0)
        compare(idx.methodsOfClass('Nope').length,0)
        compare(idx.baseClassesOf('Child').map(function (c)
        {
            return c.name
        }),['Child','Base','Root'])
    })
}
toExport["index"]._section_ = true
toExport["walker"] = async function ()
{
    await section("depth", async function ()
    {
        root = testdir('ked-walker-depth')
        fs.rmSync(root,{recursive:true,force:true})
        fs.mkdirSync(slash.path(root,'one','two'),{recursive:true})
        fs.writeFileSync(slash.path(root,'a.md'),'')
        fs.writeFileSync(slash.path(root,'one','b.md'),'')
        fs.writeFileSync(slash.path(root,'one','two','c.md'),'')
        listed = async function (depth)
        {
            var rels, walk

            walk = new walker({root:root,maxDepth:depth,ignore:[],includeExt:['md']})
            result = await walk.start()
            rels = ['a.md','one/b.md','one/two/c.md']
            return rels.map(function (rel)
            {
                return result.files.includes(slash.path(root,rel))
            })
        }
        zero = await listed(0)
        one = await listed(1)
        fs.rmSync(root,{recursive:true,force:true})
        compare(zero,[true,false,false])
        compare(one,[true,true,false])
    })
}
toExport["walker"]._section_ = true
toExport["fileutil"] = async function ()
{
    await section("existing", async function ()
    {
        one = slash.tmpfile('txt')
        second = slash.tmpfile('txt')
        gone = slash.tmpfile('txt')
        await nfs.write(one,'first')
        await nfs.write(second,'second')
        names = [slash.file(one),slash.file(second),slash.file(gone),slash.file(one)]
        files = await fileutil.existingFiles(names,slash.dir(one))
        compare(files,[one,second])
        await nfs.remove(one)
        await nfs.remove(second)
    })
}
toExport["fileutil"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvaW5kZXgua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFJO0lBQU07SUFBTTs7T0FDaEIsY0FBTjs7T0FDSyxpQkFBUjtPQUFtQixnQkFBbkI7T0FBNkIsaUJBQTdCO09BQXdDLGlCQUF4QztPQUFtRCxrQkFBbkQ7T0FBK0QsY0FBL0Q7O09BQ1EsZUFBUjtPQUFpQixhQUFqQjs7O0FBRVAsbUJBQVUsT0FBTTs7OztJQUNaLFVBQVU7V0FDVixJQUFJLE1BQU07OztBQUVkLDBCQUFXLE1BQUssU0FBUSxNQUFJOzs7O0lBQ3hCLE9BQU8scUJBQXFCO0lBQzVCLE9BQU8sTUFBTSxLQUFLLGNBQWM7SUFDaEMsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07SUFDcEMsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixHQUFHLGNBQWMsS0FBSztJQUN0QixVQUFVO1VBQ1IsSUFBSSxNQUFNO0lBQ1osR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07WUFDbkMsSUFBSSxJQUFJLE1BQU0sTUFBTTs7Ozs7O1FBTStCLFFBQWhELFlBQVksZ0JBQWdCLGFBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsZ0JBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsbUJBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsWUFBc0I7UUFDRixRQUFoRCxZQUFZLGdCQUFnQixLQUFzQjtRQUNGLFFBQWhELFlBQVksZ0JBQWdCLFVBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsV0FBc0I7UUFDRixRQUFoRCxZQUFZLGdCQUFnQixjQUFzQjs7OztRQUlsRCxTQUFTLE9BQU8sV0FBVzs7OztRQU9MLFFBQXRCLE9BQU8sUUFBUSxPQUFTO1FBQ0QsUUFBdkIsT0FBTyxRQUFRLEdBQUcsS0FBTztRQUNGLFFBQXZCLE9BQU8sUUFBUSxHQUFHLEtBQU87UUFDRixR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
//# sourceURL=../../../kode/ked/test/index.kode
