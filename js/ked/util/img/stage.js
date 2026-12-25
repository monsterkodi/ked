var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var stage

import kxk from "../../../kxk.js"
let post = kxk.post


stage = (function ()
{
    function stage (term)
    {
        this.term = term
    
        this["onErased"] = this["onErased"].bind(this)
        this.shown = []
        post.on('screen.erased',this.onErased)
    }

    stage.prototype["close"] = function ()
    {
        return post.removeListener('screen.erased',this.onErased)
    }

    stage.prototype["isReady"] = function ()
    {
        return this.term.textSizing && !_k_.empty(this.term.cellsz)
    }

    stage.prototype["clear"] = function ()
    {
        return this.shown = []
    }

    stage.prototype["show"] = function (img, x, y, z)
    {
        var ch, cw, id, left, pid, sx, sy, top

        ;[cw,ch] = this.term.cellsz
        left = _k_.max(0,Math.round(x * cw))
        top = _k_.max(0,Math.round(y * ch))
        sx = Math.floor(left / cw)
        sy = Math.floor(top / ch)
        ;[id,pid] = this.term.placeImg(img,sx,sy,left - sx * cw,top - sy * ch,img.w,img.h,z)
        this.term.showImg(id,pid)
        return this.shown.push([id,pid,sx,sy,Math.floor((left + img.w - 1) / cw),Math.floor((top + img.h - 1) / ch)])
    }

    stage.prototype["onErased"] = function (rect)
    {
        var b, id, l, pid, r, t, x1, x2, y1, y2

        ;[x1,y1,x2,y2] = rect
        var list = _k_.list(this.shown)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            id = list[_a_][0]
            pid = list[_a_][1]
            l = list[_a_][2]
            t = list[_a_][3]
            r = list[_a_][4]
            b = list[_a_][5]
            if (l <= x2 && r >= x1 && t <= y2 && b >= y1)
            {
                this.term.hideImg(id,pid)
            }
        }
    }

    return stage
})()

export default stage;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhZ2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3V0aWwvaW1nL3N0YWdlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07OztBQUVsQixTQUFEOzthQUVJLE9BQUk7O1FBQUQ7OztRQUVDLEtBQUM7UUFDRCxLQUFLLEdBQUcsZ0JBQWdCLEtBQUM7OztxQkFFN0I7O2VBQVUsS0FBSyxlQUFlLGdCQUFnQixLQUFDOzs7cUJBRS9DOztlQUFZLEtBQUMsS0FBSyx5QkFBcUIsS0FBQyxLQUFLOzs7cUJBRTdDOztlQUFVLEtBQUM7OztxQkFFWCxtQkFBTSxLQUFJLEdBQUUsR0FBRTs7OztVQUVULEdBQUcsTUFBTSxLQUFDLEtBQUs7UUFDaEIsZUFBYyxFQUFFLEtBQUssTUFBTSxJQUFFO1FBQzdCLGNBQWMsRUFBRSxLQUFLLE1BQU0sSUFBRTtRQUM3QixLQUFVLEtBQUssTUFBTSxPQUFLO1FBQzFCLEtBQVUsS0FBSyxNQUFNLE1BQUk7VUFFeEIsR0FBRyxPQUFPLEtBQUMsS0FBSyxTQUFTLElBQUksR0FBRyxHQUFHLE9BQUssS0FBRyxHQUFHLE1BQUksS0FBRyxHQUFHLElBQUksRUFBRSxJQUFJLEVBQUU7UUFDckUsS0FBQyxLQUFLLFFBQVEsR0FBRztlQUNqQixLQUFDLE1BQU0sTUFBTSxHQUFHLElBQUksR0FBRyxHQUFHLEtBQUssT0FBTyxPQUFLLElBQUksSUFBRSxLQUFHLElBQUksS0FBSyxPQUFPLE1BQUksSUFBSSxJQUFFLEtBQUc7OztxQkFFckYsdUJBQVU7Ozs7VUFFTCxHQUFHLEdBQUcsR0FBRyxNQUFNOzRCQUNRLEtBQUM7OztZQUFwQjtZQUFHO1lBQUk7WUFBRTtZQUFFO1lBQUU7Z0JBQ1UsS0FBSyxNQUFPLEtBQUssTUFBTyxLQUFLLE1BQU8sS0FBSzs7Z0JBQWpFLEtBQUMsS0FBSyxRQUFRLEdBQUc7Ozs7O1dBN0I1Qjs7O2VBK0JNIn0=
