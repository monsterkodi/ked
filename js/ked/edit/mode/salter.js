var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, profile: function (id) {_k_.hrtime ??= {}; _k_.hrtime[id] = performance.now(); }, profilend: function (id) { var b = performance.now()-_k_.hrtime[id]; let f=0.001; for (let u of ['s','ms','μs','ns']) { if (u=='ns' || (b*f)>=1) { return console.log(id+' '+Number.parseFloat(b*f).toFixed(1)+' '+u); } f*=1000; }}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, each_r: function (o) {return Array.isArray(o) ? [] : typeof o == 'string' ? o.split('') : {}}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var salterMode

import salter from "../../../kxk/salter.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import belt from "../tool/belt.js"

import mode from "../mode.js"


salterMode = (function ()
{
    salterMode["syms"] = []
    function salterMode (state)
    {
        this.state = state
    
        this.name = 'salter'
        if (_k_.empty(salterMode.syms))
        {
            salterMode.syms = Object.keys(salter.font)
        }
    }

    salterMode["checkCursorsSet"] = function (state)
    {
        var cursors, _22_35_

        if (!(state.allowedModes != null ? state.allowedModes.salter : undefined))
        {
            return
        }
        if (state.s.cursors.length !== 1)
        {
            return
        }
        if (state.s.selections.length)
        {
            return
        }
        if (mode.isActive(state,'novim'))
        {
            return
        }
        cursors = belt.findPositionsForSaltInsert(state.s.lines,state.mainCursor())
        if (!_k_.empty(cursors))
        {
            return mode.start(state,'salter')
        }
    }

    salterMode.prototype["start"] = function ()
    {
        var cursors, i, main, mc, pos

        cursors = this.findCursors()
        if (!_k_.empty(cursors))
        {
            mc = this.state.mainCursor()
            this.state.s = this.state.s.set('cursors',cursors)
            var list = _k_.list(cursors)
            for (main = 0; main < list.length; main++)
            {
                pos = list[main]
                if (_k_.eql(pos, mc))
                {
                    break
                }
            }
            this.state.s = this.state.s.set('main',main)
        }
        if (this.state.s.cursors.length === 5 && belt.positionColumns(this.state.s.cursors).length === 1)
        {
            return true
        }
        else
        {
            _k_.profile('salted cursor')
            this.state.begin()
            this.state.moveCursors('eol')
            this.state.singleCursorAtIndentOrStartOfLine()
            for (i = 0; i < 5; i++)
            {
                this.state.insert('# \n')
            }
            this.state.moveCursors('right')
            this.state.moveCursors('right')
            this.state.moveCursors('up')
            for (i = 0; i < 4; i++)
            {
                this.state.expandCursors('up')
            }
            this.state.end()
            return _k_.profilend('salted cursor')
        }
    }

    salterMode.prototype["stop"] = function ()
    {}

    salterMode.prototype["findCursors"] = function ()
    {
        return belt.findPositionsForSaltInsert(this.state.s.lines,this.state.mainCursor())
    }

    salterMode.prototype["isSaltedLine"] = function (y)
    {
        return belt.isSaltedLine(this.state.s.lines[y])
    }

    salterMode.prototype["cursorsSet"] = function ()
    {
        var cursors

        cursors = this.findCursors()
        if (!_k_.empty(cursors))
        {
            if (_k_.eql(this.state.s.cursors, cursors))
            {
                return true
            }
            else
            {
                return this.state.setCursors(cursors)
            }
        }
        else
        {
            return mode.stop(this.state,'salter')
        }
    }

    salterMode.prototype["deleteSelection"] = function ()
    {
        var cursors, idx, lineids

        cursors = this.state.allCursors()
        lineids = belt.lineIndicesForPositions(cursors)
        var list = _k_.list(lineids)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            idx = list[_a_]
            if (!this.state.isFullySelectedLine(idx))
            {
                return
            }
        }
        this.state.moveCursors('bol')
        this.state.delete('eol')
        this.state.setCursors(lineids.map(function (idx)
        {
            return [0,idx]
        }))
        this.state.deselect()
        return true
    }

    salterMode.prototype["indentOfLine"] = function (txt)
    {
        var i

        i = 0
        while (i < txt.length && _k_.in(txt[i],[' ','\t']))
        {
            i++
        }
        return txt.slice(0, typeof i === 'number' ? i : -1)
    }

    salterMode.prototype["uncommentedLine"] = function (txt)
    {
        var i

        i = 0
        while (i < txt.length && _k_.in(txt[i],[' ','\t']))
        {
            i++
        }
        if (txt[i] !== '#')
        {
            return txt
        }
        i++
        if (txt[i] === ' ')
        {
            i++
        }
        return txt.slice(i)
    }

    salterMode.prototype["desalt"] = function ()
    {
        var bang, indt, lines, newLines, selections, stripped, texts, top, txt

        lines = this.state.s.lines
        selections = belt.lineRangesForPositions(lines,this.state.s.cursors)
        if (_k_.empty(selections))
        {
            return
        }
        texts = (function (o) {
            var r_a_ = _k_.each_r(o)
            for (var k in o)
            {   
                var m = (function (rng)
            {
                return belt.textForLineRange(lines,rng)
            })(o[k])
                if (m != null)
                {
                    r_a_[k] = m
                }
            }
            return typeof o == 'string' ? r_a_.join('') : r_a_
        })(selections)
        indt = this.indentOfLine(texts[0])
        stripped = []
        var list = _k_.list(texts)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            txt = list[_b_]
            stripped.push(this.uncommentedLine(txt))
        }
        bang = '#!' + salter.desalt(stripped)
        top = selections[0][1]
        newLines = lines.map(function (l)
        {
            return l
        })
        newLines.splice(top,selections.length,bang)
        this.state.setLines(newLines)
        this.state.setCursors([[2,top]])
        this.state.deselect()
        return true
    }

    salterMode.prototype["handleKey"] = function (key, event)
    {
        var char

        switch (event.combo)
        {
            case 'up':
                if (this.state.s.main > 0)
                {
                    this.state.setMain(this.state.s.main - 1)
                    return
                }
                if (!this.isSaltedLine(this.state.mainCursor()[1] - 1))
                {
                    this.state.s = this.state.s.set('cursors',[this.state.mainCursor()])
                    this.state.s = this.state.s.set('main',0)
                    return 'unhandled'
                }
                break
            case 'down':
                if (this.state.s.main < 4)
                {
                    this.state.setMain(this.state.s.main + 1)
                    return
                }
                if (!this.isSaltedLine(this.state.mainCursor()[1] + 1))
                {
                    this.state.s = this.state.s.set('cursors',[this.state.mainCursor()])
                    this.state.s = this.state.s.set('main',0)
                    return 'unhandled'
                }
                break
            case 'shift+cmd+b':
                if (this.isSaltedLine(this.state.mainCursor()[1]))
                {
                    return this.desalt()
                }
                break
        }

        char = (!_k_.empty((event.char)) ? event.char : key)
        if (salter.hasChar(char))
        {
            this.state.insert(salter(char,{char:'█',postfix:'  '}))
            return
        }
        return 'unhandled'
    }

    salterMode.prototype["themeColor"] = function (colorName, defaultColor)
    {
        switch (colorName)
        {
            case 'cursor.multi':
                return color.brighten(theme.syntax['comment triple header'],0.2)

            case 'cursor.main':
                return color.brighten(theme.syntax['comment triple header'],0.6)

        }

        return defaultColor
    }

    return salterMode
})()

