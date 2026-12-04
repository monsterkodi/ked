var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var shelf

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import crumbs from "../base/crumbs.js"

import choices from "../menu/choices.js"

import diritem from "./diritem.js"

import rgxs from './quicky.json' with { type : "json" }

shelf = (function ()
{
    _k_.extend(shelf, choices)
    function shelf (screen, name = 'shelf')
    {
        this.screen = screen
        this.name = name
    
        this["emitAction"] = this["emitAction"].bind(this)
        this["browseDir"] = this["browseDir"].bind(this)
        this["openDir"] = this["openDir"].bind(this)
        this["focusPrevious"] = this["focusPrevious"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["splitAtCol"] = this["splitAtCol"].bind(this)
        this["crumbsForItem"] = this["crumbsForItem"].bind(this)
        this["collapse"] = this["collapse"].bind(this)
        this["open"] = this["open"].bind(this)
        this["reAdd"] = this["reAdd"].bind(this)
        this["removeAt"] = this["removeAt"].bind(this)
        this["add"] = this["add"].bind(this)
        this["indexOfPath"] = this["indexOfPath"].bind(this)
        this["rebuild"] = this["rebuild"].bind(this)
        this["itemForEntry"] = this["itemForEntry"].bind(this)
        this["pageDownRow"] = this["pageDownRow"].bind(this)
        this["pageUpRow"] = this["pageUpRow"].bind(this)
        this["prevRow"] = this["prevRow"].bind(this)
        this["nextRow"] = this["nextRow"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["setColors"] = this["setColors"].bind(this)
        this["rows"] = this["rows"].bind(this)
        this["saveActive"] = this["saveActive"].bind(this)
        this["saveItems"] = this["saveItems"].bind(this)
        this["loadSession"] = this["loadSession"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        this["stop"] = this["stop"].bind(this)
        shelf.__super__.constructor.call(this,this.screen,this.name,['scroll'])
        this.state.syntax.setRgxs(rgxs)
        this.crumbs = new crumbs(screen,`${this.name}_crumbs`)
        this.entries = []
        this.prevFocus = null
        this.hoverRow = -1
        this.hoverSplit = -1
        this.loadSession(ked.session.get('shelf'))
        post.on('session.merge',this.onSessionMerge)
    }

    shelf.prototype["stop"] = function ()
    {
        return post.removeListener('session.merge',this.onSessionMerge)
    }

    shelf.prototype["onSessionMerge"] = function (recent)
    {
        if (_k_.empty(recent.shelf))
        {
            return
        }
        ked.session.set('shelf',recent.shelf)
        this.loadSession(recent.shelf)
        return post.emit('dircol.relayout')
    }

    shelf.prototype["loadSession"] = function (data)
    {
        var _43_32_

        this.entries = (((_43_32_=(data != null ? data.items : undefined)) != null ? _43_32_ : [])).filter(function (e)
        {
            return !_k_.empty((e != null ? e.path : undefined)) && _k_.in(e.type,['dir','file'])
        }).map(function (e)
        {
            return {path:e.path,type:e.type}
        })
        this.setActive((data != null ? data.active : undefined) === true)
        return this.rebuild()
    }

    shelf.prototype["saveItems"] = function ()
    {
        return ked.session.set('shelf▸items',this.entries)
    }

    shelf.prototype["saveActive"] = function ()
    {
        return ked.session.set('shelf▸active',this.active)
    }

    shelf.prototype["rows"] = function ()
    {
        if (!this.active)
        {
            return 0
        }
        return _k_.clamp(1,config.get('shelf.maxRows',10),_k_.max(1,this.items.length))
    }

    shelf.prototype["setColors"] = function (bg)
    {
        this.setColor('bg',bg)
        this.setColor('empty',bg)
        this.setColor('cursor_main',bg)
        this.setColor('cursor_empty',bg)
        this.scroll.setColor('bg',bg)
        return this.crumbs.setColor('empty',bg)
    }

    shelf.prototype["layout"] = function (x, y, w, h)
    {
        if (h > 0)
        {
            return shelf.__super__.layout.call(this,x,y,w,h)
        }
        else
        {
            return this.cells.layout(x,y,w,0)
        }
    }

    shelf.prototype["nextRow"] = function ()
    {
        var y

        y = this.currentIndex() + 1
        return (y < this.items.length ? y : null)
    }

    shelf.prototype["prevRow"] = function ()
    {
        var y

        y = this.currentIndex() - 1
        return (y >= 0 ? y : null)
    }

    shelf.prototype["pageUpRow"] = function ()
    {
        return _k_.max(0,this.currentIndex() - this.cells.rows + 1)
    }

    shelf.prototype["pageDownRow"] = function ()
    {
        return _k_.min(this.items.length - 1,this.currentIndex() + this.cells.rows - 1)
    }

    shelf.prototype["itemForEntry"] = function (entry)
    {
        var item, path

        path = slash.absolute(slash.untilde(entry.path))
        item = {path:path,type:entry.type}
        item.tilde = (entry.type === 'dir' ? '' : ' ' + diritem.symbolName(item))
        return item
    }

    shelf.prototype["rebuild"] = function ()
    {
        var dirs, files, index, items

        dirs = this.entries.filter(function (e)
        {
            return e.type === 'dir'
        })
        files = this.entries.filter(function (e)
        {
            return e.type !== 'dir'
        })
        items = dirs.concat(files).map(this.itemForEntry)
        this.placeholder = _k_.empty(items)
        if (this.placeholder)
        {
            items = [{path:slash.untilde('~'),type:'dir',tilde:'',placeholder:true}]
        }
        index = (this.items.length ? _k_.clamp(0,items.length - 1,this.currentIndex()) : 0)
        this.set(items,'tilde')
        this.state.selectLine(index)
        return this.state.setMainCursor(0,index)
    }

    shelf.prototype["indexOfPath"] = function (path)
    {
        var i, item

        var list = _k_.list(this.items)
        for (i = 0; i < list.length; i++)
        {
            item = list[i]
            if (!item.placeholder && slash.samePath(item.path,path))
            {
                return i
            }
        }
        return -1
    }

    shelf.prototype["add"] = function (path, type)
    {
        var index

        if (_k_.empty(path))
        {
            return
        }
        if (!(_k_.in(type,['dir','file'])))
        {
            return
        }
        path = slash.tilde(slash.absolute(slash.untilde(path)))
        if (this.entries.find(function (e)
            {
                return slash.samePath(slash.untilde(e.path),slash.untilde(path))
            }))
        {
            return
        }
        this.entries.push({path:path,type:type})
        this.saveItems()
        this.rebuild()
        index = this.indexOfPath(slash.untilde(path))
        this.state.selectLine(index)
        this.state.setMainCursor(0,index)
        return post.emit('dircol.relayout')
    }

    shelf.prototype["removeAt"] = function (index)
    {
        var item

        item = this.items[index]
        if (_k_.empty(item) || item.placeholder)
        {
            return
        }
        this.entries = this.entries.filter(function (e)
        {
            return !slash.samePath(slash.untilde(e.path),item.path)
        })
        this.saveItems()
        this.rebuild()
        return post.emit('dircol.relayout')
    }

    shelf.prototype["reAdd"] = function (index)
    {
        var item

        item = this.items[index]
        if (_k_.empty(item) || item.placeholder)
        {
            return
        }
        this.removeAt(index)
        return this.add(item.path,item.type)
    }

    shelf.prototype["open"] = function ()
    {
        if (!this.hasFocus())
        {
            this.prevFocus = ked.focusName
        }
        this.setActive(true)
        this.saveActive()
        return this.rebuild()
    }

    shelf.prototype["collapse"] = function ()
    {
        this.setActive(false)
        return this.saveActive()
    }

    shelf.prototype["crumbsForItem"] = function (item)
    {
        this.crumbs.set(slash.tilde(item.path))
        this.crumbs.layout(this.cells.x - 1,this.cells.y,this.cells.cols + 1,1)
        return this.crumbs
    }

    shelf.prototype["splitAtCol"] = function (item, col)
    {
        var crumbs, si

        crumbs = this.crumbsForItem(item)
        si = crumbs.splitIndexAtCol(col + 1)
        return [si,crumbs.pathAtSplitIndex(si)]
    }

    shelf.prototype["draw"] = function ()
    {
        var index, item, row, selected

        if (this.hidden() || this.collapsed() || !this.active)
        {
            return
        }
        shelf.__super__.draw.call(this)
        selected = (this.hasFocus() ? this.currentIndex() : -1)
        for (row = 0; row < this.cells.rows; row++)
        {
            index = row + this.state.s.view[1]
            item = this.fuzzied[index]
            if (!item)
            {
                break
            }
            if (item.type !== 'dir')
            {
                continue
            }
            this.crumbs.setColor('bg',((index === selected ? this.color.hover.bg : theme.crumbs.bg)))
            this.crumbs.set(slash.tilde(item.path))
            this.crumbs.layout(this.cells.x - 1,this.cells.y + row,this.cells.cols + 1,1)
            this.crumbs.hoverIndex = (index === this.hoverRow ? this.hoverSplit : null)
            this.crumbs.draw()
        }
    }

    shelf.prototype["onMouse"] = function (event)
    {
        var col, index, item, ret, row, split

        ret = shelf.__super__.onMouse.call(this,event)
        if (!this.hover)
        {
            if (this.hoverRow >= 0)
            {
                this.hoverRow = -1
                this.hoverSplit = -1
                return {redraw:true}
            }
            return ret
        }
        if (event.type === 'move')
        {
            ;[col,row] = this.eventPos(event)
            index = row + this.state.s.view[1]
            item = this.fuzzied[index]
            split = ((item != null ? item.type : undefined) === 'dir' ? this.splitAtCol(item,col)[0] : -1)
            if (index !== this.hoverRow || split !== this.hoverSplit)
            {
                this.hoverRow = index
                this.hoverSplit = split
                return {redraw:true}
            }
        }
        return ret
    }

    shelf.prototype["focusPrevious"] = function ()
    {
        var _240_38_

        return post.emit('focus',(((_240_38_=this.prevFocus) != null ? _240_38_ : 'editor')))
    }

    shelf.prototype["openDir"] = function (path)
    {
        return post.emit('dircol.root',path)
    }

    shelf.prototype["browseDir"] = function (path)
    {
        this.openDir(path)
        return post.emit('dircol.focus')
    }

    shelf.prototype["emitAction"] = function (action, choice, event)
    {
        var path, si

        if (_k_.empty(choice))
        {
            return
        }
        if (action === 'hover')
        {
            this.grabFocus()
            return
        }
        switch (action)
        {
            case 'esc':
                return this.focusPrevious()

            case 'delete':
            case 'backspace':
                return this.removeAt(this.currentIndex())

        }

        if (choice.type === 'dir')
        {
            switch (action)
            {
                case 'click':
                    if ((event != null ? event.button : undefined) === 'right')
                    {
                        return
                    }
                    ;[si,path] = this.splitAtCol(choice,this.eventPos(event)[0])
                    return this.openDir(path)

                case 'doubleclick':
                case 'return':
                    return this.browseDir(choice.path)

                case 'space':
                case 'right':
                    return this.openDir(choice.path)

            }

        }
        else
        {
            switch (action)
            {
                case 'click':
                    if ((event != null ? event.button : undefined) === 'right')
                    {
                        return
                    }
                    return post.emit('file.open',choice.path)

                case 'return':
                    return post.emit('file.open',choice.path)

                case 'space':
                case 'right':
                    return post.emit('quicky',choice.path)

            }

        }
    }

    return shelf
})()

export default shelf;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlbGYuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWxmLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUOztPQUNTLGFBQVI7O09BQ1EsYUFBWjs7T0FDWSxjQUFaOztPQUNZLGNBQUE7O09BRVosS0FBSyxLQUFLLGdCQUFnQixLQUFLLEVBQUUsS0FBSSxFQUFFLE9BQU87O0FBRXBELFNBQUQ7O3NCQUFPO2FBS0gsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNO1FBRXJCLEtBQUMsTUFBTSxPQUFPLFFBQVE7UUFFdEIsS0FBQyxhQUFpQixPQUFPLFVBQVUsS0FBQztRQUNwQyxLQUFDO1FBQ0QsS0FBQyxZQUFhO1FBQ2QsS0FBQyxXQUFhO1FBQ2QsS0FBQyxhQUFhO1FBRWQsS0FBQyxZQUFZLElBQUksUUFBUSxJQUFJO1FBRTdCLEtBQUssR0FBRyxnQkFBZ0IsS0FBQzs7O3FCQUU3Qjs7ZUFBUyxLQUFLLGVBQWUsZ0JBQWdCLEtBQUM7OztxQkFFOUMsNkJBQWdCOztzQkFFRCxPQUFPOzs7O1FBRWxCLElBQUksUUFBUSxJQUFJLFFBQVEsT0FBTztRQUMvQixLQUFDLFlBQVksT0FBTztlQUNwQixLQUFLLEtBQUs7OztxQkFFZCwwQkFBYTs7OztRQUVULEtBQUMsc0JBQVcsZUFBQSxLQUFNLDZDQUFZLGlCQUFROzsrQkFBWSxZQUFBLEVBQUcsNkJBQVMsRUFBRSxNQUFTLE1BQU07V0FBUyxjQUFLOztvQkFBTSxLQUFLLEVBQUUsS0FBSyxLQUFLLEVBQUU7O1FBQ3RILEtBQUMsV0FBVSxlQUFBLEtBQU0sd0JBQVU7ZUFDM0IsS0FBQzs7O3FCQUVMOztlQUFjLElBQUksUUFBUSxJQUFJLGNBQWMsS0FBQzs7O3FCQUU3Qzs7ZUFBZSxJQUFJLFFBQVEsSUFBSSxlQUFlLEtBQUM7OztxQkFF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
//# sourceURL=../../../../kode/ked/view/colmns/shelf.kode
