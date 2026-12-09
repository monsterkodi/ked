var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.b7=_k_.k.F256(_k_.k.b(7))

var differ, editorClass

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import prjcts from "../../index/prjcts.js"

import git from "../../util/git.js"
import fileutil from "../../util/fileutil.js"
import config from "../../util/config.js"

import editor from "../../edit/editor.js"
import mode from "../../edit/mode.js"

import view from "../base/view.js"

import searcher from "./searcher.js"
import searcherfile from "./searcherfile.js"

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
        this.diffed = new editorClass(this.screen,`${this.name}_diffed`,['gutter','delta'])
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
        this.diffed.hide()
        this.input.grabFocus()
        this.choices.clearEmpty()
        this.sfils = []
        return {redraw:true}
    }

    differ.prototype["diff"] = function (diff)
    {
        var add, added, change, ext, file, items, li, modadd, modded, _78_32_, _79_32_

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
            modded = ((_78_32_=change.mod) != null ? _78_32_ : [])
            added = ((_79_32_=change.add) != null ? _79_32_ : [])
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
        var currentFile, diff, file, fileHeader, lines, newl, noCounterpart, status, text

        currentFile = ked.currentFile
        status = await git.status(currentFile)
        if (_k_.empty(status))
        {
            return
        }
        if (_k_.empty(status.gitDir))
        {
            return
        }
        if (_k_.empty(status.changed) && _k_.empty(status.deleted) && _k_.empty(status.added))
        {
            console.log("differ.status -- no changes",status)
            return
        }
        this.show()
        this.input.set('▸')
        this.input.state.moveCursors('eol')
        fileHeader = (function (change, file, status)
        {
            var path, sfil, symbol

            symbol = this.symbol[change]
            path = slash.relative(file,status.gitDir)
            sfil = new searcherfile(this.screen,`${this.name}_sfil_${this.sfils.length}`)
            sfil.lineIndex = this.choices.items.length
            sfil.set(path)
            this.sfils.push(sfil)
            return this.choices.append([{line:symbol,type:'file',path:file,row:0,col:0}])
        }).bind(this)
        noCounterpart = function (file)
        {
            var counter, cpt, ext

            cpt = {js:'kode',pug:'html',css:'styl'}
            if (ext = cpt[slash.ext(file)])
            {
                counter = slash.swapExt(file,ext)
                if (status.files[counter])
                {
                    return
                }
                counter = fileutil.swapLastDir(counter,slash.ext(file),ext)
                if (status.files[counter])
                {
                    return
                }
            }
            return true
        }
        var list = _k_.list(status.deleted)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            fileHeader('deleted',file,status)
        }
        var list1 = _k_.list(status.added)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            file = list1[_b_]
            if (noCounterpart(file))
            {
                fileHeader('added',file,status)
                text = await nfs.read(file)
                lines = belt.linesForText(text)
                newl = lines.map(function (l)
                {
                    return {new:l}
                })
                diff = {file:file,changes:[{line:1,add:newl}]}
                this.diff(diff)
            }
        }
        var list2 = _k_.list(status.changed)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            file = list2[_c_]
            if (noCounterpart(file))
            {
                fileHeader('changed',file,status)
                diff = await git.diff(file)
                if (this.hidden())
                {
                    console.log('hidden?')
                }
                if (!_k_.empty(diff))
                {
                    this.diff(diff)
                }
            }
        }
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
        var args, currentFile, gitDir, ignore, patch, sources, text

        currentFile = ked.currentFile
        gitDir = await git.dir(currentFile)
        if (_k_.empty(gitDir))
        {
            return
        }
        args = `--no-pager show --format= --no-color --no-ext-diff -U3 -M ${rev}`
        if (path)
        {
            args += ` -- \"${path}\"`
        }
        else
        {
            ignore = config.get('diff.ignore',['js'])
            if (!_k_.empty(ignore))
            {
                args += " -- ." + ignore.map(function (ext)
                {
                    return ` ':(exclude)*.${ext}'`
                }).join('')
            }
        }
        text = await git.exec(args,{cwd:gitDir,maxBuffer:64 * 1024 * 1024})
        if (_k_.empty(text))
        {
            return
        }
        patch = belt.patchForGitDiff(text,config.get('diff.similarity',0.4))
        sources = await this.sourcesForPatch(patch,rev,gitDir)
        mode.start(this.diffed.state,'delta')
        mode.get(this.diffed.state,'delta').setPatch(patch,gitDir,sources)
        this.diffed.show()
        this.diffed.state.setCursors([[0,0]])
        this.diffed.grabFocus()
        this.arrange()
        return post.emit('redraw')
    }

    differ.prototype["sourcesForPatch"] = async function (patch, rev, gitDir)
    {
        var fi, fpatch, i, slot, slots, sources, specs, texts

        specs = []
        slots = []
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
                specs.push(`${rev}^:${fpatch.oldPath}`)
                slots.push({fi:fi,side:'old'})
            }
            if ((fpatch.newPath != null))
            {
                specs.push(`${rev}:${fpatch.newPath}`)
                slots.push({fi:fi,side:'new'})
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
        return sources
    }

    differ.prototype["hideDiff"] = function ()
    {
        this.diffed.hide()
        this.choices.grabFocus()
        return post.emit('redraw')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvZGlmZmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFdBQVA7O09BQ08sYUFBWDs7T0FDVyxVQUFYO09BQWUsZUFBZjtPQUF3QixhQUF4Qjs7T0FDVyxhQUFaO09BQW1CLFdBQW5COztPQUNZLFdBQWY7O09BQ2UsZUFBQTtPQUFTLG1CQUFBOztBQUUvQixjQUFjOztBQUViLFVBQUQ7O3VCQUFRO2FBR0osUUFBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRUQsS0FBQyxPQUFPLEtBQUMsT0FBTztRQUV0QixLQUFDLFVBQ0csUUFBUyxJQUNULE1BQVMsSUFDVCxRQUFTLElBQ1QsUUFBUztRQUViLEtBQUMsZ0JBQ0csS0FBTSxJQUFJLEVBQUUsR0FDWixLQUFNLEVBQUUsSUFBSSxHQUNaLEtBQU0sR0FBRyxHQUFHLElBQ1osS0FBTSxJQUFJLElBQUk7UUFFbEIsS0FBQyxRQUFRLE9BQU8scUJBQVcsR0FBRSxHQUFFOztnQkFDeEIsTUFBSyxLQUFDLFFBQVE7O3dCQUNaLElBQUksSUFBSTs7Ozt1QkFFVCxLQUFDLGFBQWE7OztRQUV0QixLQUFDLFFBQVEsY0FBYyxLQUFDO1FBQ3hCLEtBQUMsUUFBUSxZQUFjLEtBQUM7UUFFeEIsS0FBQyxhQUFhLFlBQVksS0FBQyxVQUFVLEtBQUMsZUFBZSxTQUFTO1FBQzlELEtBQUMsT0FBTztRQUVSLEtBQUssR0FBRyxnQkFBaUIsS0FBQztRQUMxQixLQUFLLEdBQUcsY0FBaUIsS0FBQztRQUMxQixLQUFLLEdBQUcsaUJBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLFlBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGdCQUFpQixLQUFDOzs7c0JBRTlCOztRQUVJLEtBQUMsT0FBTztZQUNHLEtBQUM7O21CQUFaLEtBQUM7Ozs7c0JBRUwsMkJBQWM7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
