var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var brckts

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let kutil = kxk.kutil

import belt from "../tool/belt.js"

import mode from "../mode.js"


brckts = (function ()
{
    brckts["autoStart"] = true
    brckts["surround"] = {'#':['#{','}'],'{':['{','}'],'}':['{','}'],'[':['[',']'],']':['[',']'],'(':['(',')'],')':['(',')'],"'":["'","'"],'"':['"','"']}
    function brckts (state)
    {
        this.state = state
    
        this["handleKey"] = this["handleKey"].bind(this)
        this["conditionalSwapStringDelimiters"] = this["conditionalSwapStringDelimiters"].bind(this)
        this["swapStringDelimiters"] = this["swapStringDelimiters"].bind(this)
        this.name = 'brckts'
    }

    brckts["spansAt"] = function (lines, positions)
    {
        var openClose, spans, strings

        ;[spans,openClose,strings] = belt.spansOfNestedPairsAtPositions(lines,positions)
        if (_k_.empty(spans))
        {
            openClose = belt.openCloseSpansForPositions(lines,positions)
            strings = belt.stringDelimiterSpansForPositions(positions)
            spans = openClose.concat(strings)
        }
        return [spans,openClose,strings]
    }

    brckts.prototype["start"] = function ()
    {
        return this.cursorsSet()
    }

    brckts.prototype["stop"] = function ()
    {
        if (!_k_.empty((this.allSpans)) && _k_.eql(this.allSpans, this.state.s.highlights))
        {
            this.state.setHighlights([])
        }
        return this.allSpans = null
    }

    brckts.prototype["keepSpans"] = function ()
    {
        var openClose, spans, strings

        ;[spans,openClose,strings] = brckts.spansAt(this.state.s.lines,this.state.s.cursors)
        this.openCloseSpans = openClose
        this.stringDelimiterSpans = strings
        return spans
    }

    brckts.prototype["cursorsSet"] = function ()
    {
        if ((this.state.sheetPage != null))
        {
            return this.keepSpans()
        }
        if (this.state.s.selections.length)
        {
            if (_k_.eql(this.allSpans, this.state.s.highlights))
            {
                this.state.setHighlights([])
            }
            return
        }
        if (this.state.s.highlights.length)
        {
            if (!(_k_.eql(this.allSpans, this.state.s.highlights.asMutable())))
            {
                return
            }
        }
        this.state.setHighlights(this.keepSpans())
        return this.allSpans = this.state.s.highlights.asMutable()
    }

    brckts.prototype["swapStringDelimiters"] = function ()
    {
        var cursors, selections

        this.state.begin()
        this.state.pushState()
        cursors = this.state.allCursors()
        selections = this.state.allSelections()
        this.state.setSelections(belt.rangesForSpans(this.stringDelimiterSpans))
        this.state.moveCursorsToEndOfSelections()
        if (this.state.textOfSelection().startsWith('"'))
        {
            this.state.insert("'")
        }
        else
        {
            this.state.insert('"')
        }
        this.state.setCursors(cursors)
        this.state.setSelections(selections)
        return this.state.end()
    }

    brckts.prototype["conditionalSwapStringDelimiters"] = function ()
    {
        if (!this.stringDelimiterSpans)
        {
            return
        }
        if (belt.textForSpans(this.state.s.lines,this.stringDelimiterSpans).startsWith("'"))
        {
            return this.swapStringDelimiters()
        }
    }

    brckts.prototype["handleKey"] = function (key, event)
    {
        var delrngs, nsegl, nsegs, pairs, pos, prev, rngs, seg

        switch (key)
        {
            case "alt+cmd+'":
                if (!_k_.empty(this.stringDelimiterSpans))
                {
                    this.swapStringDelimiters()
                    return
                }
                break
            case 'alt+cmd+b':
                console.log(`stringDelimiterSpans ${!_k_.empty(this.stringDelimiterSpans)} openCloseSpans ${!_k_.empty(this.openCloseSpans)}`)
                if (!_k_.empty(this.stringDelimiterSpans))
                {
                    this.state.setSelections(belt.rangesForSpans(this.stringDelimiterSpans))
                    this.state.moveCursorsToEndOfSelections()
                    return
                }
                if (!_k_.empty(this.openCloseSpans))
                {
                    this.state.setSelections(belt.rangesForSpans(this.openCloseSpans))
                    this.state.moveCursorsToEndOfSelections()
                    return
                }
                break
            case 'backspace':
                if (_k_.empty(this.state.s.selections))
                {
                    pairs = kutil.uniq(Object.values(brckts.surround))
                    if (!_k_.empty((rngs = belt.rangesOfPairsSurroundingPositions(this.state.s.lines,pairs,this.state.s.cursors))))
                    {
                        this.state.setSelections(rngs)
                        this.state.deleteSelection()
                        return
                    }
                }
                break
        }

        if (mode.isActive(this.state,'novim'))
        {
            return 'unhandled'
        }
        if (_k_.empty(brckts.surround[event.char]))
        {
            return 'unhandled'
        }
        if (event.char === '#')
        {
            if (!_k_.empty(belt.positionsAndRangesOutsideStrings(this.state.s.lines,this.state.s.selections,this.state.s.cursors)))
            {
                return 'unhandled'
            }
            this.conditionalSwapStringDelimiters()
            this.state.begin()
            if (!_k_.empty(this.state.s.selections))
            {
                this.state.surroundSelection(event.char,brckts.surround[event.char])
            }
            else
            {
                this.state.insert(brckts.surround[event.char][0] + brckts.surround[event.char][1])
                this.state.moveCursors('left')
            }
            this.state.end()
            return
        }
        else
        {
            if (!_k_.empty(this.state.s.selections))
            {
                if (!_k_.empty(this.stringDelimiterSpans))
                {
                    delrngs = belt.normalizeRanges(belt.rangesForSpans(this.stringDelimiterSpans))
                    if (_k_.eql(delrngs, this.state.s.selections))
                    {
                        return 'unhandled'
                    }
                }
                return this.state.surroundSelection(event.char,brckts.surround[event.char])
            }
            nsegl = belt.segsForPositions(this.state.s.lines,this.state.s.cursors)
            nsegs = kutil.uniq(nsegl)
            var list = _k_.list(nsegs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                seg = list[_a_]
                if (brckts.surround[event.char][1] === event.char)
                {
                    if (seg === event.char)
                    {
                        this.state.moveCursors('right')
                        return
                    }
                }
                if (!(_k_.in(seg,['',undefined,' ','}',']',')'])))
                {
                    return "unhandled"
                }
            }
            var list1 = _k_.list(this.state.s.cursors)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                pos = list1[_b_]
                prev = (pos[0] > 0 ? this.state.s.lines[pos[1]][pos[0] - 1] : '')
                if (_k_.in(event.char,["'",'"']))
                {
                    if (/^[a-zA-Z]$/.test(prev))
                    {
                        return "unhandled"
                    }
                }
                else
                {
                    if (_k_.in(prev,[';',':']))
                    {
                        return "unhandled"
                    }
                }
            }
            var list2 = _k_.list(this.state.s.cursors)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                pos = list2[_c_]
                if (belt.isUnbalancedPosition(this.state.s.lines,pos,event.char))
                {
                    return "unhandled"
                }
            }
            this.state.insert(brckts.surround[event.char][0] + brckts.surround[event.char][1])
            this.state.moveCursors('left')
            return
        }
        return 'unhandled'
    }

    return brckts
})()

