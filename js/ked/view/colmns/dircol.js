var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var dircol

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import belt from "../../edit/tool/belt.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import config from "../../util/config.js"

import view from "../base/view.js"
import knob from "../base/knob.js"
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
        this["focusTree"] = this["focusTree"].bind(this)
        this["rename"] = this["rename"].bind(this)
        this["onReveal"] = this["onReveal"].bind(this)
        this["onContextChoice"] = this["onContextChoice"].bind(this)
        this["onContext"] = this["onContext"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["setRoot"] = this["setRoot"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        this["onCrumbsAction"] = this["onCrumbsAction"].bind(this)
        this["onFocus"] = this["onFocus"].bind(this)
        this["stop"] = this["stop"].bind(this)
        dircol.__super__.constructor.call(this,screen,'dircol',features)
        this.isVisible = false
        this.contextItem = null
        this.pointerType = 'pointer'
        this.knob = new knob(screen,`${this.name}_knob`)
        this.crumbs = new crumbs(screen,`${this.name}_crumbs`)
        this.dirtree = new dirtree(screen,`${this.name}_dirtree`,['scroll'])
        this.shelf = new shelf(screen,`${this.name}_shelf`)
        this.mouseItems = [this.knob,this.shelf,this.crumbs,this.dirtree]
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
        this.knob.setColor('bg',bg)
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

    dircol.prototype["setRoot"] = function (path)
    {
        if (_k_.empty(path))
        {
            return
        }
        path = slash.absolute(path,process.cwd())
        path = slash.tilde(path)
        this.crumbs.set(path)
        this.dirtree.setRoot(path,{redraw:true})
        return ked.session.set('dircol▸root',path)
    }

    dircol.prototype["layout"] = function (x, y, w, h)
    {
        var sr

        sr = _k_.min(this.shelf.rows(),h - 2)
        sr = _k_.max(0,sr)
        this.shelf.layout(x,y,w,sr)
        this.crumbs.layout(x,y + sr,w,1)
        this.dirtree.layout(x,y + sr + 1,w,h - sr - 1)
        this.knob.layout(x + w - 1,y + sr + 1,1,h - sr - 1)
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
        this.knob.draw()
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

    dircol.prototype["onResize"] = function ()
    {
        return this.knob.doDrag = true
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9kaXJjb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLOztPQUNMLFdBQVA7O09BQ08sWUFBWjtPQUFrQixZQUFsQjtPQUF3QixZQUF4Qjs7T0FDWSxhQUFYOztPQUNXLFdBQWY7T0FBb0IsV0FBcEI7T0FBeUIsYUFBekI7T0FBZ0MsWUFBaEM7O09BQ2UsY0FBZjs7T0FDZSxjQUFBO09BQVEsWUFBQTs7O0FBRTdCLFVBQUQ7O3VCQUFRO2FBRUosUUFBRyxRQUFRLFFBQU87O1FBQVI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVBLE9BQU8sU0FBUztRQUV0QixLQUFDLFlBQVk7UUFFYixLQUFDLGNBQWM7UUFDZixLQUFDLGNBQWM7UUFFZixLQUFDLFdBQWMsS0FBUSxVQUFVLEtBQUM7UUFDbEMsS0FBQyxhQUFjLE9BQVEsVUFBVSxLQUFDO1FBQ2xDLEtBQUMsY0FBYyxRQUFRLFVBQVUsS0FBQyxnQkFBZ0I7UUFDbEQsS0FBQyxZQUFjLE1BQVEsVUFBVSxLQUFDO1FBRWxDLEtBQUMsY0FBYyxLQUFDLEtBQUssS0FBQyxNQUFNLEtBQUMsT0FBTyxLQUFDO1FBQ3JDLEtBQUMsY0FBYyxLQUFDLE1BQU0sS0FBQztRQUV2QixLQUFDLE9BQU8sR0FBRyxTQUFTLEtBQUM7UUFDckIsS0FBQyxPQUFPLFNBQVMsS0FBUSxNQUFNLFFBQVEsT0FBTztRQUM5QyxLQUFDLE9BQU8sU0FBUyxRQUFRLE1BQU0sUUFBUSxPQUFPO1FBRTlDLEtBQUssTUFBTSxRQUFRO1FBRW5CLEtBQUMsUUFBUSxTQUFTLEtBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLFFBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGNBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGVBQWdCO1FBRWxDLEtBQUMsUUFBUSxPQUFPLFNBQVMsS0FBUztRQUVsQyxLQUFDLE1BQU0sVUFBVSxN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
