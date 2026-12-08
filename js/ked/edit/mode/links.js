var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var links

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let slash = kxk.slash

import sue from "../../edit/tool/sue.js"

import theme from "../../theme/theme.js"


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

    links.prototype["postDraw"] = function ()
    {
        var found, link

        link = this.decorated
        if (!(link != null))
        {
            return
        }
        found = this.state.linkAt([link.x,link.y])
        if (!(found != null) || !(_k_.eql(found, link)))
        {
            return
        }
        return (ked.editor.susan != null ? ked.editor.susan.drawArea({x:link.x,y:link.y,value:[sue.STYLE,link.w,link.h,theme.link.ul,'~']}) : undefined)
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
        var link, _67_49_

        if (this.isIndex(file))
        {
            this.state.setSul(this.unlinked(((_67_49_=this.state.s.sul) != null ? _67_49_ : [])).concat(this.areas(this.state.s.lines,this.parseIndexFiles())))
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
        var _91_71_

        this.hoverLink = link
        this.decorated = link
        ked.editor.redraw()
        post.emit('pointer',((link ? 'pointer' : ((_91_71_=ked.editor.pointerType) != null ? _91_71_ : 'default'))))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9saW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBSzs7T0FDVixVQUFQOztPQUNPLFlBQVo7OztBQUVULFNBQUQ7O0lBRUksT0FBQyxjQUFXO2FBRVosT0FBSTs7UUFBRDs7UUFFQyxLQUFDLE9BQU87OztxQkFFWixzQkFBUzs7ZUFBUSxNQUFNLE1BQUssZUFBQSxPQUFPLFNBQU87OztxQkFFMUMseUJBQVksTUFBSzs7OztRQUViLElBQUk7NEJBQ1M7YUFBTDs7WUFBSjtnQkFDTyxLQUFLOzt1QkFBVjs7WUFDRixLQUFLLElBQUk7O2VBQ2IsS0FBSzs7O3FCQUVULG9CQUFPLE9BQU07Ozs7UUFFVDtRQUNBLE9BQVE7NEJBRU07YUFBTDs7WUFBTDtZQUVBLE9BQU8sS0FBSyxJQUFJOzBCQUVQLEtBQUs7O2dCQUNWLE9BQU87O3FCQUNILEtBQUssT0FBTTs7Z0JBQ2YsT0FBTyxNQUFNLEtBQUs7b0JBQ3dDOztvQkFBMUQsTUFBTSxNQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssS0FBSyxPQUFPLEVBQUU7OztxQkFDN0M7O2dCQUNKLFVBQVUsTUFBTSxLQUFLLEtBQUssU0FBUztxQ0FDeEI7cUJBQUw7O29CQUFGO29CQUNBLE9BQU8sUUFBUSxJQUFFO29CQUNqQixPQUFPLE9BQU8sS0FBSyxRQUFNLElBQUksS0FBSyxVQUFVO29CQUM1QyxLQUFPLEtBQUMsV0FBVyxLQUFLLEVBQUU7b0JBQzFCLEtBQU8sS0FBQyxXQUFXLEtBQUs7b0JBQ3hCLE1BQU0sTUFBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLE9BQU8sSUFBSSxLQUFLLEtBQUcsR0FBRyxLQUFLLFFBQVEsRUFBRTs7OztlQUNyRTs7O3FCQUVKLHVCQUFVOztlQUFTLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsTUFBTSxPQUFNLElBQUk7Ozs7cUJBRXpEOztlQUFTLEtBQUM7OztxQkFFVjs7OztRQUVJLE9BQU8sS0FBQztjQUNDOzs7O1FBQ1QsUUFBUSxLQUFDLE1BQU0sUUFBUSxLQUFLLEVBQUUsS0FBSztjQUMxQiw0QkFBZSxPQUFVOzs7O2dCQUNsQyxJQUFJLE9BQU8sZ0JBQVgsSUFBSSxPQUFPLE1BQU8sVUFBUyxFQUFFLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxPQUFPLElBQUksTUFBTSxLQUFLLEVBQUUsS0FBSyxFQUFFLE1BQU0sS0FBSyxHQUFHOzs7cUJBRTlGLHlCQUFZOztlQUFPLEtBQUMsZ0JBQWdCOzs7cUJBRXBDOztlQUFlLEtBQUMsZ0JBQWdCLEtBQUMsTUFBTTs7O3FCQUV2Qyx5QkFBWTs7OztZQUVMLEtBQUMsUUFBUTs7WUFDUixLQUFDLE1BQU0sT0FBTyxLQUFDLG1CQUFTLEtBQUMsTUFBTSxFQUFFLDhCQUFVLE9BQU8sS0FBQyxNQUFNLEtBQUMsTUFBTSxFQUFFLE1BQU0sS0FBQzs7UUFFN0UsS0FBQztRQUNELE9BQU8sS0FBQyxVQUFVLEtBQUMsTUFBTTtZQUNSOzttQkFBakIsS0FBQyxRQUFROzs7O3FCQUViLHdCQUFXOzt1QkFFSSxLQUFDLE1BQU0sRUFBRSxvQkFBZSxLQUFDLE1BQU0sRUFBRTs7OztlQUM1QyxLQUFDLE1BQU0sT0FBTzs7O3FCQUVsQiw4QkFBaUI7Ozs7UUFFYixPQUFPLEtBQUMsVUFBVTtZQUNiLFNBQVEsS0FBQyxlQUFjLGtCQUFVLEtBQUMsOEJBQWUsTUFBUyxLQUFDOzs7O2VBQ2hFLEtBQUMsUUFBUTs7O3FCQUViOzthQUEyQixLQUFDOzttQkFBZixLQUFDOzs7O3FCQUVkLHNCQUFTOzs7O1FBRUwsS0FBQyxZQUFZO1FBQ2IsS0FBQyxZQUFZO1FBQ2IsSUFBSSxPQUFPO1FBQ1gsS0FBSyxLQUFLLFlBQVcsT0FBTyxzQkFBWSxJQUFJLE9BQU8saUNBQWM7WUFDMUIsS0FBQzs7WUFBeEMsS0FBSyxLQUFLLGdCQUFnQixLQUFDOztRQUMzQixLQUFDLFlBQVcsZUFBQSxLQUFNO1lBQzJDOzttQkFBN0QsS0FBSyxLQUFLLFdBQVUsS0FBSyxLQUFLLE9BQU8sT0FBTyxJQUFJLFFBQVE7Ozs7cUJBRTVEOzs7O1FBRUk7NEJBQ1ksS0FBQyxNQUFNLEVBQUU7OztZQUFqQjtZQUNBLE9BQU8sS0FBSyxJQUFJOzJCQUNFLEtBQUssWUFBVyxLQUFLLE9BQU07O2dCQUE3Qzs7WUFDQSxPQUFPLEtBQUs7WUFDWixNQUFNLFFBQVEsT0FBTzs7ZUFDekI7OztXQWxHUDs7O2VBb0dNIn0=
