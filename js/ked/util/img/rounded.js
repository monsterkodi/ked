var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var rounded

import png from "./png.js"


rounded = (function ()
{
    function rounded ()
    {}

    rounded["cache"] = {}
    rounded["shadow"] = [0,0,0,100]
    rounded["FLAT"] = '~flat'
    rounded["img"] = function (w, h)
    {
        var buff, view

        buff = new ArrayBuffer(w * h * 4)
        view = new DataView(buff)
        return {w:w,h:h,buff:buff,view:view}
    }

    rounded["encode"] = function (img, maxColors = 4)
    {
        img.png = Buffer.from(png.encode([img.buff],img.w,img.h,maxColors))
        return img
    }

    rounded["set"] = function (img, x, y, rgba)
    {
        var i

        if (x < 0 || y < 0)
        {
            return
        }
        if (x >= img.w)
        {
            return
        }
        if (y >= img.h)
        {
            return
        }
        for (i = 0; i < rgba.length; i++)
        {
            img.view.setUint8(((x + y * img.w) * 4) + i,rgba[i])
        }
        if (rgba.length === 3)
        {
            return img.view.setUint8(((x + y * img.w) * 4) + 3,255)
        }
    }

    rounded["circle"] = function (img, cx, cy, r, fg)
    {
        var rsq, x, y

        rsq = r * r
        for (x = cx - r; x <= cx + r; x++)
        {
            for (y = cy - r; y <= cy + r; y++)
            {
                if ((cx - x) ** 2 + (cy - y) ** 2 <= rsq)
                {
                    this.set(img,x,y,fg)
                }
            }
        }
    }

    rounded["fill"] = function (img, x, y, w, h, fg)
    {
        var c, r

        for (r = x; r <= x + w; r++)
        {
            for (c = y; c <= y + h; c++)
            {
                this.set(img,r,c,fg)
            }
        }
    }

    rounded["rect"] = function (w, h, r, fg)
    {
        var img, rh, rw, rx, ry

        img = this.img(w,h)
        rx = r
        ry = r
        rw = w - 2 * r
        rh = h - 2 * r
        this.fill(img,rx,ry,rw,rh,fg)
        return this.encode(img)
    }

    rounded["topLeft"] = function (w, h, fg)
    {
        var img, r

        img = this.img(w,h)
        r = _k_.min(w,h)
        this.circle(img,r,r,r,fg)
        this.fill(img,0,r,w,h,fg)
        return this.encode(img)
    }

    rounded["borderTopLeft"] = function (w, h, fg)
    {
        var h2, img, r

        img = this.img(w,h)
        r = parseInt(w / 2)
        h2 = parseInt(h / 2)
        this.circle(img,w,h2 + r,r,fg)
        this.fill(img,r,h2 + r,r,h - h2 - r,fg)
        return this.encode(img)
    }

    rounded["borderTopRight"] = function (w, h, fg)
    {
        var h2, img, r

        img = this.img(w,h)
        r = parseInt(w / 2) - 1
        h2 = parseInt(h / 2)
        this.circle(img,0,h2 + r,r,fg)
        this.fill(img,0,h2 + r,r,h - h2 - r,fg)
        return this.encode(img)
    }

    rounded["borderBottomLeft"] = function (w, h, fg)
    {
        var h2, img, r

        img = this.img(w,h)
        r = parseInt(w / 2)
        h2 = parseInt(h / 2)
        this.circle(img,w,h2 - r,r,fg)
        this.fill(img,r,0,r,h2 - r,fg)
        return this.encode(img)
    }

    rounded["borderBottomRight"] = function (w, h, fg, flat)
    {
        var h2, img, r

        img = this.img(w,h)
        r = parseInt(w / 2) - 1
        h2 = parseInt(h / 2)
        if (!flat)
        {
            this.circle(img,0,h2,w,this.shadow)
            this.fill(img,0,0,w,h2,this.shadow)
        }
        this.circle(img,0,h2 - r,r,fg)
        this.fill(img,0,0,r,h2 - r,fg)
        return this.encode(img)
    }

    rounded["borderBottomRightNoShadow"] = function (w, h, fg, bg)
    {
        var h2, img, r

        img = this.img(w,h)
        r = parseInt(w / 2) - 1
        h2 = parseInt(h / 2)
        this.circle(img,0,h2 + r,r,bg)
        this.fill(img,0,h2 + r,r,h - r,bg)
        return this.encode(img)
    }

    rounded["borderBottom"] = function (w, h, fg, flat)
    {
        var h2, img

        img = this.img(w,h)
        h2 = parseInt(h / 2)
        this.fill(img,0,0,w,h2,fg)
        if (!flat)
        {
            this.fill(img,0,h2 + 1,w,h2,this.shadow)
        }
        return this.encode(img)
    }

    rounded["borderLeftBottom"] = function (w, h, fg, flat)
    {
        var h2, img

        img = this.img(w,h)
        h2 = parseInt(h / 2)
        if (!flat)
        {
            this.circle(img,w,h2 + 1,w,this.shadow)
        }
        this.fill(img,0,0,w,h2,fg)
        return this.encode(img)
    }

    rounded["borderTop"] = function (w, h, fg)
    {
        var h2, img

        img = this.img(w,h)
        h2 = parseInt(h / 2)
        this.fill(img,0,h2,w,h2,fg)
        return this.encode(img)
    }

    rounded["borderLeft"] = function (w, h, fg)
    {
        var img, w2

        img = this.img(w,h)
        w2 = parseInt(w / 2)
        this.fill(img,w2,0,w2,h,fg)
        return this.encode(img)
    }

    rounded["borderRight"] = function (w, h, fg, flat)
    {
        var img, w2

        img = this.img(w,h)
        w2 = parseInt(w / 2) - 1
        this.fill(img,0,0,w2,h,fg)
        if (!flat)
        {
            this.fill(img,w2 + 1,0,w2,h,this.shadow)
        }
        return this.encode(img)
    }

    rounded["borderRightTop"] = function (w, h, fg, flat)
    {
        var h2, img, w2

        img = this.img(w,h)
        w2 = parseInt(w / 2) - 1
        h2 = parseInt(h / 2)
        if (!flat)
        {
            this.circle(img,0,h2,w,this.shadow)
            this.fill(img,0,h2,w,h2,this.shadow)
        }
        this.fill(img,0,0,w2,h,fg)
        return this.encode(img)
    }

    rounded["vertical"] = function (w, h, left, right)
    {
        var img, w2

        img = this.img(w,h)
        w2 = parseInt(w / 2)
        this.fill(img,0,0,w2,h,left)
        this.fill(img,w2 + 1,0,w2,h,right)
        return this.encode(img)
    }

    rounded["horizontal"] = function (w, h, top, bottom)
    {
        var h2, img

        img = this.img(w,h)
        h2 = parseInt(h / 2)
        this.fill(img,0,0,h2,h2,top)
        this.fill(img,0,h2,h2,h2,bottom)
        return this.encode(img)
    }

    rounded["cellRect"] = function (side, w, h, fg)
    {
        var img

        img = this.img(w,h)
        switch (side)
        {
            case 'top':
                this.fill(img,0,0,w,0,fg)
                break
            case 'bottom':
                this.fill(img,0,h - 1,w,0,fg)
                break
            case 'left':
                this.fill(img,0,0,0,h,fg)
                break
            case 'right':
                this.fill(img,w - 1,0,0,h,fg)
                break
        }

        img = this.encode(img)
        img.name = 'cellrect'
        return img
    }

    rounded["cursor"] = function (w, h, fg)
    {
        var img, r

        img = this.img(w,h)
        r = parseInt(w / 2)
        this.circle(img,r,r,r,fg)
        this.circle(img,r,h - r - 1,r,fg)
        this.fill(img,0,r,w,h - w,fg)
        return this.encode(img)
    }

    rounded["multi"] = function (w, h, fg)
    {
        var img

        img = this.img(w,h)
        this.fill(img,0,0,w,h,fg)
        return this.encode(img)
    }

    rounded["place"] = function (x, y, name, fg, xe, ye, z, bg, scale = 1)
    {
        var csz, flat, idpl, img, key, xr, yr

        csz = ked.t.cellsz
        if (_k_.empty(csz))
        {
            return
        }
        flat = name.endsWith(this.FLAT)
        if (flat)
        {
            name = name.slice(0,name.length - this.FLAT.length)
        }
        key = name + fg + bg + flat + scale
        img = this.cache[key]
        if (_k_.empty(img))
        {
            img = ((function ()
            {
                switch (name)
                {
                    case 'rounded.border.tl':
                        return this.borderTopLeft(csz[0],csz[1],fg)

                    case 'rounded.border.tr':
                        return this.borderTopRight(csz[0],csz[1],fg)

                    case 'rounded.border.bl':
                        return this.borderBottomLeft(csz[0],csz[1],fg)

                    case 'rounded.border.br':
                        return this.borderBottomRight(csz[0],csz[1],fg,flat)

                    case 'rounded.border.t':
                        return this.borderTop(csz[0],csz[1],fg)

                    case 'rounded.border.r':
                        return this.borderRight(csz[0],csz[1],fg,flat)

                    case 'rounded.border.l':
                        return this.borderLeft(csz[0],csz[1],fg)

                    case 'rounded.border.b':
                        return this.borderBottom(csz[0],csz[1],fg,flat)

                    case 'rounded.border.rt':
                        return this.borderRightTop(csz[0],csz[1],fg,flat)

                    case 'rounded.border.lb':
                        return this.borderLeftBottom(csz[0],csz[1],fg,flat)

                    case 'rounded.vertical':
                        return this.vertical(csz[0],csz[1],fg,bg)

                    case 'rounded.horizontal':
                        return this.horizontal(csz[0],csz[1],fg,bg)

                    case 'rounded.border.br_ns':
                        return this.borderBottomRightNoShadow(csz[0],csz[1],fg,bg)

                    case 'rounded.cursor':
                        return this.cursor(parseInt(csz[0] / 5) * 2 + 1,csz[1] * scale,fg)

                    case 'rounded.multi':
                        return this.multi(parseInt(csz[0] / 10) * 2 + 1,csz[1] * scale,fg)

                }

            }).bind(this))()
            img.name = name.split('.')[1]
            this.cache[key] = img
        }
        idpl = ((function ()
        {
            switch (name)
            {
                case 'rounded.cursor':
                    return ked.t.placeImg(img,x - 1,y,parseInt(9 * csz[0] / 10) + 1,null,null,csz[1] * scale,666)

                case 'rounded.multi':
                    return ked.t.placeImg(img,x,y,null,null,null,csz[1] * scale,z)

                default:
                    return ked.t.placeImg(img,x,y,null,null,null,null,z)
            }

        }).bind(this))()
        if (xe && xe > x)
        {
            for (xr = x + 1; xr <= xe; xr++)
            {
                ked.t.placeImg(img,xr,y,null,null,null,null,z)
            }
        }
        if (ye && ye > y)
        {
            for (yr = y + 1; yr <= ye; yr++)
            {
                ked.t.placeImg(img,x,yr,null,null,null,null,z)
            }
        }
        return idpl
    }

    return rounded
})()

