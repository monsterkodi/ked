var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var indexer

import kxk from "../../kxk.js"
let pickBy = kxk.pickBy
let pullIf = kxk.pullIf
let kstr = kxk.kstr
let matchr = kxk.matchr
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs

import fileutil from "../util/fileutil.js"

import prjcts from "./prjcts.js"
import index_utils from "./index_utils.js"
import index_kode from "./index_kode.js"
import index_noon from "./index_noon.js"
import index_json from "./index_json.js"
import index_styl from "./index_styl.js"
import index_js from "./index_js.js"
import index_hpp from "./index_hpp.js"
import index_mm from "./index_mm.js"
import index_md from "./index_md.js"
import index_nim from "./index_nim.js"
import index_kim from "./index_kim.js"
import index_lua from "./index_lua.js"
import index_kua from "./index_kua.js"


indexer = (function ()
{
    function indexer ()
    {
        this["index"] = this["index"].bind(this)
        this["onProjectIndexed"] = this["onProjectIndexed"].bind(this)
        this["onFileChange"] = this["onFileChange"].bind(this)
        this["stop"] = this["stop"].bind(this)
        this["onIndex"] = this["onIndex"].bind(this)
        indexer.singleton = this
        this.dirs = Object.create(null)
        this.files = Object.create(null)
        this.classes = Object.create(null)
        this.funcs = Object.create(null)
        this.words = Object.create(null)
        post.on('project.indexed',this.onProjectIndexed)
        post.on('index',this.onIndex)
        post.on('file.change',this.onFileChange)
    }

    indexer.prototype["onIndex"] = function (file)
    {
        return this.index(file)
    }

    indexer.prototype["stop"] = function ()
    {
        post.removeListener('project.indexed',this.onProjectIndexed)
        post.removeListener('index',this.onIndex)
        return post.removeListener('file.change',this.onFileChange)
    }

    indexer.prototype["onFileChange"] = async function (info)
    {
        switch (info.change)
        {
            case 'create':
                if (_k_.in(slash.ext(info.path),fileutil.sourceFileExtensions))
                {
                    return await this.index(info.path)
                }
                break
            case 'delete':
                return this.removePath(info.path)

            case 'rename':
                return await this.renamePath(info.oldPath,info.path)

            case 'modify':
                if (this.files[info.path])
                {
                    return await this.index(info.path,{refresh:true})
                }
                break
        }

    }

    indexer["file"] = function (file)
    {
        return this.singleton.files[file]
    }

    indexer.prototype["classEntry"] = function (className, file)
    {
        var entry, list, _48_35_

        list = ((_48_35_=this.classes[className]) != null ? _48_35_ : [])
        this.classes[className] = list
        entry = list.find(function (c)
        {
            return c.file === file
        })
        if (!entry)
        {
            entry = {name:className,file:file,methods:{}}
            list.push(entry)
        }
        return entry
    }

    indexer.prototype["classInfo"] = function (className, ext)
    {
        var list

        list = this.classes[className]
        if (_k_.empty(list))
        {
            return
        }
        if (!ext)
        {
            return list[0]
        }
        return list.find(function (c)
        {
            return slash.ext(c.file) === ext
        })
    }

    indexer.prototype["methodsOfClass"] = function (className, ext)
    {
        var clss, methods

        clss = this.classInfo(className,ext)
        if (_k_.empty((clss != null ? clss.methods : undefined)))
        {
            return []
        }
        methods = Object.values(clss.methods)
        methods.sort(function (a, b)
        {
            return a.line - b.line
        })
        return methods
    }

    indexer.prototype["baseClassesOf"] = function (className, ext)
    {
        var classes, clss, seen

        classes = []
        seen = {}
        while (className && !seen[className])
        {
            seen[className] = true
            clss = this.classInfo(className,ext)
            if (_k_.empty(clss))
            {
                return classes
            }
            classes.push(clss)
            className = clss.base
        }
        return classes
    }

    indexer.prototype["addFuncInfo"] = function (funcName, funcInfo)
    {
        var funcInfos, _100_37_

        if (!funcName)
        {
            return
        }
        if (funcName.length > 1 && funcName.startsWith('@'))
        {
            funcName = funcName.slice(1)
            funcInfo.static = true
        }
        funcInfo.name = funcName
        funcInfos = ((_100_37_=this.funcs[funcName]) != null ? _100_37_ : [])
        if (!(_k_.isArr(funcInfos)))
        {
            funcInfos = []
        }
        funcInfos.push(funcInfo)
        this.funcs[funcName] = funcInfos
        return funcInfo
    }

    indexer.prototype["addMethod"] = function (className, funcName, file, li, async = false, bound = false, statik = false)
    {
        var funcInfo

        funcInfo = this.addFuncInfo(funcName,{line:li + 1,file:file,class:className,async:async,bound:bound,static:statik})
        this.classEntry(className,file).methods[funcInfo.name] = funcInfo
        return funcInfo
    }

    indexer.prototype["removeFile"] = function (file)
    {
        var files, infos, list, name, word

        if (!(this.files[file] != null))
        {
            return
        }
        for (name in this.funcs)
        {
            infos = this.funcs[name]
            pullIf(infos,function (v)
            {
                return v.file === file
            })
            if (!infos.length)
            {
                delete this.funcs[name]
            }
        }
        for (name in this.classes)
        {
            list = this.classes[name]
            pullIf(list,function (c)
            {
                return c.file === file
            })
            if (!list.length)
            {
                delete this.classes[name]
            }
        }
        for (word in this.words)
        {
            files = this.words[word]
            files.delete(file)
            if (!files.size)
            {
                delete this.words[word]
            }
        }
        return delete this.files[file]
    }

    indexer.prototype["removePath"] = function (path)
    {
        var file, prefix

        if ((this.files[path] != null))
        {
            this.removeFile(path)
            return
        }
        prefix = path + '/'
        var list = _k_.list(Object.keys(this.files))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            if (file.startsWith(prefix))
            {
                this.removeFile(file)
            }
        }
    }

    indexer.prototype["renamePath"] = async function (oldPath, newPath)
    {
        var file, moved, pair, prefix

        if ((this.files[oldPath] != null))
        {
            this.removeFile(oldPath)
            if (_k_.in(slash.ext(newPath),fileutil.sourceFileExtensions))
            {
                await this.index(newPath)
            }
            return
        }
        prefix = oldPath + '/'
        moved = []
        var list = _k_.list(Object.keys(this.files))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            if (file.startsWith(prefix))
            {
                moved.push([file,`${newPath}${file.slice(oldPath.length)}`])
            }
        }
        var list1 = _k_.list(moved)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            pair = list1[_b_]
            this.removeFile(pair[0])
            if (_k_.in(slash.ext(pair[1]),fileutil.sourceFileExtensions))
            {
                await this.index(pair[1])
            }
        }
    }

    indexer.prototype["applyIndexer"] = function (file, fileInfo, text, indexerClass)
    {
        var clss, entry, func, funcAdded, funcInfo, indexr, parsed, word, _206_38_, _212_29_

        indexr = new indexerClass
        parsed = indexr.parse(kstr.stripTags(text))
        funcAdded = !_k_.empty((parsed.classes)) || !_k_.empty((parsed.funcs))
        var list = _k_.list(parsed.classes)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            clss = list[_a_]
            entry = this.classEntry(clss.name,file)
            entry.line = clss.line + 1
            entry.base = clss.base
            fileInfo.classes.push({clss:true,name:clss.name,line:clss.line + 1})
            if (clss.base)
            {
                fileInfo.classes.slice(-1)[0].base = clss.base
            }
        }
        var list1 = _k_.list(parsed.funcs)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            func = list1[_b_]
            if (func.method && func.class)
            {
                funcInfo = this.addMethod(func.class,func.method,file,func.line,func.async,func.bound,func.static)
            }
            else
            {
                func.line = func.line + 1
                func.file = file
                funcInfo = this.addFuncInfo(func.name,func)
            }
            if (_k_.empty(funcInfo))
            {
                continue
            }
            fileInfo.funcs.push(funcInfo)
        }
        fileInfo.posts = ((_206_38_=parsed.posts) != null ? _206_38_ : [])
        if (!_k_.empty(parsed.words))
        {
            fileInfo.words = parsed.words
            var list2 = _k_.list(parsed.words)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                word = list2[_c_]
                this.words[word] = ((_212_29_=this.words[word]) != null ? _212_29_ : new Set())
                this.words[word].add(file)
            }
        }
        this.files[file] = fileInfo
        return post.emit('file.indexed',file,fileInfo)
    }

    indexer.prototype["onProjectIndexed"] = async function (prjDir)
    {
        var file, files

        files = prjcts.projects[prjDir].files
        var list = _k_.list(files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            await this.index(file)
        }
    }

    indexer.prototype["index"] = async function (file, opt)
    {
        var currentClass, fileExt, fileInfo, funcAdded, funcStack, hash, isCpp, isHpp, isJS, lines, text, _239_27_

        await new Promise(function (resolve)
        {
            return setImmediate(resolve)
        })
        if ((this.files[file] != null) && !(opt != null ? opt.refresh : undefined))
        {
            post.emit('file.indexed',file,this.files[file])
            return
        }
        fileExt = ((_239_27_=(opt != null ? opt.ext : undefined)) != null ? _239_27_ : slash.ext(file))
        if (_k_.in(fileExt,fileutil.imageExtensions))
        {
            this.files[file] = {}
            return
        }
        text = await nfs.read(file)
        if (_k_.empty(text))
        {
            return
        }
        hash = kstr.hash(text)
        if ((this.files[file] != null ? this.files[file].hash : undefined) === hash)
        {
            post.emit('file.indexed',file,this.files[file])
            return
        }
        lines = text.split(/\r?\n/)
        fileInfo = {lines:lines.length,funcs:[],classes:[],hash:hash}
        funcAdded = false
        funcStack = []
        currentClass = null
        isCpp = _k_.in(fileExt,['cpp','cc','c','frag','vert'])
        isHpp = _k_.in(fileExt,['hpp','h'])
        isJS = _k_.in(fileExt,['js','mjs'])
        if (isHpp || isCpp)
        {
            return this.applyIndexer(file,fileInfo,text,index_hpp)
        }
        else if (isJS)
        {
            return this.applyIndexer(file,fileInfo,text,index_js)
        }
        else if (fileExt === 'mm')
        {
            return this.applyIndexer(file,fileInfo,text,index_mm)
        }
        else if (fileExt === 'md')
        {
            return this.applyIndexer(file,fileInfo,text,index_md)
        }
        else if (fileExt === 'styl')
        {
            return this.applyIndexer(file,fileInfo,text,index_styl)
        }
        else if (fileExt === 'kode')
        {
            return this.applyIndexer(file,fileInfo,text,index_kode)
        }
        else if (fileExt === 'noon')
        {
            return this.applyIndexer(file,fileInfo,text,index_noon)
        }
        else if (fileExt === 'json')
        {
            return this.applyIndexer(file,fileInfo,text,index_json)
        }
        else if (fileExt === 'nim')
        {
            return this.applyIndexer(file,fileInfo,text,index_nim)
        }
        else if (fileExt === 'lua')
        {
            return this.applyIndexer(file,fileInfo,text,index_lua)
        }
        else if (fileExt === 'kim')
        {
            return this.applyIndexer(file,fileInfo,text,index_kim)
        }
        else if (fileExt === 'kua')
        {
            return this.applyIndexer(file,fileInfo,text,index_kua)
        }
        return this
    }

    return indexer
})()

