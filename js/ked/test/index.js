var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var clss, file, files, gone, idx, indexed, indexedIn, info, jsFile, kodeFile, listed, map, name, names, one, parsed, result, root, second, src, text, zero

import fs from "fs"

import kxk from "../../kxk.js"
let nfs = kxk.nfs
let sleep = kxk.sleep
let post = kxk.post
let util = kxk.util
let slash = kxk.slash

import index_kode from "../index/index_kode.js"
import index_hpp from "../index/index_hpp.js"
import index_noon from "../index/index_noon.js"
import index_json from "../index/index_json.js"
import index_utils from "../index/index_utils.js"
import indexer from "../index/indexer.js"

import fileutil from "../util/fileutil.js"
import walker from "../util/walker.js"
import harness from "../util/harness.js"

import srcmap from "../../kode/srcmap.js"


parsed = function (klass, text)
{
    var idx

    idx = new klass
    return idx.parse(text)
}

indexedIn = async function (idx, name, content, ext)
{
    var file, root

    root = util.testDir(`ked-index-${name}`)
    file = slash.path(root,`index.${ext}`)
    fs.rmSync(root,{recursive:true,force:true})
    fs.mkdirSync(root,{recursive:true})
    fs.writeFileSync(file,content)
    await idx.index(file)
    fs.rmSync(root,{recursive:true,force:true})
    return [idx,idx.files[file],file]
}

