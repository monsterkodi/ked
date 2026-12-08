var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var links

import kxk from "../../../kxk.js"
let nfs = kxk.nfs
let kseg = kxk.kseg
let post = kxk.post
let slash = kxk.slash

import sue from "../../edit/tool/sue.js"


links = (function ()
{
    links["autoStart"] = true
    function links (state)
    {
        this.state = state
    
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this.name = 'links'
    }

    links.prototype["start"] = function ()
    {
        return post.on('file.loaded',this.onFileLoaded)
    }

    links.prototype["stop"] = function ()
    {
        return post.removeListener('file.loaded',this.onFileLoaded)
    }

    links.prototype["isIndex"] = function (file)
    {
        return slash.file((file != null ? file : '')) === 'index.noon'
    }

    links.prototype["files"] = async function (dir)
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

    links.prototype["graphemeAt"] = function (line, idx)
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

    links.prototype["areas"] = function (lines, files)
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

    links.prototype["unlinked"] = function (areas)
    {
        return areas.filter(function (a)
        {
            return a.value[0] !== sue.LINK
        })
    }

    links.prototype["onFileLoaded"] = async function (file)
    {
        var files, state, _69_43_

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
        state.setSul(this.unlinked(((_69_43_=state.s.sul) != null ? _69_43_ : [])).concat(this.areas(state.s.lines,files)))
        return post.emit('sue.links')
    }

    return links
})()

export default links;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9saW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUk7SUFBSztJQUFLOztPQUNkLFVBQVA7OztBQUVkLFNBQUQ7O0lBRUksT0FBQyxjQUFXO2FBRVosT0FBSTs7UUFBRDs7O1FBRUMsS0FBQyxPQUFPOzs7cUJBRVo7O2VBQVUsS0FBSyxHQUFHLGNBQWMsS0FBQzs7O3FCQUNqQzs7ZUFBVSxLQUFLLGVBQWUsY0FBYyxLQUFDOzs7cUJBRTdDLHNCQUFTOztlQUFRLE1BQU0sTUFBSyxlQUFBLE9BQU8sU0FBTzs7O3FCQUUxQywwQkFBTzs7OztRQUVILGNBQVMsSUFBSSxLQUFLLEtBQUksVUFBVTtRQUNoQztvQkFDWSxnQkFBQTs7O1lBQVI7Z0JBQ1ksS0FBSyxTQUFRLFVBQVUsS0FBQyxRQUFRLEtBQUs7O2dCQUFqRDs7WUFDQSxPQUFPLE1BQU0sS0FBSyxLQUFLO2lCQUNoQixNQUFNLFNBQVMsTUFBTSxJQUFJLEtBQUssVUFBUzs7Z0JBQzFDLE1BQU0sUUFBUSxNQUFNLEtBQUssS0FBSzs7O2VBQ3RDOzs7cUJBRUoseUJBQVksTUFBSzs7OztRQUViLElBQUk7NEJBQ1M7YUFBTDs7WUFBSjtnQkFDTyxLQUFLOzt1QkFBVjs7WUFDRixLQUFLLElBQUk7O2VBQ2IsS0FBSzs7O3FCQUVULG9CQUFPLE9BQU07Ozs7UUFFVDtRQUNBLE9BQVE7NEJBRU07YUFBTDs7WUFBTDtZQUVBLE9BQU8sS0FBSyxJQUFJOzBCQUVQLEtBQUs7O2dCQUNWLE9BQU87O3FCQUNILEtBQUssT0FBTTs7Z0JBQ2YsT0FBTyxNQUFNLEtBQUs7b0JBQ3dDOztvQkFBMUQsTUFBTSxNQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssS0FBSyxPQUFPLEVBQUU7OztxQkFDN0M7O2dCQUNKLFVBQVUsTUFBTSxLQUFLLEtBQUssU0FBUztxQ0FDeEI7cUJBQUw7O29CQUFGO29CQUNBLE9BQU8sUUFBUSxJQUFFO29CQUNqQixPQUFPLE9BQU8sS0FBSyxRQUFNLElBQUksS0FBSyxVQUFVO29CQUM1QyxLQUFPLEtBQUMsV0FBVyxLQUFLLEVBQUU7b0JBQzFCLEtBQU8sS0FBQyxXQUFXLEtBQUs7b0JBQ3hCLE1BQU0sTUFBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLE9BQU8sSUFBSSxLQUFLLEtBQUcsR0FBRyxLQUFLLFFBQVEsRUFBRTs7OztlQUNyRTs7O3FCQUVKLHVCQUFVOztlQUFTLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsTUFBTSxPQUFNLElBQUk7Ozs7cUJBRXpELGlDQUFjOzs7O2FBRUQsS0FBQyxRQUFROzs7O1FBQ2xCLGNBQVMsS0FBQyxNQUFNLE1BQU0sSUFBSTtZQUNyQixJQUFJLGdCQUFlOzs7O1FBQ3hCLFFBQVEsSUFBSSxPQUFPO1FBQ25CLE1BQU0sT0FBTyxLQUFDLG1CQUFTLE1BQU0sRUFBRSw4QkFBVSxPQUFPLEtBQUMsTUFBTSxNQUFNLEVBQUUsTUFBTTtlQUNyRSxLQUFLLEtBQUs7OztXQWpFakI7OztlQW1FTSJ9
