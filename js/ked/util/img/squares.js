var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var squares

import png from "./png.js"


squares = (function ()
{
    function squares ()
    {}

    squares["pixlArr"] = new Uint32Array(new ArrayBuffer(4))
    squares["tileArr"] = null
    squares["csz"] = []
    squares["cache"] = {}
    squares["tilesInRect"] = function (px, py, pw, ph)
    {
        var boty, cx, cy, ox, oy, rgtx, sh, sw, tiles, tx, ty

        tiles = []
        rgtx = px + pw
        boty = py + ph
        cy = py
        while (cy < boty)
        {
            cx = px
            ty = Math.floor(cy / this.csz[1])
            oy = cy - ty * this.csz[1]
            sh = _k_.clamp(0,this.csz[1],this.csz[1] - oy)
            sh = _k_.min(sh,boty - cy)
            while (cx < rgtx)
            {
                tx = Math.floor(cx / this.csz[0])
                ox = cx - tx * this.csz[0]
                sw = _k_.clamp(0,this.csz[0],this.csz[0] - ox)
                sw = _k_.min(sw,rgtx - cx)
                tiles.push([tx,ty,ox,oy,sw,sh])
                cx += sw
            }
            cy += sh
        }
        return tiles
    }

    squares["tileImg"] = function (tw, th, fg)
    {
        var c, img, r, _41_64_

        this.pixlArr.set([fg[0] | fg[1] << 8 | fg[2] << 16 | (((_41_64_=fg[3]) != null ? _41_64_ : 255)) << 24])
        img = {w:tw,h:th}
        for (c = 0; c < tw; c++)
        {
            this.tileArr.set(this.pixlArr,c)
        }
        for (r = 1; r < th; r++)
        {
            this.tileArr.copyWithin(r * tw,(r - 1) * tw,r * tw)
        }
        img.png = Buffer.from(png.encode([this.tileArr.buffer],img.w,img.h,2))
        return img
    }

    squares["place"] = function (sx, sy, sw, sh, fg, z, name = 'square')
    {
        var img, key, t

        if (_k_.empty(this.csz))
        {
            return
        }
        key = name + fg
        img = this.cache[key]
        if (_k_.empty(img))
        {
            img = this.tileImg(this.csz[0],this.csz[1],fg)
            img.name = name
            this.cache[key] = img
        }
        var list = _k_.list(this.tilesInRect(sx,sy,sw,sh))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            ked.t.placeImg(img,t[0],t[1],t[2],t[3],t[4],t[5],z)
        }
    }

    squares["onResize"] = function (cols, rows, pixels, cellsz)
    {
        this.csz = cellsz
        this.cache = {}
        return this.tileArr = new Uint32Array(new ArrayBuffer(this.csz[0] * this.csz[1] * 4))
    }

    return squares
})()

export default squares;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3F1YXJlcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcvc3F1YXJlcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sVUFBQTs7O0FBQ0wsV0FBRDs7Ozs7SUFDSSxTQUFDLGdCQUFhLGdCQUFnQixZQUFZO0lBQzFDLFNBQUMsWUFBUztJQUNWLFNBQUM7SUFDRCxTQUFDO0lBRUQsU0FBQywwQkFBYSxJQUFHLElBQUcsSUFBRzs7OztRQUVuQjtRQUVBLE9BQU8sS0FBRztRQUNWLE9BQU8sS0FBRztRQUVWLEtBQUs7ZUFFQyxLQUFLOztZQUNQLEtBQUs7WUFFTCxnQkFBVyxLQUFLLEtBQUMsSUFBSTtZQUNyQixLQUFLLEtBQUssS0FBSyxLQUFDLElBQUk7WUFDcEIsZUFBVyxFQUFFLEtBQUMsSUFBSSxHQUFHLEtBQUMsSUFBSSxLQUFHO1lBQzdCLGFBQVMsR0FBRyxPQUFLO21CQUVYLEtBQUs7O2dCQUNQLGdCQUFXLEtBQUssS0FBQyxJQUFJO2dCQUNyQixLQUFLLEtBQUssS0FBSyxLQUFDLElBQUk7Z0JBQ3BCLGVBQVcsRUFBRSxLQUFDLElBQUksR0FBRyxLQUFDLElBQUksS0FBRztnQkFDN0IsYUFBUyxHQUFHLE9BQUs7Z0JBRWpCLE1BQU0sTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUc7Z0JBRTNCLE1BQU07O1lBQ1YsTUFBTTs7ZUFFVjs7O0lBRUosU0FBQyxzQkFBUyxJQUFHLElBQUc7Ozs7UUFFWixLQUFDLFFBQVEsS0FBSyxHQUFHLEtBQUssR0FBRyxNQUFNLElBQUksR0FBRyxNQUFNLGdCQUFNLEdBQUcsd0JBQUssU0FBUTtRQUVsRSxPQUFNLEVBQUUsR0FBRyxFQUFFO2FBRVQsSUFBSyxPQUFJOztZQUNULEtBQUMsUUFBUSxJQUFJLEtBQUMsUUFBUTs7YUFDdEIsSUFBSyxPQUFJOztZQUNULEtBQUMsUUFBUSxXQUFXLElBQUUsSUFBSSxJQUFFLEtBQUcsR0FBRyxJQUFFOztRQUV4QyxJQUFJLE1BQU0sT0FBTyxLQUFLLElBQUksUUFBUSxLQUFDLFFBQVEsUUFBUSxJQUFJLEVBQUUsSUFBSSxFQUFFO2VBQy9EOzs7SUFFSixTQUFDLG9CQUFPLElBQUcsSUFBRyxJQUFHLElBQUcsSUFBRyxHQUFFLE9BQUs7Ozs7c0JBRWYsS0FBQzs7OztRQUVaLE1BQU0sT0FBTztRQUNiLE1BQU0sS0FBQyxNQUFNO3NCQUNKOztZQUVMLE1BQU0sS0FBQyxRQUFRLEtBQUMsSUFBSSxHQUFHLEtBQUMsSUFBSSxHQUFHO1lBQy9CLElBQUksT0FBTztZQUNYLEtBQUMsTUFBTSxPQUFPOzs0QkFFVCxLQUFDLFlBQVksR0FBRyxHQUFHLEdBQUc7OztZQUEzQjtZQUNBLElBQUksRUFBRSxTQUFTLElBQUksRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUc7Ozs7SUFFekQsU0FBQyx1QkFBVSxNQUFLLE1BQUssUUFBTzs7UUFFeEIsS0FBQyxNQUFVO1FBQ1gsS0FBQztlQUNELEtBQUMsY0FBYyxnQkFBZ0IsWUFBWSxLQUFDLElBQUksS0FBRyxLQUFDLElBQUksS0FBRzs7O1dBckVsRTs7O2VBdUVNIn0=
//# sourceURL=../../../../kode/ked/util/img/squares.kode
