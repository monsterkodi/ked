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
        this["close"] = this["close"].bind(this)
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
        this["projectRoot"] = this["projectRoot"].bind(this)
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
        this.dirtree = new dirtree(screen,`${this.name}_dirtree`,['scroll'])
        this.shelf = new shelf(screen,`${this.name}_shelf`)
        this.mouseItems = [this.resizer,this.shelf,this.crumps,this.dirtree]
        this.wheelItems = [this.shelf,this.dirtree]
        this.crumps.dirOnly = true
        this.crumps.on('action',this.onCrumpsAction)
        this.crumps.crumbs.setColor('bg',theme.dirtree.crumbs.bg)
        this.crumps.crumbs.setColor('hover',theme.dirtree.crumbs.hover)
        this.crumps.setColor('empty',theme.gutter.bg)
        bg = theme.dirtree.bg
        this.dirtree.setColor('bg',bg)
        this.dirtree.setColor('empty',bg)
        this.dirtree.setColor('cursor_main',bg)
        this.dirtree.setColor('cursor_empty',bg)
        this.dirtree.scroll.setColor('bg',bg)
        this.shelf.setColors(theme.shelf.bg)
        this.resizer.setColor('bg',bg)
        this.resizer.on('resize',this.onResizer)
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
        allow = config.get('dirtree.allowContextMenu',[])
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
        return [icons.edit + ' ',icons.copy + ' ',icons.dir_open + " ",icons.trash + ' ']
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
        return this.following = this.queuedFollow(this.following,file,{restored:ked.restoring})
    }

    dircol.prototype["queuedFollow"] = async function (prev, file, opt)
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
            return await this.follow(file,opt)
        }
        catch (err)
        {
            console.error('dircol.follow',err)
        }
    }

    dircol.prototype["follow"] = async function (file, opt)
    {
        var current, depth, fresh, item, keep, prj, rel, root, _190_25_, _199_39_

        if (((_190_25_=(opt != null ? opt.restored : undefined)) != null ? _190_25_ : ked.restoring))
        {
            if (item = this.dirtree.itemForPath(file))
            {
                this.dirtree.highlight(this.dirtree.rowForChoice(item))
                this.dirtree.redraw()
            }
            return
        }
        depth = config.get('dirtree.maxFollowDepth',Infinity)
        if (!(_k_.isNum(depth)) || depth !== depth)
        {
            depth = Infinity
        }
        current = ((_199_39_=this.dirtree.currentRoot) != null ? _199_39_ : '')
        prj = await this.projectRoot(file)
        keep = config.get('dirtree.followKeepRoot',true) && !_k_.empty((current)) && this.isBelow(current,prj) && this.isBelow(file,current) && file !== current
        root = (keep ? current : await this.followRoot(file,depth,prj))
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

    dircol.prototype["projectRoot"] = async function (file)
    {
        var home, root

        root = await nfs.prj(file)
        if (_k_.empty((root)) || root === '/')
        {
            home = slash.home()
            root = ((!_k_.empty((home)) && file.startsWith(home + '/')) ? home : '/')
        }
        return root
    }

    dircol.prototype["isBelow"] = function (p, dir)
    {
        return p === dir || dir === '/' || p.startsWith(dir + '/')
    }

    dircol.prototype["followRoot"] = async function (file, depth = Infinity, prj)
    {
        var dir, i, root, top, up

        dir = slash.dir(file)
        root = prj
        if (_k_.empty(root))
        {
            root = await this.projectRoot(file)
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
                case icons.edit:
                    return this.rename()

                case icons.copy:
                    return post.emit('file.duplicate',current.path)

                case icons.dir_open:
                    dir = current.path
                    if (current.type === 'file')
                    {
                        dir = slash.dir(dir)
                    }
                    return post.emit('file.new_folder',dir)

                case icons.trash:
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

    dircol.prototype["close"] = function ()
    {
        if (this.active)
        {
            return this.onToggle()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9kaXJjb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07O09BQ1gsV0FBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixjQUFwQjtPQUE0QixhQUE1QjtPQUFtQyxZQUFuQzs7T0FDZSxjQUFmOztPQUNlLGNBQUE7T0FBUSxZQUFBOzs7QUFFN0IsVUFBRDs7dUJBQVE7YUFFSixRQUFHLFFBQVEsUUFBTzs7UUFBUjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVBLE9BQU8sU0FBUztRQUV0QixLQUFDLFlBQVk7UUFFYixLQUFDLGNBQWM7UUFDZixLQUFDLGNBQWM7UUFFZixLQUFDLGNBQWMsUUFBUSxVQUFVLEtBQUMsZUFBZTtRQUNqRCxLQUFDLGFBQWMsT0FBUSxVQUFVLEtBQUM7UUFDbEMsS0FBQyxjQUFjLFFBQVEsVUFBVSxLQUFDLGdCQUFnQjtRQUNsRCxLQUFDLFlBQWMsTUFBUSxVQUFVLEtBQUM7UUFFbEMsS0FBQyxjQUFjLEtBQUMsUUFBUSxLQUFDLE1BQU0sS0FBQyxPQUFPLEtBQUM7UUFDeEMsS0FBQyxjQUFjLEtBQUMsTUFBTSxLQUFDO1FBRXZCLEtBQUMsT0FBTyxVQUFVO1FBQ2xCLEtBQUMsT0FBTyxHQUFHLFNBQVMsS0FBQztRQUNyQixLQUFDLE9BQU8sT0FBTyxTQUFTLEtBQVEsTUFBTSxRQUFRLE9BQU87UUFDckQsS0FBQyxPQUFPLE9BQU8sU0FBUyxRQUFRLE1BQU0sUUFBUSxPQUFPO1FBQ3JELEtBQUMsT0FBYyxTQUFTLFFBQVEsTUFBTSxPQUFPO1FBRTdDLEtBQUssTUFBTSxRQUFRO1FBRW5CLEtBQUMsUUFBUSxTQUFTLEtBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLFFBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGNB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
