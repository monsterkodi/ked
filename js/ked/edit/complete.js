var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}}

var complete

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let kutil = kxk.kutil
let post = kxk.post

import theme from "../theme/theme.js"

import belt from "./tool/belt.js"

import specs from "./specs.js"


complete = (function ()
{
    function complete (editor)
    {
        this.editor = editor
    
        this["onChoicesAction"] = this["onChoicesAction"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onEditorLayout"] = this["onEditorLayout"].bind(this)
        this["posForCursor"] = this["posForCursor"].bind(this)
        this["hasScaledTextAfterCursor"] = this["hasScaledTextAfterCursor"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        this.name = this.editor.name + '_complete'
        this.choices = new choices_class(this.editor.cells.screen,`${this.name}_choices`,['scrllr'])
        this.choices.focusable = false
        this.color = {bg:theme.complete.bg,complete:theme.selection.span,scroll:theme.complete.scroll}
        this.choices.setColor('hover',{bg:theme.hover.bg,blur:theme.hover.bg})
        this.choices.setColor('bg',this.color.bg)
        this.choices.scroll.setColor('bg',this.color.bg)
        this.choices.scroll.setColor('knob',this.color.scroll)
        this.choices.scroll.setColor('dot',this.color.scroll)
        this.choices.on('action',this.onChoicesAction)
        this.visible = false
        post.on('file.loaded',this.onFileLoaded)
    }

    complete.prototype["onFileLoaded"] = function ()
    {
        return this.hide()
    }

    complete.prototype["hasScaledTextAfterCursor"] = function ()
    {
        var run, x, y

        ;[x,y] = this.editor.state.mainCursor()
        var list = _k_.list(this.editor.runsForLine(y))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            run = list[_a_]
            if (run[1] > x)
            {
                return true
            }
        }
        return false
    }

    complete.prototype["complete"] = function ()
    {
        var after, before, hcw, tct, tcw, turd

        if (this.hasScaledTextAfterCursor())
        {
            return this.hide()
        }
        if (this.swallow())
        {
            return
        }
        before = this.editor.state.chunkBeforeCursor()
        after = this.editor.state.chunkAfterCursor()
        hcw = kseg.headCountWord(after)
        tcw = kseg.tailCountWord(before)
        if (tcw > 1 && hcw)
        {
            return this.hide()
        }
        tct = kseg.tailCountTurd(before)
        turd = before
        if (tct)
        {
            turd = before.slice(before.length - 1)
        }
        else if (tcw && tcw < before.length)
        {
            turd = before.slice(before.length - tcw)
        }
        return this.word(turd)
    }

    complete.prototype["swallow"] = function ()
    {
        var next, word

        if (this.hidden() || _k_.empty(this.words))
        {
            return false
        }
        word = this.currentWord()
        next = word.slice(0,this.turd.length + 1)
        if (next.length <= this.turd.length)
        {
            return false
        }
        if (!String(this.editor.state.chunkBeforeCursor()).endsWith(next))
        {
            return false
        }
        if (next === word)
        {
            this.hide()
        }
        else
        {
            this.word(next)
            if (_k_.in(word,this.words))
            {
                this.choices.select(this.choices.rowForChoice(' ' + word))
            }
        }
        return true
    }

    complete.prototype["posForCursor"] = function (cursor)
    {
        var cells

        cells = this.editor.cellsForLine(cursor[1])
        return this.editor.posCell(_k_.min(cursor[0],cells.length - 1),cursor[1])
    }

    complete.prototype["word"] = function (turd)
    {
        this.turd = turd
    
        var before, cx, cy, h, head, inserts, mc, mlw, scale, x, y

        if (_k_.empty(this.turd))
        {
            this.hide()
            return
        }
        before = this.editor.state.chunkBeforeCursor()
        this.words = this.chunksForLines(this.editor.state.s.lines,this.editor.state.mainCursor())
        this.words = belt.prepareWordsForCompletion(before,this.turd,this.words)
        if (this.turd.length === 1)
        {
            if (inserts = specs.trigger[this.turd])
            {
                this.words = inserts.concat(this.words)
            }
        }
        this.visible = !_k_.empty(this.words)
        if (_k_.empty(this.words))
        {
            return
        }
        mc = this.editor.state.mainCursor()
        head = this.words[0]
        ;[cx,cy] = this.posForCursor(mc)
        scale = this.editor.state.lineScale(mc[1])
        if (this.words.length <= 1)
        {
            return this.choices.clear()
        }
        else
        {
            mlw = _k_.max(1,belt.widthOfLinesIncludingColorBubbles(this.words))
            h = _k_.min(8,this.words.length)
            x = this.editor.cells.x + cx - this.turd.length
            y = this.editor.cells.y + cy + scale + 1
            this.choices.layout(x,y,mlw + 3,h)
            this.choices.set(this.words.map(function (w)
            {
                return ' ' + w
            }))
            return this.choices.selectFirst()
        }
    }

    complete.prototype["chunksForLines"] = function (lines, cursor)
    {
        var chunk, chunks, li, line, lineChunks, part, _136_20_

        this.lineChunks = ((_136_20_=this.lineChunks) != null ? _136_20_ : new WeakMap())
        chunks = []
        var list = _k_.list(lines)
        for (li = 0; li < list.length; li++)
        {
            line = list[li]
            lineChunks = null
            if ((cursor != null) && li === cursor[1])
            {
                var list1 = [line.slice(0,cursor[0]),line.slice(cursor[0])]
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    part = list1[_b_]
                    var list2 = _k_.list(kseg.chunks(part))
                    for (var _c_ = 0; _c_ < list2.length; _c_++)
                    {
                        chunk = list2[_c_]
                        chunks.push(chunk.chunk)
                    }
                }
                continue
            }
            if (_k_.isArr(line))
            {
                lineChunks = this.lineChunks.get(line)
            }
            if (!(lineChunks != null))
            {
                lineChunks = kseg.chunks(line).map(function (chunk)
                {
                    return chunk.chunk
                })
                if (_k_.isArr(line))
                {
                    this.lineChunks.set(line,lineChunks)
                }
            }
            var list3 = _k_.list(lineChunks)
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                chunk = list3[_d_]
                chunks.push(chunk)
            }
        }
        return chunks
    }

    complete.prototype["hide"] = function ()
    {
        if (!this.visible)
        {
            return
        }
        this.scaleLines = null
        this.editor.state.syntax.scaleOverride = null
        this.editor.state.syntax.setSegls(this.editor.state.s.lines)
        return this.visible = false
    }

    complete.prototype["hidden"] = function ()
    {
        return !this.visible
    }

    complete.prototype["onEditorLayout"] = function ()
    {
        if (this.hidden())
        {
            return
        }
    }

    complete.prototype["handleKey"] = function (key, event)
    {
        if (this.hidden() || _k_.empty(this.words))
        {
            return 'unhandled'
        }
        switch (key)
        {
            case 'tab':
            case 'return':
                return this.apply()

            case 'esc':
                return this.hide()

            case 'up':
            case 'down':
                if (this.words.length > 1)
                {
                    return this.moveSelection(key)
                }
                break
        }

        return 'unhandled'
    }

    complete.prototype["onMouse"] = function (event)
    {
        var cret

        if (this.hidden())
        {
            return
        }
        cret = this.choices.onMouse(event)
        if (!cret && _k_.in(event.type,['press','drag','release']))
        {
            this.hide()
            return
        }
        return cret
    }

    complete.prototype["onWheel"] = function (event)
    {
        if (this.hidden())
        {
            return
        }
        return this.choices.onWheel(event)
    }

    complete.prototype["moveSelection"] = function (dir)
    {
        return this.choices.moveSelection(dir)
    }

    complete.prototype["apply"] = function ()
    {
        var word

        word = this.currentWord()
        if (specs.inserts[word])
        {
            this.editor.state.delete('back')
            this.editor.state.insert(word)
        }
        else
        {
            this.editor.state.insert(word.slice(this.turd.length))
        }
        post.emit('focus','editor')
        return this.complete()
    }

    complete.prototype["onChoicesAction"] = function (action, choice)
    {
        switch (action)
        {
            case 'click':
                return this.apply()

        }

    }

    complete.prototype["currentWord"] = function ()
    {
        var word

        word = this.choices.current({trim:'front'})
        if (_k_.empty(word))
        {
            word = this.words[0]
        }
        return word
    }

    complete.prototype["preDrawLines"] = function (lines)
    {
        var override, pos, real, syntax, word

        if (this.hidden() || _k_.empty(this.words))
        {
            return lines
        }
        word = this.currentWord()
        syntax = this.editor.state.syntax
        real = this.editor.state.s.lines
        if (this.scaleLines !== real)
        {
            this.scaleLines = real
            syntax.scaleOverride = null
            syntax.setSegls(real)
            override = {}
            var list = _k_.list(this.editor.state.s.cursors)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                pos = list[_a_]
                override[pos[1]] = syntax.scaleOfLine(this.editor.state.scales,this.editor.state.scaling,pos[1])
            }
            this.scaleOverride = override
        }
        syntax.scaleOverride = this.scaleOverride
        lines = lines.asMutable()
        var list1 = _k_.list(this.editor.state.s.cursors)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            pos = list1[_b_]
            kutil.replace(lines[pos[1]],pos[0],0,kseg(word.slice(this.turd.length)))
        }
        syntax.setSegls(kseg.segls(lines))
        return lines
    }

    complete.prototype["drawCompletion"] = function ()
    {
        var ci, cx, cy, i, pos, r, scale, word

        if (this.hidden() || _k_.empty(this.words))
        {
            return
        }
        word = this.currentWord()
        var list = _k_.list(this.editor.state.s.cursors)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            ;[cx,cy] = this.posForCursor(pos)
            scale = this.editor.state.lineScale(pos[1])
            if (cy < 0)
            {
                continue
            }
            if (cy + scale > this.editor.cells.rows)
            {
                continue
            }
            for (ci = 0; ci < word.length - this.turd.length; ci++)
            {
                for (r = cy; r < cy + scale; r++)
                {
                    for (i = 0; i < scale; i++)
                    {
                        this.editor.cells.set_bg(cx + ci * scale + i,r,this.color.complete)
                    }
                }
            }
        }
    }

    complete.prototype["drawPopup"] = function ()
    {
        var cx, cy, fx, fy, h, maxx, mc, scale, w, x, y

        if (this.hidden() || _k_.empty(this.words))
        {
            return
        }
        if (this.words.length <= 1)
        {
            return
        }
        mc = this.editor.state.mainCursor()
        ;[cx,cy] = this.posForCursor(mc)
        scale = this.editor.state.lineScale(mc[1])
        w = this.choices.cells.cols + 1
        h = this.choices.cells.rows
        fx = cx - this.turd.length - 2
        fx = _k_.max(0,fx)
        maxx = this.editor.cells.cols - w - 2
        if (maxx > 0)
        {
            fx = _k_.min(fx,maxx)
        }
        x = fx + 1 + this.editor.cells.x
        y = cy + this.editor.cells.y + scale + 1
        fy = cy + scale
        this.editor.cells.erase_scaled(fx,fy,fx + w + 1,fy + h + 1)
        this.editor.cells.draw_rounded_border(fx,fy,fx + w + 1,fy + h + 1,{fg:this.color.bg})
        this.choices.layout(x,y,w,h)
        return this.choices.draw()
    }

    return complete
})()

