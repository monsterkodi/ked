var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var links

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let slash = kxk.slash

import sue from "../../edit/tool/sue.js"
import belt from "../../edit/tool/belt.js"

import theme from "../../theme/theme.js"

import child_process from "child_process"
let spawn = child_process.spawn


links = (function ()
{
    links["autoStart"] = true
    function links (state)
    {
        this.state = state
    
        this.name = 'links'
    }

    links.prototype["openLinkTarget"] = function (target)
    {
        var dest

        dest = sue.resolveLink(target,slash.dir(ked.currentFile))
        if ((dest != null ? dest.url : undefined))
        {
            return spawn('xdg-open',[dest.url],{detached:true,stdio:'ignore'}).unref()
        }
        else if ((dest != null ? dest.file : undefined))
        {
            return post.emit('file.open',dest.file,dest.row,dest.col,'force')
        }
    }

    links.prototype["linkAreasForLinesAndFiles"] = function (lines, files)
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
                    x1 = belt.segiForCodeunitIndex(line,m.index)
                    x2 = belt.segiForCodeunitIndex(line,end)
                    areas.push({x:x1,y:y,value:[sue.LINK,x2 - x1,1,`${file}:${m[0]}`]})
                }
            }
        }
        return areas
    }

    links.prototype["unlinkedAreas"] = function (areas)
    {
        return areas.filter(function (a)
        {
            return a.value[0] !== sue.LINK
        })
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

    links.prototype["handleKey"] = function (key, event)
    {
        var link

        if (_k_.in(key,['cmd+return','ctrl+return']))
        {
            if (link = this.state.linkAt(this.state.mainCursor()))
            {
                this.openLinkTarget(link.target)
                return
            }
        }
        return 'unhandled'
    }

    links.prototype["mousePress"] = function (pos, event)
    {
        var link

        if (!(event.cmd || event.ctrl))
        {
            return false
        }
        if (link = this.state.linkAt(pos))
        {
            this.openLinkTarget(link.target)
            return true
        }
        return false
    }

    links.prototype["mouseHover"] = function (pos)
    {
        this.updateLinkAtPos(pos)
        if (pos)
        {
            return this.linkPointer()
        }
    }

    links.prototype["cursorsSet"] = function ()
    {
        return this.updateLinkAtPos(this.state.mainCursor())
    }

    links.prototype["textLoaded"] = function (file)
    {
        var link, linkedAreas, _85_54_

        if (this.isIndex(file))
        {
            linkedAreas = this.linkAreasForLinesAndFiles(this.state.s.lines,this.parseIndexFiles())
            this.state.setSul(this.unlinkedAreas(((_85_54_=this.state.s.sul) != null ? _85_54_ : [])).concat(linkedAreas))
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

    links.prototype["linkPointer"] = function ()
    {
        var _102_90_

        return post.emit('pointer',((this.hoverLink ? 'pointer' : (((_102_90_=ked.editor.pointerType) != null ? _102_90_ : 'default')))))
    }

    links.prototype["stop"] = function ()
    {
        return this.dropLink()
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
        this.hoverLink = link
        this.decorated = link
        ked.editor.redraw()
        this.linkPointer()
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

    links.prototype["isIndex"] = function (file)
    {
        return slash.file((file != null ? file : '')) === 'index.noon'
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGlua3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9saW5rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBSzs7T0FDVixVQUFQO09BQVcsV0FBWDs7T0FDTyxZQUFaOztPQUNOLG9CQUFBO0lBQWtCOzs7QUFFckIsU0FBRDs7SUFFSSxPQUFDLGNBQVc7YUFFWixPQUFJOztRQUFEOztRQUVDLEtBQUMsT0FBTzs7O3FCQUVaLDZCQUFnQjs7OztRQUVaLE9BQU8sSUFBSSxZQUFZLE9BQU8sTUFBTSxJQUFJLElBQUk7YUFFekMsZUFBQSxLQUFNOzttQkFDTCxNQUFNLFlBQVksS0FBSyxNQUFLLFNBQVMsS0FBSyxNQUFNLFdBQVU7O2tCQUN0RCxlQUFBLEtBQU07O21CQUNWLEtBQUssS0FBSyxZQUFZLEtBQUssS0FBSyxLQUFLLElBQUksS0FBSyxJQUFJOzs7O3FCQUUxRCx3Q0FBMkIsT0FBTTs7OztRQUU3QjtRQUNBLE9BQVE7NEJBRU07YUFBTDs7WUFBTDtZQUVBLE9BQU8sS0FBSyxJQUFJOzBCQUVQLEtBQUs7O2dCQUNWLE9BQU87O3FCQUNILEtBQUssT0FBTTs7Z0JBQ2YsT0FBTyxNQUFNLEtBQUs7b0JBQ3dDOztvQkFBMUQsTUFBTSxNQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssS0FBSyxPQUFPLEVBQUU7OztxQkFDN0M7O2dCQUNKLFVBQVUsTUFBTSxLQUFLLEtBQUssU0FBUztxQ0FDeEI7cUJBQUw7O29CQUFGO29CQUNBLE9BQU8sUUFBUSxJQUFFO29CQUNqQixPQUFPLE9BQU8sS0FBSyxRQUFNLElBQUksS0FBSyxVQUFVO29CQUM1QyxLQUFPLEtBQUsscUJBQXFCLEtBQUssRUFBRTtvQkFDeEMsS0FBTyxLQUFLLHFCQUFxQixLQUFLO29CQUN0QyxNQUFNLE1BQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxPQUFPLElBQUksS0FBSyxLQUFHLEdBQUcsS0FBSyxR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
