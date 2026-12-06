var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isFunc: function (o) {return typeof o === 'function'}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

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
        return this.set('selections',belt.mergeLineSelections(this.s.lines,selections,keepEmpty))
    }

    state.prototype["setHighlights"] = function (highlights)
    {
        return this.set('highlights',belt.normalizeSpans(highlights))
    }

    state.prototype["colorAtPos"] = function (pos, layer)
    {
        var colors, _108_45_

        colors = this.s.colors
        if (!(colors != null))
        {
            return
        }
        return colorspans.colorAtPos((((_108_45_=colors[layer]) != null ? _108_45_ : [])),pos)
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
        var segl, _249_15_

        segl = kseg(line)
        this.syntax.addSegl(segl,ext)
        this.segls = ((_249_15_=this.segls) != null ? _249_15_ : [])
        this.segls.push(segl)
        return this.changeLinesSegls()
    }

    state.prototype["appendLines"] = function (lines, ext)
    {
        var segls, _258_15_

        segls = kseg.segls(lines)
        this.syntax.appendSegls(segls,ext)
        this.segls = ((_258_15_=this.segls) != null ? _258_15_ : [])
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
        var areas, bgSpans, colors, diff, fgSpans, next, oldLines, _288_55_, _289_55_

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
                fgSpans = colorspans.adjust((((_288_55_=colors.fg) != null ? _288_55_ : [])),oldLines,this.s.lines)
                bgSpans = colorspans.adjust((((_289_55_=colors.bg) != null ? _289_55_ : [])),oldLines,this.s.lines)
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
        var area, _324_46_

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
                return _k_.clamp(1,7,parseInt(((_324_46_=area.value[3]) != null ? _324_46_ : 1)))
            }
        }
        if (_k_.isFunc(this.syntax.scaleOfLine))
        {
            return this.syntax.scaleOfLine(this.scales,this.scaling,li)
        }
        return 1
    }

    state.prototype["lineHeight"] = function (li)
    {
        return this.lineScale(li) * this.lineRows(li)
    }

    state.prototype["rowPrefix"] = function ()
    {
        var height, li, line, maxWidth, rows, width, _336_20_

        if (this.rowCache && this.rowCacheExt === this.syntax.ext && this.rowCacheCols === this.cells.cols)
        {
            return this.rowCache
        }
        this.lineWidths = ((_336_20_=this.lineWidths) != null ? _336_20_ : new WeakMap())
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
        return (ked != null ? ked.currentFile : undefined)
    }

    state.prototype["undo"] = function ()
    {
        var oldLines

        if (this.h.length <= 1)
        {
            return
        }
        oldLines = this.s.lines
        this.r.push(this.h.pop())
        this.s = this.h.slice(-1)[0]
        this.adjustWrap(oldLines,this.s.lines)
        this.segls = this.s.lines.slice()
        this.rowCache = null
        this.syntax.setSegls(this.s.lines)
        this.restoreSheet()
        return this.emit('colors.changed')
    }

    state.prototype["redo"] = function ()
    {
        var oldLines

        if (_k_.empty(this.r))
        {
            return
        }
        oldLines = this.s.lines
        this.h.push(this.r.pop())
        this.s = this.h.slice(-1)[0]
        this.adjustWrap(oldLines,this.s.lines)
        this.segls = this.s.lines.slice()
        this.rowCache = null
        this.syntax.setSegls(this.s.lines)
        this.restoreSheet()
        return this.emit('colors.changed')
    }

    state.prototype["begin"] = function ()
    {
        var _518_22_

        this.beginIndices = ((_518_22_=this.beginIndices) != null ? _518_22_ : [])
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
        return this.insert(clip.paste())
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
        var rows, _679_52_, _683_44_

        rows = this.cells.rows
        switch (adjust.at)
        {
            case 'bottom':
                return g.blockTop - (rows - (((_679_52_=adjust.offset) != null ? _679_52_ : g.botMargin)) - g.height)

            case 'center':
                return g.blockTop - parseInt((rows - g.height) / 2)

            default:
                return g.blockTop - (((_683_44_=adjust.offset) != null ? _683_44_ : g.topMargin))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3RhdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNVLFVBQUE7SUFBTTtJQUFVO0lBQUs7SUFBTztJQUFLO0lBQUs7SUFBTzs7T0FDdkMsYUFBVDtPQUFnQixhQUFoQjs7T0FDUyxVQUFWO09BQWMsYUFBZDtPQUFxQixhQUFyQjtPQUE0QixXQUE1QjtPQUFpQyxZQUFqQztPQUF1QyxXQUF2QztPQUE0QyxZQUE1QztPQUFrRCxZQUFsRDtPQUF3RCxXQUF4RDtPQUE2RCxZQUE3RDtPQUFtRSxXQUFuRTtPQUF3RSxXQUF4RTs7T0FDVSxXQUFWO09BQWUsaUJBQWY7T0FBMEIsVUFBMUI7O09BQ1UsV0FBQTtPQUFLLFdBQUE7O09BRWQsTUFBTSxLQUFLOztBQUVqQixTQUFEOztzQkFBTzthQXlCSCxPQUFJLE9BQU07O1FBQVA7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsT0FBTyxPQUFPO1FBRWYsS0FBQztvQkFFVyxJQUFJLE9BQU8sT0FBTyxLQUFLLE1BQU0sS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNLE1BQU0sS0FBSzs7O1lBQTVFO1lBQ0EsT0FBTyxPQUFPLEtBQUUsSUFBSSxLQUFLOztRQUU3QixLQUFDLFFBQVEsS0FBQztRQUVWLEtBQUMsWUFBaUI7UUFDbEIsS0FBQyxRQUFpQixVQUFVLEtBQUs7UUFFakMsS0FBQyxZQUFpQjtRQUNsQixLQUFDLFdBQWlCO1FBRWxCLEtBQUMsYUFBcUIsT0FBTyxLQUFDLE9BQU87UUFFckMsS0FBQyxVQUFpQjtRQUNsQixLQUFDLFVBQWlCLEdBQUcsRUFBRSxHQUFHO1FBQzFCLEtBQUMsY0FBa0IsS0FBSyxXQUFXO1FBRW5DLEtBQUMsV0FBaUI7UUFDbEIsS0FBQyxjQUFpQjtRQUNsQixLQUFDLGNBQWlCO1FBQ2xCLEtBQUMsZ0JBQWlCO1FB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
