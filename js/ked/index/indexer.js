var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var indexer

import kxk from "../../kxk.js"
let pickBy = kxk.pickBy
let pullIf = kxk.pullIf
let deleteBy = kxk.deleteBy
let kstr = kxk.kstr
let sds = kxk.sds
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

    indexer.prototype["classInfo"] = function (className)
    {
        return this.classes[className]
    }

    indexer.prototype["methodsOfClass"] = function (className)
    {
        var clss, methods

        clss = this.classInfo(className)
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

    indexer.prototype["baseClassesOf"] = function (className)
    {
        var classes, clss, seen

        classes = []
        seen = {}
        while (className && !seen[className])
        {
            seen[className] = true
            clss = this.classInfo(className)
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
        var funcInfos, _81_37_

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
        funcInfos = ((_81_37_=this.funcs[funcName]) != null ? _81_37_ : [])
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
        sds.set(this.classes,`${className}.methods.${funcInfo.name}`,funcInfo)
        return funcInfo
    }

    indexer.prototype["removeFile"] = function (file)
    {
        var files, infos, name, word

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
        deleteBy(this.classes,function (k, v)
        {
            return v.file === file
        })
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
        var clss, func, funcAdded, funcInfo, indexr, parsed, word, _190_29_

        indexr = new indexerClass
        parsed = indexr.parse(kstr.stripTags(text))
        funcAdded = !_k_.empty((parsed.classes)) || !_k_.empty((parsed.funcs))
        var list = _k_.list(parsed.classes)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            clss = list[_a_]
            sds.set(this.classes,`${clss.name}.name`,clss.name)
            sds.set(this.classes,`${clss.name}.file`,file)
            sds.set(this.classes,`${clss.name}.line`,clss.line + 1)
            sds.set(this.classes,`${clss.name}.base`,clss.base)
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
        if (!_k_.empty(parsed.words))
        {
            fileInfo.words = parsed.words
            var list2 = _k_.list(parsed.words)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                word = list2[_c_]
                this.words[word] = ((_190_29_=this.words[word]) != null ? _190_29_ : new Set())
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
        var currentClass, fileExt, fileInfo, funcAdded, funcStack, hash, isCpp, isHpp, isJS, lines, text, _217_27_

        await new Promise(function (resolve)
        {
            return setImmediate(resolve)
        })
        if ((this.files[file] != null) && !(opt != null ? opt.refresh : undefined))
        {
            post.emit('file.indexed',file,this.files[file])
            return
        }
        fileExt = ((_217_27_=(opt != null ? opt.ext : undefined)) != null ? _217_27_ : slash.ext(file))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhlci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQU87SUFBTztJQUFTO0lBQUs7SUFBSTtJQUFPO0lBQU07SUFBSzs7T0FDbEQsZUFBVDs7T0FDUyxhQUFBO09BQU8sa0JBQUE7T0FBWSxpQkFBQTtPQUFXLGlCQUFBO09BQVcsaUJBQUE7T0FBVyxpQkFBQTtPQUFXLGVBQUE7T0FBUyxnQkFBQTtPQUFVLGVBQUE7T0FBUyxlQUFBO09BQVMsZ0JBQUE7T0FBVSxnQkFBQTtPQUFVLGdCQUFBO09BQVUsZ0JBQUE7OztBQUVqSixXQUFEOzthQUVJOzs7Ozs7O1FBRUksUUFBUSxZQUFZO1FBRXBCLEtBQUMsT0FBVSxPQUFPLE9BQU87UUFDekIsS0FBQyxRQUFVLE9BQU8sT0FBTztRQUN6QixLQUFDLFVBQVUsT0FBTyxPQUFPO1FBQ3pCLEtBQUMsUUFBVSxPQUFPLE9BQU87UUFDekIsS0FBQyxRQUFVLE9BQU8sT0FBTztRQUV6QixLQUFLLEdBQUcsa0JBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLFFBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGNBQWtCLEtBQUM7Ozt1QkFFL0Isc0JBQVM7O2VBQVEsS0FBQyxNQUFNOzs7dUJBRXhCOztRQUVJLEtBQUssZUFBZSxrQkFBa0IsS0FBQztRQUN2QyxLQUFLLGVBQWUsUUFBa0IsS0FBQztlQUN2QyxLQUFLLGVBQWUsY0FBa0IsS0FBQzs7O3VCQUUzQyxpQ0FBYzs7Z0JBRUgsS0FBSzs7aUJBQ1I7MkJBQ08sTUFBTSxJQUFJLEtBQUssTUFBUyxTQUFTOztpQ0FDOUIsS0FBQyxNQUFNLEtBQUs7OztpQkFDdEI7dUJBQ0ksS0FBQyxXQUFXLEtBQUs7O2lCQUNyQjs2QkFDTSxLQUFDLFdBQVcsS0FBSyxRQUFRLEtBQUs7O2lCQUNwQztvQkFDTyxLQUFDLE1BQU0sS0FBSzs7aUNBQ1QsS0FBQyxNQUFNLEtBQUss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
//# sourceURL=../../../kode/ked/index/indexer.kode
