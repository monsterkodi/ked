var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var prjcts

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs
let pullIf = kxk.pullIf

import walker from "../util/walker.js"
import config from "../util/config.js"


prjcts = (function ()
{
    function prjcts ()
    {}

    prjcts["queue"] = []
    prjcts["projects"] = {}
    prjcts["allFiles"] = {}
    prjcts["indexing"] = null
    prjcts["files"] = function (path)
    {
        var _12_49_

        return ((_12_49_=(this.projects[this.dir(path)] != null ? this.projects[this.dir(path)].files : undefined)) != null ? _12_49_ : [])
    }

    prjcts["dir"] = function (path)
    {
        var prjPath, project

        if (!_k_.empty(path))
        {
            path = slash.absolute(path,process.cwd())
            if (prjPath = this.allFiles[path])
            {
                return prjPath
            }
            if (prjcts.projects[path])
            {
                return this.projects[path].dir
            }
            for (prjPath in prjcts.projects)
            {
                project = prjcts.projects[prjPath]
                if (path.startsWith(prjPath))
                {
                    return prjPath
                }
            }
        }
        console.log('missing prj?',path)
        return null
    }

    prjcts["addFile"] = async function (file)
    {
        var extensions, prjPath, project

        file = slash.absolute(file,process.cwd())
        extensions = config.get('sourceFileExtensions',[])
        if (extensions && !(_k_.in(slash.ext(file),extensions)))
        {
            return
        }
        prjPath = await nfs.prj(file)
        if (prjPath === '/')
        {
            prjPath = null
        }
        prjPath = (prjPath != null ? prjPath : slash.dir(file))
        project = this.projects[prjPath]
        if (!project)
        {
            return
        }
        if (_k_.in(file,project.files))
        {
            return
        }
        project.files.push(file)
        return this.allFiles[file] = prjPath
    }

    prjcts["removeFile"] = function (file)
    {
        var files, prjPath

        prjPath = this.allFiles[file]
        if (!prjPath)
        {
            return
        }
        delete this.allFiles[file]
        files = (this.projects[prjPath] != null ? this.projects[prjPath].files : undefined)
        if (files)
        {
            return pullIf(files,function (f)
            {
                return f === file
            })
        }
    }

    prjcts["removePath"] = function (path)
    {
        var file, prefix

        if (this.allFiles[path])
        {
            this.removeFile(path)
            return
        }
        prefix = path + '/'
        var list = _k_.list(Object.keys(this.allFiles))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            if (file.startsWith(prefix))
            {
                this.removeFile(file)
            }
        }
    }

    prjcts["renamePath"] = async function (oldPath, newPath)
    {
        var file, moved, pair, prefix

        if (this.allFiles[oldPath])
        {
            this.removeFile(oldPath)
            await this.addFile(newPath)
            return
        }
        prefix = oldPath + '/'
        moved = []
        var list = _k_.list(Object.keys(this.allFiles))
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
            await this.addFile(pair[1])
        }
    }

    prjcts["index"] = async function (file)
    {
        var exists, prjPath, result, walk, _117_19_

        if (!(_k_.isStr(file)))
        {
            console.error("prjcts.index - expected a string, got",file)
            return
        }
        if (file.startsWith('untitled-'))
        {
            return
        }
        file = slash.absolute(file,process.cwd())
        exists = await nfs.exists(file)
        if (!exists)
        {
            return
        }
        prjPath = await nfs.prj(file)
        if (prjPath === '/')
        {
            prjPath = null
        }
        prjPath = (prjPath != null ? prjPath : slash.dir(file))
        if (this.indexing)
        {
            if (this.indexing === prjPath)
            {
                return
            }
            this.queue = ((_117_19_=this.queue) != null ? _117_19_ : [])
            if (!(_k_.in(prjPath,this.queue)))
            {
                this.queue.push(prjPath)
            }
            return
        }
        if (!_k_.empty(this.projects[prjPath]))
        {
            return
        }
        this.indexing = prjPath
        walk = new walker({root:prjPath,maxDepth:config.get('project.maxDepth',4),ignore:config.get('project.ignore',[]),includeExt:config.get('sourceFileExtensions',[]),maxFiles:10000})
        result = await walk.start()
        if (result)
        {
            this.projects[prjPath] = {dir:prjPath,files:result.files}
            var list = _k_.list(result.files)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                file = list[_a_]
                this.allFiles[file] = prjPath
            }
            post.emit('project.indexed',prjPath)
        }
        delete this.indexing
        if (!_k_.empty(this.queue))
        {
            return await this.index(this.queue.shift())
        }
    }

    return prjcts
})()

