var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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

    links.prototype["stop"] = function ()
    {
        return this.dropLink()
    }

    links.prototype["mouseHover"] = function (pos)
    {
        return this.updateLinkAtPos(pos)
    }

    links.prototype["cursorsSet"] = function ()
    {
        return this.updateLinkAtPos(this.state.mainCursor())
    }

    links.prototype["textLoaded"] = function (file)
    {
        var link, _58_49_

        if (this.isIndex(file))
        {
            this.state.setSul(this.unlinked(((_58_49_=this.state.s.sul) != null ? _58_49_ : [])).concat(this.areas(this.state.s.lines,this.parseIndexFiles())))
        }
        this.dropLink()
        link = this.linkAtPos(this.state.mainCursor())
        if (link)
        {
            return this.setLink(link)
        }
    }

    links.prototype["linkAtPos"] = function (pos)
    {
        if (_k_.empty((this.state.s.sue)) && _k_.empty((this.state.s.sul)))
        {
            return
        }
        return this.state.linkAt(pos)
    }

    links.prototype["updateLinkAtPos"] = function (pos)
    {
        var link

        link = this.linkAtPos(pos)
        if (link === this.hoverLink || ((link != null) && (this.hoverLink != null) && _k_.eql(link, this.hoverLink)))
        {
            return
        }
        return this.setLink(link)
    }

    links.prototype["dropLink"] = function ()
    {
        if ((this.hoverLink != null))
        {
            return this.setLink()
        }
    }

    links.prototype["setLink"] = function (link)
    {
        var _82_71_

        this.hoverLink = link
        this.decorated = link
        ked.editor.redraw()
        post.emit('pointer',((link ? 'pointer' : ((_82_71_=ked.editor.pointerType) != null ? _82_71_ : 'default'))))
        if (this.hintText)
        {
            post.emit('message.clear',this.hintText)
        }
        this.hintText = (link != null ? link.target : undefined)
        if (link)
        {
            return post.emit('message',{info:link.target,symbol:'➜',timeout:0})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9saW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBSzs7T0FDVixVQUFQOzs7QUFFZCxTQUFEOztJQUVJLE9BQUMsY0FBVzthQUVaLE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxPQUFPOzs7cUJBRVosc0JBQVM7O2VBQVEsTUFBTSxNQUFLLGVBQUEsT0FBTyxTQUFPOzs7cUJBRTFDLHlCQUFZLE1BQUs7Ozs7UUFFYixJQUFJOzRCQUNTO2FBQUw7O1lBQUo7Z0JBQ08sS0FBSzs7dUJBQVY7O1lBQ0YsS0FBSyxJQUFJOztlQUNiLEtBQUs7OztxQkFFVCxvQkFBTyxPQUFNOzs7O1FBRVQ7UUFDQSxPQUFROzRCQUVNO2FBQUw7O1lBQUw7WUFFQSxPQUFPLEtBQUssSUFBSTswQkFFUCxLQUFLOztnQkFDVixPQUFPOztxQkFDSCxLQUFLLE9BQU07O2dCQUNmLE9BQU8sTUFBTSxLQUFLO29CQUN3Qzs7b0JBQTFELE1BQU0sTUFBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sSUFBSSxLQUFLLEtBQUssT0FBTyxFQUFFOzs7cUJBQzdDOztnQkFDSixVQUFVLE1BQU0sS0FBSyxLQUFLLFNBQVM7cUNBQ3hCO3FCQUFMOztvQkFBRjtvQkFDQSxPQUFPLFFBQVEsSUFBRTtvQkFDakIsT0FBTyxPQUFPLEtBQUssUUFBTSxJQUFJLEtBQUssVUFBVTtvQkFDNUMsS0FBTyxLQUFDLFdBQVcsS0FBSyxFQUFFO29CQUMxQixLQUFPLEtBQUMsV0FBVyxLQUFLO29CQUN4QixNQUFNLE1BQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxLQUFHLEdBQUcsS0FBSyxRQUFRLEVBQUU7Ozs7ZUFDckU7OztxQkFFSix1QkFBVTs7ZUFBUyxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTSxJQUFJOzs7O3FCQUV6RDs7ZUFBUyxLQUFDOzs7cUJBRVYseUJBQVk7O2VBQU8sS0FBQyxnQkFBZ0I7OztxQkFFcEM7O2VBQWUsS0FBQyxnQkFBZ0IsS0FBQyxNQUFNOzs7cUJBRXZDLHlCQUFZOzs7O1lBRUwsS0FBQyxRQUFROztZQUNSLEtBQUMsTUFBTSxPQUFPLEtBQUMsbUJBQVMsS0FBQyxNQUFNLEVBQUUsOEJBQVUsT0FBTyxLQUFDLE1BQU0sS0FBQyxNQUFNLEVBQUUsTUFBTSxLQUFDOztRQUU3RSxLQUFDO1FBQ0QsT0FBTyxLQUFDLFVBQVUsS0FBQyxNQUFNO1lBQ1I7O21CQUFqQixLQUFDLFFBQVE7Ozs7cUJBRWIsd0JBQVc7O3VCQUVJLEtBQUMsTUFBTSxFQUFFLG9CQUFlLEtBQUMsTUFBTSxFQUFFOzs7O2VBQzVDLEtBQUMsTUFBTSxPQUFPOzs7cUJBRWxCLDhCQUFpQjs7OztRQUViLE9BQU8sS0FBQyxVQUFVO1lBQ2IsU0FBUSxLQUFDLGVBQWMsa0JBQVUsS0FBQyw4QkFBZSxNQUFTLEtBQUM7Ozs7ZUFDaEUsS0FBQyxRQUFROzs7cUJBRWI7O2FBQTJCLEtBQUM7O21CQUFmLEtBQUM7Ozs7cUJBRWQsc0JBQVM7Ozs7UUFFTCxLQUFDLFlBQVk7UUFDYixLQUFDLFlBQVk7UUFDYixJQUFJLE9BQU87UUFDWCxLQUFLLEtBQUssWUFBVyxPQUFPLHNCQUFZLElBQUksT0FBTyxpQ0FBYztZQUMxQixLQUFDOztZQUF4QyxLQUFLLEtBQUssZ0JBQWdCLEtBQUM7O1FBQzNCLEtBQUMsWUFBVyxlQUFBLEtBQU07WUFDMkM7O21CQUE3RCxLQUFLLEtBQUssV0FBVSxLQUFLLEtBQUssT0FBTyxPQUFPLElBQUksUUFBUTs7OztxQkFFNUQ7Ozs7UUFFSTs0QkFDWSxLQUFDLE1BQU0sRUFBRTs7O1lBQWpCO1lBQ0EsT0FBTyxLQUFLLElBQUk7MkJBQ0UsS0FBSyxZQUFXLEtBQUssT0FBTTs7Z0JBQTdDOztZQUNBLE9BQU8sS0FBSztZQUNaLE1BQU0sUUFBUSxPQUFPOztlQUN6Qjs7O1dBMUZQOzs7ZUE0Rk0ifQ==
