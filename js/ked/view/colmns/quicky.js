var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var quicky

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash
let post = kxk.post
let kutil = kxk.kutil
let nfs = kxk.nfs

import prjcts from "../../index/prjcts.js"

import fileutil from "../../util/fileutil.js"
import frecent from "../../util/frecent.js"
import config from "../../util/config.js"
import diritem from "../../util/diritem.js"

import belt from "../../edit/tool/belt.js"

import filepos from "../../edit/mode/filepos.js"

import icons from "../../theme/icons.js"

import crumps from "../base/crumps.js"

import inputchoice from "../menu/inputchoice.js"


quicky = (function ()
{
    _k_.extend(quicky, inputchoice)
    function quicky (screen, name = 'quicky')
    {
        this.screen = screen
        this.name = name
    
        this["onChoicesAction"] = this["onChoicesAction"].bind(this)
        this["onInputAction"] = this["onInputAction"].bind(this)
        this["onCrumpsAction"] = this["onCrumpsAction"].bind(this)
        this["showCrumps"] = this["showCrumps"].bind(this)
        this["applyChoice"] = this["applyChoice"].bind(this)
        this["hideMap"] = this["hideMap"].bind(this)
        this["browseDir"] = this["browseDir"].bind(this)
        this["loadPreview"] = this["loadPreview"].bind(this)
        this["preview"] = this["preview"].bind(this)
        this["choicesFiltered"] = this["choicesFiltered"].bind(this)
        this["moveSelection"] = this["moveSelection"].bind(this)
        this["openFileInEditor"] = this["openFileInEditor"].bind(this)
        this["showPathItems"] = this["showPathItems"].bind(this)
        this["calcWidthAndShowPathItems"] = this["calcWidthAndShowPathItems"].bind(this)
        this["showProjectFiles"] = this["showProjectFiles"].bind(this)
        this["gotoDirOrOpenFile"] = this["gotoDirOrOpenFile"].bind(this)
        this["showRecentFiles"] = this["showRecentFiles"].bind(this)
        this["showFiles"] = this["showFiles"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        quicky.__super__.constructor.call(this,this.screen,this.name,['mapview','scroll'])
        this.crumps = new crumps(this.screen,`${this.name}_crumps`)
        this.crumps.dirOnly = true
        this.crumps.padLast = true
        this.crumps.setColor('empty',this.color.bg)
        this.crumps.hide()
        this.choices.useSpans()
        this.choices.on('select',this.preview)
        this.choices.mapscr.rowOffset = 0
        this.choices.frontRoundOffset = 0
        this.crumps.on('action',this.onCrumpsAction)
        if (this.name === 'quicky')
        {
            post.on('quicky.files',this.showFiles)
        }
    }

    quicky.prototype["arrange"] = function ()
    {
        var ch, cr, cw, h, hs, ih, iz, scx, scy, w, x, y

        scx = parseInt(this.screen.cols / 2)
        scy = parseInt(this.screen.rows / 2)
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        hs = parseInt(this.screen.rows / 2)
        y = parseInt(scy - hs / 2 - ih)
        cr = (this.crumps.visible() ? 1 : 0)
        ch = (this.crumps.visible() ? hs : _k_.min(hs,this.choices.numFiltered()))
        h = ch + ih + cr + 2
        cw = this.choicesWidth
        w = cw + 2
        x = parseInt(scx - w / 2)
        this.input.layout(x + 2,y + 1,w - 4,iz)
        this.crumps.layout(x + 2,y + 1 + ih,w - 4,cr)
        this.choices.layout(x + 1,y + 1 + ih + cr,cw,ch)
        return this.cells.layout(x,y,w,h)
    }

    quicky.prototype["draw"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        this.arrange()
        this.erase()
        this.drawFrame()
        this.crumps.draw()
        return this.drawChoices()
    }

    quicky.prototype["onMouse"] = function (event)
    {
        var ret

        if (this.hidden())
        {
            return
        }
        ret = this.crumps.onMouse(event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        ret = quicky.__super__.onMouse.call(this,event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        return this.hover
    }

    quicky.prototype["showFiles"] = function (files)
    {
        var item, items

        items = files.map(function (path)
        {
            return {path:path,type:'file'}
        })
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            diritem.tilde(item,' ')
        }
        this.crumps.hide()
        return this.calcWidthAndShowPathItems(items)
    }

    quicky.prototype["showRecentFiles"] = function ()
    {
        var visited

        visited = filepos.fileposl.map(function (fp)
        {
            return fp[0]
        }).reverse()
        visited = visited.filter(function (f)
        {
            return f !== ked.currentFile
        })
        return this.showFiles(kutil.uniq(visited.concat(frecent.list('file')).filter(function (f)
        {
            return f !== ked.currentFile
        })))
    }

    quicky.prototype["gotoDirOrOpenFile"] = function ()
    {}

    quicky.prototype["showProjectFiles"] = function ()
    {
        var currentFile, items, prjDir, weight

        currentFile = ked.currentFile
        items = prjcts.files(currentFile)
        prjDir = prjcts.dir(currentFile)
        items = items.concat(ked.session.recentFiles().slice(0, 10))
        if (_k_.empty(items))
        {
            return this.gotoDirOrOpenFile(process.cwd())
        }
        items = kutil.uniq(items)
        this.currentDir = slash.dir(currentFile)
        if (_k_.empty(this.currentDir))
        {
            this.currentDir = process.cwd()
        }
        this.crumps.hide()
        this.choices.mapscr.rowOffset = 0
        weight = (function (item)
        {
            var i, p, r, s, t, w

            t = item.tilde
            p = slash.parse(t)
            r = slash.relative(item.path,currentFile)
            w = 0
            w += (r.split('../').length - 1) * 1024 * 4
            var list = _k_.list(slash.split(slash.dir(item.path)))
            for (i = 0; i < list.length; i++)
            {
                s = list[i]
                w += kstr.weight(s) / ((i + 1) * (i + 1))
            }
            return w
        }).bind(this)
        items = items.map((function (path)
        {
            var item, prs, rel

            rel = slash.relative(path,prjDir)
            if (slash.isAbsolute(rel))
            {
                prs = slash.parse(rel)
                rel = slash.join(slash.split(prs.dir).slice(-2),prs.file)
            }
            item = {type:'file',path:path}
            diritem.tilde(item,' ')
            return item
        }).bind(this))
        items.sort(function (a, b)
        {
            return weight(a) - weight(b)
        })
        return this.calcWidthAndShowPathItems(items)
    }

    quicky.prototype["calcWidthAndShowPathItems"] = function (items)
    {
        var lines

        lines = items.map(function (i)
        {
            return i.tilde
        })
        this.choicesWidth = _k_.min(parseInt(this.screen.rows * 1.2),16 + belt.widthOfLines(lines))
        return this.showPathItems(items)
    }

    quicky.prototype["showPathItems"] = function (items, select)
    {
        var idx, item, selectIndex

        if (this.autoHideInput)
        {
            this.input.set('')
            this.input.hide()
        }
        selectIndex = 0
        if (select)
        {
            select = slash.untilde(select)
            var list = _k_.list(items)
            for (idx = 0; idx < list.length; idx++)
            {
                item = list[idx]
                if (slash.samePath(item.path,select))
                {
                    selectIndex = idx
                    break
                }
            }
        }
        this.preview(items[selectIndex])
        this.choices.set(items,'tilde')
        this.choices.state.selectLine(selectIndex)
        this.choices.state.setMainCursor(0,selectIndex)
        this.choices.state.setView([0,0])
        this.show()
        return this.choices.grabFocus()
    }

    quicky.prototype["openFileInEditor"] = function (file)
    {
        this.hide()
        post.emit('file.open',file)
        return {redraw:true}
    }

    quicky.prototype["moveSelection"] = function (dir)
    {
        switch (dir)
        {
            case 'down':
                if (!this.choices.hasNext())
                {
                    return
                }
                break
            case 'up':
                if (!this.choices.hasPrev())
                {
                    return
                }
                break
        }

        this.hideMap()
        return this.choices.moveSelection(dir)
    }

    quicky.prototype["choicesFiltered"] = function ()
    {
        return this.preview(this.choices.current())
    }

    quicky.prototype["preview"] = async function (item)
    {
        this.previewItem = item
        if (this.previewing)
        {
            return
        }
        this.previewing = true
        try
        {
            while (true)
            {
                item = this.previewItem
                await this.loadPreview(item)
                if (item === this.previewItem)
                {
                    break
                }
            }
        }
        finally
        {
            return this.previewing = false
        }
    }

    quicky.prototype["loadPreview"] = async function (item)
    {
        var ext, segls, text

        if (_k_.empty((item != null ? item.path : undefined)))
        {
            return this.hideMap()
        }
        ext = config.get('files.filetypes',{})[slash.file(item.path)]
        ext = (ext != null ? ext : slash.ext(item.path))
        if (item.type === 'file' && _k_.in(ext,config.get('files.sources',[])))
        {
            text = await nfs.read(item.path)
            if (item !== this.previewItem)
            {
                return
            }
            segls = belt.seglsForText(text)
            this.choices.mapscr.show()
            this.choices.mapscr.setSyntaxSegls(slash.ext(item.path),segls)
        }
        else
        {
            this.hideMap()
        }
        return post.emit('redraw')
    }

    quicky.prototype["browseDir"] = async function (dir, select)
    {
        post.emit('browse.dir',dir)
        return this.hide()
    }

    quicky.prototype["hideMap"] = function ()
    {
        return this.choices.mapscr.hide()
    }

    quicky.prototype["applyChoice"] = function (choice)
    {
        switch (this.input.current())
        {
            case '/':
                return this.browseDir('/')

            case '~':
                return this.browseDir('~')

            case '.':
                return this.browseDir(this.currentDir)

            case '..':
                return this.browseDir(slash.dir(this.currentDir))

        }

        if (_k_.empty(choice))
        {
            return {redraw:false}
        }
        if (choice.type === 'dir')
        {
            this.browseDir(choice.path)
        }
        else
        {
            this.openFileInEditor(choice.path)
        }
        return {redraw:true}
    }

    quicky.prototype["showCrumps"] = function (path)
    {
        this.crumps.set(slash.tilde(path))
        return this.crumps.show()
    }

    quicky.prototype["onCrumpsAction"] = function (action, path)
    {
        switch (action)
        {
            case 'dir':
                return this.applyChoice({tilde:path,path:slash.untilde(path)})

        }

    }

    quicky.prototype["onInputAction"] = function (action, text)
    {
        return quicky.__super__.onInputAction.call(this,action,text)
    }

    quicky.prototype["onChoicesAction"] = function (action, choice)
    {
        var upDir, _275_57_

        switch (action)
        {
            case 'right':
                if ((choice != null ? choice.path : undefined))
                {
                    if (choice.type === 'file')
                    {
                        return post.emit('quicky',choice.path)
                    }
                    else
                    {
                        this.hideMap()
                        return this.gotoDirOrOpenFile(((_275_57_=choice.link) != null ? _275_57_ : choice.path))
                    }
                }
                break
            case 'left':
                if (this.choices.currentIndex() === 0)
                {
                    if (this.input.visible())
                    {
                        this.input.grabFocus()
                    }
                }
                else
                {
                    this.choices.select(0)
                }
                return

            case 'backspace':
                if ((choice != null ? choice.path : undefined))
                {
                    upDir = slash.dir(this.currentDir)
                    if (_k_.empty(upDir))
                    {
                        return
                    }
                    this.hideMap()
                    return this.gotoDir(upDir,this.currentDir)
                }
                break
            case 'space':
                if ((choice != null ? choice.path : undefined) && choice.type === 'file')
                {
                    return post.emit('quicky',choice.path)
                }
                break
        }

        return quicky.__super__.onChoicesAction.call(this,action,choice)
    }

    return quicky
})()

export default quicky;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVpY2t5LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9xdWlja3kua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSztJQUFNOztPQUN0QixhQUFYOztPQUNXLGVBQVg7T0FBb0IsY0FBcEI7T0FBNEIsYUFBNUI7T0FBbUMsY0FBbkM7O09BQ1csV0FBUDs7T0FDTyxjQUFOOztPQUNNLFlBQVo7O09BQ1ksYUFBZjs7T0FDZSxrQkFBZjs7O0FBRU4sVUFBRDs7dUJBQVE7YUFFSixRQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRUQsS0FBQyxPQUFPLEtBQUMsTUFBTSxVQUFVO1FBRS9CLEtBQUMsYUFBYSxPQUFRLEtBQUMsVUFBVSxLQUFDO1FBRWxDLEtBQUMsT0FBTyxVQUFVO1FBQ2xCLEtBQUMsT0FBTyxVQUFVO1FBQ2xCLEtBQUMsT0FBTyxTQUFTLFFBQVEsS0FBQyxNQUFNO1FBQ2hDLEtBQUMsT0FBTztRQUVSLEtBQUMsUUFBUTtRQUNULEtBQUMsUUFBUSxHQUFHLFNBQVMsS0FBQztRQUV0QixLQUFDLFFBQVEsT0FBTyxZQUFZO1FBQzVCLEtBQUMsUUFBUSxtQkFBbUI7UUFFNUIsS0FBQyxPQUFPLEdBQUcsU0FBUyxLQUFDO1lBRWdCLEtBQUMsU0FBUTs7WUFBOUMsS0FBSyxHQUFHLGVBQWUsS0FBQzs7OztzQkFFNUI7Ozs7UUFFSSxlQUFVLEtBQUMsT0FBTyxPQUFLO1FBQ3ZCLGVBQVUsS0FBQyxPQUFPLE9BQUs7UUFFdkIsTUFBSyxLQUFDLGtCQUFrQixJQUFJO1FBQzVCLGFBQVMsRUFBRSxLQUFLO1FBRWhCLGNBQVMsS0FBQyxPQUFPLE9BQUs7UUFDdEIsYUFBUyxNQUFNLEtBQUcsSUFBSTtRQUV0QixNQUFLLEtBQUMsT0FBTyxZQUFZLElBQUk7UUFDN0IsTUFBSyxLQUFDLE9BQU8sWUFBWSxhQUFTLEdBQUcsS0FBQyxRQUFRO1FBQzlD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