indexed = async function (name, content, ext = 'kode')
{
    var idx

    idx = new indexer
    return await indexedIn(idx,name,content,ext)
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
    await section("file info keeps the posts", async function ()
    {
        ;[idx,info] = await indexed('posts',"post.on 'a.b' onAb\npost.emit 'a.b' x y\n")
        compare(info.posts.length,2)
        compare(info.posts[0].kind,'on')
        compare(info.posts[0].name,'a.b')
        compare(info.posts[0].line,0)
        compare(info.posts[0].handler,'onAb')
        compare(info.posts[1].kind,'emit')
        compare(info.posts[1].line,1)
        compare(info.posts[1].args,['x','y'])
        ;[idx,info] = await indexed('noposts',"x = 1\n")
        compare(info.posts,[])
    })
    await section("posts", async function ()
    {
        text = ["use x","","post.on 'quit' @quit","post.on 'file.change' (info) ◯=>","    post.emit 'redraw'","post.on 'config.toggle' config.onConfigToggle","post.on 'late' => @late 1","","■box","    @: ->","        post.on 'file.open' @openFile","    go: ->","        post.emit 'file.open' file 6 'eol'","        @hide(); post.emit 'redraw'","        # post.emit 'commented'","        log 'post.emit \"inString\"'","        post.emit \"double\" 1","    ###","    post.emit 'inBlock'","    ###","        post.emit 'b' slash.dir(file) file","        post.emit('c' x y)","        post.emit 'd' files:files pos:[x y]","        post.emit 'e' x if y","        post.emit 'f' kstr.trim(c[4..-2]) 'z z'; @g()",""].join('\n')
        result = parsed(index_kode,text)
        compare(result.posts.map(function (p)
        {
            var _149_75_, _149_93_

            return `${p.line} ${p.kind} ${p.name} ${((_149_75_=p.handler) != null ? _149_75_ : '-')} [${(((_149_93_=p.args) != null ? _149_93_ : [])).join('|')}]`
        }),['2 on quit @quit []','3 on file.change - []','4 emit redraw - []','5 on config.toggle config.onConfigToggle []','6 on late - []','10 on file.open @openFile []',"12 emit file.open - [file|6|'eol']",'13 emit redraw - []','16 emit double - [1]','20 emit b - [slash.dir(file)|file]','21 emit c - [x|y]','22 emit d - [files:files pos:[x y]]','23 emit e - [x]',"24 emit f - [kstr.trim(c[4..-2])|'z z']"])
        result = parsed(index_kode,"x = 1")
        compare(result.posts,[])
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
            var _218_56_

            return f.name + ':' + (((_218_56_=f.class) != null ? _218_56_ : '-'))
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
        compare(!_k_.empty(info),true)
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
    await section("classes per extension", async function ()
    {
        ;[idx,info,kodeFile] = await indexed('twin_kode',`■Twin
    alpha: -> 1`)
        ;[idx,info,jsFile] = await indexedIn(idx,'twin_js',`class Twin
{
    beta ()
    {}
}`,'js')
        compare(idx.classInfo('Twin','kode').file,kodeFile)
        compare(idx.classInfo('Twin','js').file,jsFile)
        compare(idx.classInfo('Twin','md'),undefined)
        compare(idx.classInfo('Twin').file,kodeFile)
        compare(idx.methodsOfClass('Twin','kode').map(function (f)
        {
            return f.name
        }),['alpha'])
        compare(idx.methodsOfClass('Twin','js').map(function (f)
        {
            return f.name
        }),['beta'])
        idx.removeFile(jsFile)
        compare(idx.classInfo('Twin','js'),undefined)
        compare(idx.classInfo('Twin','kode').file,kodeFile)
    })
    await section("code files", async function ()
    {
        kodeFile = ked.testPath('files/kode/shape.kode')
        jsFile = ked.testPath('files/js/shape.js')
        idx = new indexer
        await idx.index(kodeFile)
        await idx.index(jsFile)
        compare(idx.classInfo('shape','kode').file,kodeFile)
        compare(idx.classInfo('shape','js').file,jsFile)
        compare(idx.classInfo('square','kode').base,'shape')
        compare(idx.classInfo('shape','kode').line,1)
        compare(idx.classInfo('square','kode').line,11)
        compare(idx.methodsOfClass('square','kode').map(function (f)
        {
            return f.name
        }),['@','area'])
        compare(idx.baseClassesOf('square','kode').map(function (c)
        {
            return c.name
        }),['square','shape'])
        map = new srcmap()
        var list = ['shape','square']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            clss = idx.classInfo(name,'js')
            src = await map.sourcePosition(clss.file,clss.line,Infinity)
            compare(src.file,kodeFile)
            compare(src.line,idx.classInfo(name,'kode').line)
        }
    })
}
toExport["index"]._section_ = true
toExport["walker"] = async function ()
{
    await section("depth", async function ()
    {
        root = util.testDir('ked-walker-depth')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvaW5kZXgua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFJO0lBQU07SUFBSztJQUFLOztPQUNyQixpQkFBUjtPQUFtQixnQkFBbkI7T0FBNkIsaUJBQTdCO09BQXdDLGlCQUF4QztPQUFtRCxrQkFBbkQ7T0FBK0QsY0FBL0Q7O09BQ1EsZUFBUjtPQUFpQixhQUFqQjtPQUF3QixjQUF4Qjs7T0FDVSxhQUFQOzs7QUFFVixtQkFBUyxPQUFNOzs7O0lBQ1gsVUFBVTtXQUNWLElBQUksTUFBTTs7O0FBRWQsNEJBQVksS0FBSSxNQUFLLFNBQVE7Ozs7SUFDekIsT0FBTyxLQUFLLHFCQUFxQjtJQUNqQyxPQUFPLE1BQU0sS0FBSyxjQUFjO0lBQ2hDLEdBQUcsT0FBTyxNQUFLLFVBQVUsS0FBSyxNQUFNO0lBQ3BDLEdBQUcsVUFBVSxNQUFLLFVBQVU7SUFDNUIsR0FBRyxjQUFjLEtBQUs7VUFDcEIsSUFBSSxNQUFNO0lBQ1osR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07WUFDbkMsSUFBSSxJQUFJLE1BQU0sTUFBTTs7O0FBRXpCLDBCQUFVLE1BQUssU0FBUSxNQUFJOzs7O0lBQ3ZCLFVBQVU7aUJBQ1IsVUFBVSxJQUFJLEtBQUssUUFBUTs7Ozs7O1FBTXVCLFFBQWhELFlBQVksZ0JBQWdCLGFBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsZ0JBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsbUJBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsWUFBc0I7UUFDRixRQUFoRCxZQUFZLGdCQUFnQixLQUFzQjtRQUNGLFFBQWhELFlBQVksZ0JBQWdCLFVBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsV0FBc0I7UUFDRixRQUFoRCxZQUFZLGdCQUFnQixjQUFzQjs7OztRQUlsRCxTQUFTLE9BQU8sV0FBVzs7OztRQU9MLFFBQXRCLE9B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
