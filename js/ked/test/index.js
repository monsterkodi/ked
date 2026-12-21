var toExport = {}
var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var clss, file, files, funcs, gone, idx, info, jsFile, kodeFile, listed, map, name, names, one, result, root, second, src, text, zero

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
        result = parsed(index_kode,"▸▸ slow\n    ▸ fast\n    ▸▸ deep")
        funcs = result.funcs.sort(function (a, b)
        {
            return a.line - b.line
        })
        compare(funcs.map(function (f)
        {
            return f.name
        }),['▸▸ slow','    ▸ fast','    ▸▸ deep'])
        compare(funcs.map(function (f)
        {
            return f.test
        }),[true,true,true])
        compare(funcs.map(function (f)
        {
            return f.slow
        }),[true,undefined,true])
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
            var _176_75_, _176_93_

            return `${p.line} ${p.kind} ${p.name} ${((_176_75_=p.handler) != null ? _176_75_ : '-')} [${(((_176_93_=p.args) != null ? _176_93_ : [])).join('|')}]`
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
            var _245_56_

            return f.name + ':' + (((_245_56_=f.class) != null ? _245_56_ : '-'))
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
