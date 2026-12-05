var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}}

var dirtree

import kxk from "../../../kxk.js"
let kutil = kxk.kutil
let kseg = kxk.kseg
let kstr = kxk.kstr
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs
let watcher = kxk.watcher

import prjcts from "../../index/prjcts.js"

import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import git from "../../util/git.js"
import diritem from "../../util/diritem.js"

import filterchoice from "../menu/filterchoice.js"

import rgxs from './quicky.json' with { type : "json" }

dirtree = (function ()
{
    _k_.extend(dirtree, filterchoice)
    function dirtree (screen, name, features)
    {
        this["itemAtEvent"] = this["itemAtEvent"].bind(this)
        this["itemIndexForPath"] = this["itemIndexForPath"].bind(this)
        this["itemForPath"] = this["itemForPath"].bind(this)
        this["indexOfOpenFile"] = this["indexOfOpenFile"].bind(this)
        this["drawSelections"] = this["drawSelections"].bind(this)
        this["selectParent"] = this["selectParent"].bind(this)
        this["selectOpenSiblingAboveOrParent"] = this["selectOpenSiblingAboveOrParent"].bind(this)
        this["selectNextKeepOffset"] = this["selectNextKeepOffset"].bind(this)
        this["selectPrevKeepOffset"] = this["selectPrevKeepOffset"].bind(this)
        this["set"] = this["set"].bind(this)
        this["closeDir"] = this["closeDir"].bind(this)
        this["emitAction"] = this["emitAction"].bind(this)
        this["setState"] = this["setState"].bind(this)
        this["refresh"] = this["refresh"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        this["restoreSessionState"] = this["restoreSessionState"].bind(this)
        this["openDirItems"] = this["openDirItems"].bind(this)
        this["openDir"] = this["openDir"].bind(this)
        this["dirItems"] = this["dirItems"].bind(this)
        this["setRoot"] = this["setRoot"].bind(this)
        this["openRelPath"] = this["openRelPath"].bind(this)
        this["reveal"] = this["reveal"].bind(this)
        this["queuedReveal"] = this["queuedReveal"].bind(this)
        this["onReveal"] = this["onReveal"].bind(this)
        this["revealEditorFile"] = this["revealEditorFile"].bind(this)
        this["selectEditorFile"] = this["selectEditorFile"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["onFileChange"] = this["onFileChange"].bind(this)
        this["applyGitStatusCache"] = this["applyGitStatusCache"].bind(this)
        this["onGitStatus"] = this["onGitStatus"].bind(this)
        this["stop"] = this["stop"].bind(this)
        dirtree.__super__.constructor.call(this,screen,name,features)
        this.state.syntax.setRgxs(rgxs)
        post.on('session.merge',this.onSessionMerge)
        post.on('file.change',this.onFileChange)
        post.on('git.status',this.onGitStatus)
        this.frontRoundOffset = 0
        this.refreshTimer = null
        this.revealing = null
    }

    dirtree.prototype["stop"] = function ()
    {
        if (this.refreshTimer)
        {
            clearTimeout(this.refreshTimer)
        }
        this.refreshTimer = null
        post.removeListener('session.merge',this.onSessionMerge)
        post.removeListener('file.change',this.onFileChange)
        return post.removeListener('git.status',this.onGitStatus)
    }

    dirtree.prototype["onGitStatus"] = function (status)
    {
        var file, foundChange, inRepo, item, redraw

        var list = _k_.list(this.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            inRepo = status.gitDir === '/' || slash.samePath(item.path,status.gitDir) || item.path.startsWith(status.gitDir + '/')
            if (!inRepo)
            {
                continue
            }
            if (item.tilde.endsWith('..'))
            {
                continue
            }
            else if (item.type === 'dir')
            {
                foundChange = false
                if (_k_.in(item.path,status.dirs))
                {
                    for (file in status.files)
                    {
                        if (file.startsWith(item.path))
                        {
                            item.modified = true
                            this.tilde(item)
                            redraw = true
                            foundChange = true
                            break
                        }
                    }
                }
                if (item.modified && !foundChange)
                {
                    delete item.modified
                    this.tilde(item)
                    redraw = true
                }
            }
            else
            {
                if (_k_.in(item.path,status.changed))
                {
                    item.modified = true
                    this.tilde(item)
                    redraw = true
                }
                if (_k_.in(item.path,status.added))
                {
                    item.added = true
                    this.tilde(item)
                    redraw = true
                }
                if (item.modified && !(_k_.in(item.path,status.changed)) || item.added && !(_k_.in(item.path,status.added)))
                {
                    if (!(_k_.in(item.path,status.changed)))
                    {
                        delete item.modified
                    }
                    if (!(_k_.in(item.path,status.added)))
                    {
                        delete item.added
                    }
                    this.tilde(item)
                    redraw = true
                }
            }
        }
        if (redraw)
        {
            this.set(this.items,this.currentIndex())
            return this.redraw()
        }
    }

    dirtree.prototype["applyGitStatusCache"] = function ()
    {
        var gitDir, status

        for (gitDir in git.statusCache)
        {
            status = git.statusCache[gitDir]
            this.onGitStatus(status)
        }
    }

    dirtree.prototype["onFileChange"] = function (info)
    {
        if (!info.path.startsWith(this.currentRoot))
        {
            return
        }
        switch (info.change)
        {
            case 'create':
            case 'delete':
            case 'rename':
                return this.refresh()

        }

    }

    dirtree.prototype["onMouseLeave"] = function (event)
    {
        return this.selectEditorFile()
    }

    dirtree.prototype["selectEditorFile"] = function ()
    {
        var file, item, row

        file = ked.currentFile
        if (item = this.itemForPath(file))
        {
            row = this.rowForChoice(item)
            return this.highlight(row)
        }
    }

    dirtree.prototype["revealEditorFile"] = async function ()
    {
        var file

        if (file = ked.currentFile)
        {
            return await this.onReveal(file,false)
        }
    }

    dirtree.prototype["onReveal"] = async function (p, focus = true)
    {
        var prev

        prev = this.revealing
        this.revealing = this.queuedReveal(prev,p,focus)
        await this.revealing
        return this.selectEditorFile()
    }

    dirtree.prototype["queuedReveal"] = async function (prev, p, focus)
    {
        if (prev)
        {
            try
            {
                await prev
            }
            catch (err)
            {
                console.error('dirtree.reveal',err)
            }
        }
        return await this.reveal(p,focus)
    }

    dirtree.prototype["reveal"] = async function (p, focus)
    {
        var ddd, item, pd, rel

        if (item = this.itemForPath(p))
        {
            this.select(item)
        }
        else
        {
            pd = slash.dir(p)
            if (item = this.itemForPath(pd))
            {
                if (!item.open)
                {
                    await this.openDir(item)
                }
            }
            else
            {
                ddd = prjcts.dir(p)
                rel = slash.relative(pd,ddd)
                await this.setRoot(ddd)
                await this.openRelPath(rel)
            }
        }
        if (focus)
        {
            return this.grabFocus()
        }
        else
        {
            return this.redraw()
        }
    }

    dirtree.prototype["openRelPath"] = async function (rel)
    {
        var idx, pi, pth, spl, sub

        spl = slash.split(rel)
        var list = _k_.list(spl)
        for (idx = 0; idx < list.length; idx++)
        {
            sub = list[idx]
            pth = slash.path(this.currentRoot,spl.slice(0, typeof idx === 'number' ? idx+1 : Infinity).join('/'))
            pi = this.itemForPath(pth)
            if (!pi)
            {
                return
            }
            await this.openDir(pi)
        }
    }

    dirtree.prototype["setRoot"] = async function (path, opt)
    {
        var dir, item, items, parent, _190_29_

        opt = (opt != null ? opt : {})
        dir = slash.untilde(path)
        watcher.watch(dir,{recursive:false})
        items = await this.dirItems(dir,'dirtree.setRoot')
        this.currentRoot = dir
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.depth = 0
            this.tilde(item)
        }
        items.sort((function (a, b)
        {
            return this.weight(a) - this.weight(b)
        }).bind(this))
        parent = slash.dir(dir)
        if (parent)
        {
            items.unshift({type:'dir',file:slash.name(parent),path:parent,tilde:' ' + diritem.iconSpace(icons.dir) + '..'})
        }
        this.set(items,((_190_29_=opt.index) != null ? _190_29_ : 0))
        this.applyGitStatusCache()
        await this.restoreSessionState(opt)
        if (opt.redraw)
        {
            return post.emit('redraw')
        }
    }

    dirtree.prototype["dirItems"] = async function (dir, info)
    {
        var items

        try
        {
            items = await nfs.list(dir,{recursive:false})
            return items
        }
        catch (err)
        {
            console.error(`list error -- ${info}`,err)
            return
        }
    }

    dirtree.prototype["openDir"] = async function (dirItem, opt)
    {
        if (_k_.empty(dirItem))
        {
            return
        }
        if (dirItem.opening)
        {
            await dirItem.opening
            if ((opt != null ? opt.redraw : undefined))
            {
                this.redraw()
            }
            return
        }
        if (dirItem.open)
        {
            return
        }
        dirItem.opening = this.openDirItems(dirItem,opt)
        await dirItem.opening
        return delete dirItem.opening
    }

    dirtree.prototype["openDirItems"] = async function (dirItem, opt)
    {
        var depth, index, item, items, state

        opt = (opt != null ? opt : {})
        dirItem.open = true
        watcher.watch(dirItem.path,{recursive:false})
        items = await this.dirItems(dirItem.path,'dirtree.openDir')
        dirItem.tilde = dirItem.tilde.replace(icons.dir_close,icons.dir_open)
        state = ked.session.get(this.name,{})
        depth = dirItem.depth + 1
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.depth = depth
            this.tilde(item)
        }
        items.sort((function (a, b)
        {
            return this.weight(a) - this.weight(b)
        }).bind(this))
        index = this.items.indexOf(dirItem)
        kutil.insert(this.items,index + 1,items)
        if ((opt.index != null))
        {
            index = opt.index
        }
        else if ((opt.select != null))
        {
            index = this.items.indexOf(opt.select)
        }
        this.set(this.items,index)
        this.applyGitStatusCache()
        ked.session.set(`${this.name}▸open▸${dirItem.path}`,'✔')
        git.status(dirItem.path)
        var list1 = _k_.list(items)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            item = list1[_b_]
            if (item.type === 'dir' && (state.open != null ? state.open[item.path] : undefined))
            {
                if (_k_.empty(opt.select) && _k_.empty(opt.index))
                {
                    opt.select = dirItem
                }
                await this.openDir(item,opt)
            }
        }
        if (opt.redraw)
        {
            return this.redraw()
        }
    }

    dirtree.prototype["restoreSessionState"] = async function (opt)
    {
        var key, state, value

        opt = (opt != null ? opt : {})
        opt.redraw = true
        state = ked.session.get(this.name,{})
        if (_k_.empty(state.open))
        {
            return
        }
        for (key in state.open)
        {
            value = state.open[key]
            if (key.startsWith(this.currentRoot))
            {
                await this.openDir(this.itemForPath(key),opt)
            }
        }
    }

    dirtree.prototype["onSessionMerge"] = function (recent)
    {
        return this.setState(recent[this.name])
    }

    dirtree.prototype["refresh"] = function ()
    {
        if (this.refreshTimer)
        {
            clearTimeout(this.refreshTimer)
        }
        return this.refreshTimer = setTimeout(((function ()
        {
            return this.setRoot(this.currentRoot,{redraw:true,index:this.currentIndex()})
        }).bind(this)),50)
    }

    dirtree.prototype["setState"] = function (state)
    {
        if (_k_.empty(state))
        {
            return
        }
        if (!(_k_.isObj(state)))
        {
            return
        }
        return ked.session.set(this.name,state)
    }

    dirtree.prototype["emitAction"] = function (action, choice, event)
    {
        if (action === 'hover')
        {
            this.grabFocus()
            if ((event.alt || event.cmd) && choice.type === 'file')
            {
                post.emit('quicky',choice.path)
            }
            return
        }
        if (action === 'cmd+delete')
        {
            if (choice.type === 'file')
            {
                post.emit('file.trash',choice.path)
            }
            return
        }
        switch (choice.type)
        {
            case 'dir':
                switch (action)
                {
                    case 'click':
                    case 'space':
                        if (event.button === 'right')
                        {
                            return
                        }
                        if (action === 'click' && event.mods || choice.tilde.endsWith('..'))
                        {
                            return post.emit('dircol.root',choice.path)
                        }
                        if (!choice.open)
                        {
                            this.openDir(choice,{redraw:true})
                        }
                        else
                        {
                            this.closeDir(choice)
                        }
                        return

                    case 'right':
                        if (choice.tilde.endsWith('..'))
                        {
                            return this.moveSelection('down')
                        }
                        if (!choice.open)
                        {
                            this.openDir(choice,{redraw:true})
                        }
                        else
                        {
                            this.selectNextKeepOffset()
                        }
                        return

                    case 'left':
                        if (choice.tilde.endsWith('..'))
                        {
                            return
                        }
                        if (choice.open)
                        {
                            this.closeDir(choice,{redraw:true})
                        }
                        else
                        {
                            this.selectPrevKeepOffset()
                        }
                        return

                    case 'delete':
                    case 'esc':
                        if (choice.tilde.endsWith('..'))
                        {
                            return
                        }
                        if (!choice.open)
                        {
                            this.selectOpenSiblingAboveOrParent()
                        }
                        if (choice.open)
                        {
                            this.closeDir(choice,{redraw:true})
                        }
                        return

                    case 'doubleclick':
                    case 'return':
                        return post.emit('dircol.root',choice.path)

                }

                break
            case 'file':
                switch (action)
                {
                    case 'left':
                        return this.selectPrevKeepOffset()

                    case 'right':
                        return this.selectNextKeepOffset()

                    case 'delete':
                    case 'esc':
                        return this.selectParent()

                    case 'drag':
                    case 'space':
                        return post.emit('quicky',choice.path)

                    case 'click':
                    case 'return':
                        if ((event != null ? event.button : undefined) === 'right')
                        {
                            return
                        }
                        return post.emit('file.open',choice.path)

                }

                break
        }

        return dirtree.__super__.emitAction.call(this,action,choice,event)
    }

    dirtree.prototype["closeDir"] = function (dirItem, opt)
    {
        var index, numChildren

        if (_k_.empty(dirItem))
        {
            return
        }
        opt = (opt != null ? opt : {})
        dirItem.open = false
        dirItem.tilde = dirItem.tilde.replace(icons.dir_open,icons.dir_close)
        index = this.items.indexOf(dirItem)
        numChildren = 0
        while (index + numChildren + 1 < this.items.length && this.items[index + numChildren + 1].path.startsWith(dirItem.path))
        {
            numChildren += 1
        }
        kutil.replace(this.items,index + 1,numChildren,[])
        this.set(this.items,index)
        ked.session.del(`${this.name}▸open▸${dirItem.path}`)
        if (opt.redraw)
        {
            return post.emit('redraw')
        }
    }

    dirtree.prototype["set"] = function (items, index = 0)
    {
        var oldTop

        oldTop = this.state.s.view[1]
        dirtree.__super__.set.call(this,items,'tilde')
        this.state.setView([0,oldTop])
        this.state.selectLine(index)
        return this.state.setMainCursor(0,index)
    }

    dirtree.prototype["selectPrevKeepOffset"] = function ()
    {
        this.selectPrev()
        if (this.current().type === 'file')
        {
            post.emit('quicky',this.current().path)
        }
        return this.state.setView([0,this.state.s.view[1] - 1])
    }

    dirtree.prototype["selectNextKeepOffset"] = function ()
    {
        if (this.current().type === 'file' && ked.currentFile !== this.current().path)
        {
            post.emit('quicky',this.current().path)
            return
        }
        this.selectNext()
        if (this.current().type === 'file')
        {
            post.emit('quicky',this.current().path)
        }
        return this.state.setView([0,this.state.s.view[1] + 1])
    }

    dirtree.prototype["selectOpenSiblingAboveOrParent"] = function ()
    {
        var index

        index = this.fuzzied.indexOf(this.current())
        index -= 1
        while (index > 0 && this.fuzzied[index].depth >= this.current().depth && !this.fuzzied[index].open)
        {
            index -= 1
        }
        this.state.selectLine(index)
        return this.state.setMainCursor(0,index)
    }

    dirtree.prototype["selectParent"] = function ()
    {
        var index

        index = this.fuzzied.indexOf(this.current())
        index -= 1
        while (index > 0 && this.fuzzied[index].depth >= this.current().depth)
        {
            index -= 1
        }
        this.state.selectLine(index)
        return this.state.setMainCursor(0,index)
    }

    dirtree.prototype["drawSelections"] = function ()
    {
        var bg, li, x, xs, y

        if (li = this.indexOfOpenFile())
        {
            bg = theme.gutter.bg
            y = li - this.state.s.view[1]
            if (y < this.cells.rows && li < this.state.s.lines.length)
            {
                xs = kseg.headCount(this.state.s.lines[li],' ')
                this.cells.set(xs - 1 - this.state.s.view[0],y,'',bg,this.color.bg)
                for (x = xs; x < this.cells.cols; x++)
                {
                    this.cells.set_bg(x - this.state.s.view[0],y,bg)
                }
            }
        }
        return dirtree.__super__.drawSelections.call(this)
    }

    dirtree.prototype["indexOfOpenFile"] = function ()
    {
        var currentFile, idx, item

        currentFile = ked.currentFile
        if (_k_.empty(currentFile))
        {
            return
        }
        var list = _k_.list(this.fuzzied)
        for (idx = 0; idx < list.length; idx++)
        {
            item = list[idx]
            if (item.path === currentFile)
            {
                return idx
            }
        }
    }

    dirtree.prototype["itemForPath"] = function (p)
    {
        var idx, item

        var list = _k_.list(this.items)
        for (idx = 0; idx < list.length; idx++)
        {
            item = list[idx]
            if (slash.samePath(item.path,p))
            {
                return item
            }
        }
    }

    dirtree.prototype["itemIndexForPath"] = function (p)
    {
        var idx, item

        var list = _k_.list(this.items)
        for (idx = 0; idx < list.length; idx++)
        {
            item = list[idx]
            if (slash.samePath(item.path,p))
            {
                return idx
            }
        }
    }

    dirtree.prototype["itemAtEvent"] = function (event)
    {
        var col, item, row

        ;[col,row] = this.eventPos(event)
        if (!this.cells.inside(col,row))
        {
            return
        }
        item = this.choiceAtRow(row + this.state.s.view[1])
        console.log(`itemAtEvent ${row} ${this.state.s.view[1]} ${(item != null ? item.path : undefined)}`)
        return item
    }

    dirtree.prototype["tilde"] = function (item)
    {
        return item.tilde = _k_.lpad(item.depth * 2 + 1) + diritem.symbolName(item)
    }

    dirtree.prototype["weight"] = function (item)
    {
        var p, w

        p = slash.parse(item.path)
        w = 0
        if (item.type === 'file')
        {
            w += 10000
        }
        w += kstr.weight(p.file)
        return w
    }

    return dirtree
})()

