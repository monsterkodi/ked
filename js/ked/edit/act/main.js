var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs

import belt from "../tool/belt.js"

export default function ()
{
    return {setMain:(function (m)
    {
        var mc

        mc = this.mainCursor()
        this.s = this.s.set('main',_k_.clamp(0,this.s.cursors.length - 1,m))
        return this.adjustViewForMainCursor({adjust:'topBotDeltaGrow',mc:mc})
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
        var word

        if (slash.file(ked.currentFile) === 'index.noon')
        {
            return this.jumpToIndexLine()
        }
        if (word = this.wordAtCursor())
        {
            return post.emit('jumpToWord',word)
        }
    }).bind(this),jumpToIndexLine:async function ()
    {
        var col, dir, file, files, hit, items, key, line, m, name, text, x, y, _124_62_

        ;[x,y] = this.mainCursor()
        text = kseg.str(this.s.lines[y])
        col = kseg.str(this.s.lines[y].slice(0,x)).length
        line = 0
        if (text[0] === ' ')
        {
            hit = null
            var list = _k_.list(Array.from(text.matchAll(/(?<=^|\s)\d+(?=\s)/g)))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                m = list[_a_]
                if (m.index > col && hit)
                {
                    break
                }
                hit = m
            }
            if (!hit)
            {
                return
            }
            line = parseInt(hit[0]) - 1
        }
        key = y
        while (key > 0 && this.s.lines[key].length && kseg.str(this.s.lines[key])[0] === ' ')
        {
            key--
        }
        name = kseg.str(this.s.lines[key]).replace(/[^\x21-\x7e]/g,'')
        if (_k_.empty(name))
        {
            return
        }
        dir = slash.dir(ked.currentFile)
        items = await nfs.list(dir,{recursive:false})
        files = items.filter(function (i)
        {
            return i.type === 'file' && slash.name(i.path) === name && slash.ext(i.path) !== 'noon'
        })
        if (_k_.empty(files))
        {
            return
        }
        file = ((_124_62_=files.find(function (i)
        {
            return slash.ext(i.path) === 'kode'
        })) != null ? _124_62_ : files[0])
        return post.emit('file.open',file.path,line,'ind','topBotDelta')
    },wordAtCursor:(function ()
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
        return this.setCursors([[x,y]],{adjust:'topBotDelta'})
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvbWFpbi5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUNhLFVBQUE7SUFBTTtJQUFLO0lBQU07SUFBSzs7T0FDaEIsV0FBWjs7OztZQUlILG1CQUFTOzs7O1FBQ0wsS0FBSyxLQUFDO1FBQ04sS0FBQyxJQUFJLEtBQUMsRUFBRSxJQUFJLGlCQUFhLEVBQUUsS0FBQyxFQUFFLFFBQVEsU0FBTyxFQUFFO2VBQy9DLEtBQUMseUJBQXdCLE9BQU8sa0JBQWtCLEdBQUc7a0JBRXpEOztlQUFlLEtBQUMsRUFBRSxRQUFRLEtBQUMsRUFBRSxNQUFNO2tCQUVuQyx5QkFBZSxHQUFFOztVQUVaLEVBQUUsS0FBSyxLQUFLLElBQUksRUFBRTtRQUVuQixjQUFVLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTyxFQUFFO1FBQzlCLFlBQVEsRUFBRTtlQUVWLEtBQUMsYUFBYSxFQUFFO2tCQUVwQixxQ0FBMkIsS0FBSTs7OztRQUUzQixLQUFLLEtBQUssb0JBQW9CLEtBQUMsYUFBYTtZQUV6QyxJQUFJOzttQkFDSCxLQUFDLFVBQVU7Ozs7bUJBRVgsS0FBQyxlQUFlOztrQkFFeEIsMEJBQWdCLEdBQUU7Ozs7VUFFYixFQUFFLEtBQUssS0FBSyxJQUFJLEVBQUU7UUFFbkIsY0FBVSxFQUFFLEtBQUMsRUFBRSxNQUFNLFNBQU8sRUFBRTtRQUM5QixZQUFRLEVBQUU7UUFFVixhQUFhLEtBQUM7b0JBRVQsYUFBZ0IsRUFBRTs7OztRQUV2QixVQUFVLEtBQUM7UUFFWCxRQUFRLE9BQU8sS0FBSyxzQkFBc0IsV0FBVyxTQUFTO1FBRTlELE9BQU8sS0FBSyx1QkFBdUIsRUFBRSxHQUFHO1lBQ3JDLE9BQU87O1lBQ04sUUFBUSxNQUFNLEVBQUU7WUFDaEIsT0FBTyxRQUFRLFNBQU87O2VBRTFCLEtBQUMsV0FBVyxTQUFRLEtBQUs7a0JBRTdCOzs7O1FBRUksTUFBTSxLQUFLLGVBQWUsS0FBQyxFQUFFLE1BQU0sS0FBQztRQUNwQyxLQUFNLEtBQUssV0FBVztRQUV0QixLQUFDO2VBQ0QsS0FBQyxZQUFZO2tCQUVqQjs7OztRQUVJLFFBQVEsS0FBQyxFQUFFO1FBQ1gsS0FBUSxLQUFDO1FBRVQsTUFBUSxLQUFLLGVBQWdCLE1BQU07UUFDbkMsTUFBUSxLQUFLLGdCQUFnQixNQUFNO1lBRWhDLE1BQU0sR0FBRzs7WUFDUixHQUFHLEtBQUs7Ozs7WUFFUixLQUFNLEtBQUssYUFBYTs7UUFFNUIsS0FBQztlQUNELEtBQUMsWUFBWTtrQkFFakIsNEJBQWtCOzs7O1FBRWQsS0FBSyxLQUFDO2dCQUVDOztpQkFDSDtnQkFBVSxHQUFHLE1BQU0sS0FBQyxNQUFNOztpQkFDMUI7Z0JBQVUsR0FBRyxNQUFNLEtBQUMsTUFBTTs7OztRQUU5QixLQUFDO2VBQ0QsS0FBQyxZQUFZO2tCQUVqQjs7OztZQUVPLE1BQU0sS0FBSyxJQUFJLGlCQUFnQjs7bUJBQzVCLEtBQUM7O1lBQ0osT0FBTyxLQUFDOzttQkFDUCxLQUFLLEtBQUssYUFBYTs7a0JBRS9COzs7O1VBRUssRUFBRSxLQUFLLEtBQUM7UUFFVCxPQUFPLEtBQUssSUFBSSxLQUFDLEVBQUUsTUFBTTtRQUN6QixNQUFPLEtBQUssSUFBSSxLQUFDLEVBQUUsTUFBTSxHQUFHLE1BQU0sRUFBRSxJQUFJO1FBRXhDLE9BQU87WUFDSixLQUFLLE9BQU07O1lBQ1YsTUFBTTtnQ0FDRyxNQUFNLEtBQUssS0FBSyxTQUFTOzs7Z0JBQTlCO29CQUNTLEVBQUUsUUFBUSxPQUFROztvQkFBM0I7O2dCQUNBLE1BQU07O2lCQUNEOzs7O1lBQ1QsT0FBTyxTQUFTLElBQUksTUFBTTs7UUFFOUIsTUFBTTtlQUNBLE1BQU0sS0FBTSxLQUFDLEVBQUUsTUFBTSxLQUFLLFVBQVcsS0FBSyxJQUFJLEtBQUMsRUFBRSxNQUFNLE1BQU0sT0FBTTs7WUFDckU7O1FBRUosT0FBTyxLQUFLLElBQUksS0FBQyxFQUFFLE1BQU0sTUFBTSxRQUFRLGdCQUFnQjtzQkFDNUM7Ozs7UUFFWCxNQUFRLE1BQU0sSUFBSSxJQUFJO1FBQ3RCLGNBQVMsSUFBSSxLQUFLLEtBQUksVUFBVTtRQUNoQyxRQUFRLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsU0FBUSxVQUFXLE1BQU0sS0FBSyxFQUFFLFVBQVMsUUFBUyxNQUFNLElBQUksRUFBRSxVQUFTOztzQkFDMUY7Ozs7UUFFWCxrQkFBTyxNQUFNLGVBQU07O21CQUFNLE1BQU0sSUFBSSxFQUFFLFVBQVM7aUNBQVUsTUFBTTtlQUM5RCxLQUFLLEtBQUssWUFBWSxLQUFLLEtBQUssS0FBSyxNQUFNO01BRS9DOztlQUFzQixLQUFLLFVBQWUsS0FBQyxFQUFFLE1BQU0sS0FBQztrQkFDcEQ7O2VBQXNCLEtBQUssZUFBZSxLQUFDLEVBQUUsTUFBTSxLQUFDO2tCQUNwRDs7ZUFBc0IsS0FBSyxjQUFlLEtBQUMsRUFBRSxNQUFNLEtBQUM7a0JBRXBELGtDQUF3QixHQUFFOztRQUV0QixLQUFDLGNBQWMsS0FBSyx1Q0FBdUMsS0FBQyxFQUFFLE1BQU0sS0FBQyxnQkFBZ0IsS0FBQyxjQUFjLEVBQUU7ZUFDdEcsS0FBQyxhQUFhLEVBQUUsS0FBSSxPQUFPIn0=
//# sourceURL=../../../../kode/ked/edit/act/main.kode
