var _k_ = {max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

import kxk from "../../../kxk.js"
let post = kxk.post

export default function ()
{
    return {jumpEntry:(function (pos)
    {
        var entry, _14_30_, _18_40_

        pos = (pos != null ? pos : this.mainCursor())
        entry = {file:(((_14_30_=this.sheetPage) != null ? _14_30_ : this)).currentFile(),x:pos[0],y:pos[1]}
        if ((this.sheetPage != null))
        {
            entry.node = this.name
        }
        return entry
    }).bind(this),pushJump:(function (pos)
    {
        if (this.novim.jumps.keep)
        {
            return false
        }
        this.novim.jumps.record(this.jumpEntry(pos))
        return true
    }).bind(this),jumpOlder:(function (count = 1)
    {
        var entry, i, moved, n

        n = _k_.max(1,((count != null ? count : 1)))
        moved = false
        this.pruneJumps()
        for (i = 0; i < n; i++)
        {
            entry = this.novim.jumps.older(this.jumpEntry())
            if (!entry)
            {
                break
            }
            this.jumpToEntry(entry)
            moved = true
        }
        return moved
    }).bind(this),jumpNewer:(function (count = 1)
    {
        var entry, i, moved, n

        n = _k_.max(1,((count != null ? count : 1)))
        moved = false
        this.pruneJumps()
        for (i = 0; i < n; i++)
        {
            entry = this.novim.jumps.newer()
            if (!entry)
            {
                break
            }
            this.jumpToEntry(entry)
            moved = true
        }
        return moved
    }).bind(this),jumpToEntry:(function (entry)
    {
        var page, _62_26_

        page = ((_62_26_=this.sheetPage) != null ? _62_26_ : this)
        if (!_k_.empty(entry.file) && entry.file !== page.currentFile())
        {
            post.emit('file.open',entry.file,entry.x,entry.y)
        }
        else
        {
            this.jumpTo(entry.x,entry.y,entry.node)
        }
        return true
    }).bind(this),jumpChangeOlder:(function (count = 1)
    {
        var i, moved, n, pos

        n = _k_.max(1,((count != null ? count : 1)))
        moved = false
        this.pruneJumps()
        for (i = 0; i < n; i++)
        {
            pos = this.novim.changes.older()
            if (!pos)
            {
                break
            }
            this.jumpTo(pos[0],pos[1],pos[2])
            moved = true
        }
        return moved
    }).bind(this),jumpChangeNewer:(function (count = 1)
    {
        var i, moved, n, pos

        n = _k_.max(1,((count != null ? count : 1)))
        moved = false
        this.pruneJumps()
        for (i = 0; i < n; i++)
        {
            pos = this.novim.changes.newer()
            if (!pos)
            {
                break
            }
            this.jumpTo(pos[0],pos[1],pos[2])
            moved = true
        }
        return moved
    }).bind(this),jumpTo:(function (x, y, node)
    {
        var page, _105_26_, _107_23_

        page = ((_105_26_=this.sheetPage) != null ? _105_26_ : this)
        if ((page.rectree != null))
        {
            return page.sheetJump(x,y,node)
        }
        else
        {
            return this.setMainCursor(x,y)
        }
    }).bind(this),pruneJumps:(function ()
    {
        var page, _114_26_, _116_46_

        page = ((_114_26_=this.sheetPage) != null ? _114_26_ : this)
        if ((page.rectree != null))
        {
            return page.pruneSheetJumps()
        }
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoianVtcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvanVtcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7OztZQVFmLHFCQUFXOzs7O1FBRVAsT0FBQSxjQUFBLE1BQU8sS0FBQztRQUVSLFNBQ0ksZ0JBQU8sS0FBQywrQkFBWSxPQUFHLGNBQ3ZCLEVBQU0sSUFBSSxHQUNWLEVBQU0sSUFBSTthQUVRLEtBQUM7O1lBQXZCLE1BQU0sT0FBTyxLQUFDOztlQUVkO2tCQUVKLG9CQUFVOztZQUVLLEtBQUMsTUFBTSxNQUFNOzttQkFBdEI7O1FBRUYsS0FBQyxNQUFNLE1BQU0sT0FBTyxLQUFDLFVBQVU7ZUFFL0I7a0JBRUoscUJBQVcsUUFBTTs7OztRQUViLFlBQVEsSUFBRyxnQkFBQSxRQUFRO1FBQ25CLFFBQVE7UUFFUixLQUFDO2FBRUcsSUFBSyxPQUFJOztZQUNULFFBQVEsS0FBQyxNQUFNLE1BQU0sTUFBTSxLQUFDO2lCQUNmOztnQkFBYjs7WUFDQSxLQUFDLFlBQVk7WUFDYixRQUFROztlQUVaO2tCQUVKLHFCQUFZLFFBQU07Ozs7UUFFZCxZQUFRLElBQUcsZ0JBQUEsUUFBUTtRQUNuQixRQUFRO1FBRVIsS0FBQzthQUVHLElBQUssT0FBSTs7WUFDVCxRQUFRLEtBQUMsTUFBTSxNQUFNO2lCQUNSOztnQkFBYjs7WUFDQSxLQUFDLFlBQVk7WUFDYixRQUFROztlQUVaO2tCQUVKLHVCQUFhOzs7O1FBRVQsaUJBQU8sS0FBQywrQkFBWTt1QkFFWCxNQUFNLFNBQVMsTUFBTSxTQUFRLEtBQUs7O1lBQ3ZDLEtBQUssS0FBSyxZQUFZLE1BQU0sS0FBSyxNQUFNLEVBQUUsTUFBTTs7OztZQUUvQyxLQUFDLE9BQU8sTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNOztlQUVsQztrQkFFSiwyQkFBa0IsUUFBTTs7OztRQUVwQixZQUFRLElBQUcsZ0JBQUEsUUFBUTtRQUNuQixRQUFRO1FBRVIsS0FBQzthQUVHLElBQUssT0FBSTs7WUFDVCxNQUFNLEtBQUMsTUFBTSxRQUFRO2lCQUNSOztnQkFBYjs7WUFDQSxLQUFDLE9BQU8sSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJO1lBQzFCLFFBQVE7O2VBRVo7a0JBRUosMkJBQWtCLFFBQU07Ozs7UUFFcEIsWUFBUSxJQUFHLGdCQUFBLFFBQVE7UUFDbkIsUUFBUTtRQUVSLEtBQUM7YUFFRyxJQUFLLE9BQUk7O1lBQ1QsTUFBTSxLQUFDLE1BQU0sUUFBUTtpQkFDUjs7Z0JBQWI7O1lBQ0EsS0FBQyxPQUFPLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSTtZQUMxQixRQUFROztlQUVaO2tCQUlKLGtCQUFTLEdBQUUsR0FBRTs7OztRQUVULGtCQUFPLEtBQUMsZ0NBQVk7YUFFakIsS0FBSzs7bUJBQ0osS0FBSyxVQUFVLEVBQUUsRUFBRTs7OzttQkFFbkIsS0FBQyxjQUFjLEVBQUU7O2tCQUV6Qjs7OztRQUVJLGtCQUFPLEtBQUMsZ0NBQVk7YUFFTSxLQUFLOzttQkFBL0IsS0FBSyJ9
//# sourceURL=../../../../kode/ked/edit/act/jump.kode
