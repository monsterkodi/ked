var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var links

import kxk from "../../../kxk.js"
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
    
        this.name = 'links'
    }

    links.prototype["isIndex"] = function (file)
    {
        return slash.file((file != null ? file : '')) === 'index.noon'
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

    links.prototype["mouseHover"] = function (pos)
    {
        return ked.editor.updateLinkAtPos(pos)
    }

    links.prototype["cursorsSet"] = function ()
    {
        return ked.editor.updateLinkAtPos(this.state.mainCursor())
    }

    links.prototype["textLoaded"] = function (file)
    {
        var link, _56_49_

        if (this.isIndex(file))
        {
            this.state.setSul(this.unlinked(((_56_49_=this.state.s.sul) != null ? _56_49_ : [])).concat(this.areas(this.state.s.lines,this.parseIndexFiles())))
        }
        ked.editor.dropLink()
        link = ked.editor.linkAtPos(this.state.mainCursor())
        if (link)
        {
            return ked.editor.setLink(link)
        }
    }

    links.prototype["parseIndexFiles"] = function ()
    {
        var files, line, name, text

        files = {}
        var list = _k_.list(this.state.s.lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            text = kseg.str(line)
            if (_k_.empty((text.trim())) || text[0] === ' ')
            {
                continue
            }
            name = text.trim()
            files[name] = name + '.kode'
        }
        return files
    }

    return links
})()

export default links;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9saW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBSzs7T0FDVixVQUFQOzs7QUFFZCxTQUFEOztJQUVJLE9BQUMsY0FBVzthQUVaLE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxPQUFPOzs7cUJBRVosc0JBQVM7O2VBQVEsTUFBTSxNQUFLLGVBQUEsT0FBTyxTQUFPOzs7cUJBRTFDLHlCQUFZLE1BQUs7Ozs7UUFFYixJQUFJOzRCQUNTO2FBQUw7O1lBQUo7Z0JBQ08sS0FBSzs7dUJBQVY7O1lBQ0YsS0FBSyxJQUFJOztlQUNiLEtBQUs7OztxQkFFVCxvQkFBTyxPQUFNOzs7O1FBRVQ7UUFDQSxPQUFROzRCQUVNO2FBQUw7O1lBQUw7WUFFQSxPQUFPLEtBQUssSUFBSTswQkFFUCxLQUFLOztnQkFDVixPQUFPOztxQkFDSCxLQUFLLE9BQU07O2dCQUNmLE9BQU8sTUFBTSxLQUFLO29CQUN3Qzs7b0JBQTFELE1BQU0sTUFBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sSUFBSSxLQUFLLEtBQUssT0FBTyxFQUFFOzs7cUJBQzdDOztnQkFDSixVQUFVLE1BQU0sS0FBSyxLQUFLLFNBQVM7cUNBQ3hCO3FCQUFMOztvQkFBRjtvQkFDQSxPQUFPLFFBQVEsSUFBRTtvQkFDakIsT0FBTyxPQUFPLEtBQUssUUFBTSxJQUFJLEtBQUssVUFBVTtvQkFDNUMsS0FBTyxLQUFDLFdBQVcsS0FBSyxFQUFFO29CQUMxQixLQUFPLEtBQUMsV0FBVyxLQUFLO29CQUN4QixNQUFNLE1BQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxLQUFHLEdBQUcsS0FBSyxRQUFRLEVBQUU7Ozs7ZUFDckU7OztxQkFFSix1QkFBVTs7ZUFBUyxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTSxJQUFJOzs7O3FCQUV6RCx5QkFBWTs7ZUFBTyxJQUFJLE9BQU8sZ0JBQWdCOzs7cUJBRTlDOztlQUFlLElBQUksT0FBTyxnQkFBZ0IsS0FBQyxNQUFNOzs7cUJBRWpELHlCQUFZOzs7O1lBRUwsS0FBQyxRQUFROztZQUNSLEtBQUMsTUFBTSxPQUFPLEtBQUMsbUJBQVMsS0FBQyxNQUFNLEVBQUUsOEJBQVUsT0FBTyxLQUFDLE1BQU0sS0FBQyxNQUFNLEVBQUUsTUFBTSxLQUFDOztRQUU3RSxJQUFJLE9BQU87UUFDWCxPQUFPLElBQUksT0FBTyxVQUFVLEtBQUMsTUFBTTtZQUNSOzttQkFBM0IsSUFBSSxPQUFPLFFBQVE7Ozs7cUJBRXZCOzs7O1FBRUk7NEJBQ1ksS0FBQyxNQUFNLEVBQUU7OztZQUFqQjtZQUNBLE9BQU8sS0FBSyxJQUFJOzJCQUNFLEtBQUssWUFBVyxLQUFLLE9BQU07O2dCQUE3Qzs7WUFDQSxPQUFPLEtBQUs7WUFDWixNQUFNLFFBQVEsT0FBTzs7ZUFDekI7OztXQWpFUDs7O2VBbUVNIn0=
