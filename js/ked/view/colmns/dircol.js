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
import crumbs from "../base/crumbs.js"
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
        this["onCrumbsAction"] = this["onCrumbsAction"].bind(this)
        this["onFocus"] = this["onFocus"].bind(this)
        this["stop"] = this["stop"].bind(this)
        dircol.__super__.constructor.call(this,screen,'dircol',features)
        this.isVisible = false
        this.contextItem = null
        this.pointerType = 'pointer'
        this.resizer = new resizer(screen,`${this.name}_resizer`,'vertical')
        this.crumbs = new crumbs(screen,`${this.name}_crumbs`)
        this.dirtree = new dirtree(screen,`${this.name}_dirtree`,['scroll'])
        this.shelf = new shelf(screen,`${this.name}_shelf`)
        this.mouseItems = [this.resizer,this.shelf,this.crumbs,this.dirtree]
        this.wheelItems = [this.shelf,this.dirtree]
        this.crumbs.on('action',this.onCrumbsAction)
        this.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
        this.crumbs.setColor('hover',theme.dirtree.crumbs.hover)
        bg = theme.dirtree.bg
        this.dirtree.setColor('bg',bg)
        this.dirtree.setColor('empty',bg)
        this.dirtree.setColor('cursor_main',bg)
        this.dirtree.setColor('cursor_empty',bg)
        this.dirtree.scroll.setColor('bg',bg)
        this.shelf.setColors(theme.shelf.bg)
        this.resizer.setColor('bg',bg)
        this.resizer.on('resize',this.onResizer)
        this.crumbs.setColor('empty',theme.gutter.bg)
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
            return this.crumbs.setColor('bg',theme.crumbs.bg)
        }
        else
        {
            return this.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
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

    dircol.prototype["onCrumbsAction"] = function (action, path)
    {
        if (action === 'click')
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
        this.crumbs.set(path)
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
        var current, depth, fresh, item, keep, rel, root, _194_39_

        depth = config.get('dirtree.maxFollowDepth',Infinity)
        if (!(_k_.isNum(depth)) || depth !== depth)
        {
            depth = Infinity
        }
        current = ((_194_39_=this.dirtree.currentRoot) != null ? _194_39_ : '')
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
        this.crumbs.layout(x,y + sr,w,1)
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
        this.cells.fill_rect(0,sr,-1,sr,' ',null,this.crumbs.color.empty)
        this.shelf.draw()
        this.crumbs.draw()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9kaXJjb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07O09BQ1gsV0FBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixjQUFwQjtPQUE0QixhQUE1QjtPQUFtQyxZQUFuQzs7T0FDZSxjQUFmOztPQUNlLGNBQUE7T0FBUSxZQUFBOzs7QUFFN0IsVUFBRDs7dUJBQVE7YUFFSixRQUFHLFFBQVEsUUFBTzs7UUFBUjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzsrQ0FFQSxPQUFPLFNBQVM7UUFFdEIsS0FBQyxZQUFZO1FBRWIsS0FBQyxjQUFjO1FBQ2YsS0FBQyxjQUFjO1FBRWYsS0FBQyxjQUFjLFFBQVEsVUFBVSxLQUFDLGVBQWU7UUFDakQsS0FBQyxhQUFjLE9BQVEsVUFBVSxLQUFDO1FBQ2xDLEtBQUMsY0FBYyxRQUFRLFVBQVUsS0FBQyxnQkFBZ0I7UUFDbEQsS0FBQyxZQUFjLE1BQVEsVUFBVSxLQUFDO1FBRWxDLEtBQUMsY0FBYyxLQUFDLFFBQVEsS0FBQyxNQUFNLEtBQUMsT0FBTyxLQUFDO1FBQ3hDLEtBQUMsY0FBYyxLQUFDLE1BQU0sS0FBQztRQUV2QixLQUFDLE9BQU8sR0FBRyxTQUFTLEtBQUM7UUFDckIsS0FBQyxPQUFPLFNBQVMsS0FBUSxNQUFNLFFBQVEsT0FBTztRQUM5QyxLQUFDLE9BQU8sU0FBUyxRQUFRLE1BQU0sUUFBUSxPQUFPO1FBRTlDLEtBQUssTUFBTSxRQUFRO1FBRW5CLEtBQUMsUUFBUSxTQUFTLEtBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLFFBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGNBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGVBQWdCO1FBRWxDLEtBQUMsUUFBUSxPQUFPLFNBQVMsS0FBUztRQUVsQyxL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
