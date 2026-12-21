var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var colorpicker

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kutil = kxk.kutil
let clip = kxk.clip

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import susan from "../../edit/susan.js"

import belt from "../../edit/tool/belt.js"

import view from "../base/view.js"
import colorslider from "../base/colorslider.js"
import rgbinput from "../base/rgbinput.js"
import radio from "../base/radio.js"
import palette from "../base/palette.js"


colorpicker = (function ()
{
    _k_.extend(colorpicker, view)
    function colorpicker (screen, editor, name)
    {
        this.screen = screen
        this.editor = editor
        this.name = name
    
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onDelete"] = this["onDelete"].bind(this)
        this["onReturn"] = this["onReturn"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onEsc"] = this["onEsc"].bind(this)
        this["cancel"] = this["cancel"].bind(this)
        this["replaceColor"] = this["replaceColor"].bind(this)
        this["submitSue"] = this["submitSue"].bind(this)
        this["submit"] = this["submit"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["hexAtCursor"] = this["hexAtCursor"].bind(this)
        this["colorAtSelection"] = this["colorAtSelection"].bind(this)
        this["setSheetColors"] = this["setSheetColors"].bind(this)
        this["show"] = this["show"].bind(this)
        this["updateSheet"] = this["updateSheet"].bind(this)
        this["sheetNodes"] = this["sheetNodes"].bind(this)
        this["emitChanged"] = this["emitChanged"].bind(this)
        this["rgbChanged"] = this["rgbChanged"].bind(this)
        this["sliderChanged"] = this["sliderChanged"].bind(this)
        this["setSelectedColor"] = this["setSelectedColor"].bind(this)
        this["setHex"] = this["setHex"].bind(this)
        this["syncInputs"] = this["syncInputs"].bind(this)
        this["syncSliders"] = this["syncSliders"].bind(this)
        this["syncRadio"] = this["syncRadio"].bind(this)
        this["syncAll"] = this["syncAll"].bind(this)
        this["swapColors"] = this["swapColors"].bind(this)
        this["backgroundHex"] = this["backgroundHex"].bind(this)
        this["foregroundHex"] = this["foregroundHex"].bind(this)
        this["colorHex"] = this["colorHex"].bind(this)
        this["v"] = this["v"].bind(this)
        this["s"] = this["s"].bind(this)
        this["h"] = this["h"].bind(this)
        this["hsv"] = this["hsv"].bind(this)
        this["hex"] = this["hex"].bind(this)
        this["rgb"] = this["rgb"].bind(this)
        this["applyPaletteColor"] = this["applyPaletteColor"].bind(this)
        this["removePaletteColor"] = this["removePaletteColor"].bind(this)
        this["addCurrentColor"] = this["addCurrentColor"].bind(this)
        this["syncPalette"] = this["syncPalette"].bind(this)
        this["pickerHeight"] = this["pickerHeight"].bind(this)
        this["inputFocused"] = this["inputFocused"].bind(this)
        this["paletteFocused"] = this["paletteFocused"].bind(this)
        this["voidSelectedColor"] = this["voidSelectedColor"].bind(this)
        this["colorVoided"] = this["colorVoided"].bind(this)
        this["backgroundChanged"] = this["backgroundChanged"].bind(this)
        this["onRadioSelected"] = this["onRadioSelected"].bind(this)
        this["selectedIndex"] = this["selectedIndex"].bind(this)
        colorpicker.__super__.constructor.call(this,this.screen,this.name)
        this.height = 9
        this.colorReplace = null
        this.colorDecorate = null
        this.sheetNode = null
        this.bgChanged = false
        this.voided = [false,false]
        this.touched = [false,false]
        this.colorStates = []
        this.palette = []
        this.paletteMax = 8
        this.hue = new colorslider(this.screen,`${this.name}_hue`,360,(function (v)
        {
            return color.hsvToRgb([v,100,100])
        }).bind(this))
        this.sat = new colorslider(this.screen,`${this.name}_sat`,100,(function (v)
        {
            return color.hsvToRgb([this.h(),v,this.v()])
        }).bind(this))
        this.val = new colorslider(this.screen,`${this.name}_val`,100,(function (v)
        {
            return color.hsvToRgb([this.h(),this.s(),v])
        }).bind(this))
        this.red = new rgbinput(this.screen,`${this.name}_red`)
        this.green = new rgbinput(this.screen,`${this.name}_green`)
        this.blue = new rgbinput(this.screen,`${this.name}_blue`)
        this.radio = new radio(this.screen,`${this.name}_radio`,{focusWrap:'●',hideUnfocused:true})
        this.paletteView = new palette(this.screen,`${this.name}_palette`)
        this.sliders = [this.hue,this.sat,this.val]
        this.inputs = [this.red,this.green,this.blue]
        this.focusRing = [this.radio,this.hue,this.sat,this.val,this.red,this.green,this.blue]
        this.mouseItems = [this.radio,this.paletteView].concat(this.sliders).concat(this.inputs)
        this.wheelItems = this.sliders.concat(this.inputs)
        this.red.textColor = theme.colorpicker.red
        this.green.textColor = theme.colorpicker.green
        this.blue.textColor = theme.colorpicker.blue
        this.radio.setColor('bg',theme.colorpicker.bg)
        this.radio.setColor('fg',theme.colorpicker.fg)
        this.hue.on('valueChange',this.sliderChanged)
        this.val.on('valueChange',this.sliderChanged)
        this.sat.on('valueChange',this.sliderChanged)
        this.red.on('valueChange',this.rgbChanged)
        this.green.on('valueChange',this.rgbChanged)
        this.blue.on('valueChange',this.rgbChanged)
        this.radio.on('selected',this.onRadioSelected)
        this.setColor('bg',theme.colorpicker.bg)
        this.setColor('fg',theme.colorpicker.fg)
        this.isVisible = false
    }

    colorpicker.prototype["selectedIndex"] = function ()
    {
        return this.radio.selectedIndex
    }

    colorpicker.prototype["onRadioSelected"] = function ()
    {
        return this.syncAll()
    }

    colorpicker.prototype["backgroundChanged"] = function ()
    {
        return this.bgChanged
    }

    colorpicker.prototype["colorVoided"] = function (idx)
    {
        var _74_37_

        return ((_74_37_=this.voided[idx]) != null ? _74_37_ : false)
    }

    colorpicker.prototype["voidSelectedColor"] = function ()
    {
        this.voided[this.selectedIndex()] = true
        this.syncRadio()
        this.updateSheet(this.selectedIndex())
        return this.redraw()
    }

    colorpicker.prototype["paletteFocused"] = function ()
    {
        return this.paletteView.hasFocus()
    }

    colorpicker.prototype["inputFocused"] = function ()
    {
        return this.inputs.some(function (i)
        {
            return i.hasFocus()
        })
    }

    colorpicker.prototype["pickerHeight"] = function ()
    {
        return this.height + ((this.palette.length ? 2 : 0))
    }

    colorpicker.prototype["syncPalette"] = function ()
    {
        this.paletteView.setColors(this.palette)
        this.paletteView.setFocusable(this.palette.length > 0)
        this.focusRing = [this.radio,this.hue,this.sat,this.val]
        if (this.palette.length)
        {
            this.focusRing.push(this.paletteView)
        }
        return this.focusRing = this.focusRing.concat([this.red,this.green,this.blue])
    }

    colorpicker.prototype["addCurrentColor"] = function ()
    {
        var hex

        hex = this.hex()
        if (_k_.empty(hex))
        {
            return
        }
        if (this.palette.includes(hex))
        {
            return
        }
        this.palette.push(hex)
        if (this.palette.length > this.paletteMax)
        {
            this.palette.shift()
        }
        this.syncPalette()
        return this.redraw()
    }

    colorpicker.prototype["removePaletteColor"] = function ()
    {
        var idx

        idx = this.paletteView.selectedIndex
        if (idx < 0 || idx >= this.palette.length)
        {
            return
        }
        this.palette.splice(idx,1)
        this.syncPalette()
        if (this.palette.length)
        {
            this.paletteView.setSelectedIndex(_k_.clamp(0,this.palette.length - 1,idx))
        }
        if (_k_.empty(this.palette))
        {
            this.blue.grabFocus()
        }
        return this.redraw()
    }

    colorpicker.prototype["applyPaletteColor"] = function ()
    {
        var opt

        opt = this.paletteView.items[this.paletteView.selectedIndex]
        if (_k_.empty(opt))
        {
            return
        }
        this.setHex(opt.label)
        this.syncAll()
        this.updateSheet(this.selectedIndex())
        post.emit('colorpicker.change',this.hex())
        return this.redraw()
    }

    colorpicker.prototype["rgb"] = function ()
    {
        return this.colorStates[this.selectedIndex()]
    }

    colorpicker.prototype["hex"] = function ()
    {
        return color.hex(this.rgb())
    }

    colorpicker.prototype["hsv"] = function ()
    {
        return color.rgbToHsv(this.rgb())
    }

    colorpicker.prototype["h"] = function ()
    {
        return this.hsv()[0]
    }

    colorpicker.prototype["s"] = function ()
    {
        return this.hsv()[1]
    }

    colorpicker.prototype["v"] = function ()
    {
        return this.hsv()[2]
    }

    colorpicker.prototype["colorHex"] = function (idx)
    {
        return color.hex(this.colorStates[idx])
    }

    colorpicker.prototype["foregroundHex"] = function ()
    {
        return this.colorHex(0)
    }

    colorpicker.prototype["backgroundHex"] = function ()
    {
        return this.colorHex(1)
    }

    colorpicker.prototype["swapColors"] = function ()
    {
        if (this.colorStates.length > 1)
        {
            this.colorStates.push(this.colorStates.shift())
            return this.syncAll()
        }
    }

    colorpicker.prototype["syncAll"] = function ()
    {
        this.syncRadio()
        this.syncSliders()
        return this.syncInputs()
    }

    colorpicker.prototype["syncRadio"] = function ()
    {
        var col, idx, opts

        opts = []
        for (idx = 0; idx < this.colorStates.length; idx++)
        {
            col = this.colorHex(idx)
            if ((col != null))
            {
                opts.push({color:color.values(col),label:((this.voided[idx] ? 'none' : col))})
            }
        }
        this.radio.setItems(opts)
        this.radio.setSelectedIndex(this.selectedIndex())
        return this.radio.setFocusable(opts.length > 1)
    }

    colorpicker.prototype["syncSliders"] = function ()
    {
        this.hue.setValue(this.h())
        this.sat.setValue(this.s())
        return this.val.setValue(this.v())
    }

    colorpicker.prototype["syncInputs"] = function ()
    {
        var i, rgb

        rgb = this.rgb()
        for (i = 0; i <= 2; i++)
        {
            this.inputs[i].setValue(rgb[i])
        }
    }

    colorpicker.prototype["setHex"] = function (hex, idx)
    {
        var rgb

        hex = (hex != null ? hex : "#000")
        rgb = color.values(hex)
        if (_k_.empty(rgb))
        {
            return
        }
        idx = (idx != null ? idx : this.selectedIndex())
        this.colorStates[idx] = rgb
        this.voided[idx] = false
        if (idx === 1)
        {
            this.bgChanged = true
        }
        return true
    }

    colorpicker.prototype["setSelectedColor"] = function (idx)
    {
        return this.radio.select(_k_.clamp(0,1,parseInt(idx)))
    }

    colorpicker.prototype["sliderChanged"] = function ()
    {
        this.colorStates[this.selectedIndex()] = color.hsvToRgb([this.hue.getValue(),this.sat.getValue(),this.val.getValue()])
        this.syncRadio()
        this.syncInputs()
        return this.emitChanged()
    }

    colorpicker.prototype["rgbChanged"] = function ()
    {
        this.colorStates[this.selectedIndex()] = [this.red.int(),this.green.int(),this.blue.int()]
        this.syncRadio()
        this.syncSliders()
        return this.emitChanged()
    }

    colorpicker.prototype["emitChanged"] = function ()
    {
        this.voided[this.selectedIndex()] = false
        if (this.selectedIndex() === 1)
        {
            this.bgChanged = true
        }
        this.updateSheet(this.selectedIndex())
        post.emit('colorpicker.change',this.hex())
        return this.redraw()
    }

    colorpicker.prototype["sheetNodes"] = function ()
    {
        var sel

        sel = this.editor.state.selectedSheetNodes()
        return ((_k_.in(this.sheetNode,sel)) ? sel : [this.sheetNode])
    }

    colorpicker.prototype["updateSheet"] = function (changed)
    {
        var channel, hex, idx, node

        if (!(this.sheetNode != null))
        {
            return
        }
        if ((changed != null))
        {
            this.touched[changed] = true
        }
        var list = _k_.list(this.sheetNodes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            var list1 = [[0,'fg'],[1,'bg']]
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                idx = list1[_b_][0]
                channel = list1[_b_][1]
                if (node !== this.sheetNode && !this.touched[idx])
                {
                    continue
                }
                if (this.colorVoided(idx))
                {
                    delete node[channel]
                }
                else if (hex = this.colorHex(idx))
                {
                    node[channel] = hex
                }
            }
        }
        if ((this.editor.state.rectree != null))
        {
            return this.editor.state.updateSheet()
        }
    }

    colorpicker.prototype["show"] = function (hexl, opt = {focus:true})
    {
        var found, hex, idx, syntax, _257_34_, _260_42_, _283_49_, _284_49_

        this.bgChanged = false
        this.voided = [false,false]
        this.touched = [false,false]
        this.colorStates = []
        this.sheetNode = ((_257_34_=opt.node) != null ? _257_34_ : null)
        this.colorReplace = null
        this.colorDecorate = null
        this.radio.selectedIndex = ((_260_42_=opt.select) != null ? _260_42_ : 0)
        if (!_k_.empty(hexl))
        {
            if ((this.sheetNode != null))
            {
                this.setSheetColors(hexl)
            }
            else
            {
                var list = _k_.list(hexl)
                for (idx = 0; idx < list.length; idx++)
                {
                    hex = list[idx]
                    this.setHex(hex,idx)
                }
            }
        }
        else
        {
            if (found = this.hexAtCursor())
            {
                if ((found.node != null))
                {
                    this.sheetNode = found.node
                    this.setSheetColors(found.colors)
                }
                else
                {
                    hex = found.text
                    this.colorReplace = found
                    this.setHex(hex)
                    this.colorReplace.from = this.hex()
                }
            }
            else if (!_k_.empty(this.editor.state.s.selections))
            {
                this.colorDecorate = {ranges:_k_.clone((this.editor.state.s.selections))}
                this.setHex((((_283_49_=this.colorAtSelection('fg')) != null ? _283_49_ : '#ff0000')),0)
                this.setHex((((_284_49_=this.colorAtSelection('bg')) != null ? _284_49_ : '#000000')),1)
                this.bgChanged = false
            }
            else if (syntax = this.editor.syntaxColorAtMainCursor())
            {
                this.setHex(syntax)
            }
            else
            {
                this.setHex("#ffffff")
            }
        }
        this.syncAll()
        this.syncPalette()
        colorpicker.__super__.show.call(this)
        if (opt.focus)
        {
            return this.hue.grabFocus()
        }
    }

    colorpicker.prototype["setSheetColors"] = function (hexl)
    {
        var hex, idx

        var list = _k_.list(hexl)
        for (idx = 0; idx < list.length; idx++)
        {
            hex = list[idx]
            if (_k_.empty(hex))
            {
                this.voided[idx] = true
                this.setHex(((idx === 0 ? '#ffffff' : '#000000')),idx)
                this.voided[idx] = true
            }
            else
            {
                this.setHex(hex,idx)
            }
        }
        if (this.colorVoided(0 && !this.colorVoided(1)))
        {
            return this.radio.selectedIndex = 1
        }
    }

    colorpicker.prototype["colorAtSelection"] = function (layer)
    {
        var c, rng

        if (c = this.editor.state.sueColorAtSelection(layer))
        {
            return c
        }
        var list = _k_.list(this.editor.state.s.selections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (c = this.editor.state.colorAtPos([rng[0],rng[1]],layer))
            {
                return c
            }
        }
        return null
    }

    colorpicker.prototype["hexAtCursor"] = function ()
    {
        var line, lines, mc, node, rng, state, text, word, x, y, _326_52_

        state = this.editor.state
        if ((state.rectree != null) && _k_.empty(state.s.selections))
        {
            if (node = ((_326_52_=state.selectedSheetNodes()[0]) != null ? _326_52_ : state.mcNode()))
            {
                return {node:node,colors:[node.fg,node.bg]}
            }
        }
        mc = state.mainCursor()
        lines = state.s.lines
        ;[x,y] = mc
        if (y < 0 || y >= lines.length)
        {
            return
        }
        line = lines[y]
        if (_k_.empty(line))
        {
            return
        }
        word = state.wordAtCursor()
        rng = belt.rangeOfClosestWordToPos(lines,mc)
        if (_k_.empty(word) || _k_.empty(rng))
        {
            if (x < line.length && kseg.str(line.slice(x, x + 1)) === '#')
            {
                word = belt.wordAtPos(lines,[x + 1,y])
                rng = belt.rangeOfClosestWordToPos(lines,[x + 1,y])
            }
        }
        if (_k_.empty(word) || _k_.empty(rng))
        {
            return
        }
        if (_k_.empty(color.values(word)))
        {
            return
        }
        text = word
        if (rng[0] > 0 && kseg.str(line.slice(rng[0] - 1, typeof rng[0] === 'number' ? rng[0] : -1)) === '#')
        {
            text = '#' + text
            rng = [rng[0] - 1,rng[1],rng[2],rng[3]]
        }
        return {text:text,range:rng}
    }

    colorpicker.prototype["hide"] = function ()
    {
        var input

        if (this.hidden())
        {
            return
        }
        colorpicker.__super__.hide.call(this)
        var list = _k_.list(this.inputs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            input = list[_a_]
            input.state.deselect()
        }
        post.emit('focus','editor')
        return this.redraw()
    }

    colorpicker.prototype["submit"] = function ()
    {
        var bg, fg, hex, ranges, voided

        if ((this.sheetNode != null))
        {
            this.updateSheet()
        }
        else
        {
            hex = this.hex()
            if ((this.colorReplace != null) && hex !== this.colorReplace.from)
            {
                this.replaceColor(hex)
            }
            else if ((this.colorDecorate != null))
            {
                ranges = this.colorDecorate.ranges
                this.colorDecorate = null
                fg = this.foregroundHex()
                bg = null
                if (this.backgroundChanged())
                {
                    bg = this.backgroundHex()
                }
                voided = []
                if (this.colorVoided(0))
                {
                    voided.push('fg')
                }
                if (this.colorVoided(1))
                {
                    voided.push('bg')
                }
                this.submitSue(ranges,fg,bg,voided)
            }
        }
        if (!(this.editor.state.rectree != null))
        {
            return this.hide()
        }
    }

    colorpicker.prototype["submitSue"] = function (ranges, fg, bg, voided)
    {
        var h, rng, value, w

        ranges = belt.splitLineRanges(this.editor.state.s.lines,ranges,false)
        if (!_k_.empty(voided))
        {
            this.editor.state.clearSueForRanges(ranges)
        }
        if (_k_.in('fg',voided))
        {
            fg = null
            bg = (bg != null ? bg : this.backgroundHex())
        }
        if (_k_.in('bg',voided))
        {
            bg = null
            fg = (fg != null ? fg : this.foregroundHex())
        }
        var list = _k_.list(ranges)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            w = rng[2] - rng[0]
            h = rng[3] - rng[1] + 1
            value = null
            if ((fg != null) && (bg != null))
            {
                value = [susan.FG_BG_COLOR,w,h,fg,bg]
            }
            else if ((fg != null))
            {
                value = [susan.FG_COLOR,w,h,fg]
            }
            else if ((bg != null))
            {
                value = [susan.BG_COLOR,w,h,bg]
            }
            if ((value != null))
            {
                this.editor.state.setSue(rng[0],rng[1],value)
            }
        }
    }

    colorpicker.prototype["replaceColor"] = function (hex)
    {
        var lines, state, text, x1, x2, y

        if (_k_.empty(hex))
        {
            return
        }
        if (_k_.empty(this.colorReplace))
        {
            return
        }
        ;[x1,y,x2] = this.colorReplace.range
        state = this.editor.state
        lines = state.s.lines.asMutable()
        if (y < 0 || y >= lines.length)
        {
            return
        }
        text = hex
        if (this.colorReplace.text[0] !== '#' && text[0] === '#')
        {
            text = text.slice(1)
        }
        kutil.replace(lines[y],x1,(x2 - x1),kseg(text))
        state.setLines(lines)
        return this.colorReplace = null
    }

    colorpicker.prototype["cancel"] = function ()
    {
        post.emit('colorpicker.hide')
        return this.hide()
    }

    colorpicker.prototype["onEsc"] = function ()
    {
        if ((this.editor.state.rectree != null))
        {
            post.emit('focus','editor')
            this.redraw()
            return true
        }
        return this.cancel()
    }

    colorpicker.prototype["onKey"] = function (key, event)
    {
        if (this.hidden() || this.collapsed())
        {
            return false
        }
        if (!this.hasFocus())
        {
            return false
        }
        switch (event.combo)
        {
            case 'down':
            case 'tab':
                return this.focusNext()

            case 'up':
            case 'shift+tab':
                return this.focusPrev()

            case 'esc':
                return this.onEsc()

            case 'return':
                return this.onReturn()

            case 'delete':
            case 'backspace':
                if (!this.inputFocused())
                {
                    return this.onDelete()
                }
                break
            case 'cmd+left':
            case 'cmd+right':
                return this.swapColors()

            case 'ctrl+c':
            case 'cmd+c':
                clip.copy(this.hex())
                return true

            case 'ctrl+v':
            case 'cmd+v':
                this.setHex(clip.paste())
                this.syncAll()
                return true

            case 'ctrl+s':
            case 'cmd+s':
                return this.addCurrentColor()

        }

        return colorpicker.__super__.onKey.call(this,key,event)
    }

    colorpicker.prototype["onReturn"] = function ()
    {
        if (this.paletteFocused())
        {
            return this.applyPaletteColor()
        }
        return this.submit()
    }

    colorpicker.prototype["onDelete"] = function ()
    {
        if (this.paletteFocused())
        {
            return this.removePaletteColor()
        }
        return this.voidSelectedColor()
    }

    colorpicker.prototype["layout"] = function (x, y, w, h)
    {
        colorpicker.__super__.layout.call(this,x,y,w,h)
    
        var aw, iw, p

        this.layout_clipped(this.radio,x + 1,y + 1,w - 2,1)
        this.layout_clipped(this.hue,x + 1,y + 3,w - 2,1)
        this.layout_clipped(this.sat,x + 1,y + 4,w - 2,1)
        this.layout_clipped(this.val,x + 1,y + 5,w - 2,1)
        aw = _k_.max(1,w - 2)
        iw = 4
        if (this.palette.length > 0)
        {
            this.layout_clipped(this.paletteView,x + 1,y + 7,w - 2,1)
            p = 2
        }
        else
        {
            this.paletteView.layout(x,y,0,0)
            p = 0
        }
        this.layout_clipped(this.red,x + 1,y + 7 + p,iw,1)
        this.layout_clipped(this.green,x + 1 + parseInt((aw - iw) / 2),y + 7 + p,iw,1)
        return this.layout_clipped(this.blue,x + 1 + aw - iw,y + 7 + p,iw,1)
    }

    colorpicker.prototype["draw"] = function ()
    {
        var child

        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.syncPalette()
        this.cells.fill_rect(0,0,-1,-1,' ',null,this.color.bg)
        if (this.cells.cols >= 11)
        {
            var list = _k_.list(this.focusRing)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                child = list[_a_]
                child.draw()
            }
        }
        colorpicker.__super__.draw.call(this)
        return this.cells.set(-1,0,'s',this.color.fg,this.color.bg)
    }

    return colorpicker
})()

