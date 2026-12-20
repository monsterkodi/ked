var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var clss, file, files, gone, idx, info, jsFile, kodeFile, listed, map, name, names, one, result, root, second, src, text, zero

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


function parsed (klass, text)
{
    var idx

    idx = new klass
    return idx.parse(text)
}

async function indexedIn (idx, name, content, ext)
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

async function indexed (name, content, ext = 'kode')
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
    await section("file refs prefer non-test files and then shorter paths", async function ()
    {
        files = ['/p/kode/ked/test/differfile.kode','/p/kode/ked/view/menu/differfile.kode','/p/old/kode/ked/view/menu/differfile.kode','/p/kode/ked/view/menu/searcherfile.kode','/p/kode/ked/test/only.kode','/p/kode/ked/test/deep/only.kode']
        compare(indexer.fileForRef('differfile.kode',files),'/p/kode/ked/view/menu/differfile.kode')
        compare(indexer.fileForRef('view/menu/differfile.kode',files),'/p/kode/ked/view/menu/differfile.kode')
        compare(indexer.fileForRef('test/differfile.kode',files),'/p/kode/ked/test/differfile.kode')
        compare(indexer.fileForRef('only.kode',files),'/p/kode/ked/test/only.kode')
        compare(indexer.fileForRef('ilefile.kode',files),undefined)
        compare(indexer.fileForRef('nope.kode',files),undefined)
        compare(indexer.fileForRef('/p/kode/ked/test/only.kode',files),'/p/kode/ked/test/only.kode')
        compare(indexer.fileForRef('/elsewhere/x.kode',files),'/elsewhere/x.kode')
        compare(indexer.fileForRef('~/x.kode',files),slash.untilde('~/x.kode'))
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
            var _169_75_, _169_93_

            return `${p.line} ${p.kind} ${p.name} ${((_169_75_=p.handler) != null ? _169_75_ : '-')} [${(((_169_93_=p.args) != null ? _169_93_ : [])).join('|')}]`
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
            var _238_56_

            return f.name + ':' + (((_238_56_=f.class) != null ? _238_56_ : '-'))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvaW5kZXgua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBTTtJQUFJO0lBQU07SUFBSztJQUFLOztPQUNyQixpQkFBUjtPQUFtQixnQkFBbkI7T0FBNkIsaUJBQTdCO09BQXdDLGlCQUF4QztPQUFtRCxrQkFBbkQ7T0FBK0QsY0FBL0Q7O09BQ1EsZUFBUjtPQUFpQixhQUFqQjtPQUF3QixjQUF4Qjs7T0FDVSxhQUFQOzs7U0FFVixRQUFTLE9BQU07Ozs7SUFDWCxVQUFVO1dBQ1YsSUFBSSxNQUFNOzs7ZUFFZCxXQUFZLEtBQUksTUFBSyxTQUFROzs7O0lBQ3pCLE9BQU8sS0FBSyxxQkFBcUI7SUFDakMsT0FBTyxNQUFNLEtBQUssY0FBYztJQUNoQyxHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtJQUNwQyxHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLEdBQUcsY0FBYyxLQUFLO1VBQ3BCLElBQUksTUFBTTtJQUNaLEdBQUcsT0FBTyxNQUFLLFVBQVUsS0FBSyxNQUFNO1lBQ25DLElBQUksSUFBSSxNQUFNLE1BQU07OztlQUV6QixTQUFVLE1BQUssU0FBUSxNQUFJOzs7O0lBQ3ZCLFVBQVU7aUJBQ1IsVUFBVSxJQUFJLEtBQUssUUFBUTs7Ozs7O1FBTXVCLFFBQWhELFlBQVksZ0JBQWdCLGFBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsZ0JBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsbUJBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsWUFBc0I7UUFDRixRQUFoRCxZQUFZLGdCQUFnQixLQUFzQjtRQUNGLFFBQWhELFlBQVksZ0JBQWdCLFVBQXNCO1FBQ0YsUUFBaEQsWUFBWSxnQkFBZ0IsV0FBc0I7UUFDRixRQUFoRCxZQUFZLGdCQUFnQixjQUFzQjs7OztRQUlsRCxTQUNJLG1DQUNBLHdDQUNBLDRDQUNBLDBDQUNBLDZCQUNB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
