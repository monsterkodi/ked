var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var searcher

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr
let slash = kxk.slash

import belt from "../../edit/tool/belt.js"

import theme from "../../theme/theme.js"

import prjcts from "../../index/prjcts.js"
import kacher from "../../index/kacher.js"

import config from "../../util/config.js"

import view from "../base/view.js"

import finder from "./finder.js"
import searcherfile from "./searcherfile.js"


searcher = (function ()
{
    _k_.extend(searcher, finder)
    function searcher (screen, editor, name = 'searcher')
    {
        this.screen = screen
        this.editor = editor
        this.name = name
    
        this["mainInfo"] = this["mainInfo"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["arrangeRect"] = this["arrangeRect"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["search"] = this["search"].bind(this)
        this["show"] = this["show"].bind(this)
        searcher.__super__.constructor.call(this,this.screen,this.editor,this.name)
        this.setColor('focus',theme.searcher.focus)
        if (this.name === 'searcher')
        {
            post.on('searcher.show',this.show)
            post.on('file.loaded',this.onFileLoaded)
        }
        this.sfils = []
        this.searchId = 0
    }

    searcher.prototype["show"] = async function (text, files)
    {
        return await this.search(text,files)
    }

    searcher.prototype["search"] = async function (text, files, focus = true)
    {
        var appended, dir, editorExt, editorFile, ext, file, filet, finalAppend, flushed, front, header, idx, items, lastRow, maxRows, result, results, searchId, segls, sfil, span, spans

        this.clearInput2OnShow()
        this.choices.state.gutterWidth = null
        this.gutterMaxLine = 0
        text = this.searchText(text)
        this.lastSearchText = text
        if (_k_.empty(text))
        {
            if (focus)
            {
                this.input.grabFocus()
            }
            return finder.prototype.show.call(this)
        }
        editorFile = ked.currentFile
        editorExt = slash.ext(editorFile)
        dir = prjcts.dir(editorFile)
        files = (files != null ? files : prjcts.files(editorFile))
        files = this.filterFiles(files,editorExt)
        files = this.sortFiles(files)
        view.prototype.show.call(this)
        if (focus)
        {
            this.input.grabFocus()
        }
        this.choices.clearEmpty()
        this.sfils = []
        items = []
        appended = 0
        flushed = false
        ext = editorExt
        maxRows = this.maxResultRows()
        this.searchId += 1
        searchId = this.searchId
        var list = _k_.list(files)
        for (idx = 0; idx < list.length; idx++)
        {
            file = list[idx]
            filet = await kacher.getText(file)
            if (searchId !== this.searchId)
            {
                return
            }
            segls = kseg.segls(filet)
            spans = belt.lineSpansForText(segls,text)
            if (_k_.empty(spans))
            {
                continue
            }
            front = belt.frontmostSpans(spans)
            sfil = this.createFileHandler(this.screen,`${this.name}_sfil_${idx}`)
            sfil.path = file
            sfil.lineIndex = appended + items.length + 1
            sfil.lineCount = front.length
            header = {line:sfil.marker,type:'file',path:file,row:0,col:0}
            results = []
            lastRow = 0
            var list1 = _k_.list(front)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                if (lastRow !== span[1] - 1)
                {
                    results.push({line:''})
                }
                results.push({line:' ' + kseg.str(segls[span[1]]),path:file,row:span[1],col:span[2]})
                lastRow = span[1]
            }
            sfil.headerItem = header
            sfil.resultItems = results
            sfil.set(slash.relative(file,dir))
            this.sfils.push(sfil)
            items.push({line:''})
            items.push(header)
            if (!sfil.excluded)
            {
                var list2 = _k_.list(results)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    result = list2[_c_]
                    items.push(result)
                }
            }
            if (!flushed && appended + items.length >= maxRows)
            {
                this.choices.append(items,ext)
                appended += items.length
                items = []
                flushed = true
                this.highlightTextAndEmitRedraw(text)
                await new Promise(function (resolve)
                {
                    return setImmediate(resolve)
                })
                if (searchId !== this.searchId)
                {
                    return
                }
            }
            else if (flushed && (idx + 1) % 8 === 0)
            {
                await new Promise(function (resolve)
                {
                    return setImmediate(resolve)
                })
                if (searchId !== this.searchId)
                {
                    return
                }
            }
            if (this.hidden())
            {
                break
            }
        }
        if (searchId !== this.searchId)
        {
            return
        }
        finalAppend = false
        if (items.length)
        {
            this.choices.append(items,ext)
            finalAppend = true
            items = []
        }
        if (this.hidden())
        {
            return
        }
        if (finalAppend || !flushed)
        {
            return this.highlightTextAndEmitRedraw(text)
        }
    }

    searcher.prototype["createFileHandler"] = function (screen, name)
    {
        this.screen = screen
    
        return new searcherfile(this.screen,name)
    }

    searcher.prototype["arrange"] = function ()
    {
        var sfil, y

        this.updateGutterWidth()
        searcher.__super__.arrange.call(this)
        var list = _k_.list(this.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            y = this.choices.cells.y - this.choices.state.s.view[1] + sfil.lineIndex
            sfil.layout(this.choices.cells.x,y,this.choices.cells.cols,1)
        }
    }

    searcher.prototype["arrangeRect"] = function ()
    {
        return [parseInt(this.editor.cells.x - this.editor.gutter.cells.cols - 1),parseInt(this.editor.cells.y),parseInt(this.editor.cells.cols + this.editor.gutter.cells.cols + 1),parseInt(this.editor.cells.rows - 3)]
    }

    searcher.prototype["draw"] = function ()
    {
        var sfil

        if (this.hidden())
        {
            return
        }
        searcher.__super__.draw.call(this)
        var list = _k_.list(this.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            sfil.selected = this.choices.currentIndex() === sfil.lineIndex
            if ((this.choices.state.s.view[1] <= sfil.lineIndex && sfil.lineIndex < this.choices.state.s.view[1] + this.choices.cells.rows))
            {
                sfil.draw()
            }
        }
    }

    searcher.prototype["onMouse"] = function (event)
    {
        var ret, sfil

        if (this.hidden())
        {
            return
        }
        var list = _k_.list(this.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            ret = sfil.onMouse(event)
            if ((ret != null ? ret.redraw : undefined))
            {
                return ret
            }
        }
        return searcher.__super__.onMouse.call(this,event)
    }

    searcher.prototype["onFileLoaded"] = function (file)
    {
        if (this.hidden())
        {
            return
        }
        this.hide()
        if (_k_.empty(this.fileToHighlight))
        {
            return
        }
        if (_k_.empty(this.textToHighlight))
        {
            return
        }
        if (_k_.empty(file))
        {
            return
        }
        post.emit('editor.highlight',this.textToHighlight)
        delete this.fileToHighlight
        return delete this.textToHighlight
    }

    searcher.prototype["maxResultRows"] = function ()
    {
        return _k_.max(1,parseInt(this.editor.cells.rows))
    }

    searcher.prototype["updateGutterWidth"] = function ()
    {
        var hi, idx, item, lo, view

        view = this.choices.state.s.view
        lo = view[1]
        hi = _k_.min(this.choices.items.length,lo + this.maxResultRows())
        for (idx = lo; idx < hi; idx++)
        {
            item = this.choices.items[idx]
            if (_k_.isNum(item.row))
            {
                this.gutterMaxLine = _k_.max(this.gutterMaxLine,item.row + 1)
            }
        }
        return this.choices.state.gutterWidth = _k_.max(4,2 + Math.ceil(Math.log10(this.gutterMaxLine + 1)))
    }

    searcher.prototype["fileHeaderIndex"] = function (dir)
    {
        var current, found, idx, item

        current = this.choices.currentIndex()
        found = null
        var list = _k_.list(this.choices.items)
        for (idx = 0; idx < list.length; idx++)
        {
            item = list[idx]
            if (item.type !== 'file')
            {
                continue
            }
            if (dir > 0)
            {
                if (idx > current)
                {
                    return idx
                }
            }
            else if (idx < current)
            {
                found = idx
            }
        }
        return found
    }

    searcher.prototype["selectFileHeader"] = function (idx)
    {
        var hadInputFocus

        if (!(idx != null))
        {
            return false
        }
        hadInputFocus = this.input.hasFocus()
        this.choices.select(idx)
        if (hadInputFocus)
        {
            this.input.grabFocus()
        }
        this.choices.state.setView([0,idx])
        return true
    }

    searcher.prototype["selectNextFileHeader"] = function ()
    {
        return this.selectFileHeader(this.fileHeaderIndex(1))
    }

    searcher.prototype["selectPrevFileHeader"] = function ()
    {
        return this.selectFileHeader(this.fileHeaderIndex(-1))
    }

    searcher.prototype["emitFileOpen"] = function (choice)
    {
        this.textToHighlight = this.input.current()
        this.fileToHighlight = choice.path
        return post.emit('file.open',choice.path,choice.row,choice.col)
    }

    searcher.prototype["mainText"] = function ()
    {
        var _270_33_

        return ((_270_33_=this.lastSearchText) != null ? _270_33_ : this.input.current())
    }

    searcher.prototype["mainInfo"] = function ()
    {
        var current, index, info, n, text

        info = searcher.__super__.mainInfo.call(this)
        if (_k_.empty(info))
        {
            return info
        }
        n = this.sfils.length
        current = this.choices.currentIndex()
        index = this.sfils.filter(function (s)
        {
            return s.lineIndex <= current
        }).length
        text = `${n} ${(n === 1 ? 'file' : 'files')}`
        if (index > 0)
        {
            text = `${index}/${text}`
        }
        return [{text:text,fg:theme.inputinfo.files_fg,bg:theme.inputinfo.files_bg}].concat(info)
    }

    searcher.prototype["highlightTextAndEmitRedraw"] = function (text)
    {
        this.highlightResults(text)
        return post.emit('redraw')
    }

    searcher.prototype["sortFiles"] = function (files)
    {
        files.sort(function (a, b)
        {
            var weight

            weight = function (f)
            {
                var ext, exw, stw

                ext = slash.ext(f)
                exw = ((function ()
                {
                    switch (ext)
                    {
                        case 'kode':
                            return 1000

                        case 'noon':
                            return 900

                        case 'md':
                            return 800

                        case 'json':
                            return 20

                        case 'js':
                            return 10

                        default:
                            return 0
                    }

                }).bind(this))()
                if (!(_k_.in('/test/',f)))
                {
                    exw += 1000
                }
                stw = kstr.weight(f)
                exw += stw
                return exw
            }
            return weight(b) - weight(a)
        })
        return files
    }

    searcher.prototype["filterFiles"] = function (files, ext)
    {
        var exclude

        exclude = config.get('searcher.exclude',[])
        return files.filter(function (f)
        {
            var e

            e = slash.ext(f)
            return e === ext || !(_k_.in(e,exclude))
        })
    }

    searcher.prototype["apply"] = function (choice)
    {
        if ((choice != null ? choice.path : undefined))
        {
            return this.emitFileOpen(choice)
        }
        return searcher.__super__.apply.call(this,choice)
    }

    searcher.prototype["onInputAction"] = function (action, text)
    {
        switch (action)
        {
            case 'submit':
                return this.show(text)

            case 'right':
                return

            case 'change':
                return

        }

        return searcher.__super__.onInputAction.call(this,action,text)
    }

    return searcher
})()

