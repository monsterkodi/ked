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
        var current, depth, fresh, item, keep, prj, rel, root, _192_25_, _201_39_

        if (((_192_25_=(opt != null ? opt.restored : undefined)) != null ? _192_25_ : ked.restoring))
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
        current = ((_201_39_=this.dirtree.currentRoot) != null ? _201_39_ : '')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9kaXJjb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07O09BQ1gsV0FBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixjQUFwQjtPQUE0QixhQUE1QjtPQUFtQyxZQUFuQzs7T0FDZSxjQUFmOztPQUNlLGNBQUE7T0FBUSxZQUFBOzs7QUFFN0IsVUFBRDs7dUJBQVE7YUFFSixRQUFHLFFBQVEsUUFBTzs7UUFBUjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVBLE9BQU8sU0FBUztRQUV0QixLQUFDLFlBQVk7UUFFYixLQUFDLGNBQWM7UUFDZixLQUFDLGNBQWM7UUFFZixLQUFDLGNBQWMsUUFBUSxVQUFVLEtBQUMsZUFBZTtRQUNqRCxLQUFDLGFBQWMsT0FBUSxVQUFVLEtBQUM7UUFDbEMsS0FBQyxPQUFPLFVBQVU7UUFDbEIsS0FBQyxjQUFjLFFBQVEsVUFBVSxLQUFDLGdCQUFnQjtRQUNsRCxLQUFDLFlBQWMsTUFBUSxVQUFVLEtBQUM7UUFFbEMsS0FBQyxjQUFjLEtBQUMsUUFBUSxLQUFDLE1BQU0sS0FBQyxPQUFPLEtBQUM7UUFDeEMsS0FBQyxjQUFjLEtBQUMsTUFBTSxLQUFDO1FBRXZCLEtBQUMsT0FBTyxHQUFHLFNBQVMsS0FBQztRQUNyQixLQUFDLE9BQU8sT0FBTyxTQUFTLEtBQVEsTUFBTSxRQUFRLE9BQU87UUFDckQsS0FBQyxPQUFPLE9BQU8sU0FBUyxRQUFRLE1BQU0sUUFBUSxPQUFPO1FBRXJELEtBQUssTUFBTSxRQUFRO1FBRW5CLEtBQUMsUUFBUSxTQUFTLEtBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLFFBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGNBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGVBQWdCO1FBRWxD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
