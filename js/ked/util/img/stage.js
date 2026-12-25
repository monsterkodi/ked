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

    stage.prototype["show"] = function (img, x, y, z, zoom = 1)
    {
        var ch, cw, h, id, left, pid, sx, sy, top, w

        w = _k_.max(1,Math.round(img.w * zoom))
        h = _k_.max(1,Math.round(img.h * zoom))
        ;[cw,ch] = this.term.cellsz
        left = _k_.max(0,Math.round(x * cw))
        top = _k_.max(0,Math.round(y * ch))
        sx = Math.floor(left / cw)
        sy = Math.floor(top / ch)
        ;[id,pid] = this.term.placeImg(img,sx,sy,left - sx * cw,top - sy * ch,w,h,z)
        this.term.showImg(id,pid)
        return this.shown.push([id,pid,sx,sy,Math.floor((left + w - 1) / cw),Math.floor((top + h - 1) / ch)])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhZ2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3V0aWwvaW1nL3N0YWdlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07OztBQUVsQixTQUFEOzthQUVJLE9BQUk7O1FBQUQ7OztRQUVDLEtBQUM7UUFDRCxLQUFLLEdBQUcsZ0JBQWdCLEtBQUM7OztxQkFFN0I7O2VBQVUsS0FBSyxlQUFlLGdCQUFnQixLQUFDOzs7cUJBRS9DOztlQUFZLEtBQUMsS0FBSyx5QkFBcUIsS0FBQyxLQUFLOzs7cUJBRTdDOztlQUFVLEtBQUM7OztxQkFFWCxtQkFBTSxLQUFJLEdBQUUsR0FBRSxHQUFFLE9BQUs7Ozs7UUFFakIsWUFBUSxFQUFFLEtBQUssTUFBTSxJQUFJLElBQUU7UUFDM0IsWUFBUSxFQUFFLEtBQUssTUFBTSxJQUFJLElBQUU7VUFFMUIsR0FBRyxNQUFNLEtBQUMsS0FBSztRQUNoQixlQUFjLEVBQUUsS0FBSyxNQUFNLElBQUU7UUFDN0IsY0FBYyxFQUFFLEtBQUssTUFBTSxJQUFFO1FBQzdCLEtBQVUsS0FBSyxNQUFNLE9BQUs7UUFDMUIsS0FBVSxLQUFLLE1BQU0sTUFBSTtVQUV4QixHQUFHLE9BQU8sS0FBQyxLQUFLLFNBQVMsSUFBSSxHQUFHLEdBQUcsT0FBSyxLQUFHLEdBQUcsTUFBSSxLQUFHLEdBQUcsRUFBRSxFQUFFO1FBQzdELEtBQUMsS0FBSyxRQUFRLEdBQUc7ZUFDakIsS0FBQyxNQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsR0FBRyxLQUFLLE9BQU8sT0FBSyxJQUFFLEtBQUcsSUFBSSxLQUFLLE9BQU8sTUFBSSxJQUFFLEtBQUc7OztxQkFFN0UsdUJBQVU7Ozs7VUFFTCxHQUFHLEdBQUcsR0FBRyxNQUFNOzRCQUNRLEtBQUM7OztZQUFwQjtZQUFHO1lBQUk7WUFBRTtZQUFFO1lBQUU7Z0JBQ1UsS0FBSyxNQUFPLEtBQUssTUFBTyxLQUFLLE1BQU8sS0FBSzs7Z0JBQWpFLEtBQUMsS0FBSyxRQUFRLEdBQUc7Ozs7O1dBaEM1Qjs7O2VBa0NNIn0=
