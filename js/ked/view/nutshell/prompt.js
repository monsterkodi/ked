var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var prompt

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"
import mode from "../../edit/mode.js"


prompt = (function ()
{
    _k_.extend(prompt, editor)
    function prompt (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["append"] = this["append"].bind(this)
        this["toEnd"] = this["toEnd"].bind(this)
        this["setText"] = this["setText"].bind(this)
        this["text"] = this["text"].bind(this)
        this["rows"] = this["rows"].bind(this)
        this["wrapAll"] = this["wrapAll"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["bgColor"] = this["bgColor"].bind(this)
        this["onModesLoaded"] = this["onModesLoaded"].bind(this)
        prompt.__super__.constructor.call(this,this.screen,this.name,['wrap','mouse','brckts','markd','replex','spell','susan','focusCursor'])
        this.state.syntax.setExt('md')
        this.state.spellAlways = true
    }

    prompt.prototype["onModesLoaded"] = function ()
    {
        prompt.__super__.onModesLoaded.call(this)
    
        if ((mode.modes.spell != null))
        {
            return mode.start(this.state,'spell')
        }
    }

    prompt.prototype["bgColor"] = function ()
    {
        return (this.hasFocus() ? theme.nutshell.promptFocus : theme.nutshell.prompt)
    }

    prompt.prototype["draw"] = function ()
    {
        var bg

        bg = this.bgColor()
        this.setColor('bg',bg)
        this.setColor('empty',bg)
        return prompt.__super__.draw.call(this)
    }

    prompt.prototype["wrapAll"] = function ()
    {
        var all

        all = [[0,this.state.s.lines.length - 1]]
        if (!(_k_.eql(this.state.wrap.ranges, all)))
        {
            return this.state.setWrapRanges(all)
        }
    }

    prompt.prototype["rows"] = function (max)
    {
        var li, total

        this.wrapAll()
        total = 0
        for (li = 0; li < this.state.s.lines.length; li++)
        {
            total += this.state.lineHeight(li)
        }
        return _k_.clamp(1,max,total)
    }

    prompt.prototype["text"] = function ()
    {
        return this.state.getText()
    }

    prompt.prototype["setText"] = function (text)
    {
        this.state.loadSue([])
        this.state.setLines(text.split('\n'))
        return this.toEnd()
    }

    prompt.prototype["toEnd"] = function ()
    {
        var end, lines

        lines = this.state.s.lines
        end = lines.length - 1
        this.state.setSelections([])
        return this.state.setCursors([[lines[end].length,end]])
    }

    prompt.prototype["append"] = function (text)
    {
        if (this.state.getText().trim().length)
        {
            this.toEnd()
            return this.state.insert(`\n\n${text}`)
        }
        else
        {
            return this.setText(text)
        }
    }

    return prompt
})()

export default prompt;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvbXB0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L251dHNoZWxsL3Byb21wdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWtCLFlBQVI7O09BQ1EsYUFBUjtPQUFlLFdBQWY7OztBQUVULFVBQUQ7O3VCQUFRO2FBS0osUUFBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7OytDQUVELEtBQUMsT0FBTyxLQUFDLE1BQU0sT0FBTyxRQUFRLFNBQVMsUUFBUSxTQUFTLFFBQVEsUUFBUTtRQUU5RSxLQUFDLE1BQU0sT0FBTyxPQUFPO1FBQ3JCLEtBQUMsTUFBTSxjQUFjOzs7c0JBRXpCOzs7O2FBR2lDLEtBQUssTUFBTTs7bUJBQXhDLEtBQUssTUFBTSxLQUFDLE1BQU07Ozs7c0JBRXRCOztnQkFBWSxLQUFDLGFBQWEsTUFBTSxTQUFTLGNBQWMsTUFBTSxTQUFTOzs7c0JBRXRFOzs7O1FBRUksS0FBSyxLQUFDO1FBQ04sS0FBQyxTQUFTLEtBQVE7UUFDbEIsS0FBQyxTQUFTLFFBQVE7Ozs7c0JBR3RCOzs7O1FBRUksUUFBUSxFQUFFLEtBQUMsTUFBTSxFQUFFLE1BQU0sU0FBTztzQkFDQyxLQUFDLE1BQU0sS0FBSyxRQUFXOzttQkFBeEQsS0FBQyxNQUFNLGNBQWM7Ozs7c0JBRXpCLG1CQUFNOzs7O1FBRUYsS0FBQztRQUNELFFBQVE7YUFDSixLQUFNLFFBQUksS0FBQyxNQUFNLEVBQUUsTUFBTTs7WUFDekIsU0FBUyxLQUFDLE1BQU0sV0FBVzs7eUJBQ3pCLEVBQUUsSUFBSTs7O3NCQUVoQjs7ZUFBUyxLQUFDLE1BQU07OztzQkFFaEIsc0JBQVM7O1FBRUwsS0FBQyxNQUFNO1FBQ1AsS0FBQyxNQUFNLFNBQVMsS0FBSyxNQUFNO2VBQzNCLEtBQUM7OztzQkFFTDs7OztRQUVJLFFBQVEsS0FBQyxNQUFNLEVBQUU7UUFDakIsTUFBUSxNQUFNLFNBQU87UUFDckIsS0FBQyxNQUFNO2VBQ1AsS0FBQyxNQUFNLGFBQWEsTUFBTSxLQUFLLE9BQU87OztzQkFFMUMscUJBQVE7O1lBRUQsS0FBQyxNQUFNLFVBQVUsT0FBTzs7WUFDdkIsS0FBQzttQkFDRCxLQUFDLE1BQU0sY0FBYzs7OzttQkFFckIsS0FBQyxRQUFROzs7O1dBNURwQjs7O2VBOERNIn0=
