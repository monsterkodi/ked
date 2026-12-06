var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var fileutil

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs

import salter from "../../kxk/salter.js"


fileutil = (function ()
{
    function fileutil ()
    {}

    fileutil["indexFileExtensions"] = ['kode','mm','zig','cc','c','h','hpp','cpp','nim','kim','lua','kua']
    fileutil["dotFileExtensions"] = ['bashrc','bash_history','gitconfig','gitignore_global','lesshst','npmrc','nvimrc','profile','zprofile','zsh_history','zshrc']
    fileutil["sourceFileExtensions"] = fileutil.indexFileExtensions.concat(fileutil.dotFileExtensions,['ts','js','mjs','swift','styl','css','pug','html','md','noon','json','txt','log','sh','fish','py','frag','vert','config','toml','conf','gitignore','plist','todo'])
    fileutil["sourceFileNames"] = ['config']
    fileutil["imageExtensions"] = ['png','jpg','jpeg','gif','tiff','pxm','icns','webp']
    fileutil["counterparts"] = {mm:['h'],cpp:['hpp','h'],cc:['hpp','h'],h:['cpp','c','mm'],hpp:['cpp','c'],coffee:['js','mjs'],kode:['js','mjs'],kim:['nim'],nim:['kim'],kua:['lua'],lua:['kua'],js:['coffee','kode'],mjs:['coffee','kode'],pug:['html'],noon:['json'],json:['noon'],html:['pug'],css:['styl'],styl:['css']}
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXV0aWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlsZXV0aWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNVLFVBQUE7SUFBZ0I7SUFBSztJQUFNOztPQUNYLGFBQWhCOzs7QUFFVCxZQUFEOzs7OztJQUdJLFVBQUMseUJBQXdCLE9BQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxJQUFJLE1BQU0sTUFBTSxNQUFNLE1BQU0sTUFBTTtJQUN0RixVQUFDLHVCQUF3QixTQUFTLGVBQWUsWUFBWSxtQkFBbUIsVUFBVSxRQUFRLFNBQVMsVUFBVSxXQUFXLGNBQWM7SUFDOUksVUFBQyx5QkFBc0IsU0FBUyxvQkFBb0IsT0FBTyxTQUFTLG1CQUFvQixLQUFLLEtBQUssTUFBTSxRQUFRLE9BQU8sTUFBTSxNQUFNLE9BQU8sS0FBSyxPQUFPLE9BQU8sTUFBTSxNQUFNLEtBQUssT0FBTyxLQUFLLE9BQU8sT0FBTyxTQUFTLE9BQU8sT0FBTyxZQUFZLFFBQVE7SUFDblAsVUFBQyxxQkFBd0I7SUFDekIsVUFBQyxxQkFBdUIsTUFBTSxNQUFNLE9BQU8sTUFBTSxPQUFPLE1BQU0sT0FBTztJQUVyRSxVQUFDLGtCQUNHLElBQVUsS0FDVixLQUFVLE1BQU0sS0FDaEIsSUFBVSxNQUFNLEtBQ2hCLEdBQVUsTUFBTSxJQUFJLE1BQ3BCLEtBQVUsTUFBTSxLQUNoQixRQUFVLEtBQUssT0FDZixNQUFVLEtBQUssT0FDZixLQUFVLE9BQ1YsS0FBVSxPQUNWLEtBQVUsT0FDVixLQUFVLE9BQ1YsSUFBVSxTQUFTLFFBQ25CLEtBQVUsU0FBUyxRQUNuQixLQUFVLFFBQ1YsTUFBVSxRQUNWLE1BQVUsUUFDVixNQUFVLE9BQ1YsS0FBVSxRQUNWLE1BQVU7SUFFZCxVQUFDLDBCQUFhLE1BQUssTUFBSzs7OztRQUVwQixZQUFZLEtBQUssZ0JBQWdCO1lBQzlCLGFBQWE7O1lBQ1osT0FBTyxxQkFBTyx5QkFBQSwwQkFBYSxLQUFLLFdBQUssaUJBQWUsUUFBUTs7ZUFDaEU7OztJQUdKLFVBQUMsa0NBQWUsT0FBTTs7OztRQUVsQixPQUFBLGNBQUEsTUFBTyxRQUFRO1FBRWY7NEJBRVk7OztZQUFSO1lBRUEsVUFBVSxNQUFNLFNBQVMsS0FBSzt1QkFFbEIsUUFBVzs7Z0JBQXZCOztZQUVBLGVBQVUsSUFBSSxXQUFXO2lCQUNUOztnQkFBaEI7O1lBRUEsZ0JBQVcsSUFBSSxlQUFlOzBCQUNaOztnQkFBbEI7O3VCQUVZLFFBQVc7O2dCQUF2Qjs7WUFFQSxNQUFNLEtBQUs7O2VBRWY7OztJQUVKLFVBQUMsMEJBQU87O3FCQUVGLElBQUksTUFBTTs7O0lBRWhCLFVBQUMsMEJBQU87Ozs7UUFFSixhQUFhLE1BQU0sSUFBSSxJQUFJO1FBQzNCLGNBQUEscUJBQUEsYUFBYyxRQUFRO1FBQ3RCLE9BQWEsTUFBTSxLQUFLLGNBQWM7Y0FFcEMsSUFBSSxNQUFNO0dBRUw7Ozs7U0FJTTs7ZUFJYixLQUFLLEtBQUssWUFBWSxLQUFLLEVBQUU7OztJQUVqQyxVQUFDLDhCQUFXOzs7O1FBRVIsTUFBTSxNQUFNLEtBQUssT0FBTztRQUN4QixZQUFPLElBQUksTUFBTTtZQUNkLFFBQU87O21CQUNOLEtBQUssS0FBSzs7OztJQUVsQixVQUFDLDJCQUFRLFNBQVE7Ozs7WUFFUixZQUFXOzs7O1FBRWhCLFlBQU8sSUFBSSxLQUFLLFFBQVE7WUFDckIsUUFBTzs7WUFDTixnQ0FBd0I7Ozs7SUFFaEMsVUFBQyw4QkFBVzs7OztRQUVSLFlBQU8sSUFBSSxVQUFVO1lBQ2xCOzttQkFDQyxLQUFLLEtBQUs7Ozs7V0F2R3JCOzs7QUF5R0QsS0FBSyxHQUFHLGFBQWtCLFNBQVM7QUFDbkMsS0FBSyxHQUFHLGFBQWtCLFNBQVM7QUFDbkMsS0FBSyxHQUFHLGNBQWtCLFNBQVM7QUFDbkMsS0FBSyxHQUFHLGlCQUFrQixTQUFTO0FBQ25DLEtBQUssR0FBRyxrQkFBa0IsU0FBUztlQUU1QiJ9
