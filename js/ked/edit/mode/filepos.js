var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
        this.fileLoaded(ked.currentFile)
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
        if (file = ked.currentFile)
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
            return ked.session.set(`editor▸filepos▸${file}`,curview)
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
            if (posview = ked.session.get(`editor▸filepos▸${file}`))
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
            view = ked.session.get(`editor▸filepos▸${file}`)
            view = (view != null ? view : [0,0,0,0])
            entries.push([file,view])
        }
        fposl = filepos.fileposl
        current = ked.currentFile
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZXBvcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9tb2RlL2ZpbGVwb3Mua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLO0lBQU07OztBQUM3QixXQUFEOztJQU9JLFNBQUMsY0FBVztJQUVaLFNBQUM7SUFDRCxTQUFDLFdBQVU7YUFFWCxTQUFJOztRQUFEOzs7OztRQUVDLEtBQUMsT0FBTztRQUNSLEtBQUMsWUFBWTtRQU9iLEtBQUMsV0FBVyxJQUFJO1FBRWhCLEtBQUssR0FBRyxxQkFBdUIsS0FBQztRQUNoQyxLQUFLLEdBQUcsb0JBQXVCLEtBQUM7UUFDaEMsS0FBSyxHQUFHLHVCQUF1QixLQUFDO1FBRWhDLEtBQUssS0FBSzs7O3VCQUVkOzs7O1lBRVMsS0FBQzs7OztZQUVILE9BQU8sSUFBSTs7WUFFVixVQUFVLEtBQUMsTUFBTSxhQUFhLE9BQU8sS0FBQyxNQUFNLEVBQUU7WUFFOUMsUUFBUSxRQUFROzBCQUVQOztnQkFDTCxNQUFNLE1BQU0sS0FBSzs7OztvQkFHZCxRQUFRLFVBQVcsTUFBTSxTQUFTLEtBQU0sTUFBTSxNQUFNLFNBQU8sSUFBRSxRQUFRLFFBQVEsT0FBTTs7b0JBQ2xGLE1BQU0sTUFBTSxTQUFPLElBQUUsUUFBUSxRQUFRLEtBQUs7Ozs7d0JBRXZDLFFBQVEsVUFBVyxNQUFNLE1BQU0sU0FBTyxJQUFFLFFBQVEsUUFBUSxPQUFNOzt3QkFDN0QsUUFBUSxTQUFTOztvQkFDckIsTUFBTSxPQUFPLGdCQUFPOzsrQkFBTyxHQUFHLE9BQU07O29CQUNwQyxNQUFNLE1BQU0sS0FBSzs7O1lBRXpCLEtBQUssS0FBSyxnQkFBZ0IsTUFBTSxRQUFRO21CQUN4QyxJQUFJLFFBQVEsc0JBQXNCLE9BQU87Ozs7dUJBRWpELHlCQUFZLE1BQUssS0FBSSxLQUFJOzs7O2FBRWxCOzttQkFDQyxLQUFLLEtBQUssWUFBWSxJQUFJLElBQUk7Ozs7Z0JBRTNCLFVBQVUsSUFBSSxRQUFRLHNCQUFzQjs7Z0JBQzNDLEtBQUMsWUFBWTtnQkFDYixLQUFDLE1BQU0sWUFBWSxjQUFRLFFBQU8sT0FBTztnQkFDekMsS0FBQyxNQUFNLFFBQVEsY0FBUTt1QkFDdkIsS0FBQyxZQUFZOzs7OztJQUd6QixTQUFDLHVCQUFVOzs7O3NCQUVJOzs7O1FBRVgsUUFBUSxlQUFVO1FBRWxCOzRCQUVZOzs7WUFBUjtZQUNBLE9BQU8sSUFBSSxRQUFRLHNCQUFzQjtZQUN6QyxRQUFBLGVBQUEsUUFBUyxFQUFFLEVBQUUsRUFBRTtZQUNmLFFBQVEsTUFBTSxLQUFLOztRQUV2QixRQUFRLFFBQVE7UUFDaEIsVUFBVSxJQUFJO1lBRVgsTUFBTSxVQUFXLFdBQVksbUJBQVUsT0FBTTs7WUFDNUMsZUFBZSxNQUFNO2lDQUNSOzs7Z0JBQVQ7Z0JBQ0EsTUFBTSxLQUFLOztZQUNmLE1BQU0sS0FBSzs7OztpQ0FFRTs7O2dCQUFUO2dCQUNBLE1BQU0sS0FBSzs7O2VBRW5CLEtBQUssS0FBSyxnQkFBZ0IsTUFBTSxRQUFROzs7dUJBRTVDOzs7O1lBRVMsUUFBUSxTQUFTLFNBQVM7Ozs7WUFFNUIsUUFBUTs7WUFDUCxRQUFRLFNBQVM7Ozs7WUFFakIsS0FBSyxRQUFRLFNBQVM7WUFDdEIsS0FBSyxRQUFRLFNBQVM7WUFDdEIsUUFBUSxTQUFTLEtBQUs7WUFDdEIsUUFBUSxTQUFTLEtBQUs7O2VBRTFCLEtBQUM7Ozt1QkFFTDs7WUFFUyxRQUFRLFNBQVMsU0FBUzs7OztZQUMxQixRQUFRLFVBQVUsUUFBUSxTQUFTLFNBQU87Ozs7UUFFL0MsUUFBUSxVQUFVO2VBRWxCLEtBQUM7Ozt1QkFFTDs7WUFFUyxRQUFRLFNBQVMsU0FBUzs7OztZQUMxQixRQUFRLFVBQVU7Ozs7UUFFdkIsUUFBUSxVQUFVO2VBRWxCLEtBQUM7Ozt1QkFFTDs7OztRQUVJLEtBQUssUUFBUSxTQUFTLFFBQVEsU0FBUyxTQUFPLFFBQVEsU0FBTztRQUU3RCxLQUFLLEtBQUssZ0JBQWdCLFFBQVEsU0FBUyxRQUFRO2VBQ25ELEtBQUssS0FBSyxZQUFZLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUc7OztXQW5JckU7OztlQXFJTSJ9
//# sourceURL=../../../../kode/ked/edit/mode/filepos.kode