export default colorpicker;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sb3JwaWNrZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL2NvbG9ycGlja2VyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksWUFBWjs7T0FDWSxXQUFQOztPQUNPLFdBQWY7T0FBb0Isa0JBQXBCO09BQWdDLGVBQWhDO09BQXlDLFlBQXpDO09BQStDLGNBQS9DOzs7QUFDTixlQUFEOzs0QkFBYTthQUlULGFBQUksUUFBUSxRQUFROztRQUFqQjtRQUFRO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O29EQUVULEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxTQUFTO1FBRVYsS0FBQyxlQUFnQjtRQUNqQixLQUFDLGdCQUFnQjtRQUNqQixLQUFDLFlBQWdCO1FBQ2pCLEtBQUMsWUFBZ0I7UUFDakIsS0FBQyxVQUFpQixNQUFNO1FBQ3hCLEtBQUMsV0FBaUIsTUFBTTtRQUN4QixLQUFDO1FBRUQsS0FBQztRQUNELEtBQUMsYUFBYTtRQUVkLEtBQUMsVUFBYSxZQUFZLEtBQUMsVUFBVSxLQUFDLFdBQVcsZUFBSzs7bUJBQU0sTUFBTSxVQUFVLEVBQUUsSUFBSTs7UUFDbEYsS0FBQyxVQUFhLFlBQVksS0FBQyxVQUFVLEtBQUMsV0FBVyxlQUFLOzttQkFBTSxNQUFNLFVBQVUsS0FBQyxJQUFJLEVBQUUsS0FBQzs7UUFDcEYsS0FBQyxVQUFhLFlBQVksS0FBQyxVQUFVLEtBQUMsV0FBVyxlQUFLOzttQkFBTSxNQUFNLFVBQVUsS0FBQyxJQUFJLEtBQUMsSUFBSTs7UUFFdEYsS0FBQyxVQUFhLFNBQVMsS0FBQyxVQUFVLEtBQUM7UUFDbkMsS0FBQyxZQUFhLFNBQVMsS0FBQyxVQUFVLEtBQUM7UUFDbkMsS0FBQyxXQUFhLFNBQVMsS0FBQyxVQUFVLEtBQUM7UUFFbkMsS0FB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
