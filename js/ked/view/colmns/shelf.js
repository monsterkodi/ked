var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var shelf

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import theme from "../../theme/theme.js"

import config from "../../util/config.js"
import diritem from "../../util/diritem.js"

import crumps from "../base/crumps.js"

import choices from "../menu/choices.js"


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
        this["crumpsForItem"] = this["crumpsForItem"].bind(this)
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
        this.useSpans()
        this.crumps = new crumps(this.screen,`${this.name}_crumps`)
        this.entries = []
        this.prevFocus = null
        this.hoverRow = -1
        this.hoverSplit = -1
        this.crumps.dirOnly = true
        this.crumps.crumbs.setColor('fg',theme.crumbs.fg)
        this.crumps.crumbs.setColor('bg',theme.crumbs.bg)
        this.crumps.crumbs.setColor('hover',theme.dirtree.crumbs.hover)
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
        var _45_32_

        this.entries = (((_45_32_=(data != null ? data.items : undefined)) != null ? _45_32_ : [])).filter(function (e)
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
        return this.crumps.setColor('empty',bg)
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
        if (entry.type === 'dir')
        {
            item.tilde = ''
        }
        else
        {
            diritem.tilde(item,' ')
        }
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
            if (slash.samePath(item.path,path))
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
        if (_k_.empty(item))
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
        if (_k_.empty(item))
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

    shelf.prototype["crumpsForItem"] = function (item)
    {
        this.crumps.set(slash.tilde(item.path))
        this.crumps.layout(this.cells.x - 1,this.cells.y,this.cells.cols + 1,1)
        return this.crumps
    }

    shelf.prototype["splitAtCol"] = function (item, col)
    {
        var crumps, si, _184_36_, _184_42_

        crumps = this.crumpsForItem(item)
        si = ((_184_42_=((_184_36_=crumps.partAtCol(col + 1)) != null ? _184_36_.dir : undefined)) != null ? _184_42_ : crumps.dirs.length - 1)
        return [si,crumps.dirPath(si)]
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
            this.crumps.crumbs.setColor('bg',((index === selected ? this.color.hover.bg : theme.crumbs.bg)))
            this.crumps.set(slash.tilde(item.path))
            this.crumps.layout(this.cells.x - 1,this.cells.y + row,this.cells.cols + 1,1)
            this.crumps.crumbs.hoverIndex = (index === this.hoverRow ? this.hoverSplit - this.crumps.dropped : null)
            this.crumps.draw()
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
            ;[col,row] = this.eventCell(event)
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
        var _241_38_

        return post.emit('focus',(((_241_38_=this.prevFocus) != null ? _241_38_ : 'editor')))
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
                    ;[si,path] = this.splitAtCol(choice,this.eventCell(event)[0])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlbGYuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3NoZWxmLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxZQUFUOztPQUNTLGFBQVI7T0FBZSxjQUFmOztPQUNRLGFBQVo7O09BQ1ksY0FBWjs7O0FBRU4sU0FBRDs7c0JBQU87YUFLSCxPQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzhDQUVELEtBQUMsT0FBTyxLQUFDLE1BQU07UUFFckIsS0FBQztRQUVELEtBQUMsYUFBaUIsT0FBTyxLQUFDLFVBQVUsS0FBQztRQUNyQyxLQUFDO1FBQ0QsS0FBQyxZQUFhO1FBQ2QsS0FBQyxXQUFhO1FBQ2QsS0FBQyxhQUFhO1FBRWQsS0FBQyxPQUFPLFVBQVU7UUFDbEIsS0FBQyxPQUFPLE9BQU8sU0FBUyxLQUFRLE1BQU0sT0FBTztRQUM3QyxLQUFDLE9BQU8sT0FBTyxTQUFTLEtBQVEsTUFBTSxPQUFPO1FBQzdDLEtBQUMsT0FBTyxPQUFPLFNBQVMsUUFBUSxNQUFNLFFBQVEsT0FBTztRQUVyRCxLQUFDLFlBQVksSUFBSSxRQUFRLElBQUk7UUFFN0IsS0FBSyxHQUFHLGdCQUFnQixLQUFDOzs7cUJBRTdCOztlQUFTLEtBQUssZUFBZSxnQkFBZ0IsS0FBQzs7O3FCQUU5Qyw2QkFBZ0I7O3NCQUVELE9BQU87Ozs7UUFFbEIsSUFBSSxRQUFRLElBQUksUUFBUSxPQUFPO1FBQy9CLEtBQUMsWUFBWSxPQUFPO2VBQ3BCLEtBQUssS0FBSzs7O3FCQUVkLDBCQUFhOzs7O1FBRVQsS0FBQyxzQkFBVyxlQUFBLEtBQU0sNkNBQVksaUJBQVE7OytCQUFZLFlBQUEsRUFBRyw2QkFBUyxFQUFFLE1BQVMsTUFBTTtXQUFTLGNBQUs7O29CQUFNLEtBQUssRUFBRSxLQUFLLEtBQUssRUFBRTs7UUFDdEgsS0FBQyxXQUFVLGVBQUEsS0FBTSx3QkFBVTtlQUMzQixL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
