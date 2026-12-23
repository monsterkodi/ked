var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var words

import editor from "../../edit/editor.js"


words = (function ()
{
    _k_.extend(words, editor)
    function words (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["draw"] = this["draw"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["cursorRow"] = this["cursorRow"].bind(this)
        this["rows"] = this["rows"].bind(this)
        this["wrapAll"] = this["wrapAll"].bind(this)
        this["set"] = this["set"].bind(this)
        this["current"] = this["current"].bind(this)
        this["drawCursors"] = this["drawCursors"].bind(this)
        words.__super__.constructor.call(this,this.screen,this.name,['wrap','mouse','brckts','replex','unype'])
    }

    words.prototype["drawCursors"] = function ()
    {
        if (this.hasFocus())
        {
            return words.__super__.drawCursors.call(this)
        }
    }

    words.prototype["current"] = function ()
    {
        return this.state.getText().split(/\s+/).filter(function (w)
        {
            return w.length
        }).join(' ')
    }

    words.prototype["set"] = function (text)
    {
        this.state.loadLines([text])
        return this.wrapAll()
    }

    words.prototype["wrapAll"] = function ()
    {
        var all

        all = [[0,this.state.s.lines.length - 1]]
        if (!(_k_.eql(this.state.wrap.ranges, all)))
        {
            return this.state.setWrapRanges(all)
        }
    }

    words.prototype["rows"] = function (cols)
    {
        this.wrapAll()
        if (this.cells.cols !== cols)
        {
            this.layout(this.cells.x,this.cells.y,cols,_k_.max(1,this.cells.rows))
        }
        return _k_.max(1,this.state.totalRows())
    }

    words.prototype["cursorRow"] = function ()
    {
        var pos

        pos = this.state.mainCursor()
        return this.state.rowsBeforeLine(pos[1]) + this.state.cursorCell(pos)[1]
    }

    words.prototype["onKey"] = function (key, event)
    {
        var before, text

        if (!this.hasFocus())
        {
            return false
        }
        switch (event.combo)
        {
            case 'return':
                return true

            case 'up':
                if (this.cursorRow() <= 0)
                {
                    return false
                }
                break
            case 'down':
                if (this.cursorRow() >= this.state.totalRows() - 1)
                {
                    return false
                }
                break
        }

        before = this.state.getText()
        words.__super__.onKey.call(this,key,event)
        text = this.state.getText()
        if (text !== before)
        {
            if (text.includes('\n'))
            {
                this.set(text.replace(/\s*\n\s*/g,' '))
            }
            this.wrapAll()
            this.emit('action','change',this.current())
        }
        return true
    }

    words.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.setColor('bg',((this.hasFocus() ? this.color.bg_focus : this.color.bg_blur)))
        this.setColor('empty',this.color.bg)
        return words.__super__.draw.call(this)
    }

    return words
})()

export default words;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid29yZHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS93b3Jkcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWlCLGFBQVA7OztBQUVULFNBQUQ7O3NCQUFPO2FBUUgsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7OENBRUQsS0FBQyxPQUFPLEtBQUMsTUFBTSxPQUFPLFFBQVEsU0FBUyxTQUFTOzs7cUJBRTFEOztZQUEyQixLQUFDOzs7Ozs7cUJBRTVCOztlQUFZLEtBQUMsTUFBTSxVQUFVLE1BQU0sT0FBTyxpQkFBUTs7bUJBQU0sRUFBRTtXQUFRLEtBQUs7OztxQkFFdkUsa0JBQUs7O1FBRUQsS0FBQyxNQUFNLFdBQVc7ZUFDbEIsS0FBQzs7O3FCQUVMOzs7O1FBRUksUUFBUSxFQUFFLEtBQUMsTUFBTSxFQUFFLE1BQU0sU0FBTztzQkFDQyxLQUFDLE1BQU0sS0FBSyxRQUFXOzttQkFBeEQsS0FBQyxNQUFNLGNBQWM7Ozs7cUJBRXpCLG1CQUFNOztRQUVGLEtBQUM7WUFDb0QsS0FBQyxNQUFNLFNBQVE7O1lBQXBFLEtBQUMsT0FBTyxLQUFDLE1BQU0sRUFBRSxLQUFDLE1BQU0sRUFBRSxhQUFTLEVBQUUsS0FBQyxNQUFNOzt1QkFDeEMsRUFBRSxLQUFDLE1BQU07OztxQkFFakI7Ozs7UUFFSSxNQUFNLEtBQUMsTUFBTTtlQUNiLEtBQUMsTUFBTSxlQUFlLElBQUksTUFBTSxLQUFDLE1BQU0sV0FBVyxLQUFLOzs7cUJBSTNELG9CQUFPLEtBQUk7Ozs7YUFFUSxLQUFDOzttQkFBZDs7Z0JBRUssTUFBTTs7aUJBQ1Q7dUJBQWE7O2lCQUNiO29CQUFzQixLQUFDLGVBQWU7OzJCQUF6Qjs7O2lCQUNiO29CQUFzQixLQUFDLGVBQWUsS0FBQyxNQUFNLGNBQVk7OzJCQUE1Qzs7Ozs7UUFFakIsU0FBUyxLQUFDLE1BQU07d0NBRVYsSUFBSTtRQUVWLE9BQU8sS0FBQyxNQUFNO1lBRVgsU0FBUTs7Z0JBQytCLEtBQUssU0FBUzs7Z0JBQXBELEtBQUMsSUFBSSxLQUFLLFFBQVEsWUFBWTs7WUFDOUIsS0FBQztZQUNELEtBQUMsS0FBSyxTQUFTLFNBQVMsS0FBQzs7ZUFFN0I7OztxQkFFSjs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OztRQUVwQixLQUFDLFNBQVMsT0FBUyxLQUFDLGFBQWEsS0FBQyxNQUFNLFdBQVcsS0FBQyxNQUFNO1FBQzFELEtBQUMsU0FBUyxRQUFRLEtBQUMsTUFBTTs7OztXQWxFaEM7OztlQXNFTSJ9
