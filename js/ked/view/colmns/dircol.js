var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var dircol

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import config from "../../util/config.js"

import view from "../base/view.js"
import resizer from "../base/resizer.js"
import crumps from "../base/crumps.js"
import input from "../base/input.js"

import context from "../menu/context.js"

import dirtree from "./dirtree.js"
import shelf from "./shelf.js"


dircol = (function ()
{
    _k_.extend(dircol, view)
    function dircol (screen, editor, features)
    {
        this.editor = editor
    
        var bg, root

        this["onKey"] = this["onKey"].bind(this)
        this["onShelfAdd"] = this["onShelfAdd"].bind(this)
        this["onShelfHide"] = this["onShelfHide"].bind(this)
        this["onShelfShow"] = this["onShelfShow"].bind(this)
        this["onShow"] = this["onShow"].bind(this)
        this["onToggle"] = this["onToggle"].bind(this)
        this["onResize"] = this["onResize"].bind(this)
        this["onResizer"] = this["onResizer"].bind(this)
        this["focusTree"] = this["focusTree"].bind(this)
        this["rename"] = this["rename"].bind(this)
        this["onReveal"] = this["onReveal"].bind(this)
        this["onContextChoice"] = this["onContextChoice"].bind(this)
        this["onContext"] = this["onContext"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["followRoot"] = this["followRoot"].bind(this)
        this["follow"] = this["follow"].bind(this)
        this["queuedFollow"] = this["queuedFollow"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this["setRoot"] = this["setRoot"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        this["onCrumpsAction"] = this["onCrumpsAction"].bind(this)
        this["onFocus"] = this["onFocus"].bind(this)
        this["stop"] = this["stop"].bind(this)
        dircol.__super__.constructor.call(this,screen,'dircol',features)
        this.isVisible = false
        this.contextItem = null
        this.pointerType = 'pointer'
        this.resizer = new resizer(screen,`${this.name}_resizer`,'vertical')
        this.crumps = new crumps(screen,`${this.name}_crumps`)
        this.crumps.dirOnly = true
        this.dirtree = new dirtree(screen,`${this.name}_dirtree`,['scroll'])
        this.shelf = new shelf(screen,`${this.name}_shelf`)
        this.mouseItems = [this.resizer,this.shelf,this.crumps,this.dirtree]
        this.wheelItems = [this.shelf,this.dirtree]
        this.crumps.on('action',this.onCrumpsAction)
        this.crumps.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
        this.crumps.crumbs.setColor('hover',theme.dirtree.crumbs.hover)
        bg = theme.dirtree.bg
        this.dirtree.setColor('bg',bg)
        this.dirtree.setColor('empty',bg)
        this.dirtree.setColor('cursor_main',bg)
        this.dirtree.setColor('cursor_empty',bg)
        this.dirtree.scroll.setColor('bg',bg)
        this.shelf.setColors(theme.shelf.bg)
        this.resizer.setColor('bg',bg)
        this.resizer.on('resize',this.onResizer)
        this.crumps.setColor('empty',theme.gutter.bg)
        post.on('dircol.reveal',this.onReveal)
        post.on('dircol.resize',this.onResize)
        post.on('dircol.toggle',this.onToggle)
        post.on('dircol.show',this.onShow)
        post.on('dircol.root',this.setRoot)
        post.on('dircol.focus',this.focusTree)
        post.on('dircol.relayout',this.relayout)
        post.on('shelf.show',this.onShelfShow)
        post.on('shelf.hide',this.onShelfHide)
        post.on('shelf.add',this.onShelfAdd)
        post.on('focus',this.onFocus)
        post.on('file.loaded',this.onFileLoaded)
        post.on('session.merge',this.onSessionMerge)
        root = ked.session.get('dircol▸root',process.cwd())
        this.setRoot(root)
    }

    dircol.prototype["stop"] = function ()
    {
        post.removeListener('dircol.reveal',this.onReveal)
        post.removeListener('dircol.resize',this.onResize)
        post.removeListener('dircol.toggle',this.onToggle)
        post.removeListener('dircol.show',this.onShow)
        post.removeListener('dircol.root',this.setRoot)
        post.removeListener('dircol.focus',this.focusTree)
        post.removeListener('dircol.relayout',this.relayout)
        post.removeListener('shelf.show',this.onShelfShow)
        post.removeListener('shelf.hide',this.onShelfHide)
        post.removeListener('shelf.add',this.onShelfAdd)
        post.removeListener('session.merge',this.onSessionMerge)
        post.removeListener('focus',this.onFocus)
        post.removeListener('file.loaded',this.onFileLoaded)
        this.shelf.stop()
        return this.dirtree.stop()
    }

    dircol.prototype["onFocus"] = function (name)
    {
        if (name === 'dircol_shelf')
        {
            return this.crumps.crumbs.setColor('bg',theme.crumbs.bg)
        }
        else
        {
            return this.crumps.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
        }
    }

    dircol["isParentItem"] = function (item)
    {
        return (item != null ? item.parent : undefined) === true
    }

    dircol["isRootItem"] = function (item, root)
    {
        return !_k_.empty(item) && slash.samePath(item.path,root)
    }

    dircol["isInSystemRoot"] = function (item)
    {
        return !_k_.empty(item) && slash.samePath(slash.dir(item.path),'/')
    }

    dircol["isAllowedPath"] = function (path)
    {
        var allow, part, root

        if (_k_.empty(path))
        {
            return false
        }
        path = slash.absolute(slash.untilde(path))
        allow = config.get('dirtree.allow',[])
        var list = _k_.list(slash.pathlist(path))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            part = list[_a_]
            var list1 = _k_.list(allow)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                root = list1[_b_]
                if (part === slash.absolute(slash.untilde(root)))
                {
                    return true
                }
            }
        }
        return false
    }

    dircol["contextItems"] = function (item, root)
    {
        if (_k_.empty(item))
        {
            return []
        }
        if (!this.isAllowedPath(item.path))
        {
            return []
        }
        if (this.isParentItem(item))
        {
            return []
        }
        if (this.isRootItem(item,root) || slash.samePath(item.path,'/'))
        {
            return [icons.dir_open + ' ']
        }
        if (this.isInSystemRoot(item))
        {
            return []
        }
        return ['\uF044 ','\uF0C5 ',icons.dir_open + " ",'\uF014 ']
    }

    dircol["contextActionAllowed"] = function (item, root, choice)
    {
        if (_k_.empty(item))
        {
            return false
        }
        if (!this.isAllowedPath(item.path))
        {
            return false
        }
        if (this.isParentItem(item))
        {
            return false
        }
        if (this.isInSystemRoot(item))
        {
            return false
        }
        if (this.isRootItem(item,root) || slash.samePath(item.path,'/'))
        {
            return choice === icons.dir_open
        }
        return true
    }

    dircol.prototype["onCrumpsAction"] = function (action, path)
    {
        if (action === 'dir')
        {
            return this.setRoot(path)
        }
    }

    dircol.prototype["onSessionMerge"] = function (recent)
    {
        var args, root

        if (_k_.empty(recent.dircol))
        {
            return
        }
        ked.session.set('dircol',recent.dircol)
        args = ked.session.get('ked▸args',{})
        if (!_k_.empty(args.options))
        {
            root = slash.dir(args.options[0])
        }
        else
        {
            root = recent.dircol.root
        }
        if (root)
        {
            this.setRoot(root)
        }
        if (recent.dircol.active)
        {
            this.setActive(true)
            return this.show()
        }
    }

    dircol.prototype["setRoot"] = async function (path, opt)
    {
        if (_k_.empty(path))
        {
            return
        }
        path = slash.absolute(path,process.cwd())
        path = slash.tilde(path)
        this.crumps.set(path)
        ked.session.set('dircol▸root',path)
        return await this.dirtree.setRoot(path,Object.assign({redraw:true},(opt != null ? opt : {})))
    }

    dircol.prototype["onFileLoaded"] = function (file)
    {
        if (_k_.empty(file))
        {
            return
        }
        if (!config.get('dirtree.follow',false))
        {
            return
        }
        if (ked.focusName !== 'editor')
        {
            return
        }
        return this.following = this.queuedFollow(this.following,file)
    }

    dircol.prototype["queuedFollow"] = async function (prev, file)
    {
        if (prev)
        {
            try
            {
                await prev
            }
            catch (err)
            {
                console.error('dircol.follow',err)
            }
        }
        try
        {
            return await this.follow(file)
        }
        catch (err)
        {
            console.error('dircol.follow',err)
        }
    }

    dircol.prototype["follow"] = async function (file)
    {
        var current, depth, fresh, item, keep, rel, root, _195_39_

        depth = config.get('dirtree.maxFollowDepth',Infinity)
        if (!(_k_.isNum(depth)) || depth !== depth)
        {
            depth = Infinity
        }
        current = ((_195_39_=this.dirtree.currentRoot) != null ? _195_39_ : '')
        keep = config.get('dirtree.followKeepRoot',true) && !_k_.empty((current)) && (current === '/' || file.startsWith(current + '/'))
        root = (keep ? current : await this.followRoot(file,depth))
        fresh = config.get('dirtree.followCollapses',true)
        if (!slash.samePath(current,root))
        {
            await this.setRoot(root,{fresh:fresh})
        }
        else if (fresh)
        {
            this.dirtree.collapseExcept(file)
        }
        rel = slash.relative(slash.dir(file),root)
        if (!_k_.empty((rel)) && rel !== '.')
        {
            await this.dirtree.openRelPath(rel,{fresh:fresh})
        }
        if (item = this.dirtree.itemForPath(file))
        {
            this.dirtree.highlight(this.dirtree.rowForChoice(item))
            this.dirtree.scrollTarget(item,config.get('dirtree.followTargetScroll','center'))
        }
        return this.dirtree.redraw()
    }

    dircol.prototype["followRoot"] = async function (file, depth = Infinity)
    {
        var dir, home, i, root, top, up

        dir = slash.dir(file)
        root = await nfs.prj(file)
        if (_k_.empty((root)) || root === '/')
        {
            home = slash.home()
            root = ((!_k_.empty((home)) && file.startsWith(home + '/')) ? home : '/')
        }
        top = dir
        for (i = 0; i < depth; i++)
        {
            if (top === root || top === '/')
            {
                return root
            }
            up = slash.dir(top)
            if (up === top)
            {
                break
            }
            top = up
        }
        return (top.startsWith(root) && top.length > root.length ? top : root)
    }

    dircol.prototype["layout"] = function (x, y, w, h)
    {
        var sr

        sr = _k_.min(this.shelf.rows(),h - 2)
        sr = _k_.max(0,sr)
        this.shelf.layout(x,y,w,sr)
        this.crumps.layout(x,y + sr,w,1)
        this.dirtree.layout(x,y + sr + 1,w,h - sr - 1)
        this.resizer.layout(x + w - 1,y + sr + 1,1,h - sr - 1)
        return dircol.__super__.layout.call(this,x,y,w,h)
    }

    dircol.prototype["draw"] = function ()
    {
        var sr

        if (this.hidden() || this.collapsed() || !this.active)
        {
            return
        }
        sr = this.shelf.cells.rows
        this.cells.fill_rect(0,0,-1,-1,' ',null,this.dirtree.color.bg)
        this.cells.fill_rect(0,sr,-1,sr,' ',null,this.crumps.color.empty)
        this.shelf.draw()
        this.crumps.draw()
        this.dirtree.draw()
        this.resizer.draw()
        return dircol.__super__.draw.call(this)
    }

    dircol.prototype["onContext"] = function (event)
    {
        var item, items

        item = this.dirtree.itemAtEvent(event)
        if (_k_.empty(item))
        {
            this.dirtree.state.deselect()
            item = {type:'dir',path:this.dirtree.currentRoot}
        }
        this.contextItem = item
        items = dircol.contextItems(item,this.dirtree.currentRoot)
        if (_k_.empty(items))
        {
            return true
        }
        return context.show(event.cell,this.onContextChoice,items)
    }

    dircol.prototype["onContextChoice"] = async function (choice)
    {
        var current, dir

        if (current = this.contextItem)
        {
            if (!dircol.contextActionAllowed(current,this.dirtree.currentRoot,choice))
            {
                return
            }
            switch (choice)
            {
                case '':
                    return this.rename()

                case '':
                    return post.emit('file.duplicate',current.path)

                case icons.dir_open:
                    dir = current.path
                    if (current.type === 'file')
                    {
                        dir = slash.dir(dir)
                    }
                    return post.emit('file.new_folder',dir)

                case '':
                    return post.emit('file.trash',current.path)

            }

        }
    }

    dircol.prototype["onReveal"] = async function (p)
    {
        return await this.dirtree.onReveal(p)
    }

    dircol.prototype["rename"] = function ()
    {
        var current, fileName, ox, w, x, y

        current = this.dirtree.current()
        ox = current.spans[0].start + 2
        x = this.dirtree.cells.x + ox
        y = this.dirtree.cells.y + this.dirtree.currentIndex()
        w = this.dirtree.cells.cols - ox
        fileName = slash.file(current.path)
        return post.emit('input.popup',{text:fileName,x:x,y:y,w:w,cb:(function (res)
        {
            if (this.hover)
            {
                this.focusTree()
            }
            if (res !== fileName)
            {
                return post.emit('file.rename',current.path,slash.path(slash.dir(current.path),res))
            }
        }).bind(this)})
    }

    dircol.prototype["focusTree"] = function ()
    {
        return this.dirtree.grabFocus()
    }

    dircol.prototype["onResizer"] = function (cell)
    {
        if (cell[0])
        {
            return post.emit('view.size',this.name,'right',cell[0])
        }
    }

    dircol.prototype["onResize"] = function ()
    {
        return this.resizer.doDrag = true
    }

    dircol.prototype["onToggle"] = function ()
    {
        var cols

        this.toggle()
        this.setActive(this.visible())
        ked.session.set('dircol▸active',this.active)
        cols = _k_.max(16,parseInt(this.cells.screen.cols / 6))
        post.emit('view.size',this.name,'right',((this.hidden() ? -this.cells.cols : cols - this.cells.cols)))
        if (this.hidden())
        {
            return post.emit('focus','editor')
        }
        else
        {
            return this.focusTree()
        }
    }

    dircol.prototype["onShow"] = function ()
    {
        if (this.hidden())
        {
            return this.onToggle()
        }
        else
        {
            return this.focusTree()
        }
    }

    dircol.prototype["onShelfShow"] = function ()
    {
        if (this.shelf.active && this.shelf.hasFocus())
        {
            this.shelf.focusPrevious()
            this.onShelfHide()
            return
        }
        if (this.hidden())
        {
            this.onToggle()
        }
        this.shelf.open()
        this.relayout()
        if (!_k_.empty(this.shelf.items))
        {
            return this.shelf.grabFocus()
        }
    }

    dircol.prototype["onShelfHide"] = function ()
    {
        var hadFocus

        if (!this.shelf.active)
        {
            return
        }
        hadFocus = this.shelf.hasFocus()
        this.shelf.collapse()
        this.relayout()
        if (hadFocus)
        {
            return this.focusTree()
        }
    }

    dircol.prototype["onShelfAdd"] = function ()
    {
        var item

        if (this.shelf.hasFocus())
        {
            return this.shelf.reAdd(this.shelf.currentIndex())
        }
        item = (this.dirtree.hasFocus() ? this.dirtree.current() : null)
        if (dircol.isParentItem(item))
        {
            return this.shelf.add(this.dirtree.currentRoot,'dir')
        }
        if (!_k_.empty(item))
        {
            return this.shelf.add(item.path,item.type)
        }
        if (ked.currentFile)
        {
            return this.shelf.add(ked.currentFile,'file')
        }
    }

    dircol.prototype["onKey"] = function (key, event)
    {
        if (this.shelf.hasFocus())
        {
            return this.shelf.onKey(key,event)
        }
        if (!this.dirtree.hasFocus())
        {
            return
        }
        switch (key)
        {
            case 'f2':
                return this.rename()

            case 'cmd+left':
            case 'ctrl+left':
                return this.setRoot(slash.dir(this.dirtree.currentRoot))

            case 'shift+alt+cmd+[':
                return post.emit('view.size',this.name,'right',-1)

            case 'shift+alt+cmd+]':
                return post.emit('view.size',this.name,'right',1)

        }

        return this.dirtree.onKey(key,event)
    }

    return dircol
})()

export default dircol;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9kaXJjb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07O09BQ1gsV0FBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixjQUFwQjtPQUE0QixhQUE1QjtPQUFtQyxZQUFuQzs7T0FDZSxjQUFmOztPQUNlLGNBQUE7T0FBUSxZQUFBOzs7QUFFN0IsVUFBRDs7dUJBQVE7YUFFSixRQUFHLFFBQVEsUUFBTzs7UUFBUjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzsrQ0FFQSxPQUFPLFNBQVM7UUFFdEIsS0FBQyxZQUFZO1FBRWIsS0FBQyxjQUFjO1FBQ2YsS0FBQyxjQUFjO1FBRWYsS0FBQyxjQUFjLFFBQVEsVUFBVSxLQUFDLGVBQWU7UUFDakQsS0FBQyxhQUFjLE9BQVEsVUFBVSxLQUFDO1FBQ2xDLEtBQUMsT0FBTyxVQUFVO1FBQ2xCLEtBQUMsY0FBYyxRQUFRLFVBQVUsS0FBQyxnQkFBZ0I7UUFDbEQsS0FBQyxZQUFjLE1BQVEsVUFBVSxLQUFDO1FBRWxDLEtBQUMsY0FBYyxLQUFDLFFBQVEsS0FBQyxNQUFNLEtBQUMsT0FBTyxLQUFDO1FBQ3hDLEtBQUMsY0FBYyxLQUFDLE1BQU0sS0FBQztRQUV2QixLQUFDLE9BQU8sR0FBRyxTQUFTLEtBQUM7UUFDckIsS0FBQyxPQUFPLE9BQU8sU0FBUyxLQUFRLE1BQU0sUUFBUSxPQUFPO1FBQ3JELEtBQUMsT0FBTyxPQUFPLFNBQVMsUUFBUSxNQUFNLFFBQVEsT0FBTztRQUVyRCxLQUFLLE1BQU0sUUFBUTtRQUVuQixLQUFDLFFBQVEsU0FBUyxLQUFnQjtRQUNsQyxLQUFDLFFBQVEsU0FBUyxRQUFnQjtRQUNsQyxLQUFDLFFBQVEsU0FBUyxjQUFnQjtRQUNsQyxLQUFDLFFBQVEsU0FBUyxlQUFnQjtRQUVsQyxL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
