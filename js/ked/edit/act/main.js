var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post

import belt from "../tool/belt.js"

import child_process from "child_process"

export default function ()
{
    return {setMain:(function (m)
    {
        var mc

        mc = this.mainCursor()
        this.s = this.s.set('main',_k_.clamp(0,this.s.cursors.length - 1,m))
        return this.adjustViewForMainCursor({adjust:{policy:'move',mc:mc}})
    }).bind(this),mainCursor:(function ()
    {
        return this.s.cursors[this.s.main].asMutable()
    }).bind(this),setMainCursor:(function (x, y)
    {
        ;[x,y] = belt.pos(x,y)
        y = _k_.clamp(0,this.s.lines.length - 1,y)
        x = _k_.max(0,x)
        return this.setCursors([[x,y]])
    }).bind(this),moveMainCursorInDirection:(function (dir, opt = {})
    {
        var mc

        mc = belt.positionInDirection(this.mainCursor(),dir)
        if (opt.keep)
        {
            return this.addCursor(mc)
        }
        else
        {
            return this.moveMainCursor(mc)
        }
    }).bind(this),moveMainCursor:(function (x, y)
    {
        var cursors, main, mainCursor

        ;[x,y] = belt.pos(x,y)
        y = _k_.clamp(0,this.s.lines.length - 1,y)
        x = _k_.max(0,x)
        mainCursor = this.mainCursor()
        if (_k_.eql(mainCursor, [x,y]))
        {
            return
        }
        cursors = this.allCursors()
        cursors.splice(belt.indexOfPosInPositions(mainCursor,cursors),1)
        main = belt.indexOfPosInPositions([x,y],cursors)
        if (main < 0)
        {
            cursors.push([x,y])
            main = cursors.length - 1
        }
        return this.setCursors(cursors,{main:main})
    }).bind(this),singleCursorAtEndOfLine:(function ()
    {
        var mc, rng

        rng = belt.lineRangeAtPos(this.s.lines,this.mainCursor())
        mc = belt.endOfRange(rng)
        this.deselect()
        return this.setCursors([mc])
    }).bind(this),singleCursorAtIndentOrStartOfLine:(function ()
    {
        var ind, lines, mc, rng

        lines = this.s.lines
        mc = this.mainCursor()
        rng = belt.lineRangeAtPos(lines,mc)
        ind = belt.lineIndentAtPos(lines,mc)
        if (ind < mc[0])
        {
            mc[0] = ind
        }
        else
        {
            mc = belt.startOfRange(rng)
        }
        this.deselect()
        return this.setCursors([mc])
    }).bind(this),singleCursorPage:(function (dir)
    {
        var mc

        mc = this.mainCursor()
        switch (dir)
        {
            case 'up':
                mc[1] -= this.cells.rows
                break
            case 'down':
                mc[1] += this.cells.rows
                break
        }

        this.deselect()
        return this.setCursors([mc])
    }).bind(this),jumpToWordAtCursor:(function ()
    {
        var link, word

        if (link = this.linkAt(this.mainCursor()))
        {
            return this.followLink(link.target)
        }
        if (word = this.wordAtCursor())
        {
            return post.emit('jumpToWord',word)
        }
    }).bind(this),followLink:(function (target)
    {
        var all, col, file, line, row

        if (/^(https?|mailto):/.test(target))
        {
            child_process.spawn('xdg-open',[target],{detached:true,stdio:'ignore'}).unref()
            return
        }
        ;[all,file,line,col] = /^(.*?)(?::(\d+))?(?::(\d+))?$/.exec(target)
        if (_k_.empty(file))
        {
            return
        }
        row = (line ? parseInt(line) - 1 : 0)
        col = (col ? parseInt(col) - 1 : 'ind')
        return post.emit('file.open',slash.absolute(file,slash.dir(ked.currentFile)),row,col,'force')
    }).bind(this),wordAtCursor:(function ()
    {
        return belt.wordAtPos(this.s.lines,this.mainCursor())
    }).bind(this),chunkBeforeCursor:(function ()
    {
        return belt.chunkBeforePos(this.s.lines,this.mainCursor())
    }).bind(this),chunkAfterCursor:(function ()
    {
        return belt.chunkAfterPos(this.s.lines,this.mainCursor())
    }).bind(this),setMainCursorAndSelect:(function (x, y)
    {
        this.setSelections(belt.extendLineRangesFromPositionToPosition(this.s.lines,this.allSelections(),this.mainCursor(),[x,y]))
        return this.setCursors([[x,y]],{adjust:'jump'})
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvbWFpbi5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUNhLFVBQUE7SUFBTTtJQUFNOztPQUNOLFdBQVo7O09BQ0gsb0JBQUE7Ozs7WUFJQSxtQkFBUzs7OztRQUNMLEtBQUssS0FBQztRQUNOLEtBQUMsSUFBSSxLQUFDLEVBQUUsSUFBSSxpQkFBYSxFQUFFLEtBQUMsRUFBRSxRQUFRLFNBQU8sRUFBRTtlQUMvQyxLQUFDLHlCQUF3QixRQUFRLE9BQU8sT0FBTyxHQUFHO2tCQUV0RDs7ZUFBZSxLQUFDLEVBQUUsUUFBUSxLQUFDLEVBQUUsTUFBTTtrQkFFbkMseUJBQWUsR0FBRTs7VUFFWixFQUFFLEtBQUssS0FBSyxJQUFJLEVBQUU7UUFFbkIsY0FBVSxFQUFFLEtBQUMsRUFBRSxNQUFNLFNBQU8sRUFBRTtRQUM5QixZQUFRLEVBQUU7ZUFFVixLQUFDLGFBQWEsRUFBRTtrQkFFcEIscUNBQTJCLEtBQUk7Ozs7UUFFM0IsS0FBSyxLQUFLLG9CQUFvQixLQUFDLGFBQWE7WUFFekMsSUFBSTs7bUJBQ0gsS0FBQyxVQUFVOzs7O21CQUVYLEtBQUMsZUFBZTs7a0JBRXhCLDBCQUFnQixHQUFFOzs7O1VBRWIsRUFBRSxLQUFLLEtBQUssSUFBSSxFQUFFO1FBRW5CLGNBQVUsRUFBRSxLQUFDLEVBQUUsTUFBTSxTQUFPLEVBQUU7UUFDOUIsWUFBUSxFQUFFO1FBRVYsYUFBYSxLQUFDO29CQUVULGFBQWdCLEVBQUU7Ozs7UUFFdkIsVUFBVSxLQUFDO1FBRVgsUUFBUSxPQUFPLEtBQUssc0JBQXNCLFdBQVcsU0FBUztRQUU5RCxPQUFPLEtBQUssdUJBQXVCLEVBQUUsR0FBRztZQUNyQyxPQUFPOztZQUNOLFFBQVEsTUFBTSxFQUFFO1lBQ2hCLE9BQU8sUUFBUSxTQUFPOztlQUUxQixLQUFDLFdBQVcsU0FBUSxLQUFLO2tCQUU3Qjs7OztRQUVJLE1BQU0sS0FBSyxlQUFlLEtBQUMsRUFBRSxNQUFNLEtBQUM7UUFDcEMsS0FBTSxLQUFLLFdBQVc7UUFFdEIsS0FBQztlQUNELEtBQUMsWUFBWTtrQkFFakI7Ozs7UUFFSSxRQUFRLEtBQUMsRUFBRTtRQUNYLEtBQVEsS0FBQztRQUVULE1BQVEsS0FBSyxlQUFnQixNQUFNO1FBQ25DLE1BQVEsS0FBSyxnQkFBZ0IsTUFBTTtZQUVoQyxNQUFNLEdBQUc7O1lBQ1IsR0FBRyxLQUFLOzs7O1lBRVIsS0FBTSxLQUFLLGFBQWE7O1FBRTVCLEtBQUM7ZUFDRCxLQUFDLFlBQVk7a0JBRWpCLDRCQUFrQjs7OztRQUVkLEtBQUssS0FBQztnQkFFQzs7aUJBQ0g7Z0JBQVUsR0FBRyxNQUFNLEtBQUMsTUFBTTs7aUJBQzFCO2dCQUFVLEdBQUcsTUFBTSxLQUFDLE1BQU07Ozs7UUFFOUIsS0FBQztlQUNELEtBQUMsWUFBWTtrQkFFakI7Ozs7WUFFTyxPQUFPLEtBQUMsT0FBTyxLQUFDOzttQkFDYixLQUFDLFdBQVcsS0FBSzs7WUFDcEIsT0FBTyxLQUFDOzttQkFDUCxLQUFLLEtBQUssYUFBYTs7a0JBRS9CLHNCQUFZOzs7O1lBRUwsb0JBQW9CLEtBQUs7O1lBQ3hCLGNBQWMsTUFBTSxZQUFZLFNBQVEsU0FBUyxLQUFLLE1BQU0sV0FBVTs7O1VBR3pFLElBQUksS0FBSyxLQUFLLE9BQU8sZ0NBQWdDLEtBQUs7c0JBQ2hEOzs7O1FBRVgsT0FBTSxPQUFPLFNBQVMsUUFBTSxJQUFJO1FBQ2hDLE9BQU0sTUFBTyxTQUFTLE9BQUssSUFBSztlQUNoQyxLQUFLLEtBQUssWUFBWSxNQUFNLFNBQVMsS0FBSyxNQUFNLElBQUksSUFBSSxjQUFjLElBQUksSUFBSTtrQkFFbEY7O2VBQXNCLEtBQUssVUFBZSxLQUFDLEVBQUUsTUFBTSxLQUFDO2tCQUNwRDs7ZUFBc0IsS0FBSyxlQUFlLEtBQUMsRUFBRSxNQUFNLEtBQUM7a0JBQ3BEOztlQUFzQixLQUFLLGNBQWUsS0FBQyxFQUFFLE1BQU0sS0FBQztrQkFFcEQsa0NBQXdCLEdBQUU7O1FBRXRCLEtBQUMsY0FBYyxLQUFLLHVDQUF1QyxLQUFDLEVBQUUsTUFBTSxLQUFDLGdCQUFnQixLQUFDLGNBQWMsRUFBRTtlQUN0RyxLQUFDLGFBQWEsRUFBRSxLQUFJLE9BQU8ifQ==
