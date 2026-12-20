var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isFunc: function (o) {return typeof o === 'function'}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

var state

import kxk from "../../kxk.js"
let immutable = kxk.immutable
let clip = kxk.clip
let absMin = kxk.absMin
let kseg = kxk.kseg
let kstr = kxk.kstr
let events = kxk.events
let post = kxk.post

import syntax from "../util/syntax.js"
import config from "../util/config.js"

import del from "./act/del.js"
import insert from "./act/insert.js"
import select from "./act/select.js"
import join from "./act/join.js"
import multi from "./act/multi.js"
import main from "./act/main.js"
import novim from "./act/novim.js"
import macro from "./act/macro.js"
import jump from "./act/jump.js"
import sheet from "./act/sheet.js"
import popo from "./act/popo.js"
import wrap from "./act/wrap.js"

import belt from "./tool/belt.js"
import colorspans from "./tool/colorspans.js"
import sue from "./tool/sue.js"

import mode from "./mode.js"
import keys from "./keys.js"

import suact from './act/sue.js'

state = (function ()
{
    _k_.extend(state, events)
    function state (cells, name)
    {
        this.cells = cells
    
        var act

        this["rangeForVisibleLines"] = this["rangeForVisibleLines"].bind(this)
        this["setScrollTop"] = this["setScrollTop"].bind(this)
        this["setView"] = this["setView"].bind(this)
        this["initView"] = this["initView"].bind(this)
        this["adjustViewForMainCursor"] = this["adjustViewForMainCursor"].bind(this)
        this["adjustForce"] = this["adjustForce"].bind(this)
        this["adjustJump"] = this["adjustJump"].bind(this)
        this["adjustMove"] = this["adjustMove"].bind(this)
        this["adjustGeometry"] = this["adjustGeometry"].bind(this)
        this["normalizeAdjust"] = this["normalizeAdjust"].bind(this)
        this["scrollView"] = this["scrollView"].bind(this)
        this["paste"] = this["paste"].bind(this)
        this["copy"] = this["copy"].bind(this)
        this["cut"] = this["cut"].bind(this)
        this["gutterCols"] = this["gutterCols"].bind(this)
        this["hasRedo"] = this["hasRedo"].bind(this)
        this["isDirty"] = this["isDirty"].bind(this)
        this["swapState"] = this["swapState"].bind(this)
        this["pushState"] = this["pushState"].bind(this)
        this["end"] = this["end"].bind(this)
        this["begin"] = this["begin"].bind(this)
        this["redo"] = this["redo"].bind(this)
        this["undo"] = this["undo"].bind(this)
        this["isInvalidLineIndex"] = this["isInvalidLineIndex"].bind(this)
        this["isValidLineIndex"] = this["isValidLineIndex"].bind(this)
        this["clearLines"] = this["clearLines"].bind(this)
        this["posAndOffsetForCell"] = this["posAndOffsetForCell"].bind(this)
        this["posForCell"] = this["posForCell"].bind(this)
        this["cursorCol"] = this["cursorCol"].bind(this)
        this["viewMargin"] = this["viewMargin"].bind(this)
        this["marginValue"] = this["marginValue"].bind(this)
        this["maxTopRow"] = this["maxTopRow"].bind(this)
        this["maxViewLine"] = this["maxViewLine"].bind(this)
        this["startForRow"] = this["startForRow"].bind(this)
        this["lineAtRow"] = this["lineAtRow"].bind(this)
        this["rowOfLine"] = this["rowOfLine"].bind(this)
        this["viewTopRow"] = this["viewTopRow"].bind(this)
        this["lineAtAbsoluteRow"] = this["lineAtAbsoluteRow"].bind(this)
        this["rowsBeforeLine"] = this["rowsBeforeLine"].bind(this)
        this["totalRows"] = this["totalRows"].bind(this)
        this["rowPrefix"] = this["rowPrefix"].bind(this)
        this["lineHeight"] = this["lineHeight"].bind(this)
        this["indentUnit"] = this["indentUnit"].bind(this)
        this["indentScaled"] = this["indentScaled"].bind(this)
        this["lineScale"] = this["lineScale"].bind(this)
        this["applyScales"] = this["applyScales"].bind(this)
        this["linesInView"] = this["linesInView"].bind(this)
        this["getLines"] = this["getLines"].bind(this)
        this["getText"] = this["getText"].bind(this)
        this["appendLines"] = this["appendLines"].bind(this)
        this["addLine"] = this["addLine"].bind(this)
        this["clearSegls"] = this["clearSegls"].bind(this)
        this["clearEmpty"] = this["clearEmpty"].bind(this)
        this["clearSingle"] = this["clearSingle"].bind(this)
        this["loadSegls"] = this["loadSegls"].bind(this)
        this["loadLines"] = this["loadLines"].bind(this)
        this["setSegls"] = this["setSegls"].bind(this)
        this["setLines"] = this["setLines"].bind(this)
        this["setText"] = this["setText"].bind(this)
        this["textOfSelectionOrWordAtCursor"] = this["textOfSelectionOrWordAtCursor"].bind(this)
        this["setCursors"] = this["setCursors"].bind(this)
        this["colorAtPos"] = this["colorAtPos"].bind(this)
        this["setHighlights"] = this["setHighlights"].bind(this)
        this["setSelections"] = this["setSelections"].bind(this)
        this["set"] = this["set"].bind(this)
        this["clearHistory"] = this["clearHistory"].bind(this)
        this["owner"] = this["owner"].bind(this)
        this["stopMode"] = this["stopMode"].bind(this)
        this["startMode"] = this["startMode"].bind(this)
        this["toggleMode"] = this["toggleMode"].bind(this)
        this.name = name + '.state'
        this.allowedModes = {}
        var list = [del,insert,select,join,multi,main,jump,novim,macro,sheet,suact,popo,wrap]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            act = list[_a_]
            Object.assign(this,act.call(this))
        }
        this.novim = this.novimState()
        this.wrappable = false
        this.wrap = {ranges:[],word:true}
        this.handleKey = keys
        this.hasFocus = false
        this.syntax = new syntax(this.name + '.syntax')
        this.scaling = true
        this.scales = {h1:3,h2:2}
        this.scaledExts = ['md','markdown','kode']
        this.rowCache = null
        this.rowCacheExt = null
        this.gutterWidth = null
        this.maxWidthCache = 0
        this.nodeCount = 0
        this.clearSingle()
        return state.__super__.constructor.apply(this, arguments)
    }

    state.prototype["toggleMode"] = function (name)
    {
        if ((this.sheetPage != null) && name === 'novim')
        {
            return this.sheetPage.novimFromNode('toggle')
        }
        if (name === 'novim')
        {
            this.finishNovimInsert()
        }
        if (this.allowedModes[name])
        {
            return mode.toggle(this,name)
        }
    }

    state.prototype["startMode"] = function (name)
    {
        if ((this.sheetPage != null) && name === 'novim')
        {
            return this.sheetPage.novimFromNode('start')
        }
        if (name === 'novim')
        {
            this.finishNovimInsert()
        }
        if (this.allowedModes[name])
        {
            return mode.start(this,name)
        }
    }

    state.prototype["stopMode"] = function (name)
    {
        if ((this.sheetPage != null) && name === 'novim')
        {
            return this.sheetPage.novimFromNode('stop')
        }
        if (this.allowedModes[name])
        {
            return mode.stop(this,name)
        }
    }

    state.prototype["owner"] = function ()
    {
        if (this.name.endsWith('.state'))
        {
            return this.name.slice(0, -6)
        }
        else
        {
            return this.name
        }
    }

    state.prototype["clearHistory"] = function ()
    {
        this.h = [this.s]
        return this.r = []
    }

    state.prototype["set"] = function (item, arg)
    {
        this.s = this.s.set(item,arg)
        this.swapState()
        return this
    }

    state.prototype["setSelections"] = function (selections, keepEmpty)
    {
        this.set('selections',belt.mergeLineSelections(this.s.lines,selections,keepEmpty))
        this.emit('selectionsSet')
        return this
    }

    state.prototype["setHighlights"] = function (highlights)
    {
        return this.set('highlights',belt.normalizeSpans(highlights))
    }

    state.prototype["colorAtPos"] = function (pos, layer)
    {
        var colors, _114_45_

        colors = this.s.colors
        if (!(colors != null))
        {
            return
        }
        return colorspans.colorAtPos((((_114_45_=colors[layer]) != null ? _114_45_ : [])),pos)
    }

    state.prototype["setCursors"] = function (cursors, opt)
    {
        var cur, idx, main, mainCursor

        opt = (opt != null ? opt : {})
        main = opt.main
        if (!opt.keepAnchors)
        {
            delete this.anchors
        }
        cursors = this.inheritCursorOffsets(cursors)
        if (_k_.isArr(main))
        {
            main = this.indexOfCursor(main,cursors)
        }
        if (_k_.isNum(main) && main < 0)
        {
            main = cursors.length + main
        }
        if ((main != null))
        {
            mainCursor = this.cursorKey(cursors[_k_.clamp(0,cursors.length - 1,main)])
        }
        else
        {
            mainCursor = this.cursorKey(this.cursorAt(this.s.main))
        }
        cursors = belt.normalizeCursors(cursors,this.s.lines.length - 1)
        this.s = this.s.set('cursors',cursors.map(function (c)
        {
            return [c[0],c[1]]
        }))
        this.cursorOffsets = {cursors:this.s.cursors,offs:this.offsetsOfCursors(cursors)}
        main = -1
        var list = _k_.list(cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            cur = list[idx]
            if (this.cursorKey(cur) === mainCursor)
            {
                main = idx
                break
            }
        }
        if (main < 0)
        {
            main = this.s.main
        }
        main = _k_.clamp(0,this.s.cursors.length - 1,main)
        this.s = this.s.set('main',main)
        this.adjustViewForMainCursor(opt)
        this.swapState()
        if ((this.rectree != null))
        {
            this.sheetCursorsSet()
        }
        if (!opt.silent)
        {
            mode.cursorsSet(this)
            this.emit('cursorsSet')
        }
        return this
    }

    state.prototype["textOfSelectionOrWordAtCursor"] = function ()
    {
        if (this.s.selections.length)
        {
            return this.textOfSelection()
        }
        else
        {
            return this.wordAtCursor()
        }
    }

    state.prototype["setText"] = function (text)
    {
        return this.setLines(text.split(/\r?\n/))
    }

    state.prototype["setLines"] = function (lines)
    {
        if (this.readOnly)
        {
            return
        }
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        return this.setSegls(kseg.segls(lines))
    }

    state.prototype["setSegls"] = function (segls)
    {
        this.segls = segls
    
        if (_k_.empty(this.segls))
        {
            this.segls = [[]]
        }
        this.changeLinesSegls()
        this.syntax.setSegls(this.s.lines)
        this.r = []
        return this.pushState()
    }

    state.prototype["loadLines"] = function (lines)
    {
        if (!_k_.empty(lines) && !(_k_.isStr(lines[0])))
        {
            console.error(`${this.name}.loadLines - first line not a string?`,lines[0])
        }
        return this.loadSegls(kseg.segls(lines))
    }

    state.prototype["loadSegls"] = function (segls)
    {
        this.clearEmpty()
        return this.setSegls(segls)
    }

    state.prototype["clearSingle"] = function ()
    {
        return this.clearSegls([[]])
    }

    state.prototype["clearEmpty"] = function ()
    {
        return this.clearSegls([])
    }

    state.prototype["clearSegls"] = function (segls)
    {
        this.segls = segls
    
        if (this.novim.yankFlashTimer)
        {
            clearTimeout(this.novim.yankFlashTimer)
        }
        this.novim.visualAnchors = []
        this.novim.visual = null
        this.novim.lastVisual = null
        this.novim.insert = null
        this.novim.yankFlash = null
        this.novim.yankFlashTimer = null
        this.wrap.ranges = []
        this.s = immutable({lines:this.segls,selections:[],highlights:[],cursors:[[0,0]],main:0,view:[0,0],scrollOffset:0,colors:{fg:[],bg:[]},sue:[],sul:[],rectree:null})
        this.syntax.clear()
        this.rowCache = null
        delete this.sheetSize
        this.h = []
        this.r = []
        if (!(this.sheetPage != null))
        {
            this.novim.changes.reset()
        }
        this.beginIndices = []
        delete this.beginIndex
        return this.novimInsertGroup = false
    }

    state.prototype["addLine"] = function (line, ext)
    {
        var segl, _255_15_

        segl = kseg(line)
        this.syntax.addSegl(segl,ext)
        this.segls = ((_255_15_=this.segls) != null ? _255_15_ : [])
        this.segls.push(segl)
        return this.changeLinesSegls()
    }

    state.prototype["appendLines"] = function (lines, ext)
    {
        var segls, _264_15_

        segls = kseg.segls(lines)
        this.syntax.appendSegls(segls,ext)
        this.segls = ((_264_15_=this.segls) != null ? _264_15_ : [])
        this.segls = this.segls.concat(segls)
        return this.changeLinesSegls()
    }

    state.prototype["getText"] = function ()
    {
        return kseg.str(this.s.lines)
    }

    state.prototype["getLines"] = function ()
    {
        return belt.linesForText(this.getText())
    }

    state.prototype["changeLinesSegls"] = function ()
    {
        var areas, bgSpans, colors, diff, fgSpans, next, oldLines, _294_55_, _295_55_

        oldLines = this.s.lines
        this.s = this.s.set('lines',this.segls)
        this.rowCache = null
        if (oldLines !== this.s.lines)
        {
            if ((this.sheetPage != null))
            {
                this.novim.changes.record(this.mainCursor().concat([this.name]))
            }
            else if (this.h.length && !(this.rectree != null))
            {
                this.novim.changes.record(this.mainCursor())
            }
            colors = this.s.colors
            if ((colors != null) && (!_k_.empty(colors.fg) || !_k_.empty(colors.bg)))
            {
                fgSpans = colorspans.adjust((((_294_55_=colors.fg) != null ? _294_55_ : [])),oldLines,this.s.lines)
                bgSpans = colorspans.adjust((((_295_55_=colors.bg) != null ? _295_55_ : [])),oldLines,this.s.lines)
                next = {fg:fgSpans,bg:bgSpans}
                this.s = this.s.set('colors',next)
            }
            areas = this.s.sue
            if (!_k_.empty(areas))
            {
                this.s = this.s.set('sue',sue.adjust(areas,oldLines,this.s.lines))
            }
            if (!_k_.empty(this.s.sul))
            {
                this.s = this.s.set('sul',sue.adjust(this.s.sul,oldLines,this.s.lines))
            }
            this.adjustWrap(oldLines,this.s.lines)
            diff = belt.diffLines(oldLines,this.s.lines)
            return this.emit('lines.changed',diff)
        }
    }

    state.prototype["linesInView"] = function ()
    {
        return this.s.lines.slice(this.lineAtRow(0), this.lineAtRow(this.cells.rows - 1) + 1)
    }

    state.prototype["applyScales"] = function (conf)
    {
        this.scaling = (conf != null ? conf.enable : undefined) !== false
        this.scales = (conf != null ? conf : {})
        return this.rowCache = null
    }

    state.prototype["lineScale"] = function (li)
    {
        var area, _330_46_

        if (this.nodeScale > 1)
        {
            return this.nodeScale
        }
        var list = _k_.list(this.sueOnLine(li))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] === sue.LINE_SCALE)
            {
                return _k_.clamp(1,7,parseInt(((_330_46_=area.value[3]) != null ? _330_46_ : 1)))
            }
        }
        if (_k_.isFunc(this.syntax.scaleOfLine))
        {
            return this.syntax.scaleOfLine(this.scales,this.scaling,li)
        }
        return 1
    }

    state.prototype["indentScaled"] = function ()
    {
        return config.get('indent.scaled',false)
    }

    state.prototype["indentUnit"] = function (li)
    {
        return (this.indentScaled() ? belt.indentUnit(this.lineScale(li)) : 4)
    }

    state.prototype["lineHeight"] = function (li)
    {
        return this.lineScale(li) * this.lineRows(li)
    }

    state.prototype["rowPrefix"] = function ()
    {
        var height, li, line, maxWidth, rows, width, _348_20_

        ;(this.markd != null ? this.markd.refresh() : undefined)
        if (this.rowCache && this.rowCacheExt === this.syntax.ext && this.rowCacheCols === this.cells.cols)
        {
            return this.rowCache
        }
        this.lineWidths = ((_348_20_=this.lineWidths) != null ? _348_20_ : new WeakMap())
        rows = [0]
        maxWidth = 0
        for (li = 0; li < this.s.lines.length; li++)
        {
            line = this.s.lines[li]
            height = this.lineHeight(li)
            width = null
            if (_k_.isArr(line))
            {
                width = this.lineWidths.get(line)
            }
            if (!(width != null))
            {
                width = kseg.width(line)
                if (_k_.isArr(line))
                {
                    this.lineWidths.set(line,width)
                }
            }
            if (!this.isWrapped(li))
            {
                width = width * this.lineScale(li)
                if (width > maxWidth)
                {
                    maxWidth = width
                }
            }
            rows.push(rows[li] + height)
        }
        this.maxWidthCache = maxWidth
        this.rowCacheExt = this.syntax.ext
        this.rowCacheCols = this.cells.cols
        return this.rowCache = rows
    }

    state.prototype["totalRows"] = function ()
    {
        return this.rowPrefix()[this.s.lines.length]
    }

    state.prototype["rowsBeforeLine"] = function (li)
    {
        var n

        n = this.s.lines.length
        li = _k_.clamp(0,n,li)
        return this.rowPrefix()[li]
    }

    state.prototype["lineAtAbsoluteRow"] = function (row)
    {
        var hi, lo, mid, n, rows

        n = this.s.lines.length
        if (n === 0)
        {
            return 0
        }
        rows = this.rowPrefix()
        row = _k_.clamp(0,rows[n] - 1,row)
        lo = 0
        hi = n - 1
        while (lo < hi)
        {
            mid = parseInt((lo + hi + 1) / 2)
            if (rows[mid] <= row)
            {
                lo = mid
            }
            else
            {
                hi = mid - 1
            }
        }
        return lo
    }

    state.prototype["viewTopRow"] = function ()
    {
        return this.rowsBeforeLine(this.s.view[1]) + this.s.scrollOffset
    }

    state.prototype["rowOfLine"] = function (li)
    {
        return this.rowsBeforeLine(li) - this.viewTopRow()
    }

    state.prototype["lineAtRow"] = function (row)
    {
        return this.lineAtAbsoluteRow((this.viewTopRow() + row))
    }

    state.prototype["startForRow"] = function (li, target)
    {
        var rows, start

        target = _k_.max(0,target)
        start = li
        rows = 0
        while (start > 0 && rows < target)
        {
            start -= 1
            rows += this.lineHeight(start)
        }
        return start
    }

    state.prototype["maxViewLine"] = function ()
    {
        var h, li

        h = 0
        li = this.s.lines.length - 1
        while (li >= 0 && h + this.lineHeight(li) <= this.cells.rows)
        {
            h += this.lineHeight(li)
            li -= 1
        }
        return li + 1
    }

    state.prototype["maxTopRow"] = function ()
    {
        var free, li, scale, top

        li = this.maxViewLine()
        top = this.rowsBeforeLine(li)
        if (li === 0)
        {
            return top
        }
        scale = this.lineScale(li - 1)
        free = this.cells.rows - (this.totalRows() - top)
        return top - _k_.min(this.lineHeight(li - 1),parseInt(free / scale) * scale)
    }

    state.prototype["marginValue"] = function (val, fallback, size = this.cells.rows)
    {
        var pct

        if (!!_k_.empty(val))
        {
            return fallback
        }
        if (_k_.isStr(val) && val.endsWith('%'))
        {
            pct = parseInt(val.slice(0, -1))
            return parseInt(size * pct / 100)
        }
        if (_k_.isNum(val))
        {
            return parseInt(val)
        }
        return fallback
    }

    state.prototype["viewMargin"] = function (name, fallback, size = this.cells.rows)
    {
        var conf

        conf = config.get('cursor')
        if (!!_k_.empty(conf))
        {
            return fallback
        }
        return this.marginValue(conf[name],fallback,size)
    }

    state.prototype["cursorCol"] = function ()
    {
        return this.cursorCell(this.s.main)[0]
    }

    state.prototype["posForCell"] = function (x, row)
    {
        return this.posAndOffsetForCell(x,row)[0]
    }

    state.prototype["posAndOffsetForCell"] = function (x, row)
    {
        var col, dx, dy, li, nx, scale, wrow

        if ((this.rectree != null))
        {
            return [this.sheetPosForCell([x + this.s.view[0],this.lineAtRow(row)]),[0,0]]
        }
        li = this.lineAtRow(row)
        scale = this.lineScale(li)
        wrow = parseInt((this.viewTopRow() + row - this.rowsBeforeLine(li)) / scale)
        col = _k_.max(0,parseInt((x + this.s.view[0]) / scale))
        ;[nx,dx,dy] = this.wrapPos(this.lineLayout(li),wrow,col)
        return [[nx,li],[dx,dy]]
    }

    state.prototype["clearLines"] = function ()
    {
        this.setSegls([[]])
        return this.setMainCursor(0,0)
    }

    state.prototype["isValidLineIndex"] = function (li)
    {
        return (0 <= li && li < this.s.lines.length)
    }

    state.prototype["isInvalidLineIndex"] = function (li)
    {
        return !this.isValidLineIndex(li)
    }

    state.prototype["currentFile"] = function ()
    {
        return (global.ked != null ? global.ked.currentFile : undefined)
    }

    state.prototype["undo"] = function ()
    {
        var oldLines, oldSue

        if (this.h.length <= 1)
        {
            return
        }
        oldLines = this.s.lines
        oldSue = this.s.sue
        this.r.push(this.h.pop())
        this.s = this.h.slice(-1)[0]
        this.adjustWrap(oldLines,this.s.lines)
        this.segls = this.s.lines.slice()
        this.rowCache = null
        this.syntax.setSegls(this.s.lines)
        this.restoreSheet()
        if (oldLines !== this.s.lines)
        {
            this.emit('lines.changed',belt.diffLines(oldLines,this.s.lines))
        }
        this.emit('colors.changed')
        if (this.s.sue !== oldSue)
        {
            return mode.sueChanged(this)
        }
    }

    state.prototype["redo"] = function ()
    {
        var oldLines, oldSue

        if (_k_.empty(this.r))
        {
            return
        }
        oldLines = this.s.lines
        oldSue = this.s.sue
        this.h.push(this.r.pop())
        this.s = this.h.slice(-1)[0]
        this.adjustWrap(oldLines,this.s.lines)
        this.segls = this.s.lines.slice()
        this.rowCache = null
        this.syntax.setSegls(this.s.lines)
        this.restoreSheet()
        if (oldLines !== this.s.lines)
        {
            this.emit('lines.changed',belt.diffLines(oldLines,this.s.lines))
        }
        this.emit('colors.changed')
        if (this.s.sue !== oldSue)
        {
            return mode.sueChanged(this)
        }
    }

    state.prototype["begin"] = function ()
    {
        var _536_22_

        this.beginIndices = ((_536_22_=this.beginIndices) != null ? _536_22_ : [])
        this.beginIndices.push(this.h.length)
        return this.beginIndex = this.beginIndices.slice(-1)[0]
    }

    state.prototype["end"] = function ()
    {
        var index

        if ((this.beginIndices != null ? this.beginIndices.length : undefined))
        {
            index = this.beginIndices.pop()
            this.h.splice(index,this.h.length - index - 1)
            if (this.beginIndices.length)
            {
                this.beginIndex = this.beginIndices.slice(-1)[0]
            }
            else
            {
                delete this.beginIndex
            }
        }
        return this
    }

    state.prototype["pushState"] = function ()
    {
        this.h.push(this.s)
        return this
    }

    state.prototype["swapState"] = function ()
    {
        this.h.pop()
        return this.pushState()
    }

    state.prototype["isDirty"] = function ()
    {
        var clean, key

        if (_k_.empty(this.h))
        {
            return false
        }
        clean = this.h[0]
        var list = ['lines','sue','colors','rectree']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            if (this.s[key] !== clean[key])
            {
                return true
            }
        }
        return false
    }

    state.prototype["hasRedo"] = function ()
    {
        return this.r.length > 0
    }

    state.prototype["gutterCols"] = function ()
    {
        if ((this.gutterWidth != null))
        {
            return this.gutterWidth
        }
        return _k_.max(4,2 + Math.ceil(Math.log10(this.s.lines.length + 1)))
    }

    state.prototype["cut"] = function (opt)
    {
        opt = (opt != null ? opt : {})
        this.copy({deselect:false})
        if (_k_.empty(this.s.selections))
        {
            this.selectCursorLines()
        }
        return this.deleteSelection()
    }

    state.prototype["copy"] = function (opt)
    {
        opt = (opt != null ? opt : {})
        clip.copy(this.textOfSelectionOrCursorLines())
        if (opt.deselect !== false)
        {
            return this.deselect()
        }
    }

    state.prototype["paste"] = function (opt)
    {
        var text

        text = clip.paste()
        if (this.isLinkPaste(text))
        {
            return this.linkSelections(text)
        }
        return this.insert(text)
    }

    state.prototype["scrollView"] = function (dir, steps = 1)
    {
        var cols, maxOffsetX, rightMargin, scrollOffset, sx, sy, topRow, view

        sx = sy = 0
        switch (dir)
        {
            case 'left':
                sx = -1
                break
            case 'right':
                sx = 1
                break
            case 'up':
                sy = -steps
                break
            case 'down':
                sy = steps
                break
        }

        view = this.s.view.asMutable()
        view[0] += sx
        topRow = _k_.clamp(0,this.maxTopRow(),(this.viewTopRow() + sy))
        view[1] = this.lineAtAbsoluteRow(topRow)
        scrollOffset = topRow - this.rowsBeforeLine(view[1])
        this.rowPrefix()
        cols = this.cells.cols
        rightMargin = _k_.clamp(0,cols,this.viewMargin('rightOffset',0,cols))
        maxOffsetX = _k_.max(0,this.maxWidthCache + rightMargin - cols)
        maxOffsetX = _k_.max(maxOffsetX,this.cursorCol() + rightMargin - cols)
        view[0] = _k_.clamp(0,maxOffsetX,view[0])
        if (this.wrapsAll())
        {
            view[0] = 0
        }
        if (_k_.eql(view, this.s.view) && scrollOffset === this.s.scrollOffset)
        {
            return
        }
        return this.setView(view,scrollOffset)
    }

    state.prototype["normalizeAdjust"] = function (adjust)
    {
        if (_k_.isStr(adjust))
        {
            return {policy:adjust}
        }
        if (_k_.isObj(adjust))
        {
            return adjust
        }
        return {policy:'jump',margin:false}
    }

    state.prototype["adjustGeometry"] = function (y)
    {
        var botMargin, dr, rows, topMargin

        rows = this.cells.rows
        topMargin = this.viewMargin('topOffset',7)
        botMargin = this.viewMargin('bottomOffset',parseInt(rows / 2))
        dr = this.cursorCell(this.s.main)[1]
        return {topMargin:_k_.clamp(0,rows,topMargin),botMargin:_k_.clamp(0,rows,botMargin),row:this.rowOfLine(y) + dr,height:this.lineScale(y),blockTop:this.rowsBeforeLine(y) + dr}
    }

    state.prototype["adjustMove"] = function (g, adjust, y)
    {
        var current, delta, dir, rows, topRow

        topRow = this.viewTopRow()
        rows = this.cells.rows
        if (g.row < 0)
        {
            topRow = g.blockTop - g.topMargin
        }
        else if (g.row + g.height > rows)
        {
            topRow = g.blockTop - (rows - g.botMargin - g.height)
        }
        else
        {
            dir = y - adjust.mc[1]
            if (g.row < g.topMargin && dir < 0)
            {
                topRow = g.blockTop - g.topMargin
            }
            else if (g.row + g.height > rows - g.botMargin && dir > 0)
            {
                topRow = g.blockTop - (rows - g.botMargin - g.height)
            }
        }
        current = this.viewTopRow()
        delta = topRow - current
        if (delta > 1)
        {
            return current + 1
        }
        else if (delta < -1)
        {
            return current - 1
        }
        else
        {
            return topRow
        }
    }

    state.prototype["adjustJump"] = function (g, adjust)
    {
        var botDelta, rows, topDelta, topRow

        topRow = this.viewTopRow()
        rows = this.cells.rows
        topDelta = (adjust.margin === false ? 0 : g.topMargin)
        botDelta = (adjust.margin === false ? 0 : g.botMargin)
        if (g.row + g.height > rows - botDelta)
        {
            return g.blockTop - (rows - botDelta - g.height)
        }
        else if (g.row < topDelta)
        {
            return g.blockTop - topDelta
        }
        else
        {
            return topRow
        }
    }

    state.prototype["adjustForce"] = function (g, adjust)
    {
        var rows, _699_52_, _703_44_

        rows = this.cells.rows
        switch (adjust.at)
        {
            case 'bottom':
                return g.blockTop - (rows - (((_699_52_=adjust.offset) != null ? _699_52_ : g.botMargin)) - g.height)

            case 'center':
                return g.blockTop - parseInt((rows - g.height) / 2)

            default:
                return g.blockTop - (((_703_44_=adjust.offset) != null ? _703_44_ : g.topMargin))
        }

    }

    state.prototype["adjustViewForMainCursor"] = function (opt)
    {
        var adjust, col, cols, g, leftMargin, rightMargin, scrollOffset, topRow, view, visibleTop, x, y

        opt = (opt != null ? opt : {})
        if (this.cells.cols <= 0 || this.cells.rows <= 0)
        {
            return
        }
        if (opt.adjust === false)
        {
            return
        }
        if ((this.rectree != null))
        {
            return
        }
        adjust = this.normalizeAdjust(opt.adjust)
        if (adjust.policy === 'move' && !adjust.mc)
        {
            adjust = {policy:'jump'}
        }
        ;[x,y] = this.mainCursor()
        view = this.s.view.asMutable()
        g = this.adjustGeometry(y)
        topRow = ((function ()
        {
            switch (adjust.policy)
            {
                case 'move':
                    return this.adjustMove(g,adjust,y)

                case 'force':
                    return this.adjustForce(g,adjust)

                default:
                    return this.adjustJump(g,adjust)
            }

        }).bind(this))()
        topRow = _k_.clamp(0,this.maxTopRow(),topRow)
        visibleTop = g.blockTop + g.height - this.cells.rows
        topRow = _k_.max(visibleTop,topRow)
        topRow = _k_.min(g.blockTop,topRow)
        topRow = _k_.clamp(0,this.maxTopRow(),topRow)
        view[1] = this.lineAtAbsoluteRow(topRow)
        scrollOffset = topRow - this.rowsBeforeLine(view[1])
        if (!this.skipAdjustViewForMainCursor)
        {
            col = this.cursorCol()
            cols = this.cells.cols
            leftMargin = _k_.clamp(0,cols,this.viewMargin('leftOffset',cols,cols))
            rightMargin = _k_.clamp(0,cols,this.viewMargin('rightOffset',0,cols))
            if (col + rightMargin > view[0] + cols)
            {
                view[0] = col + rightMargin - cols
            }
            else if (col - leftMargin < view[0])
            {
                view[0] = _k_.max(0,col - leftMargin)
                if (col + rightMargin <= cols)
                {
                    view[0] = 0
                }
            }
        }
        if (this.wrapsAll())
        {
            view[0] = 0
        }
        if (_k_.eql(view, this.s.view) && scrollOffset === this.s.scrollOffset)
        {
            return
        }
        return this.setView(view,scrollOffset)
    }

    state.prototype["initView"] = function ()
    {
        var topRow, view

        view = this.s.view.asMutable()
        topRow = _k_.clamp(0,this.maxTopRow(),this.viewTopRow())
        view[1] = this.lineAtAbsoluteRow(topRow)
        view[0] = _k_.max(0,view[0])
        return this.setView(view,(topRow - this.rowsBeforeLine(view[1])))
    }

    state.prototype["setView"] = function (view, scrollOffset = 0)
    {
        scrollOffset = (scrollOffset != null ? scrollOffset : 0)
        if (_k_.eql(this.s.view, view) && this.s.scrollOffset === scrollOffset)
        {
            return
        }
        this.s = this.s.set('view',view)
        this.s = this.s.set('scrollOffset',scrollOffset)
        this.swapState()
        mode.viewChanged(this,this.s.view)
        this.emit('view.changed',this.s.view)
        return this
    }

    state.prototype["setScrollTop"] = function (row)
    {
        var li, view

        row = _k_.clamp(0,this.maxTopRow(),row)
        li = this.lineAtAbsoluteRow(row)
        view = this.s.view.asMutable()
        view[1] = li
        return this.setView(view,(row - this.rowsBeforeLine(li)))
    }

    state.prototype["rangeForVisibleLines"] = function ()
    {
        return [this.s.view[0],this.lineAtRow(0),this.s.view[0] + this.cells.cols - 1,this.lineAtRow(this.cells.rows - 1)]
    }

    return state
})()

