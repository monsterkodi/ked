var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var filepos

import kxk from "../../../kxk.js"
let post = kxk.post
let kutil = kxk.kutil
let slash = kxk.slash


filepos = (function ()
{
    filepos["autoStart"] = true
    filepos["fileposl"] = []
    filepos["offset"] = 0
    function filepos (state)
    {
        this.state = state
    
        this["goForward"] = this["goForward"].bind(this)
        this["goBackward"] = this["goBackward"].bind(this)
        this["swapPrevious"] = this["swapPrevious"].bind(this)
        this.name = 'filepos'
        this.restoring = false
        this.fileLoaded(global.ked.session.get("editor▸file"))
        post.on('filepos.goBackward',this.goBackward)
        post.on('filepos.goForward',this.goForward)
        post.on('filepos.swapPrevious',this.swapPrevious)
        post.emit('redraw')
    }

    filepos.prototype["cursorsSet"] = function ()
    {
        var curview, file, fposl

        if (this.restoring)
        {
            return
        }
        if (file = global.ked.session.get("editor▸file"))
        {
            curview = this.state.mainCursor().concat(this.state.s.view)
            fposl = filepos.fileposl
            if (_k_.empty(fposl))
            {
                fposl.push([file,curview])
            }
            else
            {
                if (filepos.offset && fposl.length > 1 && fposl[fposl.length - 1 - filepos.offset][0] === file)
                {
                    fposl[fposl.length - 1 - filepos.offset][1] = curview
                }
                else
                {
                    if (filepos.offset && fposl[fposl.length - 1 - filepos.offset][0] !== file)
                    {
                        filepos.offset = 0
                    }
                    kutil.pullIf(fposl,function (fp)
                    {
                        return fp[0] === file
                    })
                    fposl.push([file,curview])
                }
            }
            post.emit('title.filepos',fposl,filepos.offset)
            return global.ked.session.set(`editor▸filepos▸${file}`,curview)
        }
    }

    filepos.prototype["fileLoaded"] = function (file, row, col, view)
    {
        var posview

        if ((row != null))
        {
            return post.emit('goto.line',row,col,view)
        }
        else
        {
            if (posview = global.ked.session.get(`editor▸filepos▸${file}`))
            {
                this.restoring = true
                this.state.setCursors([posview.slice(0, 2)],{adjust:false})
                this.state.setView(posview.slice(2))
                return this.restoring = false
            }
        }
    }

    filepos["addFiles"] = function (files)
    {
        var current, currentEntry, entries, entry, file, fposl, view

        if (_k_.empty(files))
        {
            return
        }
        files = files.slice(0).reverse()
        entries = []
        var list = _k_.list(files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            view = global.ked.session.get(`editor▸filepos▸${file}`)
            view = (view != null ? view : [0,0,0,0])
            entries.push([file,view])
        }
        fposl = filepos.fileposl
        current = global.ked.session.get('editor▸file')
        if (fposl.length && current && fposl.slice(-1)[0][0] === current)
        {
            currentEntry = fposl.pop()
            var list1 = _k_.list(entries)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                entry = list1[_b_]
                fposl.push(entry)
            }
            fposl.push(currentEntry)
        }
        else
        {
            var list2 = _k_.list(entries)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                entry = list2[_c_]
                fposl.push(entry)
            }
        }
        return post.emit('title.filepos',fposl,filepos.offset)
    }

    filepos.prototype["swapPrevious"] = function ()
    {
        var lf, pf

        if (filepos.fileposl.length < 2)
        {
            return
        }
        if (filepos.offset)
        {
            filepos.offset = 0
        }
        else
        {
            lf = filepos.fileposl.pop()
            pf = filepos.fileposl.pop()
            filepos.fileposl.push(lf)
            filepos.fileposl.push(pf)
        }
        return this.emitOpen()
    }

    filepos.prototype["goBackward"] = function ()
    {
        if (filepos.fileposl.length < 2)
        {
            return
        }
        if (filepos.offset >= filepos.fileposl.length - 1)
        {
            return
        }
        filepos.offset += 1
        return this.emitOpen()
    }

    filepos.prototype["goForward"] = function ()
    {
        if (filepos.fileposl.length < 2)
        {
            return
        }
        if (filepos.offset <= 0)
        {
            return
        }
        filepos.offset -= 1
        return this.emitOpen()
    }

    filepos.prototype["emitOpen"] = function ()
    {
        var fp

        fp = filepos.fileposl[filepos.fileposl.length - filepos.offset - 1]
        post.emit('title.filepos',filepos.fileposl,filepos.offset)
        return post.emit('file.open',fp[0],fp[1][1],fp[1][0],[fp[1][2],fp[1][3]])
    }

    return filepos
})()

