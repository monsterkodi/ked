var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.b7=_k_.k.F256(_k_.k.b(7))

var differ, editorClass

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import theme from "../../theme/theme.js"

import prjcts from "../../index/prjcts.js"

import git from "../../util/git.js"
import config from "../../util/config.js"

import editor from "../../edit/editor.js"
import mode from "../../edit/mode.js"

import view from "../base/view.js"

import searcher from "./searcher.js"

editorClass = editor

differ = (function ()
{
    _k_.extend(differ, searcher)
    function differ (screen, editor)
    {
        this.screen = screen
        this.editor = editor
    
        this["onKey"] = this["onKey"].bind(this)
        this["onInput2Action"] = this["onInput2Action"].bind(this)
        this["selectMatch"] = this["selectMatch"].bind(this)
        this["highlightDiffed"] = this["highlightDiffed"].bind(this)
        this["subInfo"] = this["subInfo"].bind(this)
        this["moveDiffFocus"] = this["moveDiffFocus"].bind(this)
        this["ownsFocus"] = this["ownsFocus"].bind(this)
        this["mainInfo"] = this["mainInfo"].bind(this)
        this["diffRow"] = this["diffRow"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["arrangeRect"] = this["arrangeRect"].bind(this)
        this["hideDiff"] = this["hideDiff"].bind(this)
        this["showPatch"] = this["showPatch"].bind(this)
        this["history"] = this["history"].bind(this)
        this["commit"] = this["commit"].bind(this)
        this["status"] = this["status"].bind(this)
        this["pageUpRow"] = this["pageUpRow"].bind(this)
        this["pageDownRow"] = this["pageDownRow"].bind(this)
        this["file"] = this["file"].bind(this)
        this["diff"] = this["diff"].bind(this)
        this["show"] = this["show"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this["onFileOpen"] = this["onFileOpen"].bind(this)
        differ.__super__.constructor.call(this,this.screen,this.editor,'differ')
        this.symbol = {changed:'◆',added:'✔',deleted:'✘',renamed:'➜'}
        this.symbolColors = {'✘':[155,0,0],'✔':[0,200,0],'◆':[50,50,50],'➜':[150,150,250]}
        this.choices.gutter.fgcolor = (function (x, y, c)
        {
            if (y === this.choices.currentIndex())
            {
                return [255,255,0]
            }
            else
            {
                return this.symbolColors[c]
            }
        }).bind(this)
        this.choices.pageDownRow = this.pageDownRow
        this.choices.pageUpRow = this.pageUpRow
        this.diffed = new editorClass(this.screen,`${this.name}_diffed`,['scrllr','gutter','mouse','delta','focusCursor'])
        this.listMouseItems = this.mouseItems
        this.showDiffed(false)
        post.on('differ.status',this.status)
        post.on('differ.file',this.file)
        post.on('differ.history',this.history)
        post.on('file.open',this.onFileOpen)
        post.on('dircol.reveal',this.onFileOpen)
    }

    differ.prototype["onFileOpen"] = function ()
    {
        this.showDiffed(false)
        if (this.visible())
        {
            return this.hide()
        }
    }

    differ.prototype["showDiffed"] = function (visible)
    {
        if (visible)
        {
            this.diffed.show()
            return this.mouseItems = (this.diffOnly ? [this.input,this.input2,this.diffed] : [this.diffed])
        }
        else
        {
            this.diffed.hide()
            return this.mouseItems = this.listMouseItems
        }
    }

    differ.prototype["onFileLoaded"] = function (file)
    {}

    differ.prototype["show"] = function ()
    {
        view.prototype.show.call(this)
        this.diffOnly = false
        this.showDiffed(false)
        this.input.grabFocus()
        this.choices.clearEmpty()
        this.sfils = []
        return {redraw:true}
    }

    differ.prototype["diff"] = function (diff)
    {
        var add, added, change, ext, file, items, li, modadd, modded, _90_32_, _91_32_

        file = diff.file
        ext = slash.ext(file)
        items = []
        var list = _k_.list(diff.changes)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            change = list[_a_]
            if (_k_.empty(change.add) && _k_.empty(change.mod))
            {
                continue
            }
            modded = ((_90_32_=change.mod) != null ? _90_32_ : [])
            added = ((_91_32_=change.add) != null ? _91_32_ : [])
            modadd = modded.concat(added)
            if (_k_.empty(modadd.filter(function (m)
                {
                    return !_k_.empty(_k_.trim(m.new))
                })))
            {
                continue
            }
            items.push({line:''})
            var list1 = _k_.list(change.add)
            for (li = 0; li < list1.length; li++)
            {
                add = list1[li]
                if (!_k_.empty(_k_.trim(add.new)))
                {
                    items.push({line:' ' + add.new,path:file,row:change.line + li - 1,col:0})
                }
            }
            var list2 = _k_.list(change.mod)
            for (li = 0; li < list2.length; li++)
            {
                add = list2[li]
                if (!_k_.empty(_k_.trim(add.new)))
                {
                    items.push({line:' ' + add.new,path:file,row:change.line + li - 1,col:0})
                }
            }
        }
        items.push({line:''})
        this.choices.append(items,ext)
        this.input.grabFocus()
        return post.emit('redraw')
    }

    differ.prototype["file"] = async function ()
    {
        var currentFile, diff

        currentFile = ked.currentFile
        diff = await git.diff(currentFile)
        if (!_k_.empty(diff.changes))
        {
            this.show()
            return this.diff(diff)
        }
    }

    differ.prototype["pageDownRow"] = function ()
    {
        var idx

        if (this.choices.currentIndex() < this.choices.items.length)
        {
            for (idx = this.choices.currentIndex() + 1; idx < this.choices.items.length; idx++)
            {
                if (_k_.in(this.choices.items[idx].type,['file','commit']))
                {
                    return idx
                }
            }
            return this.choices.items.length - 2
        }
        return this.choices.currentIndex()
    }

    differ.prototype["pageUpRow"] = function ()
    {
        var idx

        if (this.choices.currentIndex() > 0)
        {
            for (idx = this.choices.currentIndex() - 1; idx >= 0; idx--)
            {
                if (_k_.in(this.choices.items[idx].type,['file','commit']))
                {
                    return idx
                }
            }
        }
        return this.choices.currentIndex()
    }

    differ.prototype["status"] = async function ()
    {
        var content, currentFile, gitDir, ignore, others, patch, rel, sources, text

        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        if (_k_.empty(gitDir))
        {
            return
        }
        ignore = this.ignoreSpec()
        text = await git.exec(`--no-pager diff HEAD --no-color --no-ext-diff -U3 -M${ignore}`,{cwd:gitDir,maxBuffer:64 * 1024 * 1024,allowFail:true})
        text = (text != null ? text : '')
        others = await git.exec(`ls-files --others --exclude-standard${ignore}`,{cwd:gitDir,allowFail:true})
        var list = _k_.list(((others != null ? others : '')).split('\n'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rel = list[_a_]
            if (_k_.empty(rel))
            {
                continue
            }
            content = await nfs.read(slash.path(gitDir,rel))
            if (!(_k_.isStr(content)) || content.length > 1024 * 1024 || content.includes('\x00'))
            {
                continue
            }
            text += belt.gitDiffForNewFile(rel,content)
        }
        patch = belt.patchForGitDiff(text,config.get('diff.similarity',0.4))
        if (_k_.empty(patch))
        {
            post.emit('message',{info:'no changes'})
            return
        }
        this.show()
        this.input.set('▸')
        this.input.state.moveCursors('eol')
        sources = await this.sourcesForPatch(patch,null,gitDir)
        this.diffOnly = true
        this.showDiff(patch,gitDir,sources,false)
        return this.diffed.grabFocus()
    }

    differ.prototype["ignoreSpec"] = function ()
    {
        var ignore

        ignore = config.get('diff.ignore',['js'])
        if (_k_.empty(ignore))
        {
            return ''
        }
        return " -- ." + ignore.map(function (ext)
        {
            return ` ':(exclude)*.${ext}'`
        }).join('')
    }

    differ.prototype["commit"] = async function (msg)
    {
        var currentFile, gitDir, out

        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        if (_k_.empty(gitDir))
        {
            return
        }
        this.hide()
        post.emit('focus','editor')
        out = ''
        out += await git.exec("add .",{cwd:gitDir})
        out += await git.exec(`commit -m \"${msg}\"`,{cwd:gitDir})
        console.log(_k_.r4(`differ.commit\n${_k_.b7(out)}`))
        post.emit('git.commit')
        return post.emit('redraw')
    }

    differ.prototype["history"] = async function ()
    {
        var currentFile, f, gitDir, h, history, items, symbol

        history = await git.history()
        if (_k_.empty(history))
        {
            return
        }
        this.show()
        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        items = []
        var list = _k_.list(history)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            h = list[_a_]
            items.push({line:' ● ' + h.msg,commit:h.commit,ext:'txt',type:'commit'})
            var list1 = _k_.list(h.files)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                f = list1[_b_]
                symbol = ((function ()
                {
                    switch (f.type[0])
                    {
                        case 'D':
                            return this.symbol.deleted

                        case 'A':
                            return this.symbol.added

                        case 'R':
                            return this.symbol.renamed

                        case 'M':
                            return this.symbol.changed

                        default:
                            return '?'
                    }

                }).bind(this))()
                if (symbol !== '?')
                {
                    items.push({line:'      ' + symbol + ' ' + f.path,path:slash.path(gitDir,f.path),commit:h.commit})
                }
            }
        }
        this.choices.append(items,'md')
        return post.emit('redraw')
    }

    differ.prototype["showPatch"] = async function (rev, path)
    {
        var args, currentFile, gitDir, patch, sources, text

        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        if (_k_.empty(gitDir))
        {
            return
        }
        args = `--no-pager show --format= --no-color --no-ext-diff -U3 -M ${rev}`
        args += (path ? ` -- \"${path}\"` : this.ignoreSpec())
        text = await git.exec(args,{cwd:gitDir,maxBuffer:64 * 1024 * 1024})
        if (_k_.empty(text))
        {
            return
        }
        patch = belt.patchForGitDiff(text,config.get('diff.similarity',0.4))
        sources = await this.sourcesForPatch(patch,rev,gitDir)
        this.showDiff(patch,gitDir,sources,false)
        return this.diffed.grabFocus()
    }

    differ.prototype["showDiff"] = function (patch, gitDir, sources, solo)
    {
        mode.start(this.diffed.state,'delta')
        mode.get(this.diffed.state,'delta').setPatch(patch,gitDir,sources,solo)
        this.showDiffed(true)
        this.diffed.state.setCursors([[0,0]])
        this.arrange()
        return post.emit('redraw')
    }

    differ.prototype["patchData"] = async function (rev, paths, gitDir)
    {
        var base, content, head, known, opt, others, patch, r, rel, sources, spec, text, texts

        spec = (!_k_.empty((paths)) ? ' -- ' + paths.map(function (p)
        {
            return `'${p}'`
        }).join(' ') : this.ignoreSpec())
        opt = {cwd:gitDir,maxBuffer:64 * 1024 * 1024,allowFail:true}
        if (!_k_.empty(rev))
        {
            ;[base,head] = (rev.includes('..') ? rev.split('..') : [`${rev}^`,rev])
            var list = _k_.list([base || 'HEAD',head || 'HEAD'].map(function (r)
            {
                return r.replace(/\^$/,'')
            }))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                r = list[_a_]
                known = await git.exec(`rev-parse --verify --quiet \"${r}^{commit}\"`,opt)
                if (!known)
                {
                    return {error:`unknown revision: ${rev}`}
                }
            }
            if (rev.includes('..'))
            {
                text = await git.exec(`--no-pager diff --no-color --no-ext-diff -U3 -M ${rev}${spec}`,opt)
            }
            else
            {
                text = await git.exec(`--no-pager show --format= --no-color --no-ext-diff -U3 -M ${rev}${spec}`,opt)
            }
            sources = {base:(base || 'HEAD'),head:(head || 'HEAD')}
        }
        else
        {
            text = await git.exec(`--no-pager diff HEAD --no-color --no-ext-diff -U3 -M${spec}`,opt)
            others = await git.exec(`ls-files --others --exclude-standard${spec}`,opt)
            text = (text != null ? text : '')
            var list1 = _k_.list(((others != null ? others : '')).split('\n'))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                rel = list1[_b_]
                if (_k_.empty(rel))
                {
                    continue
                }
                content = await nfs.read(slash.path(gitDir,rel))
                if (!(_k_.isStr(content)) || content.length > 1024 * 1024 || content.includes('\x00'))
                {
                    continue
                }
                text += belt.gitDiffForNewFile(rel,content)
            }
            sources = {base:'HEAD',head:null}
        }
        if (!(text != null))
        {
            return {error:`git failed for ${rev}`}
        }
        patch = belt.patchForGitDiff(text,config.get('diff.similarity',0.4))
        texts = await this.sourcesBetween(patch,sources.base,sources.head,gitDir)
        return {patch:patch,sources:texts}
    }

    differ.prototype["sourcesForPatch"] = async function (patch, rev, gitDir)
    {
        return await this.sourcesBetween(patch,((rev ? `${rev}^` : 'HEAD')),rev,gitDir)
    }

    differ.prototype["sourcesBetween"] = async function (patch, base, head, gitDir)
    {
        var fi, file, files, fpatch, i, slot, slots, sources, specs, text, texts

        specs = []
        slots = []
        files = []
        var list = _k_.list(patch)
        for (fi = 0; fi < list.length; fi++)
        {
            fpatch = list[fi]
            if (fpatch.binary || _k_.empty(fpatch.ghunks))
            {
                continue
            }
            if ((fpatch.oldPath != null))
            {
                specs.push(`${base}:${fpatch.oldPath}`)
                slots.push({fi:fi,side:'old'})
            }
            if ((fpatch.newPath != null))
            {
                if (head)
                {
                    specs.push(`${head}:${fpatch.newPath}`)
                    slots.push({fi:fi,side:'new'})
                }
                else
                {
                    files.push({fi:fi,path:slash.path(gitDir,fpatch.newPath)})
                }
            }
        }
        texts = await git.blobs(specs,gitDir)
        sources = patch.map(function (f)
        {
            return {}
        })
        var list1 = _k_.list(slots)
        for (i = 0; i < list1.length; i++)
        {
            slot = list1[i]
            sources[slot.fi][slot.side] = texts[i]
        }
        var list2 = _k_.list(files)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            file = list2[_c_]
            text = await nfs.read(file.path)
            if (_k_.isStr(text) && text.length <= 1024 * 1024)
            {
                sources[file.fi].new = text
            }
        }
        return sources
    }

    differ.prototype["hideDiff"] = function ()
    {
        if (this.diffOnly)
        {
            this.hide()
            post.emit('focus','editor')
            post.emit('redraw')
            return
        }
        this.showDiffed(false)
        this.choices.grabFocus()
        return post.emit('redraw')
    }

    differ.prototype["claimsKey"] = function (key)
    {
        return this.diffed.visible() && _k_.in(key,['cmd+[','cmd+]','alt+cmd+[','alt+cmd+]'])
    }

    differ.prototype["emitFileOpen"] = function (choice)
    {
        post.emit('file.open',choice.path,choice.row,choice.col)
        return this.hide()
    }

    differ.prototype["apply"] = function (choice)
    {
        if (!_k_.empty(choice))
        {
            if (choice.commit)
            {
                return this.showPatch(choice.commit,((choice.type === 'commit' ? null : choice.path)))
            }
            if (choice.path)
            {
                return this.emitFileOpen(choice)
            }
        }
        console.log("differ.apply?",choice)
        return differ.__super__.apply.call(this,choice)
    }

    differ.prototype["arrangeRect"] = function ()
    {
        var h, w, x, y

        ;[x,y,w,h] = differ.__super__.arrangeRect.call(this)
        if (this.diffed.hidden())
        {
            return [x,y,w,h]
        }
        return [0,y,this.screen.cols,h]
    }

    differ.prototype["arrange"] = function ()
    {
        var h, mid, w, x, y

        if (this.diffed.hidden())
        {
            return differ.__super__.arrange.call(this)
        }
        ;[x,y,w,h] = this.arrangeRect()
        if (this.diffOnly)
        {
            mid = parseInt(w / 2)
            this.input.layout(x + 2,y + 1,mid - 4,1)
            this.input2.layout(x + mid + 1,y + 1,w - mid - 3,1)
            this.diffed.layout(x + 1,y + 3,w - 2,h - 1)
        }
        else
        {
            this.input.layout(0,0,0,0)
            this.input2.layout(0,0,0,0)
            this.diffed.layout(x + 1,y + 1,w - 2,h + 1)
        }
        return this.cells.layout(x,y,w,h + 3)
    }

    differ.prototype["draw"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        if (this.diffed.hidden())
        {
            return differ.__super__.draw.call(this)
        }
        this.arrange()
        this.erase()
        this.drawFrame()
        if (this.diffOnly)
        {
            this.updateInfo()
            this.input.draw()
            this.input2.draw()
        }
        return this.diffed.draw()
    }

    differ.prototype["diffRow"] = function (delta)
    {
        if ((delta.gammaEditor != null ? delta.gammaEditor.hasFocus() : undefined) && !delta.solo)
        {
            return delta.gamma.drows[delta.gammaEditor.state.mainCursor()[1]]
        }
        else if (this.diffed.hasFocus())
        {
            return delta.drows[this.diffed.state.mainCursor()[1]]
        }
    }

    differ.prototype["mainInfo"] = function ()
    {
        var before, delta, files, fileText, ghunks, info, patch, row, text, _433_43_

        if (this.diffed.hidden())
        {
            return differ.__super__.mainInfo.call(this)
        }
        delta = mode.get(this.diffed.state,'delta')
        if (!((delta != null ? delta.patch : undefined) != null))
        {
            return []
        }
        patch = delta.patch
        row = this.diffRow(delta)
        files = patch.length
        ghunks = patch.reduce((function (n, f)
        {
            return n + f.ghunks.length
        }),0)
        fileText = `${files} ${(files === 1 ? 'file' : 'files')}`
        if (((row != null ? row.fi : undefined) != null))
        {
            fileText = `${row.fi + 1}/${fileText}`
        }
        info = [{text:fileText,fg:theme.inputinfo.files_fg,bg:theme.inputinfo.files_bg}]
        if (ghunks > 0)
        {
            text = `${ghunks} ${(ghunks === 1 ? 'ghunk' : 'ghunks')}`
            if (((row != null ? row.fi : undefined) != null))
            {
                before = patch.slice(0,row.fi).reduce((function (n, f)
                {
                    return n + f.ghunks.length
                }),0)
                text = `${before + (((_433_43_=row.gi) != null ? _433_43_ : 0)) + 1}/${text}`
            }
            info.push({text:text,fg:theme.inputinfo.index_fg,bg:theme.inputinfo.index_bg})
        }
        return info
    }

    differ.prototype["ownsFocus"] = function ()
    {
        var _441_39_, _441_52_, _441_65_

        if (this.hasFocus() || this.input.hasFocus() || this.input2.hasFocus() || this.diffed.hasFocus())
        {
            return true
        }
        return ((_441_65_=((_441_39_=mode.get(this.diffed.state,'delta')) != null ? (_441_52_=_441_39_.gammaEditor) != null ? _441_52_.hasFocus() : undefined : undefined)) != null ? _441_65_ : false)
    }

    differ.prototype["moveDiffFocus"] = function (dir)
    {
        var i, next, ring

        ring = [this.input,this.input2,this.diffed]
        i = ring.findIndex(function (v)
        {
            return v.hasFocus()
        })
        next = ring[(_k_.max(i,0) + dir + ring.length) % ring.length]
        next.grabFocus()
        if (next !== this.diffed)
        {
            return next.selectAll()
        }
    }

    differ.prototype["subInfo"] = function ()
    {
        var index, spans, x, y

        if (this.diffed.hidden())
        {
            return differ.__super__.subInfo.call(this)
        }
        if (_k_.empty(this.subText()))
        {
            return []
        }
        spans = this.diffed.state.s.highlights
        ;[x,y] = this.diffed.state.mainCursor()
        index = spans.filter(function (s)
        {
            return s[1] < y || (s[1] === y && s[0] <= x)
        }).length
        return [this.infoBubble('index',index,spans.length)]
    }

    differ.prototype["highlightDiffed"] = function (text)
    {
        if (_k_.empty(text))
        {
            return this.diffed.state.clearHighlights()
        }
        else
        {
            return this.diffed.state.highlightText(text)
        }
    }

    differ.prototype["selectMatch"] = function (dir, inclusive)
    {
        var span, spans, state, x, y

        state = this.diffed.state
        spans = state.s.highlights
        if (_k_.empty(spans))
        {
            return
        }
        ;[x,y] = state.mainCursor()
        if (dir > 0)
        {
            span = spans.find(function (s)
            {
                return s[1] > y || (s[1] === y && ((inclusive ? s[0] >= x : s[0] > x)))
            })
            span = (span != null ? span : spans[0])
        }
        else
        {
            span = spans.findLast(function (s)
            {
                return s[1] < y || (s[1] === y && s[0] < x)
            })
            span = (span != null ? span : spans.slice(-1)[0])
        }
        return state.setCursors([[span[0],span[1]]],{adjust:'jump'})
    }

    differ.prototype["onInput2Action"] = function (action, text)
    {
        if (this.diffed.hidden())
        {
            return differ.__super__.onInput2Action.call(this,action,text)
        }
        switch (action)
        {
            case 'change':
                this.highlightDiffed(text)
                this.selectMatch(1,true)
                return post.emit('redraw')

            case 'down':
                return this.selectMatch(1,false)

            case 'up':
                return this.selectMatch(-1,false)

            case 'submit':
                return this.diffed.grabFocus()

        }

    }

    differ.prototype["onKey"] = function (key, event)
    {
        var delta

        if (this.hidden())
        {
            return
        }
        if (this.diffed.hidden())
        {
            return differ.__super__.onKey.call(this,key,event)
        }
        if (!this.ownsFocus())
        {
            return false
        }
        if (event.combo === 'esc')
        {
            if (this.diffOnly && !this.input.hasFocus())
            {
                this.input.grabFocus()
            }
            else
            {
                this.hideDiff()
            }
            return true
        }
        if (this.diffOnly)
        {
            if (_k_.in(event.combo,['tab','shift+tab']))
            {
                this.moveDiffFocus((event.combo === 'tab' ? 1 : -1))
                return true
            }
            if (this.input.hasFocus() && !this.claimsKey(key) && !(_k_.in(key,['alt+,','alt+.','alt+up','alt+down'])))
            {
                if (event.combo === 'down')
                {
                    this.diffed.grabFocus()
                    return true
                }
                this.input.onKey(key,event)
                return true
            }
            if (this.input2.hasFocus() && !this.claimsKey(key) && !(_k_.in(key,['alt+,','alt+.','alt+up','alt+down'])))
            {
                this.input2.onKey(key,event)
                return true
            }
            if (key === 'cmd+[')
            {
                delta = mode.get(this.diffed.state,'delta')
                if (delta.solo || delta.gammaEditor.hasFocus())
                {
                    this.input.grabFocus()
                    return true
                }
            }
        }
        this.diffed.onKey(key,event)
        return true
    }

    differ.prototype["onInputAction"] = function (action, text)
    {
        switch (action)
        {
            case 'submit':
                if (!_k_.empty(text) && text.startsWith('▸'))
                {
                    this.commit(text.slice(1))
                    return
                }
                break
            case 'change':
                if (!_k_.empty(text) && !text.startsWith('▸'))
                {
                    console.log(`onInputAction ${action} '${text}'`)
                }
                break
        }

        return differ.__super__.onInputAction.call(this,action,text)
    }

    return differ
})()