export default state;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3RhdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNVLFVBQUE7SUFBTTtJQUFVO0lBQUs7SUFBTztJQUFLO0lBQUs7SUFBTzs7T0FDdkMsYUFBVDtPQUFnQixhQUFoQjs7T0FDUyxVQUFWO09BQWMsYUFBZDtPQUFxQixhQUFyQjtPQUE0QixXQUE1QjtPQUFpQyxZQUFqQztPQUF1QyxXQUF2QztPQUE0QyxZQUE1QztPQUFrRCxZQUFsRDtPQUF3RCxXQUF4RDtPQUE2RCxZQUE3RDtPQUFtRSxXQUFuRTtPQUF3RSxXQUF4RTs7T0FDVSxXQUFWO09BQWUsaUJBQWY7T0FBMEIsVUFBMUI7O09BQ1UsV0FBQTtPQUFLLFdBQUE7O09BRWQsTUFBTSxLQUFLOztBQUVqQixTQUFEOztzQkFBTzthQTBCSCxPQUFJLE9BQU07O1FBQVA7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxPQUFPLE9BQU87UUFFZixLQUFDO29CQUVXLElBQUksT0FBTyxPQUFPLEtBQUssTUFBTSxLQUFLLEtBQUssTUFBTSxNQUFNLE1BQU0sTUFBTSxLQUFLOzs7WUFBNUU7WUFDQSxPQUFPLE9BQU8sS0FBRSxJQUFJLEtBQUs7O1FBRTdCLEtBQUMsUUFBUSxLQUFDO1FBRVYsS0FBQyxZQUFpQjtRQUNsQixLQUFDLFFBQWlCLFVBQVUsS0FBSztRQUVqQyxLQUFDLFlBQWlCO1FBQ2xCLEtBQUMsV0FBaUI7UUFFbEIsS0FBQyxhQUFxQixPQUFPLEtBQUMsT0FBTztRQUVyQyxLQUFDLFVBQWlCO1FBQ2xCLEtBQUMsVUFBaUIsR0FBRyxFQUFFLEdBQUc7UUFDMUIsS0FBQyxjQUFrQixLQUFLLFdBQVc7UUFFbkMsS0FBQyxXQUFpQjtRQUNsQixLQUFDLGNBQWlCO1FBQ2xCLEtBQUMsY0FBaUI7UUFDbEIsS0FBQyxnQkFBaUI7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
