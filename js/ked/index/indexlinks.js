var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var indexlinks

import kxk from "../../kxk.js"
let slash = kxk.slash
let nfs = kxk.nfs
let kseg = kxk.kseg
let post = kxk.post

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

    indexlinks["onFileLoaded"] = async function (file)
    {
        var files, state, _59_43_

        if (!this.isIndex(file))
        {
            return
        }
        files = await this.files(slash.dir(file))
        if (ked.currentFile !== file)
        {
            return
        }
        state = ked.editor.state
        return state.setSul(this.unlinked(((_59_43_=state.s.sul) != null ? _59_43_ : [])).concat(this.areas(state.s.lines,files)))
    }

    return indexlinks
})()

post.on('file.loaded',function (file)
{
    return indexlinks.onFileLoaded(file)
})
export default indexlinks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhsaW5rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhsaW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQVUsVUFBQTtJQUFTO0lBQU07SUFBSTtJQUFLOztPQUNmLFVBQVA7OztBQUVYLGNBQUQ7Ozs7O0lBRUksWUFBQyxzQkFBUzs7ZUFBUSxNQUFNLE1BQUssZUFBQSxPQUFPLFNBQU87OztJQUUzQyxZQUFDLDBCQUFPOzs7O1FBRUosY0FBUyxJQUFJLEtBQUssS0FBSSxVQUFVO1FBQ2hDO29CQUNZLGdCQUFBOzs7WUFBUjtnQkFDWSxLQUFLLFNBQVEsVUFBVSxLQUFDLFFBQVEsS0FBSzs7Z0JBQWpEOztZQUNBLE9BQU8sTUFBTSxLQUFLLEtBQUs7aUJBQ2hCLE1BQU0sU0FBUyxNQUFNLElBQUksS0FBSyxVQUFTOztnQkFDMUMsTUFBTSxRQUFRLE1BQU0sS0FBSyxLQUFLOzs7ZUFDdEM7OztJQUVKLFlBQUMseUJBQVksTUFBSzs7OztRQUVkLElBQUk7NEJBQ1M7YUFBTDs7WUFBSjtnQkFDTyxLQUFLOzt1QkFBVjs7WUFDRixLQUFLLElBQUk7O2VBQ2IsS0FBSzs7O0lBRVQsWUFBQyxvQkFBTyxPQUFNOzs7O1FBRVY7UUFDQSxPQUFROzRCQUVNO2FBQUw7O1lBQUw7WUFFQSxPQUFPLEtBQUssSUFBSTswQkFFUCxLQUFLOztnQkFDVixPQUFPOztxQkFDSCxLQUFLLE9BQU07O2dCQUNmLE9BQU8sTUFBTSxLQUFLO29CQUN3Qzs7b0JBQTFELE1BQU0sTUFBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sSUFBSSxLQUFLLEtBQUssT0FBTyxFQUFFOzs7cUJBQzdDOztnQkFDSixVQUFVLE1BQU0sS0FBSyxLQUFLLFNBQVM7cUNBQ3hCO3FCQUFMOztvQkFBRjtvQkFDQSxPQUFPLFFBQVEsSUFBRTtvQkFDakIsT0FBTyxPQUFPLEtBQUssUUFBTSxJQUFJLEtBQUssVUFBVTtvQkFDNUMsS0FBTyxLQUFDLFdBQVcsS0FBSyxFQUFFO29CQUMxQixLQUFPLEtBQUMsV0FBVyxLQUFLO29CQUN4QixNQUFNLE1BQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxLQUFHLEdBQUcsS0FBSyxRQUFRLEVBQUU7Ozs7ZUFDckU7OztJQUVKLFlBQUMsdUJBQVU7O2VBQVMsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRSxNQUFNLE9BQU0sSUFBSTs7OztJQUUxRCxZQUFDLGlDQUFjOzs7O2FBRUYsS0FBQyxRQUFROzs7O1FBQ2xCLGNBQVMsS0FBQyxNQUFNLE1BQU0sSUFBSTtZQUNyQixJQUFJLGdCQUFlOzs7O1FBQ3hCLFFBQVEsSUFBSSxPQUFPO2VBQ25CLE1BQU0sT0FBTyxLQUFDLG1CQUFTLE1BQU0sRUFBRSw4QkFBVSxPQUFPLEtBQUMsTUFBTSxNQUFNLEVBQUUsTUFBTTs7O1dBdkQ1RTs7O0FBeURELEtBQUssR0FBRyx3QkFBZTs7V0FBUyxXQUFXLGFBQWE7O2VBRWpEIn0=