export default differ;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvZGlmZmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFdBQVA7O09BQ08sWUFBWjs7T0FDWSxhQUFYOztPQUNXLFVBQVg7T0FBZSxhQUFmOztPQUNXLGFBQVo7T0FBbUIsV0FBbkI7O09BQ1ksV0FBZjs7T0FDZSxlQUFBOztBQUV0QixjQUFjOztBQUViLFVBQUQ7O3VCQUFRO2FBR0osUUFBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVELEtBQUMsT0FBTyxLQUFDLE9BQU87UUFFdEIsS0FBQyxVQUNHLFFBQVMsSUFDVCxNQUFTLElBQ1QsUUFBUyxJQUNULFFBQVM7UUFFYixLQUFDLGdCQUNHLEtBQU0sSUFBSSxFQUFFLEdBQ1osS0FBTSxFQUFFLElBQUksR0FDWixLQUFNLEdBQUcsR0FBRyxJQUNaLEtBQU0sSUFBSSxJQUFJO1FBRWxCLEtBQUMsUUFBUSxPQUFPLHFCQUFXLEdBQUUsR0FBRTs7Z0JBQ3hCLE1BQUssS0FBQyxRQUFROzt3QkFDWixJQUFJLElBQUk7Ozs7dUJBRVQsS0FBQyxhQUFhOzs7UUFFdEIsS0FBQyxRQUFRLGNBQWMsS0FBQztRQUN4QixLQUFDLFFBQVEsWUFBYyxLQUFDO1FBRXhCLEtBQUMsYUFBYSxZQUFZLEtBQUMsVUFBVSxLQUFDLGVBQWUsU0FBUyxTQUFTLFFBQVEsUUFBUTtRQUN2RixLQUFDLGlCQUFpQixLQUFDO1FBQ25CLEtBQUMsV0FBVztRQUVaLEtBQUssR0FBRyxnQkFBaUIsS0FBQztRQUMxQixLQUFLLEdBQUcsY0FBaUIsS0FBQztRQUMxQixLQUFLLEdBQUcsaUJBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLFlBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGdCQUFpQixLQUFDOzs7c0JBRTlCOztRQUVJLEtBQUMsV0FBVztZQUNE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