export default salterMode;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2FsdGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L21vZGUvc2FsdGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsYUFBTjs7T0FDTSxZQUFUO09BQWUsWUFBZjs7T0FDUyxXQUFaOztPQUNZLFdBQUE7OztBQUVsQixjQUFEOztJQUVJLFlBQUM7YUFFRCxZQUFJOztRQUFEOztRQUVDLEtBQUMsT0FBTztzQkFFQyxXQUFXOztZQUNoQixXQUFXLE9BQU8sT0FBTyxLQUFLLE9BQU87Ozs7SUFJN0MsWUFBQyw4QkFBaUI7Ozs7Y0FFTCxNQUFNLHVCQUFOLE1BQU0sYUFBYzs7OztZQUN4QixNQUFNLEVBQUUsUUFBUSxXQUFVOzs7O1lBQzFCLE1BQU0sRUFBRSxXQUFXOzs7O1lBQ25CLEtBQUssU0FBUyxNQUFNOzs7O1FBQ3pCLFVBQVUsS0FBSywyQkFBMkIsTUFBTSxFQUFFLE1BQU0sTUFBTTt1QkFDckQ7O21CQUNMLEtBQUssTUFBTSxNQUFNOzs7OzBCQUl6Qjs7OztRQUVJLFVBQVUsS0FBQzt1QkFFRjs7WUFDTCxLQUFLLEtBQUMsTUFBTTtZQUNaLEtBQUMsTUFBTSxJQUFJLEtBQUMsTUFBTSxFQUFFLElBQUksVUFBVTtnQ0FDbEI7aUJBQVI7O2dCQUFKOzRCQUNTLEtBQVE7O29CQUFqQjs7O1lBQ0osS0FBQyxNQUFNLElBQUksS0FBQyxNQUFNLEVBQUUsSUFBSSxPQUFPOztZQUNoQyxLQUFDLE1BQU0sRUFBRSxRQUFRLFdBQVUsS0FBTSxLQUFLLGdCQUFnQixLQUFDLE1BQU0sRUFBRSxTQUFTLFdBQVU7O21CQUNqRjs7OztZQUVBO1lBQ0EsS0FBQyxNQUFNO1lBQ1AsS0FBQyxNQUFNLFlBQVk7WUFDbkIsS0FBQyxNQUFNO2lCQUNILElBQUssT0FBSTs7Z0JBQ1QsS0FBQyxNQUFNLE9BQU87O1lBQ2xCLEtBQUMsTUFBTSxZQUFZO1lBQ25CLEtBQUMsTUFBTSxZQUFZO1lBQ25CLEtBQUMsTUFBTSxZQUFZO2lCQUNmLElBQUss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
//# sourceURL=../../../../kode/ked/edit/mode/salter.kode