export default rounded;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91bmRlZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcvcm91bmRlZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sVUFBQTs7O0FBQ0wsV0FBRDs7Ozs7SUFDSSxTQUFDO0lBQ0QsU0FBQyxZQUFTLEVBQUUsRUFBRSxFQUFFO0lBQ2hCLFNBQUMsU0FBUTtJQUlULFNBQUMsa0JBQUssR0FBRTs7OztRQUVKLFdBQVcsWUFBWSxJQUFFLElBQUU7UUFDM0IsV0FBVyxTQUFTO2dCQUVwQixFQUFNLEVBQ04sRUFBTSxFQUNOLEtBQU0sS0FDTixLQUFNOzs7SUFFVixTQUFDLHFCQUFRLEtBQUksWUFBVTs7UUFFbkIsSUFBSSxNQUFNLE9BQU8sS0FBSyxJQUFJLFFBQVEsSUFBSSxNQUFNLElBQUksRUFBRSxJQUFJLEVBQUU7ZUFDeEQ7OztJQUlKLFNBQUMsa0JBQUssS0FBSSxHQUFFLEdBQUU7Ozs7WUFFTCxJQUFJLEtBQUssSUFBSTs7OztZQUNiLEtBQUssSUFBSTs7OztZQUNULEtBQUssSUFBSTs7OzthQUVWLElBQUssT0FBSSxLQUFLOztZQUNkLElBQUksS0FBSyxXQUFXLElBQUUsSUFBRSxJQUFJLEtBQUcsS0FBRyxFQUFFLEtBQUs7O1lBQzFDLEtBQUssV0FBVTs7bUJBQ2IsSUFBSSxLQUFLLFdBQVcsSUFBRSxJQUFFLElBQUksS0FBRyxLQUFHLEVBQUU7Ozs7SUFFN0MsU0FBQyxxQkFBUSxLQUFJLElBQUcsSUFBRyxHQUFFOzs7O1FBRWpCLE1BQU0sSUFBSTthQUNOLElBQUssS0FBRyxRQUFHLEtBQUc7O2lCQUNWLElBQUssS0FBRyxRQUFHLEtBQUc7O3FCQUNWLEtBQUcsTUFBSSxLQUFLLEtBQUcsTUFBSSxLQUFLOztvQkFDeEIsS0FBQyxJQUFJLElBQUksRUFBRSxFQUFFOzs7Ozs7SUFFN0IsU0FBQyxtQkFBTSxLQUFJLEdBQUUsR0FBRSxHQUFFLEdBQUU7Ozs7YUFFWCxJQUFLLFFBQUcsSUFBRTs7aUJBQ04sSUFBSyxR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
//# sourceURL=../../../../kode/ked/util/img/rounded.kode
