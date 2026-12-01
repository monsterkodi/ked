var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}}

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

import filterchoice from "../menu/filterchoice.js"

import diritem from "./diritem.js"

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

        file = global.ked.session.get("editor▸file")
        if (item = this.itemForPath(file))
        {
            row = this.rowForChoice(item)
            return this.highlight(row)
        }
    }

    dirtree.prototype["revealEditorFile"] = async function ()
    {
        var file

        if (file = global.ked.session.get("editor▸file"))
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
        var dir, item, items, parent, _191_29_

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
            items.unshift({type:'dir',file:slash.name(parent),path:parent,tilde:' ' + icons.dir + '\u00A0..'})
        }
        this.set(items,((_191_29_=opt.index) != null ? _191_29_ : 0))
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
        var depth, index, item, items, state, _249_20_, _251_26_, _262_48_

        opt = (opt != null ? opt : {})
        dirItem.open = true
        watcher.watch(dirItem.path,{recursive:false})
        items = await this.dirItems(dirItem.path,'dirtree.openDir')
        dirItem.tilde = dirItem.tilde.replace(icons.dir_close,icons.dir_open)
        state = global.ked.session.get(this.name,{})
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
        global.ked.session.set(`${this.name}▸open▸${dirItem.path}`,'✔')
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
        state = global.ked.session.get(this.name,{})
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
        return global.ked.session.set(this.name,state)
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
        global.ked.session.del(`${this.name}▸open▸${dirItem.path}`)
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
        if (this.current().type === 'file' && global.ked.session.get('editor▸file') !== this.current().path)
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

        currentFile = global.ked.session.get('editor▸file')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlydHJlZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZGlydHJlZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07SUFBSztJQUFLO0lBQU07SUFBSztJQUFJOztPQUMvQixhQUFSOztPQUNRLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFVBQVI7O09BQ1EsbUJBQVo7O09BQ1ksY0FBQTs7T0FFWixLQUFLLEtBQUssZ0JBQWdCLEtBQUssRUFBRSxLQUFJLEVBQUUsT0FBTzs7QUFFcEQsV0FBRDs7d0JBQVM7YUFFTCxTQUFHLFFBQU8sTUFBSzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2dEQUVMLE9BQU8sS0FBSztRQUVsQixLQUFDLE1BQU0sT0FBTyxRQUFRO1FBRXRCLEtBQUssR0FBRyxnQkFBZ0IsS0FBQztRQUN6QixLQUFLLEdBQUcsY0FBZ0IsS0FBQztRQUN6QixLQUFLLEdBQUcsYUFBZ0IsS0FBQztRQUV6QixLQUFDLG1CQUFtQjtRQUNwQixLQUFDLGVBQWU7UUFDaEIsS0FBQyxZQUFZOzs7dUJBRWpCOztZQUVrQyxLQUFDOztZQUEvQixhQUFhLEtBQUM7O1FBQ2QsS0FBQyxlQUFlO1FBRWhCLEtBQUssZUFBZSxnQkFBZ0IsS0FBQztRQUNyQyxLQUFLLGVBQWUsY0FBZ0IsS0FBQztlQUNyQyxLQUFLLGVBQWUsYUFBZ0IsS0FBQzs7O3VCQUV6QywwQkFBYTs7Ozs0QkFNRyxLQUFDOzs7WUFBVDtZQUVBLFNBQVMsT0FBTyxXQUFVLE9BQU8sTUFBTSxTQUFTLEtBQUssS0FBTSxPQUFPLFdBQVcsS0FBSyxLQUFLLFdBQVcsT0FBTyxTQUFTO2lCQUMzRzs7Z0JBQVM7O2dCQUViLEtBQUssTUFBTSxTQUFTOztnQkFBTzs7cUJBRXRCLEtBQUssU0FBUTs7Z0JBRWpCLGNBQWM7MkJBRVgsS0FBSyxLQUFRLE9BQU87O3lCQUVmLFFBQVEsT0FBTzs7NEJBQ1osS0FBSyxXQUFXLEtBQUs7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
//# sourceURL=../../../../kode/ked/view/colmns/dirtree.kode
