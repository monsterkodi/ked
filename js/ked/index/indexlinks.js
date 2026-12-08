var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var indexlinks

import kxk from "../../kxk.js"
let slash = kxk.slash
let nfs = kxk.nfs
let kseg = kxk.kseg

import sue from "../edit/tool/sue.js"


indexlinks = (function ()
{
    function indexlinks ()
    {}

    indexlinks["isIndex"] = function (file)
    {
        return slash.file((file != null ? file : '')) === 'index.noon'
    }

    indexlinks["files"] = async function (dir)
    {
        var files, item, items, name

        items = await nfs.list(dir,{recursive:false})
        files = {}
        var list = (items != null ? items : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            if (item.type !== 'file' || this.isIndex(item.path))
            {
                continue
            }
            name = slash.name(item.path)
            if (!files[name] || slash.ext(item.path) === 'kode')
            {
                files[name] = slash.file(item.path)
            }
        }
        return files
    }

    indexlinks["graphemeAt"] = function (line, idx)
    {
        var i, n, seg

        n = 0
        var list = _k_.list(line)
        for (i = 0; i < list.length; i++)
        {
            seg = list[i]
            if (n >= idx)
            {
                return i
            }
            n += seg.length
        }
        return line.length
    }

    indexlinks["areas"] = function (lines, files)
    {
        var areas, end, entries, file, i, line, m, next, text, x1, x2, y

        areas = []
        file = null
        var list = _k_.list(lines)
        for (y = 0; y < list.length; y++)
        {
            line = list[y]
            text = kseg.str(line)
            if (_k_.empty(text.trim()))
            {
                file = null
            }
            else if (text[0] !== ' ')
            {
                file = files[text.trim()]
                if (file)
                {
                    areas.push({x:0,y:y,value:[sue.LINK,line.length,1,file]})
                }
            }
            else if (file)
            {
                entries = Array.from(text.matchAll(/(?<=^|\s)\d+(?=\s|$)/g))
                var list1 = _k_.list(entries)
                for (i = 0; i < list1.length; i++)
                {
                    m = list1[i]
                    next = entries[i + 1]
                    end = (next ? next.index - 1 : text.trimEnd().length)
                    x1 = this.graphemeAt(line,m.index)
                    x2 = this.graphemeAt(line,end)
                    areas.push({x:x1,y:y,value:[sue.LINK,x2 - x1,1,`${file}:${m[0]}`]})
                }
            }
        }
        return areas
    }

    indexlinks["unlinked"] = function (areas)
    {
        return areas.filter(function (a)
        {
            return a.value[0] !== sue.LINK
        })
    }

    return indexlinks
})()

export default indexlinks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhsaW5rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhsaW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQVUsVUFBQTtJQUFTO0lBQU07SUFBSTs7T0FDVixVQUFQOzs7QUFFWCxjQUFEOzs7OztJQUVJLFlBQUMsc0JBQVM7O2VBQVEsTUFBTSxNQUFLLGVBQUEsT0FBTyxTQUFPOzs7SUFFM0MsWUFBQywwQkFBTzs7OztRQUVKLGNBQVMsSUFBSSxLQUFLLEtBQUksVUFBVTtRQUNoQztvQkFDWSxnQkFBQTs7O1lBQVI7Z0JBQ1ksS0FBSyxTQUFRLFVBQVUsS0FBQyxRQUFRLEtBQUs7O2dCQUFqRDs7WUFDQSxPQUFPLE1BQU0sS0FBSyxLQUFLO2lCQUNoQixNQUFNLFNBQVMsTUFBTSxJQUFJLEtBQUssVUFBUzs7Z0JBQzFDLE1BQU0sUUFBUSxNQUFNLEtBQUssS0FBSzs7O2VBQ3RDOzs7SUFFSixZQUFDLHlCQUFZLE1BQUs7Ozs7UUFFZCxJQUFJOzRCQUNTO2FBQUw7O1lBQUo7Z0JBQ08sS0FBSzs7dUJBQVY7O1lBQ0YsS0FBSyxJQUFJOztlQUNiLEtBQUs7OztJQUVULFlBQUMsb0JBQU8sT0FBTTs7OztRQUVWO1FBQ0EsT0FBUTs0QkFFTTthQUFMOztZQUFMO1lBRUEsT0FBTyxLQUFLLElBQUk7MEJBRVAsS0FBSzs7Z0JBQ1YsT0FBTzs7cUJBQ0gsS0FBSyxPQUFNOztnQkFDZixPQUFPLE1BQU0sS0FBSztvQkFDd0M7O29CQUExRCxNQUFNLE1BQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxLQUFLLE9BQU8sRUFBRTs7O3FCQUM3Qzs7Z0JBQ0osVUFBVSxNQUFNLEtBQUssS0FBSyxTQUFTO3FDQUN4QjtxQkFBTDs7b0JBQUY7b0JBQ0EsT0FBTyxRQUFRLElBQUU7b0JBQ2pCLE9BQU8sT0FBTyxLQUFLLFFBQU0sSUFBSSxLQUFLLFVBQVU7b0JBQzVDLEtBQU8sS0FBQyxXQUFXLEtBQUssRUFBRTtvQkFDMUIsS0FBTyxLQUFDLFdBQVcsS0FBSztvQkFDeEIsTUFBTSxNQUFLLEVBQUUsR0FBRyxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssS0FBRyxHQUFHLEtBQUssUUFBUSxFQUFFOzs7O2VBQ3JFOzs7SUFFSixZQUFDLHVCQUFVOztlQUFTLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsTUFBTSxPQUFNLElBQUk7Ozs7V0EvQzdEOzs7ZUFpRE0ifQ==