export default complete;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29tcGxldGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvY29tcGxldGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNVLFVBQUE7SUFBTTtJQUFLO0lBQU07O09BQ1gsWUFBVDs7T0FDUyxXQUFWOztPQUNVLFlBQUE7OztBQUVmLFlBQUQ7O2FBRUksVUFBSTs7UUFBRDs7Ozs7Ozs7O1FBRUMsS0FBQyxPQUFPLEtBQUMsT0FBTyxPQUFPO1FBRXZCLEtBQUMsY0FBYyxjQUFjLEtBQUMsT0FBTyxNQUFNLFVBQVUsS0FBQyxnQkFBZ0I7UUFDdEUsS0FBQyxRQUFRLFlBQVk7UUFFckIsS0FBQyxTQUNHLEdBQVUsTUFBTSxTQUFTLEdBQ3pCLFNBQVUsTUFBTSxVQUFVLEtBQzFCLE9BQVUsTUFBTSxTQUFTO1FBRTdCLEtBQUMsUUFBUSxTQUFnQixTQUFRLEdBQUcsTUFBTSxNQUFNLEdBQUcsS0FBSyxNQUFNLE1BQU07UUFDcEUsS0FBQyxRQUFRLFNBQWdCLEtBQVEsS0FBQyxNQUFNO1FBQ3hDLEtBQUMsUUFBUSxPQUFPLFNBQVMsS0FBUSxLQUFDLE1BQU07UUFDeEMsS0FBQyxRQUFRLE9BQU8sU0FBUyxPQUFRLEtBQUMsTUFBTTtRQUN4QyxLQUFDLFFBQVEsT0FBTyxTQUFTLE1BQVEsS0FBQyxNQUFNO1FBRXhDLEtBQUMsUUFBUSxHQUFHLFNBQVMsS0FBQztRQUV0QixLQUFDLFVBQVU7UUFFWCxLQUFLLEdBQUcsY0FBYyxLQUFDOzs7d0JBRTNCOztlQUFpQixLQUFDOzs7d0JBRWxCOzs7O1VBRUssRUFBRSxLQUFLLEtBQUMsT0FBTyxNQUFNOzRCQUVYLEtBQUMsT0FBTyxZQUFZOzs7WUFBM0I7Z0JBQ1UsSUFBSSxLQUFLOzt1QkFBakI7OztlQUVOOzs7d0JBRUo7Ozs7WUFFaUIsS0FBQzs7bUJBQVosS0FBQzs7WUFDRSxLQUFDOzs7O1FBRU4sU0FBUyxLQUFDLE9BQU8sTUFBTTtRQUN2QixRQUFTLEtBQUMsT0FBTyxNQUFNO1FBRXZCLE1BQU0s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
//# sourceURL=../../../kode/ked/edit/complete.kode
