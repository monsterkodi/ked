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
import crumps from "../base/crumps.js"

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
        this["drawHistoryFiles"] = this["drawHistoryFiles"].bind(this)
        this["historyItems"] = this["historyItems"].bind(this)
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
        this.histFile = new crumps(this.screen,`${this.name}_hist`)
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
        var add, added, change, ext, file, items, li, modadd, modded, _92_32_, _93_32_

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
            modded = ((_92_32_=change.mod) != null ? _92_32_ : [])
            added = ((_93_32_=change.add) != null ? _93_32_ : [])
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
        var currentFile, gitDir, history

        history = await git.history()
        if (_k_.empty(history))
        {
            return
        }
        this.show()
        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        this.choices.append(this.historyItems(history,gitDir),'md')
        return post.emit('redraw')
    }

    differ.prototype["historyItems"] = function (history, gitDir)
    {
        var f, h, items, symbol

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
                    items.push({line:'      ' + symbol + ' ',path:slash.path(gitDir,f.path),file:f.path,commit:h.commit})
                }
            }
        }
        return items
    }

    differ.prototype["drawHistoryFiles"] = function ()
    {
        var item, row, w, x

        x = this.choices.cells.x + 8
        w = this.choices.cells.x + this.choices.cells.cols - x
        for (row = 0; row < this.choices.cells.rows; row++)
        {
            item = this.choices.fuzzied[this.choices.state.s.view[1] + row]
            if (!item)
            {
                break
            }
            if (_k_.empty(item.file))
            {
                continue
            }
            this.histFile.setColor('empty',this.choices.color.bg)
            this.histFile.set(item.file)
            this.histFile.layout(x,this.choices.cells.y + row,w,1)
            this.histFile.draw()
        }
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
            differ.__super__.draw.call(this)
            return this.drawHistoryFiles()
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
        var before, delta, files, fileText, ghunks, info, patch, row, text, _455_43_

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
                text = `${before + (((_455_43_=row.gi) != null ? _455_43_ : 0)) + 1}/${text}`
            }
            info.push({text:text,fg:theme.inputinfo.index_fg,bg:theme.inputinfo.index_bg})
        }
        return info
    }

    differ.prototype["ownsFocus"] = function ()
    {
        var _463_39_, _463_52_, _463_65_

        if (this.hasFocus() || this.input.hasFocus() || this.input2.hasFocus() || this.diffed.hasFocus())
        {
            return true
        }
        return ((_463_65_=((_463_39_=mode.get(this.diffed.state,'delta')) != null ? (_463_52_=_463_39_.gammaEditor) != null ? _463_52_.hasFocus() : undefined : undefined)) != null ? _463_65_ : false)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvZGlmZmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFdBQVA7O09BQ08sWUFBWjs7T0FDWSxhQUFYOztPQUNXLFVBQVg7T0FBZSxhQUFmOztPQUNXLGFBQVo7T0FBbUIsV0FBbkI7O09BQ1ksV0FBZjtPQUFvQixhQUFwQjs7T0FDZSxlQUFBOztBQUV0QixjQUFjOztBQUViLFVBQUQ7O3VCQUFRO2FBR0osUUFBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRUQsS0FBQyxPQUFPLEtBQUMsT0FBTztRQUV0QixLQUFDLFVBQ0csUUFBUyxJQUNULE1BQVMsSUFDVCxRQUFTLElBQ1QsUUFBUztRQUViLEtBQUMsZ0JBQ0csS0FBTSxJQUFJLEVBQUUsR0FDWixLQUFNLEVBQUUsSUFBSSxHQUNaLEtBQU0sR0FBRyxHQUFHLElBQ1osS0FBTSxJQUFJLElBQUk7UUFFbEIsS0FBQyxRQUFRLE9BQU8scUJBQVcsR0FBRSxHQUFFOztnQkFDeEIsTUFBSyxLQUFDLFFBQVE7O3dCQUNaLElBQUksSUFBSTs7Ozt1QkFFVCxLQUFDLGFBQWE7OztRQUV0QixLQUFDLFFBQVEsY0FBYyxLQUFDO1FBQ3hCLEtBQUMsUUFBUSxZQUFjLEtBQUM7UUFFeEIsS0FBQyxlQUFlLE9BQU8sS0FBQyxVQUFVLEtBQUM7UUFFbkMsS0FBQyxhQUFhLFlBQVksS0FBQyxVQUFVLEtBQUMsZUFBZSxTQUFTLFNBQVMsUUFBUSxRQUFRO1FBQ3ZGLEtBQUMsaUJBQWlCLEtBQUM7UUFDbkIsS0FBQyxXQUFXO1FBRVosS0FBSyxHQUFHLGdCQUFpQixLQUFDO1FBQzFCLEtBQUssR0FBRyxjQUFpQixLQUFDO1FBQzFCLEtBQUssR0FBRyxpQkFBaUIsS0FBQztRQUMxQixLQUFLLEdBQUcsWUFBaUIsS0FBQztRQUMxQixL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