export default indexer;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhlci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQU87SUFBTztJQUFLO0lBQU87SUFBTTtJQUFLOztPQUNyQyxlQUFUOztPQUNTLGFBQUE7T0FBTyxrQkFBQTtPQUFZLGlCQUFBO09BQVcsaUJBQUE7T0FBVyxpQkFBQTtPQUFXLGlCQUFBO09BQVcsZUFBQTtPQUFTLGdCQUFBO09BQVUsZUFBQTtPQUFTLGVBQUE7T0FBUyxnQkFBQTtPQUFVLGdCQUFBO09BQVUsZ0JBQUE7T0FBVSxnQkFBQTs7O0FBRWpKLFdBQUQ7O2FBRUk7Ozs7Ozs7UUFFSSxRQUFRLFlBQVk7UUFFcEIsS0FBQyxPQUFVLE9BQU8sT0FBTztRQUN6QixLQUFDLFFBQVUsT0FBTyxPQUFPO1FBQ3pCLEtBQUMsVUFBVSxPQUFPLE9BQU87UUFDekIsS0FBQyxRQUFVLE9BQU8sT0FBTztRQUN6QixLQUFDLFFBQVUsT0FBTyxPQUFPO1FBRXpCLEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsUUFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsY0FBa0IsS0FBQzs7O3VCQUUvQixzQkFBUzs7ZUFBUSxLQUFDLE1BQU07Ozt1QkFFeEI7O1FBRUksS0FBSyxlQUFlLGtCQUFrQixLQUFDO1FBQ3ZDLEtBQUssZUFBZSxRQUFrQixLQUFDO2VBQ3ZDLEtBQUssZUFBZSxjQUFrQixLQUFDOzs7dUJBRTNDLGlDQUFjOztnQkFFSCxLQUFLOztpQkFDUjsyQkFDTyxNQUFNLElBQUksS0FBSyxNQUFTLFNBQVM7O2lDQUM5QixLQUFDLE1BQU0sS0FBSzs7O2lCQUN0Qjt1QkFDSSxLQUFDLFdBQVcsS0FBSzs7aUJBQ3JCOzZCQUNNLEtBQUMsV0FBVyxLQUFLLFFBQVEsS0FBSzs7aUJBQ3BDO29CQUNPLEtBQUMsTUFBTSxLQUFLOztpQ0FDVCxLQUFDLE1BQU0sS0FBSyxNQUFLLFFBQVE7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
