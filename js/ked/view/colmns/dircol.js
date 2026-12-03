var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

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


dircol = (function ()
{
    _k_.extend(dircol, view)
    function dircol (screen, editor, features)
    {
        this.editor = editor
    
        var bg, root

        this["onKey"] = this["onKey"].bind(this)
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
        this["stop"] = this["stop"].bind(this)
        dircol.__super__.constructor.call(this,screen,'dircol',features)
        this.isVisible = false
        this.contextItem = null
        this.pointerType = 'pointer'
        this.knob = new knob(screen,`${this.name}_knob`)
        this.crumbs = new crumbs(screen,`${this.name}_crumbs`)
        this.dirtree = new dirtree(screen,`${this.name}_dirtree`,['scroll'])
        this.mouseItems = [this.knob,this.crumbs,this.dirtree]
        this.wheelItems = [this.dirtree]
        this.crumbs.on('action',this.onCrumbsAction)
        bg = theme.dirtree.bg
        this.dirtree.setColor('bg',bg)
        this.dirtree.setColor('empty',bg)
        this.dirtree.setColor('cursor_main',bg)
        this.dirtree.setColor('cursor_empty',bg)
        this.dirtree.scroll.setColor('bg',bg)
        this.knob.setColor('bg',bg)
        this.crumbs.setColor('empty',theme.gutter.bg)
        post.on('dircol.reveal',this.onReveal)
        post.on('dircol.resize',this.onResize)
        post.on('dircol.toggle',this.onToggle)
        post.on('dircol.show',this.onShow)
        post.on('dircol.root',this.setRoot)
        post.on('dircol.focus',this.focusTree)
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
        post.removeListener('session.merge',this.onSessionMerge)
        return this.dirtree.stop()
    }

    dircol["isParentItem"] = function (item)
    {
        return !_k_.empty((item != null ? item.tilde : undefined)) && item.tilde.endsWith('..')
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
            this.show()
        }
        return ked.session.set('dircol',recent.dircol)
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
        this.crumbs.layout(x,y,w,1)
        this.dirtree.layout(x,y + 1,w,h - 1)
        this.knob.layout(x + w - 1,y + 1,1,h - 1)
        return dircol.__super__.layout.call(this,x,y,w,h)
    }

    dircol.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed() || !this.active)
        {
            return
        }
        this.cells.fill_rect(0,1,-1,-1,' ',null,this.dirtree.color.bg)
        this.cells.fill_rect(0,0,-1,0,' ',null,this.crumbs.color.empty)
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
        ox = belt.numIndent(current.tilde) + 2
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

    dircol.prototype["onKey"] = function (key, event)
    {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlyY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9kaXJjb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLOztPQUNMLFdBQVA7O09BQ08sWUFBWjtPQUFrQixZQUFsQjtPQUF3QixZQUF4Qjs7T0FDWSxhQUFYOztPQUNXLFdBQWY7T0FBb0IsV0FBcEI7T0FBeUIsYUFBekI7T0FBZ0MsWUFBaEM7O09BQ2UsY0FBZjs7T0FDZSxjQUFBOzs7QUFFckIsVUFBRDs7dUJBQVE7YUFFSixRQUFHLFFBQVEsUUFBTzs7UUFBUjs7Ozs7Ozs7Ozs7Ozs7Ozs7OzsrQ0FFQSxPQUFPLFNBQVM7UUFFdEIsS0FBQyxZQUFZO1FBRWIsS0FBQyxjQUFjO1FBQ2YsS0FBQyxjQUFjO1FBRWYsS0FBQyxXQUFjLEtBQVEsVUFBVSxLQUFDO1FBQ2xDLEtBQUMsYUFBYyxPQUFRLFVBQVUsS0FBQztRQUNsQyxLQUFDLGNBQWMsUUFBUSxVQUFVLEtBQUMsZ0JBQWdCO1FBRWxELEtBQUMsY0FBYyxLQUFDLEtBQUssS0FBQyxPQUFPLEtBQUM7UUFDOUIsS0FBQyxjQUFjLEtBQUM7UUFFaEIsS0FBQyxPQUFPLEdBQUcsU0FBUyxLQUFDO1FBRXJCLEtBQUssTUFBTSxRQUFRO1FBRW5CLEtBQUMsUUFBUSxTQUFTLEtBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLFFBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGNBQWdCO1FBQ2xDLEtBQUMsUUFBUSxTQUFTLGVBQWdCO1FBRWxDLEtBQUMsUUFBUSxPQUFPLFNBQVMsS0FBUztRQUVsQyxLQUFDLEtBQVEsU0FBUyxLQUFnQjtRQUVsQyxLQUFDLE9BQVEsU0FBUyxRQUFnQixNQUFNLE9BQU87UUFFL0MsS0FBSyxHQUFHLGdCQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxnQkFBZ0IsS0FBQztRQUN6QixLQUFLLEdBQUcsZ0JBQWdCLEtBQUM7UUFDekIsS0FBSyxHQUFHLGNBQWdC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
//# sourceURL=../../../../kode/ked/view/colmns/dircol.kode