export default dirtree;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlydHJlZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZGlydHJlZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07SUFBSztJQUFLO0lBQU07SUFBSztJQUFJOztPQUMvQixhQUFSOztPQUNRLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFVBQVI7T0FBWSxjQUFaOztPQUNRLG1CQUFaOztPQUVBLEtBQUssS0FBSyxnQkFBZ0IsS0FBSyxFQUFFLEtBQUksRUFBRSxPQUFPOztBQUVwRCxXQUFEOzt3QkFBUzthQUVMLFNBQUcsUUFBTyxNQUFLOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Z0RBRUwsT0FBTyxLQUFLO1FBRWxCLEtBQUMsTUFBTSxPQUFPLFFBQVE7UUFFdEIsS0FBSyxHQUFHLGdCQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxjQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxhQUFnQixLQUFDO1FBRXpCLEtBQUMsbUJBQW1CO1FBQ3BCLEtBQUMsZUFBZTtRQUNoQixLQUFDLFlBQVk7Ozt1QkFFakI7O1lBRWtDLEtBQUM7O1lBQS9CLGFBQWEsS0FBQzs7UUFDZCxLQUFDLGVBQWU7UUFFaEIsS0FBSyxlQUFlLGdCQUFnQixLQUFDO1FBQ3JDLEtBQUssZUFBZSxjQUFnQixLQUFDO2VBQ3JDLEtBQUssZUFBZSxhQUFnQixLQUFDOzs7dUJBRXpDLDBCQUFhOzs7OzRCQU1HLEtBQUM7OztZQUFUO1lBRUEsU0FBUyxPQUFPLFdBQVUsT0FBTyxNQUFNLFNBQVMsS0FBSyxLQUFNLE9BQU8sV0FBVyxLQUFLLEtBQUssV0FBVyxPQUFPLFNBQVM7aUJBQzNHOztnQkFBUzs7Z0JBRWIsS0FBSyxNQUFNLFNBQVM7O2dCQUFPOztxQkFFdEIsS0FBSyxTQUFROztnQkFFakIsY0FBYzsyQkFFWCxLQUFLLEtBQVEsT0FBTzs7eUJBRWYsUUFBUSxPQUFPOzs0QkFDWixLQUFLLFdBQVcsS0FBSzs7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
//# sourceURL=../../../../kode/ked/view/colmns/dirtree.kode