export default brckts;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnJja3RzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L21vZGUvYnJja3RzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxXQUFaOztPQUNZLFdBQUE7OztBQUNsQixVQUFEOztJQUNJLFFBQUMsY0FBVztJQUNaLFFBQUMsY0FFRyxLQUFNLEtBQUssS0FDWCxLQUFNLElBQUksS0FDVixLQUFNLElBQUksS0FDVixLQUFNLElBQUksS0FDVixLQUFNLElBQUksS0FDVixLQUFNLElBQUksS0FDVixLQUFNLElBQUksS0FDVixLQUFNLElBQUksS0FDVixLQUFNLElBQUk7YUFLZCxRQUFJOztRQUFEOzs7OztRQUVDLEtBQUMsT0FBTzs7O0lBS1osUUFBQyxzQkFBUyxPQUFNOzs7O1VBRVgsTUFBTSxVQUFVLFdBQVcsS0FBSyw4QkFBOEIsTUFBTTtzQkFFNUQ7O1lBQ0wsWUFBWSxLQUFLLDJCQUEyQixNQUFNO1lBQ2xELFVBQVksS0FBSyxpQ0FBaUM7WUFDbEQsUUFBWSxVQUFVLE9BQU87O2dCQUVoQyxNQUFNLFVBQVU7OztzQkFFckI7O2VBQVUsS0FBQzs7O3NCQUVYOzt3QkFFYSxLQUFDLHNCQUFjLEtBQUMsVUFBYSxLQUFDLE1BQU0sRUFBRTs7WUFDM0MsS0FBQyxNQUFNOztlQUNYLEtBQUMsV0FBVzs7O3NCQUVoQjs7OztVQUVLLE1BQU0sVUFBVSxXQUFXLE9BQU8sUUFBUSxLQUFDLE1BQU0sRUFBRSxNQUFNLEtBQUMsTUFBTSxFQUFFO1FBRW5FLEtBQUMsaUJBQXVCO1FBQ3hCLEtBQUMsdUJBQXVCO2VBRXhCOzs7c0JBRUo7O2FBSXNCLEtBQUMsTUFBTTs7bUJBQXZCLEtBQUM7O1lBRUEsS0FBQyxNQUFNLEVBQUUsV0FBVzs7d0JBQ2hCLEtBQUMsVUFBYSxLQUFDLE1BQU0sRUFBRTs7Z0JBQ3RCLEtBQUMsTUFBTTs7OztZQUdaLEtBQUMsTUFBTSxFQUFFLFdBQVc7OzBCQUNSLEtBQUMsVUFBYSxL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
