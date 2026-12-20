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

    indexer["fileForRef"] = function (ref, files)
    {
        var found, isTest, _49_54_

        if (_k_.empty(ref))
        {
            return
        }
        files = (files != null ? files : Object.keys(((_49_54_=(indexer.singleton != null ? indexer.singleton.files : undefined)) != null ? _49_54_ : {})))
        if (_k_.in(ref[0],'/~'))
        {
            return slash.untilde(ref)
        }
        isTest = function (f)
        {
            return _k_.in('test',slash.split(slash.dir(f)))
        }
        found = files.filter(function (f)
        {
            return f.endsWith('/' + ref)
        })
        found.sort(function (a, b)
        {
            return (isTest(a) - isTest(b)) || (a.length - b.length)
        })
        return found[0]
    }

    indexer.prototype["classEntry"] = function (className, file)
    {
        var entry, list, _58_35_

        list = ((_58_35_=this.classes[className]) != null ? _58_35_ : [])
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
        var funcInfos, _110_37_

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
        funcInfos = ((_110_37_=this.funcs[funcName]) != null ? _110_37_ : [])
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
        var clss, entry, func, funcAdded, funcInfo, indexr, parsed, word, _216_38_, _222_29_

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
        fileInfo.posts = ((_216_38_=parsed.posts) != null ? _216_38_ : [])
        if (!_k_.empty(parsed.words))
        {
            fileInfo.words = parsed.words
            var list2 = _k_.list(parsed.words)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                word = list2[_c_]
                this.words[word] = ((_222_29_=this.words[word]) != null ? _222_29_ : new Set())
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
        var currentClass, fileExt, fileInfo, funcAdded, funcStack, hash, isCpp, isHpp, isJS, lines, text, _249_27_

        await new Promise(function (resolve)
        {
            return setImmediate(resolve)
        })
        if ((this.files[file] != null) && !(opt != null ? opt.refresh : undefined))
        {
            post.emit('file.indexed',file,this.files[file])
            return
        }
        fileExt = ((_249_27_=(opt != null ? opt.ext : undefined)) != null ? _249_27_ : slash.ext(file))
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
