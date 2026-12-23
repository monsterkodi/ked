var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var fileutil

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs

import salter from "../../kxk/salter.js"

import config from "./config.js"


fileutil = (function ()
{
    function fileutil ()
    {}

    fileutil["sourceFileNames"] = ['config']
    fileutil["sources"] = function ()
    {
        var ext, exts, key

        exts = []
        var list = ['indexed','dotfiles','sources']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            var list1 = _k_.list(config.get(`files.${key}`,[]))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                ext = list1[_b_]
                if (!(_k_.in(ext,exts)))
                {
                    exts.push(ext)
                }
            }
        }
        return exts
    }

    fileutil["isImage"] = function (ext)
    {
        return _k_.in(ext,config.get('files.images',[]))
    }

    fileutil["counterparts"] = function (ext)
    {
        return config.get(['files','counterparts',ext],[])
    }

    fileutil["swapLastDir"] = function (path, from, to)
    {
        var lastIndex

        lastIndex = path.lastIndexOf(`/${from}/`)
        if (lastIndex >= 0)
        {
            path = path.slice(0, typeof lastIndex === 'number' ? lastIndex+1 : Infinity) + to + path.slice(lastIndex + (`/${from}`).length)
        }
        return path
    }

    fileutil["existingFiles"] = async function (paths, cwd)
    {
        var absFile, exists, files, path

        cwd = (cwd != null ? cwd : process.cwd())
        files = []
        var list = _k_.list(paths)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            path = list[_a_]
            absFile = slash.absolute(path,cwd)
            if (_k_.in(absFile,files))
            {
                continue
            }
            exists = await nfs.fileExists(absFile)
            if (!exists)
            {
                continue
            }
            absFile = await nfs.resolveSymlink(absFile)
            if (_k_.empty(absFile))
            {
                continue
            }
            if (_k_.in(absFile,files))
            {
                continue
            }
            files.push(absFile)
        }
        return files
    }

    fileutil["trash"] = async function (path)
    {
        return await nfs.trash(path)
    }

    fileutil["class"] = async function (name)
    {
        var currentDir, file

        currentDir = slash.dir(ked.currentFile)
        currentDir = (currentDir != null ? currentDir : process.cwd())
        file = slash.path(currentDir,`${name}.kode`)
        await nfs.write(file,`
■${name}

    @: ->
    
export ${name}
`)
        return post.emit('file.open',file,6,'eol')
    }

    fileutil["newFolder"] = async function (parent)
    {
        var dir, res

        dir = slash.path(parent,'new_folder')
        res = await nfs.mkdir(dir)
        if (res === dir)
        {
            return post.emit('redraw')
        }
    }

    fileutil["rename"] = async function (oldPath, newPath)
    {
        var res

        if (oldPath === newPath)
        {
            return
        }
        res = await nfs.move(oldPath,newPath)
        if (res !== newPath)
        {
            console.error(`rename failed! ${res}`)
        }
    }

    fileutil["duplicate"] = async function (path)
    {
        var res

        res = await nfs.duplicate(path)
        if (res)
        {
            return post.emit('redraw')
        }
    }

    return fileutil
})()

post.on('file.trash',fileutil.trash)
post.on('file.class',fileutil.class)
post.on('file.rename',fileutil.rename)
post.on('file.duplicate',fileutil.duplicate)
post.on('file.new_folder',fileutil.newFolder)
export default fileutil;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXV0aWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlsZXV0aWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNVLFVBQUE7SUFBZ0I7SUFBSztJQUFNOztPQUNYLGFBQWhCOztPQUNnQixhQUFBOzs7QUFFekIsWUFBRDs7Ozs7SUFFSSxVQUFDLHFCQUFtQjtJQUVwQixVQUFDOzs7O1FBRUc7b0JBQ1ksVUFBVSxXQUFXOzs7WUFBN0I7aUNBQ1csT0FBTyxhQUFhOzs7Z0JBQTNCOzZCQUNpQixJQUFXOztvQkFBNUIsS0FBSyxLQUFLOzs7O2VBQ2xCOzs7SUFFSixVQUFDLHNCQUFTOztzQkFBTyxJQUFPLE9BQU8sSUFBSTs7O0lBRW5DLFVBQUMsMkJBQWM7O2VBQU8sT0FBTyxLQUFLLFFBQVEsZUFBZTs7O0lBRXpELFVBQUMsMEJBQWEsTUFBSyxNQUFLOzs7O1FBRXBCLFlBQVksS0FBSyxnQkFBZ0I7WUFDOUIsYUFBYTs7WUFDWixPQUFPLHFCQUFPLHlCQUFBLDBCQUFhLEtBQUssV0FBSyxpQkFBZSxRQUFROztlQUNoRTs7O0lBR0osVUFBQyxrQ0FBZSxPQUFNOzs7O1FBRWxCLE9BQUEsY0FBQSxNQUFPLFFBQVE7UUFFZjs0QkFFWTs7O1lBQVI7WUFFQSxVQUFVLE1BQU0sU0FBUyxLQUFLO3VCQUVsQixRQUFXOztnQkFBdkI7O1lBRUEsZUFBVSxJQUFJLFdBQVc7aUJBQ1Q7O2dCQUFoQjs7WUFFQSxnQkFBVyxJQUFJLGVBQWU7MEJBQ1o7O2dCQUFsQjs7dUJBRVksUUFBVzs7Z0JBQXZCOztZQUVBLE1BQU0sS0FBSzs7ZUFFZjs7O0lBRUosVUFBQywwQkFBTzs7cUJBRUYsSUFBSSxNQUFNOzs7SUFFaEIsVUFBQywwQkFBTzs7OztRQUVKLGFBQWEsTUFBTSxJQUFJLElBQUk7UUFDM0IsY0FBQSxxQkFBQSxhQUFjLFFBQVE7UUFDdEIsT0FBYSxNQUFNLEtBQUssY0FBYztjQUVwQyxJQUFJLE1BQU07R0FFTDs7OztTQUlNOztlQUliLEtBQUssS0FBSyxZQUFZLEtBQUssRUFBRTs7O0lBRWpDLFVBQUMsOEJBQVc7Ozs7UUFFUixNQUFNLE1BQU0sS0FBSyxPQUFPO1FBQ3hCLFlBQU8sSUFBSSxNQUFNO1lBQ2QsUUFBTzs7bUJBQ04sS0FBSyxLQUFLOzs7O0lBRWxCLFVBQUMsMkJBQVEsU0FBUTs7OztZQUVQLFlBQVc7Ozs7UUFFakIsWUFBTyxJQUFJLEtBQUssUUFBUTtZQUNyQixRQUFPOztZQUNOLGdDQUF3Qjs7OztJQUVoQyxVQUFDLDhCQUFXOzs7O1FBRVIsWUFBTyxJQUFJLFVBQVU7WUFDbEI7O21CQUNDLEtBQUssS0FBSzs7OztXQXpGckI7OztBQTJGRCxLQUFLLEdBQUcsYUFBa0IsU0FBUztBQUNuQyxLQUFLLEdBQUcsYUFBa0IsU0FBUztBQUNuQyxLQUFLLEdBQUcsY0FBa0IsU0FBUztBQUNuQyxLQUFLLEdBQUcsaUJBQWtCLFNBQVM7QUFDbkMsS0FBSyxHQUFHLGtCQUFrQixTQUFTO2VBRTVCIn0=
