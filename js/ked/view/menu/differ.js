var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.b7=_k_.k.F256(_k_.k.b(7))

var differ, editorClass

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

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
    
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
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
        this.diffed.hide()
        post.on('differ.status',this.status)
        post.on('differ.file',this.file)
        post.on('differ.history',this.history)
        post.on('file.open',this.onFileOpen)
        post.on('dircol.reveal',this.onFileOpen)
    }

    differ.prototype["onFileOpen"] = function ()
    {
        this.diffed.hide()
        if (this.visible())
        {
            return this.hide()
        }
    }

    differ.prototype["onFileLoaded"] = function (file)
    {}

    differ.prototype["show"] = function ()
    {
        view.prototype.show.call(this)
        this.diffOnly = false
        this.diffed.hide()
        this.input.grabFocus()
        this.choices.clearEmpty()
        this.sfils = []
        return {redraw:true}
    }

    differ.prototype["diff"] = function (diff)
    {
        var add, added, change, ext, file, items, li, modadd, modded, _79_32_, _80_32_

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
            modded = ((_79_32_=change.mod) != null ? _79_32_ : [])
            added = ((_80_32_=change.add) != null ? _80_32_ : [])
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
        return this.input.grabFocus()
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
        this.diffed.show()
        this.diffed.state.setCursors([[0,0]])
        this.arrange()
        return post.emit('redraw')
    }

    differ.prototype["sourcesForPatch"] = async function (patch, rev, gitDir)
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
                specs.push(`${(rev != null ? rev : 'HEAD')}${(rev ? '^' : '')}:${fpatch.oldPath}`)
                slots.push({fi:fi,side:'old'})
            }
            if ((fpatch.newPath != null))
            {
                if (rev)
                {
                    specs.push(`${rev}:${fpatch.newPath}`)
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
        this.diffed.hide()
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

    differ.prototype["arrange"] = function ()
    {
        var h, mid, w, x, y

        if (this.diffed.hidden())
        {
            return differ.__super__.arrange.call(this)
        }
        ;[x,y,w,h] = this.arrangeRect()
        mid = parseInt(w / 2)
        this.input.layout(x + 2,y + 1,mid - 4,1)
        this.input2.layout(x + mid + 1,y + 1,w - mid - 3,1)
        this.diffed.layout(x + 1,y + 3,w - 2,h - 1)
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
        this.input.draw()
        this.input2.draw()
        return this.diffed.draw()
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
        if (event.combo === 'esc')
        {
            this.hideDiff()
            return true
        }
        if (this.diffOnly)
        {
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

    differ.prototype["onMouse"] = function (event)
    {
        var ret

        if (this.hidden())
        {
            return
        }
        if (this.diffed.hidden())
        {
            return differ.__super__.onMouse.call(this,event)
        }
        ret = this.diffed.onMouse(event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        this.handleHover(event)
        if (event.type === 'press' && !this.hover)
        {
            post.emit('focus','editor')
            this.hide()
            return
        }
        return this.hover
    }

    differ.prototype["onWheel"] = function (event)
    {
        var ret

        if (this.hidden())
        {
            return
        }
        if (this.diffed.hidden())
        {
            return differ.__super__.onWheel.call(this,event)
        }
        ret = this.diffed.onWheel(event)
        if ((ret != null))
        {
            return ret
        }
        if (this.cells.isInsideEvent(event))
        {
            return {redraw:false}
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvZGlmZmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFdBQVA7O09BQ08sYUFBWDs7T0FDVyxVQUFYO09BQWUsYUFBZjs7T0FDVyxhQUFaO09BQW1CLFdBQW5COztPQUNZLFdBQWY7O09BQ2UsZUFBQTs7QUFFdEIsY0FBYzs7QUFFYixVQUFEOzt1QkFBUTthQUdKLFFBQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVELEtBQUMsT0FBTyxLQUFDLE9BQU87UUFFdEIsS0FBQyxVQUNHLFFBQVMsSUFDVCxNQUFTLElBQ1QsUUFBUyxJQUNULFFBQVM7UUFFYixLQUFDLGdCQUNHLEtBQU0sSUFBSSxFQUFFLEdBQ1osS0FBTSxFQUFFLElBQUksR0FDWixLQUFNLEdBQUcsR0FBRyxJQUNaLEtBQU0sSUFBSSxJQUFJO1FBRWxCLEtBQUMsUUFBUSxPQUFPLHFCQUFXLEdBQUUsR0FBRTs7Z0JBQ3hCLE1BQUssS0FBQyxRQUFROzt3QkFDWixJQUFJLElBQUk7Ozs7dUJBRVQsS0FBQyxhQUFhOzs7UUFFdEIsS0FBQyxRQUFRLGNBQWMsS0FBQztRQUN4QixLQUFDLFFBQVEsWUFBYyxLQUFDO1FBRXhCLEtBQUMsYUFBYSxZQUFZLEtBQUMsVUFBVSxLQUFDLGVBQWUsU0FBUyxTQUFTLFFBQVEsUUFBUTtRQUN2RixLQUFDLE9BQU87UUFFUixLQUFLLEdBQUcsZ0JBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGNBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGlCQUFpQixLQUFDO1FBQzFCLEtBQUssR0FBRyxZQUFpQixLQUFDO1FBQzFCLEtBQUssR0FBRyxnQkFBaUIsS0FBQzs7O3NCQUU5Qjs7UUFFSSxLQUFDLE9BQU87WUFDRyxLQUFDOzttQkFBWixLQUFDOzs7O3NCQUVMLDJCQUFjOzs7c0JBRWQ7O1FBRUksS0FBSyxVQUFVLEtBQUssS0FBSztRQUV6QixLQUFDLFdBQVc7UUFDWixLQUFDLE9BQU87UUFDUixLQUFDLE1BQU07UUFDUCxLQUFDLFFBQVE7UUFDVCxLQUFDO2dCQUNELE9BQU87OztzQkFFWCxtQkFBTTs7OztRQUVGLE9BQU8sS0FBSztRQUNaLE1BQU8sTUFBTSxJQUFJO1FBRWpCOzRCQUVjLEtBQUs7OztZQUFmOzBCQUVTLE9BQU8sa0JBQWMsT0FBTzs7Z0JBQ2pDOztZQUVKLG1CQUFTLE9BQU87WUFDaEIsa0JBQVMsT0FBTztZQUNoQixTQUFTLE9BQU8sT0FBTzswQkFDZCxPQUFPLGlCQUFROzsrQ0FBaUIsRUFBRTs7O2dCQUN2Qzs7WUFFSixNQUFNLE1BQUssS0FBSztpQ0FFRixPQUFPO2lCQUFiOztnQkFBSjt3Q0FDYyxJQUFJOztvQkFDZCxNQUFNLE1BQ0YsS0FBTyxNQUFNLElBQUksSUFDakIsS0FBTyxLQUNQLElBQU8sT0FBTyxPQUFLLEtBQUcsRUFDdEIsSUFBTzs7O2lDQUVMLE9BQU87aUJBQWI7O2dCQUFKO3dDQUNjLElBQUk7O29CQUNkLE1BQU0sTUFDRixLQUFPLE1BQU0sSUFBSSxJQUNqQixLQUFPLEtBQ1AsSUFBTyxPQUFPLE9BQUssS0FBRyxFQUN0QixJQUFPOzs7O1FBRXZCLE1BQU0sTUFBSyxLQUFLO1FBRWhCLEtBQUMsUUFBUSxPQUFPLE1BQU07UUFDdEIsS0FBQyxNQUFNO2VBQ1AsS0FBSyxLQUFLOzs7c0JBRWQ7Ozs7UUFFSSxjQUFjLElBQUk7UUFDbEIsYUFBUSxJQUFJLEtBQUs7dUJBRVIsS0FBSzs7WUFDVixLQUFDO21CQUNELEtBQUMsS0FBSzs7OztzQkFFZDs7OztZQUVPLEtBQUMsUUFBUSxpQkFBaUIsS0FBQyxRQUFRLE1BQU07O2lCQUNwQyxNQUFPLEtBQUMsUUFBUSxpQkFBZSxTQUFJLEtBQUMsUUFBUSxNQUFNOzsyQkFDL0MsS0FBQyxRQUFRLE1BQU0sS0FBSyxNQUFTLE9BQU07OzJCQUNoQzs7O21CQUNSLEtBQUMsUUFBUSxNQUFNLFNBQU87O2VBQzVCLEtBQUMsUUFBUTs7O3NCQUViOzs7O1lBRU8sS0FBQyxRQUFRLGlCQUFpQjs7aUJBQ3JCLE1BQU8sS0FBQyxRQUFRLGlCQUFlLFVBQUc7OzJCQUMvQixLQUFDLFFBQVEsTUFBTSxLQUFLLE1BQVMsT0FBTTs7MkJBQ2hDOzs7O2VBQ2QsS0FBQyxRQUFROzs7c0JBRWI7Ozs7UUFFSSxjQUFjLElBQUk7UUFDbEIsZUFBVSxJQUFJLElBQUk7c0JBRVA7Ozs7UUFFWCxTQUFTLEtBQUM7UUFFVixhQUFVLElBQUksNERBQTRELFVBQVMsSUFBSSxPQUFPLFVBQVUsS0FBRyxPQUFLLEtBQUssVUFBVTtRQUMvSCxRQUFBLGVBQUEsT0FBUztRQUNULGVBQVUsSUFBSSw0Q0FBNEMsVUFBUyxJQUFJLE9BQU8sVUFBVTs4QkFFNUUsaUJBQUEsU0FBUyxLQUFJLE1BQU07OztZQUEzQjswQkFDa0I7O2dCQUFsQjs7WUFDQSxnQkFBVyxJQUFJLEtBQUssTUFBTSxLQUFLLE9BQU87a0JBQ1gsVUFBWCxhQUFrQixRQUFRLFNBQVMsT0FBSyxRQUFRLFFBQVEsU0FBUzs7Z0JBQWpGOztZQUNBLFFBQVEsS0FBSyxrQkFBa0IsSUFBSTs7UUFFdkMsUUFBUSxLQUFLLGdCQUFnQixLQUFLLE9BQU8sSUFBSSxrQkFBa0I7c0JBRXREOztZQUNMLEtBQUssS0FBSyxXQUFVLEtBQUs7OztRQUc3QixLQUFDO1FBQ0QsS0FBQyxNQUFNLElBQUk7UUFDWCxLQUFDLE1BQU0sTUFBTSxZQUFZO1FBRXpCLGdCQUFXLEtBQUMsZ0JBQWdCLE1BQU0sS0FBSztRQUV2QyxLQUFDLFdBQVc7UUFDWixLQUFDLFNBQVMsTUFBTSxPQUFPLFFBQVE7ZUFDL0IsS0FBQyxNQUFNOzs7c0JBRVg7Ozs7UUFFSSxTQUFTLE9BQU8sSUFBSSxlQUFlO3NCQUNyQjs7bUJBQVo7O2VBQ0YsVUFBVSxPQUFPLGNBQUs7O29DQUF5QjtXQUFRLEtBQUs7OztzQkFFaEUsMkJBQVE7Ozs7UUFFSixjQUFjLElBQUk7UUFDbEIsZUFBVSxJQUFJLElBQUk7c0JBRVA7Ozs7UUFFWCxLQUFDO1FBQ0QsS0FBSyxLQUFLLFFBQVE7UUFFbEIsTUFBTTtRQUNOLGFBQVEsSUFBSSxLQUFLLFNBQXVCLElBQUk7UUFDNUMsYUFBUSxJQUFJLG9CQUFvQixTQUFRLElBQUk7UUFFNUMsWUFBSSx5QkFBcUIsT0FBRztRQUU1QixLQUFLLEtBQUs7ZUFDVixLQUFLLEtBQUs7OztzQkFFZDs7OztRQUVJLGdCQUFXLElBQUk7c0JBRUo7Ozs7UUFFWCxLQUFDO1FBRUQsY0FBYyxJQUFJO1FBQ2xCLGVBQVUsSUFBSSxJQUFJO1FBRWxCOzRCQUNTOzs7WUFBTDtZQUNBLE1BQU0sTUFDRixLQUFRLFFBQVEsRUFBRSxJQUNsQixPQUFRLEVBQUUsT0FDVixJQUFNLE1BQ04sS0FBTTtpQ0FFRCxFQUFFOzs7Z0JBQVA7Z0JBRUE7OzRCQUFnQixFQUFFLEtBQUs7OzZCQUNuQjttQ0FBTSxLQUFDLE9BQU87OzZCQUNkO21DQUFNLEtBQUMsT0FBTzs7NkJBQ2Q7bUNBQU0sS0FBQyxPQUFPOzs2QkFDZDttQ0FBTSxLQUFDLE9BQU87OzttQ0FDUjs7OztvQkFDUCxXQUFVOztvQkFDVCxNQUFNLE1BQ0YsS0FBTyxXQUFXLFNBQVMsTUFBTSxFQUFFLEtBQ25DLEtBQVEsTUFBTSxLQUFLLE9BQU8sRUFBRSxNQUM1QixPQUFRLEVBQUU7Ozs7UUFFMUIsS0FBQyxRQUFRLE9BQU8sTUFBTTtlQUN0QixLQUFLLEtBQUs7OztzQkFFZCw4QkFBVyxLQUFJOzs7O1FBRVgsY0FBYyxJQUFJO1FBQ2xCLGVBQVUsSUFBSSxJQUFJO3NCQUVQOzs7O1FBRVgsb0VBQXFFO1FBQ3JFLFNBQVEsZ0JBQWdCLFdBQVcsS0FBQztRQUVwQyxhQUFRLElBQUksS0FBSyxNQUFLLElBQUksT0FBTyxVQUFVLEtBQUcsT0FBSztzQkFFeEM7Ozs7UUFFWCxRQUFVLEtBQUssZ0JBQWdCLEtBQUssT0FBTyxJQUFJLGtCQUFrQjtRQUNqRSxnQkFBVyxLQUFDLGdCQUFnQixNQUFNLElBQUk7UUFFdEMsS0FBQyxTQUFTLE1BQU0sT0FBTyxRQUFRO2VBQy9CLEtBQUMsT0FBTzs7O3NCQUVaLHVCQUFVLE9BQU0sUUFBTyxTQUFROztRQUUzQixLQUFLLE1BQU0sS0FBQyxPQUFPLE1BQU07UUFDekIsS0FBSyxJQUFJLEtBQUMsT0FBTyxNQUFNLFNBQVMsU0FBUyxNQUFNLE9BQU8sUUFBUTtRQUU5RCxLQUFDLE9BQU87UUFDUixLQUFDLE9BQU8sTUFBTSxhQUFhLEVBQUU7UUFDN0IsS0FBQztlQUNELEtBQUssS0FBSzs7O3NCQUVkLG9DQUFpQixPQUFNLEtBQUk7Ozs7UUFFdkI7UUFDQTtRQUNBOzRCQUVpQjthQUFOOztZQUFQO2dCQUNZLE9BQU8sb0JBQWdCLE9BQU87O2dCQUExQzs7aUJBQ0csT0FBTzs7Z0JBQ04sTUFBTSxTQUFRLGNBQUEsTUFBTSxXQUFTLE1BQU0sTUFBTSxPQUFNLE9BQU87Z0JBQ3RELE1BQU0sTUFBSyxHQUFHLEdBQUcsS0FBSzs7aUJBQ3ZCLE9BQU87O29CQUNIOztvQkFDQyxNQUFNLFFBQVEsT0FBTyxPQUFPO29CQUM1QixNQUFNLE1BQUssR0FBRyxHQUFHLEtBQUs7Ozs7b0JBRXRCLE1BQU0sTUFBSyxHQUFHLEdBQUcsS0FBSyxNQUFNLEtBQUssT0FBTyxPQUFPOzs7O1FBRTNELGNBQVMsSUFBSSxNQUFNLE1BQU07UUFFekIsVUFBVSxNQUFNLGNBQUs7Ozs7NkJBQ1A7YUFBTDs7WUFBTDtZQUNBLFFBQVEsS0FBSyxJQUFJLEtBQUssUUFBUSxNQUFNOzs2QkFDNUI7OztZQUFSO1lBQ0EsYUFBUSxJQUFJLEtBQUssS0FBSztnQkFDaUIsVUFBUixTQUFnQixLQUFLLFVBQVUsT0FBSzs7Z0JBQW5FLFFBQVEsS0FBSyxJQUFJLE1BQU07OztlQUMzQjs7O3NCQUVKOztZQUVPLEtBQUM7O1lBQ0EsS0FBQztZQUNELEtBQUssS0FBSyxRQUFRO1lBQ2xCLEtBQUssS0FBSzs7O1FBR2QsS0FBQyxPQUFPO1FBQ1IsS0FBQyxRQUFRO2VBQ1QsS0FBSyxLQUFLOzs7c0JBRWQsd0JBQVc7O2VBRVAsS0FBQyxPQUFPLG9CQUFjLEtBQVEsUUFBUSxRQUFRLFlBQVk7OztzQkFFOUQsMkJBQWM7O1FBRVYsS0FBSyxLQUFLLFlBQVksT0FBTyxLQUFLLE9BQU8sSUFBSSxPQUFPO2VBRXBELEtBQUM7OztzQkFFTCxvQkFBTzs7dUJBRU07O2dCQUVGLE9BQU87O3VCQUNKLEtBQUMsVUFBVSxPQUFPLFNBQVEsT0FBTyxTQUFRLFdBQVcsT0FBTyxPQUFPOztnQkFDN0MsT0FBTzs7dUJBQWhDLEtBQUMsYUFBYTs7O1FBRXBCLFlBQUksZ0JBQWdCO2dEQUVkOzs7c0JBRVY7Ozs7WUFFaUIsS0FBQyxPQUFPOzs7O1VBRXBCLEVBQUUsRUFBRSxFQUFFLEtBQUssS0FBQztRQUViLGVBQVUsSUFBRTtRQUVaLEtBQUMsTUFBTSxPQUFRLElBQUUsRUFBTSxJQUFFLEVBQUcsTUFBSSxFQUFLO1FBQ3JDLEtBQUMsT0FBTyxPQUFPLElBQUUsTUFBSSxFQUFFLElBQUUsRUFBRyxJQUFFLE1BQUksRUFBRztRQUNyQyxLQUFDLE9BQU8sT0FBTyxJQUFFLEVBQU0sSUFBRSxFQUFHLElBQUUsRUFBTyxJQUFFO2VBQ3ZDLEtBQUMsTUFBTSxPQUFRLEVBQVEsRUFBSyxFQUFTLElBQUU7OztzQkFFM0M7O1lBRVMsS0FBQzs7OztZQUNPLEtBQUMsT0FBTzs7OztRQUVyQixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQU07UUFDUCxLQUFDLE9BQU87ZUFDUixLQUFDLE9BQU87OztzQkFFWixvQkFBTyxLQUFJOzs7O1lBRUYsS0FBQzs7OztZQUNnQixLQUFDLE9BQU87O29EQUF0QixJQUFJOztZQUVULE1BQU0sVUFBUzs7WUFDZCxLQUFDO21CQUNDOztZQUVILEtBQUM7O2dCQUNHLEtBQUMsTUFBTSxlQUFtQixLQUFDLFVBQVUsaUJBQVMsS0FBWSxRQUFRLFFBQVEsU0FBUzs7b0JBQy9FLE1BQU0sVUFBUzs7b0JBQ2QsS0FBQyxPQUFPOzJCQUNOOztnQkFDTixLQUFDLE1BQU0sTUFBTSxJQUFJO3VCQUNmOztnQkFDSCxRQUFPOztnQkFDTixRQUFRLEtBQUssSUFBSSxLQUFDLE9BQU8sTUFBTTtvQkFDNUIsTUFBTSxRQUFRLE1BQU0sWUFBWTs7b0JBQy9CLEtBQUMsTUFBTTsyQkFDTDs7OztRQUVkLEtBQUMsT0FBTyxNQUFNLElBQUk7ZUFDbEI7OztzQkFFSixzQkFBUzs7OztZQUVBLEtBQUM7Ozs7WUFDWSxLQUFDLE9BQU87O3NEQUFsQjs7UUFFUixNQUFNLEtBQUMsT0FBTyxRQUFRO2FBQ2IsY0FBQSxJQUFLOzttQkFBWjs7UUFFRixLQUFDLFlBQVk7WUFFVixNQUFNLFNBQVEsWUFBZ0IsS0FBQzs7WUFDOUIsS0FBSyxLQUFLLFFBQVE7WUFDbEIsS0FBQzs7O2VBR0wsS0FBQzs7O3NCQUVMLHNCQUFTOzs7O1lBRUEsS0FBQzs7OztZQUNZLEtBQUMsT0FBTzs7c0RBQWxCOztRQUVSLE1BQU0sS0FBQyxPQUFPLFFBQVE7YUFDYjs7bUJBQVA7O1lBQ2dCLEtBQUMsTUFBTSxjQUFjOztvQkFBckMsT0FBTzs7OztzQkFFYiw0QkFBZSxRQUFPOztnQkFFWDs7aUJBRUg7K0JBQ2EsU0FBUyxLQUFLLFdBQVc7O29CQUM5QixLQUFDLE9BQU8sV0FBSzs7OztpQkFHckI7K0JBQ2EsVUFBYSxLQUFLLFdBQVc7O29CQUNsQyw2QkFBcUIsV0FBVzs7Ozs7d0RBRXRDLE9BQU87OztXQWhacEI7OztlQWtaTSJ9