post.on('file.change',async function (info)
{
    switch (info.change)
    {
        case 'create':
            return await prjcts.addFile(info.path)

        case 'delete':
            return prjcts.removePath(info.path)

        case 'rename':
            return await prjcts.renamePath(info.oldPath,info.path)

    }

})
export default prjcts;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJqY3RzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9pbmRleC9wcmpjdHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNVLFVBQUE7SUFBTTtJQUFLO0lBQU07SUFBSTs7T0FDZixhQUFUO09BQWdCLGFBQWhCOzs7QUFFTixVQUFEOzs7OztJQUVJLFFBQUM7SUFDRCxRQUFDO0lBQ0QsUUFBQztJQUNELFFBQUMsYUFBVTtJQUVYLFFBQUMsb0JBQU87Ozs7MEJBQVEsS0FBQyxTQUFTLEtBQUMsSUFBSSxpQkFBZixLQUFDLFNBQVMsS0FBQyxJQUFJLE9BQVE7OztJQUV2QyxRQUFDLGtCQUFLOzs7O3VCQUVPOztZQUVMLE9BQU8sTUFBTSxTQUFTLEtBQUssUUFBUTtnQkFFaEMsVUFBVSxLQUFDLFNBQVM7O3VCQUNqQjs7Z0JBQ0gsT0FBTyxTQUFTOzt1QkFDYixLQUFDLFNBQVMsTUFBTTs7aUJBQ2xCLFdBQW1CLE9BQU87O2dCQUFsQixVQUFXLE9BQU87b0JBQ3ZCLEtBQUssV0FBVzs7MkJBQ2I7Ozs7UUFDZCxZQUFJLGVBQWU7ZUFDbkI7OztJQUVKLFFBQUMsNEJBQVM7Ozs7UUFFTixPQUFPLE1BQU0sU0FBUyxLQUFLLFFBQVE7UUFFbkMsYUFBYSxPQUFPLElBQUk7WUFDbkIsdUJBQWUsTUFBTSxJQUFJLE1BQWE7Ozs7UUFFM0MsZ0JBQVcsSUFBSSxJQUFJO1lBQ0QsWUFBVzs7WUFBN0IsVUFBVTs7UUFDVixXQUFBLGtCQUFBLFVBQVcsTUFBTSxJQUFJO1FBRXJCLFVBQVUsS0FBQyxTQUFTO2FBQ1g7Ozs7bUJBQ0osS0FBUSxRQUFROzs7O1FBRXJCLFFBQVEsTUFBTSxLQUFLO2VBQ25CLEtBQUMsU0FBUyxRQUFROzs7SUFFdEIsUUFBQyx5QkFBWTs7OztRQUVULFVBQVUsS0FBQyxTQUFTO2FBQ1g7Ozs7ZUFFRixLQUFDLFNBQVM7UUFFakIsU0FBUSxLQUFDLFNBQVMsbUJBQVYsS0FBQyxTQUFTLFNBQVU7WUFDekI7O21CQUNDLE9BQU8sZ0JBQU87O3VCQUFNLE1BQUs7Ozs7O0lBRWpDLFFBQUMseUJBQVk7Ozs7WUFFTixLQUFDLFNBQVM7O1lBQ1QsS0FBQyxXQUFXOzs7UUFHaEIsU0FBUyxPQUFPOzRCQUVKLE9BQU8sS0FBSyxLQUFDOzs7WUFBckI7Z0JBQ0csS0FBSyxXQUFXOztnQkFDZixLQUFDLFdBQVc7Ozs7O0lBRXhCLFFBQUMsK0JBQVksU0FBUTs7OztZQUVkLEtBQUMsU0FBUzs7WUFDVCxLQUFDLFdBQVc7a0JBQ1YsS0FBQyxRQUFROzs7UUFHZixTQUFTLFVBQVU7UUFDbkI7NEJBRVksT0FBTyxLQUFLLEtBQUM7OztZQUFyQjtnQkFDRyxLQUFLLFdBQVc7O2dCQUNmLE1BQU0sTUFBTSxRQUFTLFVBQVUsS0FBSyxNQUFNLFFBQVE7Ozs2QkFFOUM7OztZQUFSO1lBQ0EsS0FBQyxXQUFXLEtBQUs7a0JBQ2YsS0FBQyxRQUFRLEtBQUs7Ozs7SUFFeEIsUUFBQywwQkFBTzs7OztjQUVXLFVBQVI7O1lBQ0gsY0FBTSx3Q0FBd0M7OztZQUc3QyxLQUFLLFdBQVc7Ozs7UUFFckIsT0FBTyxNQUFNLFNBQVMsS0FBSyxRQUFRO1FBSW5DLGVBQVUsSUFBSSxPQUFPO2FBRVo7Ozs7UUFFVCxnQkFBVyxJQUFJLElBQUk7WUFJRCxZQUFXOztZQUE3QixVQUFVOztRQUVWLFdBQUEsa0JBQUEsVUFBVyxNQUFNLElBQUk7WUFJbEIsS0FBQzs7Z0JBQ0ssS0FBQyxhQUFZOzs7O1lBQ2xCLEtBQUMsbUJBQUQsS0FBQzt5QkFDRSxRQUFlLEtBQUM7O2dCQUNmLEtBQUMsTUFBTSxLQUFLOzs7O3VCQUdULEtBQUMsU0FBUzs7OztRQUVyQixLQUFDLFdBQVc7UUFFWixXQUFXLFFBQ1AsS0FBWSxRQUNaLFNBQVksT0FBTyxJQUFJLG1CQUF1QixHQUM5QyxPQUFZLE9BQU8sSUFBSSxxQkFDdkIsV0FBWSxPQUFPLElBQUksMkJBQ3ZCLFNBQVk7UUFJaEIsZUFBVSxLQUFLO1lBRVo7O1lBQ0MsS0FBQyxTQUFTLFlBQVcsSUFBSSxRQUFRLE1BQU0sT0FBTztnQ0FDbEMsT0FBTzs7O2dCQUFmO2dCQUNBLEtBQUMsU0FBUyxRQUFROztZQUl0QixLQUFLLEtBQUssa0JBQWtCOztlQUV6QixLQUFDO3VCQUVDLEtBQUM7O3lCQUVKLEtBQUMsTUFBTSxLQUFDLE1BQU07Ozs7V0FqSjNCOzs7QUFtSkQsS0FBSyxHQUFHLDhCQUFlOztZQUVaLEtBQUs7O2FBQ1I7eUJBQ00sT0FBTyxRQUFRLEtBQUs7O2FBQzFCO21CQUNJLE9BQU8sV0FBVyxLQUFLOzthQUMzQjt5QkFDTSxPQUFPLFdBQVcsS0FBSyxRQUFRLEtBQUs7Ozs7O2VBRTNDIn0=
//# sourceURL=../../../kode/ked/index/prjcts.kode
