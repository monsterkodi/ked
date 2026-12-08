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
        post.on('file.loaded',this.onFileLoaded)
    }

    links.prototype["start"] = function ()
    {}

    links.prototype["stop"] = function ()
    {}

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
        var files, state, _71_43_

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
        state.setSul(this.unlinked(((_71_43_=state.s.sul) != null ? _71_43_ : [])).concat(this.areas(state.s.lines,files)))
        return post.emit('sue.links')
    }

    return links
})()

export default links;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9saW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUk7SUFBSztJQUFLOztPQUNkLFVBQVA7OztBQUVkLFNBQUQ7O0lBRUksT0FBQyxjQUFXO2FBRVosT0FBSTs7UUFBRDs7O1FBRUMsS0FBQyxPQUFPO1FBRVIsS0FBSyxHQUFHLGNBQWMsS0FBQzs7O3FCQUUzQjs7O3FCQUNBOzs7cUJBRUEsc0JBQVM7O2VBQVEsTUFBTSxNQUFLLGVBQUEsT0FBTyxTQUFPOzs7cUJBRTFDLDBCQUFPOzs7O1FBRUgsY0FBUyxJQUFJLEtBQUssS0FBSSxVQUFVO1FBQ2hDO29CQUNZLGdCQUFBOzs7WUFBUjtnQkFDWSxLQUFLLFNBQVEsVUFBVSxLQUFDLFFBQVEsS0FBSzs7Z0JBQWpEOztZQUNBLE9BQU8sTUFBTSxLQUFLLEtBQUs7aUJBQ2hCLE1BQU0sU0FBUyxNQUFNLElBQUksS0FBSyxVQUFTOztnQkFDMUMsTUFBTSxRQUFRLE1BQU0sS0FBSyxLQUFLOzs7ZUFDdEM7OztxQkFFSix5QkFBWSxNQUFLOzs7O1FBRWIsSUFBSTs0QkFDUzthQUFMOztZQUFKO2dCQUNPLEtBQUs7O3VCQUFWOztZQUNGLEtBQUssSUFBSTs7ZUFDYixLQUFLOzs7cUJBRVQsb0JBQU8sT0FBTTs7OztRQUVUO1FBQ0EsT0FBUTs0QkFFTTthQUFMOztZQUFMO1lBRUEsT0FBTyxLQUFLLElBQUk7MEJBRVAsS0FBSzs7Z0JBQ1YsT0FBTzs7cUJBQ0gsS0FBSyxPQUFNOztnQkFDZixPQUFPLE1BQU0sS0FBSztvQkFDd0M7O29CQUExRCxNQUFNLE1BQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxLQUFLLE9BQU8sRUFBRTs7O3FCQUM3Qzs7Z0JBQ0osVUFBVSxNQUFNLEtBQUssS0FBSyxTQUFTO3FDQUN4QjtxQkFBTDs7b0JBQUY7b0JBQ0EsT0FBTyxRQUFRLElBQUU7b0JBQ2pCLE9BQU8sT0FBTyxLQUFLLFFBQU0sSUFBSSxLQUFLLFVBQVU7b0JBQzVDLEtBQU8sS0FBQyxXQUFXLEtBQUssRUFBRTtvQkFDMUIsS0FBTyxLQUFDLFdBQVcsS0FBSztvQkFDeEIsTUFBTSxNQUFLLEVBQUUsR0FBRyxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssS0FBRyxHQUFHLEtBQUssUUFBUSxFQUFFOzs7O2VBQ3JFOzs7cUJBRUosdUJBQVU7O2VBQVMsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRSxNQUFNLE9BQU0sSUFBSTs7OztxQkFFekQsaUNBQWM7Ozs7YUFFRCxLQUFDLFFBQVE7Ozs7UUFDbEIsY0FBUyxLQUFDLE1BQU0sTUFBTSxJQUFJO1lBQ3JCLElBQUksZ0JBQWU7Ozs7UUFDeEIsUUFBUSxJQUFJLE9BQU87UUFDbkIsTUFBTSxPQUFPLEtBQUMsbUJBQVMsTUFBTSxFQUFFLDhCQUFVLE9BQU8sS0FBQyxNQUFNLE1BQU0sRUFBRSxNQUFNO2VBQ3JFLEtBQUssS0FBSzs7O1dBbkVqQjs7O2VBcUVNIn0=