export default filepos;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXBvcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2ZpbGVwb3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLO0lBQU07OztBQUM3QixXQUFEOztJQU9JLFNBQUMsY0FBVztJQUVaLFNBQUM7SUFDRCxTQUFDLFdBQVU7YUFFWCxTQUFJOztRQUFEOzs7OztRQUVDLEtBQUMsT0FBTztRQUNSLEtBQUMsWUFBWTtRQU9iLEtBQUMsV0FBVyxPQUFPLElBQUksUUFBUSxJQUFJO1FBRW5DLEtBQUssR0FBRyxxQkFBdUIsS0FBQztRQUNoQyxLQUFLLEdBQUcsb0JBQXVCLEtBQUM7UUFDaEMsS0FBSyxHQUFHLHVCQUF1QixLQUFDO1FBRWhDLEtBQUssS0FBSzs7O3VCQUVkOzs7O1lBRVMsS0FBQzs7OztZQUVILE9BQU8sT0FBTyxJQUFJLFFBQVEsSUFBSTs7WUFFN0IsVUFBVSxLQUFDLE1BQU0sYUFBYSxPQUFPLEtBQUMsTUFBTSxFQUFFO1lBRTlDLFFBQVEsUUFBUTswQkFFUDs7Z0JBQ0wsTUFBTSxNQUFNLEtBQUs7Ozs7b0JBR2QsUUFBUSxVQUFXLE1BQU0sU0FBUyxLQUFNLE1BQU0sTUFBTSxTQUFPLElBQUUsUUFBUSxRQUFRLE9BQU07O29CQUNsRixNQUFNLE1BQU0sU0FBTyxJQUFFLFFBQVEsUUFBUSxLQUFLOzs7O3dCQUV2QyxRQUFRLFVBQVcsTUFBTSxNQUFNLFNBQU8sSUFBRSxRQUFRLFFBQVEsT0FBTTs7d0JBQzdELFFBQVEsU0FBUzs7b0JBQ3JCLE1BQU0sT0FBTyxnQkFBTzs7K0JBQU8sR0FBRyxPQUFNOztvQkFDcEMsTUFBTSxNQUFNLEtBQUs7OztZQUV6QixLQUFLLEtBQUssZ0JBQWdCLE1BQU0sUUFBUTttQkFDeEMsT0FBTyxJQUFJLFFBQVEsc0JBQXNCLE9BQU87Ozs7dUJBRXhELHlCQUFZLE1BQUssS0FBSSxLQUFJOzs7O2FBRWxCOzttQkFDQyxLQUFLLEtBQUssWUFBWSxJQUFJLElBQUk7Ozs7Z0JBRTNCLFVBQVUsT0FBTyxJQUFJLFFBQVEsc0JBQXNCOztnQkFDbEQsS0FBQyxZQUFZO2dCQUNiLEtBQUMsTUFBTSxZQUFZLGNBQVEsUUFBTyxPQUFPO2dCQUN6QyxLQUFDLE1BQU0sUUFBUSxjQUFRO3VCQUN2QixLQUFDLFlBQVk7Ozs7O0lBR3pCLFNBQUMsdUJBQVU7Ozs7c0JBRUk7Ozs7UUFFWCxRQUFRLGVBQVU7UUFFbEI7NEJBRVk7OztZQUFSO1lBQ0EsT0FBTyxPQUFPLElBQUksUUFBUSxzQkFBc0I7WUFDaEQsUUFBQSxlQUFBLFFBQVMsRUFBRSxFQUFFLEVBQUU7WUFDZixRQUFRLE1BQU0sS0FBSzs7UUFFdkIsUUFBUSxRQUFRO1FBQ2hCLFVBQVUsT0FBTyxJQUFJLFFBQVEsSUFBSTtZQUU5QixNQUFNLFVBQVcsV0FBWSxtQkFBVSxPQUFNOztZQUM1QyxlQUFlLE1BQU07aUNBQ1I7OztnQkFBVDtnQkFDQSxNQUFNLEtBQUs7O1lBQ2YsTUFBTSxLQUFLOzs7O2lDQUVFOzs7Z0JBQVQ7Z0JBQ0EsTUFBTSxLQUFLOzs7ZUFFbkIsS0FBSyxLQUFLLGdCQUFnQixNQUFNLFFBQVE7Ozt1QkFFNUM7Ozs7WUFFUyxRQUFRLFNBQVMsU0FBUzs7OztZQUU1QixRQUFROztZQUNQLFFBQVEsU0FBUzs7OztZQUVqQixLQUFLLFFBQVEsU0FBUztZQUN0QixLQUFLLFFBQVEsU0FBUztZQUN0QixRQUFRLFNBQVMsS0FBSztZQUN0QixRQUFRLFNBQVMsS0FBSzs7ZUFFMUIsS0FBQzs7O3VCQUVMOztZQUVTLFFBQVEsU0FBUyxTQUFTOzs7O1lBQzFCLFFBQVEsVUFBVSxRQUFRLFNBQVMsU0FBTzs7OztRQUUvQyxRQUFRLFVBQVU7ZUFFbEIsS0FBQzs7O3VCQUVMOztZQUVTLFFBQVEsU0FBUyxTQUFTOzs7O1lBQzFCLFFBQVEsVUFBVTs7OztRQUV2QixRQUFRLFVBQVU7ZUFFbEIsS0FBQzs7O3VCQUVMOzs7O1FBRUksS0FBSyxRQUFRLFNBQVMsUUFBUSxTQUFTLFNBQU8sUUFBUSxTQUFPO1FBRTdELEtBQUssS0FBSyxnQkFBZ0IsUUFBUSxTQUFTLFFBQVE7ZUFDbkQsS0FBSyxLQUFLLFlBQVksR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRzs7O1dBbklyRTs7O2VBcUlNIn0=
//# sourceURL=../../../../kode/ked/edit/mode/filepos.kode
