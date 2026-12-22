var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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

import git from "../../util/git.js"
import diritem from "../../util/diritem.js"

import filterchoice from "../menu/filterchoice.js"


dirtree = (function ()
{
    _k_.extend(dirtree, filterchoice)
    function dirtree (screen, name, features)
    {
        this.screen = screen
        this.name = name
    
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
        this["scrollTarget"] = this["scrollTarget"].bind(this)
        this["collapseExcept"] = this["collapseExcept"].bind(this)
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
        dirtree.__super__.constructor.call(this,this.screen,this.name,features)
        this.useSpans()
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
            if (item.parent)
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
        var ddd, item, pd, rel, revealed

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
            if (revealed = this.itemForPath(p))
            {
                this.select(revealed)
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

    dirtree.prototype["openRelPath"] = async function (rel, opt)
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
            await this.openDir(pi,opt)
        }
    }

    dirtree.prototype["collapseExcept"] = function (file)
    {
        var item, key, state, value, _174_36_

        var list = _k_.list(this.items.slice())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            if (item.type !== 'dir' || !item.open || item.parent)
            {
                continue
            }
            if (file.startsWith(item.path + '/'))
            {
                continue
            }
            if (this.items.indexOf(item) < 0)
            {
                continue
            }
            this.closeDir(item)
        }
        state = ked.session.get(this.name,{})
        for (key in ((_174_36_=state.open) != null ? _174_36_ : {}))
        {
            value = ((_174_36_=state.open) != null ? _174_36_ : {})[key]
            if (file.startsWith(key + '/'))
            {
                continue
            }
            if (!key.startsWith(this.currentRoot))
            {
                continue
            }
            ked.session.del(`${this.name}▸open▸${key}`)
        }
    }

    dirtree.prototype["scrollTarget"] = function (item, mode)
    {
        var row, rows, top

        row = this.rowForChoice(item)
        rows = this.cells.rows
        if (row < 0 || !(rows > 0))
        {
            return
        }
        if (!(_k_.in(mode,['center','top'])))
        {
            return
        }
        top = (mode === 'center' ? row - parseInt(rows / 2) : row)
        return this.state.setView([0,_k_.clamp(0,_k_.max(0,this.state.s.lines.length - rows),top)])
    }

    dirtree.prototype["setRoot"] = async function (path, opt)
    {
        var dir, gen, item, items, parent, parentItem, _199_35_, _219_29_

        opt = (opt != null ? opt : {})
        dir = slash.untilde(path)
        watcher.watch(dir,{recursive:false})
        gen = this.rootGen = (((_199_35_=this.rootGen) != null ? _199_35_ : 0)) + 1
        items = await this.dirItems(dir,'dirtree.setRoot')
        if (gen !== this.rootGen)
        {
            return
        }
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
            parentItem = diritem.parentItem(parent)
            this.tilde(parentItem)
            items.unshift(parentItem)
        }
        this.set(items,((_219_29_=opt.index) != null ? _219_29_ : 0))
        this.applyGitStatusCache()
        if (!opt.fresh)
        {
            await this.restoreSessionState(opt)
        }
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
        this.tilde(dirItem)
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
        if (index < 0)
        {
            dirItem.open = false
            return
        }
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
            if (opt.fresh)
            {
                continue
            }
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
        var gen, key, prefix, state, value

        opt = (opt != null ? opt : {})
        opt.redraw = true
        state = ked.session.get(this.name,{})
        if (_k_.empty(state.open))
        {
            return
        }
        gen = this.rootGen
        prefix = (this.currentRoot === '/' ? '/' : this.currentRoot + '/')
        for (key in state.open)
        {
            value = state.open[key]
            if (gen !== this.rootGen)
            {
                return
            }
            if (key.startsWith(prefix))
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
        if (action === 'cmd+backspace')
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
                        if (action === 'click' && event.mods || choice.parent)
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
                        if (choice.parent)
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
                        if (choice.parent)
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

                    case 'backspace':
                    case 'esc':
                        if (choice.parent)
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

                    case 'backspace':
                    case 'esc':
                        return this.selectParent()

                    case 'drag':
                    case 'space':
                        return post.emit('quicky',choice.path)

                    case 'cmd+return':
                        return post.emit('file.openTab',choice.path)

                    case 'click':
                    case 'return':
                        if ((event != null ? event.button : undefined) === 'right')
                        {
                            return
                        }
                        if (action === 'click' && (event != null ? event.cmd : undefined))
                        {
                            return post.emit('file.openTab',choice.path)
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
        this.tilde(dirItem)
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

        ;[col,row] = this.eventCell(event)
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
        return diritem.tilde(item,_k_.lpad(item.depth * 2 + 1))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlydHJlZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9jb2xtbnMvZGlydHJlZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07SUFBSztJQUFLO0lBQU07SUFBSztJQUFJOztPQUMvQixhQUFSOztPQUNRLFlBQVQ7O09BQ1MsVUFBUjtPQUFZLGNBQVo7O09BQ1EsbUJBQVo7OztBQUVOLFdBQUQ7O3dCQUFTO2FBRUwsU0FBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Z0RBRUQsS0FBQyxPQUFPLEtBQUMsS0FBSztRQUVwQixLQUFDO1FBRUQsS0FBSyxHQUFHLGdCQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxjQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxhQUFnQixLQUFDO1FBRXpCLEtBQUMsbUJBQW1CO1FBQ3BCLEtBQUMsZUFBZTtRQUNoQixLQUFDLFlBQVk7Ozt1QkFFakI7O1lBRWtDLEtBQUM7O1lBQS9CLGFBQWEsS0FBQzs7UUFDZCxLQUFDLGVBQWU7UUFFaEIsS0FBSyxlQUFlLGdCQUFnQixLQUFDO1FBQ3JDLEtBQUssZUFBZSxjQUFnQixLQUFDO2VBQ3JDLEtBQUssZUFBZSxhQUFnQixLQUFDOzs7dUJBRXpDLDBCQUFhOzs7OzRCQU1HLEtBQUM7OztZQUFUO1lBRUEsU0FBUyxPQUFPLFdBQVUsT0FBTyxNQUFNLFNBQVMsS0FBSyxLQUFNLE9BQU8sV0FBVyxLQUFLLEtBQUssV0FBVyxPQUFPLFNBQVM7aUJBQzNHOztnQkFBUzs7Z0JBRWIsS0FBSzs7Z0JBQVM7O3FCQUVULEtBQUssU0FBUTs7Z0JBRWpCLGNBQWM7MkJBRVgsS0FBSyxLQUFRLE9BQU87O3lCQUVmLFFBQVEsT0FBTzs7NEJBQ1osS0FBSyxXQUFXLEtBQUs7OzRCQUNwQixLQUFLLFdBQVc7NEJBQ2hCLEtBQUMsTUFBTTs0QkFDUCxTQUFTOzRCQUNULGNBQWM7NEJBQ2Q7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