export default searcher;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbWVudS9zZWFyY2hlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFLOztPQUNmLFdBQVA7O09BQ08sWUFBWjs7T0FDWSxhQUFYO09BQWtCLGFBQWxCOztPQUNXLGFBQVg7O09BQ1csV0FBZjs7T0FDZSxhQUFBO09BQU8sbUJBQUE7OztBQUU1QixZQUFEOzt5QkFBVTthQUlOLFVBQUksUUFBUSxRQUFROztRQUFqQjtRQUFRO1FBQVE7Ozs7Ozs7Ozs7aURBRVQsS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDO1FBRXZCLEtBQUMsU0FBUyxRQUFRLE1BQU0sU0FBUztZQUU5QixLQUFDLFNBQVE7O1lBQ1IsS0FBSyxHQUFHLGdCQUFnQixLQUFDO1lBQ3pCLEtBQUssR0FBRyxjQUFnQixLQUFDOztRQUU3QixLQUFDO1FBQ0QsS0FBQyxXQUFXOzs7d0JBRWhCLHlCQUFNLE1BQUs7O3FCQUVMLEtBQUMsT0FBTyxLQUFLOzs7d0JBRW5CLDJCQUFRLE1BQUssT0FBTSxRQUFNOzs7O1FBRXJCLEtBQUM7UUFFRCxLQUFDLFFBQVEsTUFBTSxjQUFjO1FBQzdCLEtBQUMsZ0JBQWdCO1FBSWpCLE9BQU8sS0FBQyxXQUFXO1FBRW5CLEtBQUMsaUJBQWlCO3NCQUlUOztnQkFDaUI7O2dCQUF0QixLQUFDLE1BQU07O21CQUNMLE9BQU8sVUFBVSxLQUFLLEtBQUs7O1FBRWpDLGFBQWEsSUFBSTtRQUNqQixZQUFhLE1BQU0sSUFBSTtRQUV2QixNQUFTLE9BQU8sSUFBTTtRQUN0QixTQUFBLGdCQUFBLFFBQVMsT0FBTyxNQUFNO1FBRXRCLFFBQVEsS0FBQyxZQUFZLE1BQU07UUFDM0IsUUFBUSxLQUFDLFVBQVU7UUFJbkIsS0FBSyxVQUFVLEtBQUssS0FBSztZQUVIOztZQUF0QixLQUFDLE1BQU07O1FBQ1AsS0FBQyxRQUFRO1FBQ1QsS0FBQztRQUlEO1FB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
//# sourceURL=../../../../kode/ked/view/menu/searcher.kode
