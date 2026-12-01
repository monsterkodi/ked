var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, isArr: function (o) {return Array.isArray(o)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.r4=_k_.k.F256(_k_.k.r(4));_k_.b7=_k_.k.F256(_k_.k.b(7))

var differ

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import prjcts from "../../index/prjcts.js"

import git from "../../util/git.js"
import fileutil from "../../util/fileutil.js"

import view from "../base/view.js"

import searcher from "./searcher.js"
import searcherfile from "./searcherfile.js"


differ = (function ()
{
    _k_.extend(differ, searcher)
    function differ (screen, editor)
    {
        this.screen = screen
        this.editor = editor
    
        this["patch"] = this["patch"].bind(this)
        this["history"] = this["history"].bind(this)
        this["commit"] = this["commit"].bind(this)
        this["status"] = this["status"].bind(this)
        this["pageUpRow"] = this["pageUpRow"].bind(this)
        this["pageDownRow"] = this["pageDownRow"].bind(this)
        this["file"] = this["file"].bind(this)
        this["diff"] = this["diff"].bind(this)
        this["show"] = this["show"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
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
        post.on('differ.status',this.status)
        post.on('differ.file',this.file)
        post.on('differ.history',this.history)
    }

    differ.prototype["onFileLoaded"] = function (file)
    {}

    differ.prototype["show"] = function ()
    {
        view.prototype.show.call(this)
        this.input.grabFocus()
        this.choices.clearEmpty()
        this.sfils = []
        return {redraw:true}
    }

    differ.prototype["diff"] = function (diff)
    {
        var add, added, change, ext, file, items, li, modadd, modded, _63_32_, _64_32_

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
            modded = ((_63_32_=change.mod) != null ? _63_32_ : [])
            added = ((_64_32_=change.add) != null ? _64_32_ : [])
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

        currentFile = global.ked.session.get('editor▸file')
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

        currentFile = global.ked.session.get('editor▸file')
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

        currentFile = global.ked.session.get('editor▸file')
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
        currentFile = global.ked.session.get('editor▸file')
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

    differ.prototype["patch"] = async function (rev)
    {
        var c, currentFile, file, gitDir, items, l, p, patch

        patch = await git.patch(rev)
        if (_k_.empty(patch))
        {
            return
        }
        currentFile = global.ked.session.get('editor▸file')
        gitDir = await git.dir(currentFile)
        items = []
        var list = _k_.list(patch)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            file = slash.path(gitDir,p.tgtfile.slice(2))
            items.push({line:' ◆ ' + p.tgtfile.slice(2),path:file})
            if (_k_.isArr(p.changes))
            {
                var list1 = _k_.list(p.changes)
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    c = list1[_b_]
                    var list2 = _k_.list(c.changedlines)
                    for (var _c_ = 0; _c_ < list2.length; _c_++)
                    {
                        l = list2[_c_]
                        items.push({line:l.type + ' ' + l.line,path:file})
                    }
                }
            }
        }
        this.choices.set(items,'line')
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
            if (choice.path)
            {
                return this.emitFileOpen(choice)
            }
            if (choice.commit)
            {
                return this.patch(choice.commit)
            }
        }
        console.log("differ.apply?",choice)
        return differ.__super__.apply.call(this,choice)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGlmZmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvZGlmZmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFdBQVA7O09BQ08sYUFBWDs7T0FDVyxVQUFYO09BQWUsZUFBZjs7T0FDVyxXQUFmOztPQUNlLGVBQUE7T0FBUyxtQkFBQTs7O0FBQzlCLFVBQUQ7O3VCQUFRO2FBR0osUUFBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7OzsrQ0FFRCxLQUFDLE9BQU8sS0FBQyxPQUFPO1FBRXRCLEtBQUMsVUFDRyxRQUFTLElBQ1QsTUFBUyxJQUNULFFBQVMsSUFDVCxRQUFTO1FBRWIsS0FBQyxnQkFDRyxLQUFNLElBQUksRUFBRSxHQUNaLEtBQU0sRUFBRSxJQUFJLEdBQ1osS0FBTSxHQUFHLEdBQUcsSUFDWixLQUFNLElBQUksSUFBSTtRQUVsQixLQUFDLFFBQVEsT0FBTyxxQkFBVyxHQUFFLEdBQUU7O2dCQUN4QixNQUFLLEtBQUMsUUFBUTs7d0JBQ1osSUFBSSxJQUFJOzs7O3VCQUVULEtBQUMsYUFBYTs7O1FBRXRCLEtBQUMsUUFBUSxjQUFjLEtBQUM7UUFDeEIsS0FBQyxRQUFRLFlBQWMsS0FBQztRQUV4QixLQUFLLEdBQUcsZ0JBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGNBQWlCLEtBQUM7UUFDMUIsS0FBSyxHQUFHLGlCQUFpQixLQUFDOzs7c0JBRTlCLDJCQUFjOzs7c0JBRWQ7O1FBRUksS0FBSyxVQUFVLEtBQUssS0FBSztRQUV6QixLQUFDLE1BQU07UUFDUCxLQUFDLFFBQVE7UUFDVCxLQUFDO2dCQUNELE9BQU87OztzQkFFWCxtQkFBTTs7OztRQUVGLE9BQU8sS0FBSztRQUNaLE1BQU8sTUFBTSxJQUFJO1FBRWpCOzRCQUVjLEtBQUs7OztZQUFmOzBCQUVTLE9BQU8sa0JBQWMsT0FBTzs7Z0JBQ2pDOztZQUVKLG1CQUFTLE9BQU87WUFDaEIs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
//# sourceURL=../../../../kode/ked/view/menu/differ.kode
