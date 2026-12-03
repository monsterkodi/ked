var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var addErr, compress, compressPNG, concatRGBA, copyTile, crcLib, D, dist, dither, encode, estats, filterLine, filterZero, findNearest, framize, getBPP, getKDtree, getNearest, kmeans, M4, N, paeth, planeDst, prepareDiff, quantize, remap, splitPixels, stats, updateFrame, updatePalette, vecDot

import zlib from "zlib"


getBPP = function (out)
{
    var noc

    noc = [1,null,3,1,2,null,4][out.ctype]
    return noc * out.depth
}

filterZero = function (data, out, off, w, h)
{
    var bpl, bpp, di, i, type, x, y

    bpp = getBPP(out)
    bpl = Math.ceil(w * bpp / 8)
    bpp = Math.ceil(bpp / 8)
    type = data[off]
    x = 0
    if (type > 1)
    {
        data[off] = [0,0,1][type - 2]
    }
    if (type === 3)
    {
        for (x = bpp; x < bpl; x++)
        {
            data[x + 1] = (data[x + 1] + (data[x + 1 - bpp] >>> 1)) & 255
        }
    }
    for (y = 0; y < h; y++)
    {
        i = off + y * bpl
        di = i + y + 1
        type = data[di - 1]
        x = 0
        if (type === 0)
        {
            while (x < bpl)
            {
                data[i + x] = data[di + x]
                x++
            }
        }
        else if (type === 1)
        {
            while (x < bpp)
            {
                data[i + x] = data[di + x]
                x++
            }
            while (x < bpl)
            {
                data[i + x] = (data[di + x] + data[i + x - bpp])
                x++
            }
        }
        else if (type === 2)
        {
            while (x < bpl)
            {
                data[i + x] = (data[di + x] + data[i + x - bpl])
                x++
            }
        }
        else if (type === 3)
        {
            while (x < bpp)
            {
                data[i + x] = (data[di + x] + (data[i + x - bpl] >>> 1))
                x++
            }
            while (x < bpl)
            {
                data[i + x] = (data[di + x] + ((data[i + x - bpl] + data[i + x - bpp]) >>> 1))
                x++
            }
        }
        else
        {
            while (x < bpp)
            {
                data[i + x] = (data[di + x] + paeth(0,data[i + x - bpl],0))
                x++
            }
            while (x < bpl)
            {
                data[i + x] = (data[di + x] + paeth(data[i + x - bpp],data[i + x - bpl],data[i + x - bpp - bpl]))
                x++
            }
        }
    }
    return data
}

paeth = function (a, b, c)
{
    var p, pa, pb, pc

    p = a + b - c
    pa = (p - a)
    pb = (p - b)
    pc = (p - c)
    if (pa * pa <= pb * pb && pa * pa <= pc * pc)
    {
        return a
    }
    if (pb * pb <= pc * pc)
    {
        return b
    }
    return c
}

copyTile = function (sb, sw, sh, tb, tw, th, xoff, yoff, mode)
{
    var ba, bb, bg, br, fa, fb, fg, fr, h, ifa, ioa, oa, si, ti, w, x, y

    w = _k_.min(sw,tw)
    h = _k_.min(sh,th)
    si = ti = 0
    for (y = 0; y < h; y++)
    {
        for (x = 0; x < w; x++)
        {
            if (xoff >= 0 && yoff >= 0)
            {
                si = (y * sw + x) << 2
                ti = ((yoff + y) * tw + xoff + x) << 2
            }
            else
            {
                si = ((-yoff + y) * sw - xoff + x) << 2
                ti = (y * tw + x) << 2
            }
            switch (mode)
            {
                case 0:
                    tb[ti] = sb[si]
                    tb[ti + 1] = sb[si + 1]
                    tb[ti + 2] = sb[si + 2]
                    tb[ti + 3] = sb[si + 3]
                    break
                case 1:
                    fa = sb[si + 3] * (1 / 255)
                    fr = sb[si] * fa
                    fg = sb[si + 1] * fa
                    fb = sb[si + 2] * fa
                    ba = tb[ti + 3] * (1 / 255)
                    br = tb[ti] * ba
                    bg = tb[ti + 1] * ba
                    bb = tb[ti + 2] * ba
                    ifa = 1 - fa
                    oa = fa + ba * ifa
                    ioa = ((oa === 0 ? 0 : 1 / oa))
                    tb[ti + 3] = 255 * oa
                    tb[ti + 0] = (fr + br * ifa) * ioa
                    tb[ti + 1] = (fg + bg * ifa) * ioa
                    tb[ti + 2] = (fb + bb * ifa) * ioa
                    break
                case 2:
                    fa = sb[si + 3]
                    fr = sb[si]
                    fg = sb[si + 1]
                    fb = sb[si + 2]
                    ba = tb[ti + 3]
                    br = tb[ti]
                    bg = tb[ti + 1]
                    bb = tb[ti + 2]
                    if (fa === ba && fr === br && fg === bg && fb === bb)
                    {
                        tb[ti] = 0
                        tb[ti + 1] = 0
                        tb[ti + 2] = 0
                        tb[ti + 3] = 0
                    }
                    else
                    {
                        tb[ti] = fr
                        tb[ti + 1] = fg
                        tb[ti + 2] = fb
                        tb[ti + 3] = fa
                    }
                    break
                case 3:
                    fa = sb[si + 3]
                    fr = sb[si]
                    fg = sb[si + 1]
                    fb = sb[si + 2]
                    ba = tb[ti + 3]
                    br = tb[ti]
                    bg = tb[ti + 1]
                    bb = tb[ti + 2]
                    if (fa === ba && fr === br && fg === bg && fb === bb)
                    {
                        continue
                    }
                    if (fa < 220 && ba > 20)
                    {
                        return false
                    }
                    break
            }

        }
    }
    return true
}
crcLib = {table:(function ()
{
    var c, k, n, tab

    tab = new Uint32Array(256)
    for (n = 0; n < 256; n++)
    {
        c = n
        for (k = 0; k < 8; k++)
        {
            if (c & 1)
            {
                c = 0xedb88320 ^ (c >>> 1)
            }
            else
            {
                c = c >>> 1
            }
        }
        tab[n] = c
    }
    return tab
})(),update:function (c, buf, off, len)
{
    var i

    for (i = 0; i < len; i++)
    {
        c = crcLib.table[(c ^ buf[off + i]) & 0xff] ^ (c >>> 8)
    }
    return c
},crc:function (b, o, l)
{
    return crcLib.update(0xffffffff,b,o,l) ^ 0xffffffff
}}

addErr = function (er, tg, ti, f)
{
    tg[ti] += (er[0] * f) >> 4
    tg[ti + 1] += (er[1] * f) >> 4
    tg[ti + 2] += (er[2] * f) >> 4
    return tg[ti + 3] += (er[3] * f) >> 4
}

N = function (x)
{
    return _k_.max(0,_k_.min(255,x))
}

D = function (a, b)
{
    var da, db, dg, dr

    dr = a[0] - b[0]
    dg = a[1] - b[1]
    db = a[2] - b[2]
    da = a[3] - b[3]
    return dr * dr + dg * dg + db * db + da * da
}

dither = function (sb, w, h, plte, tb, oind, MTD)
{
    var c, cc, cd, ce, er, err, hd, i, j, M, nc, nd, ne, ni, nplt, pc, rads, S, tb32, x, y

    MTD = (MTD != null ? MTD : 1)
    pc = plte.length
    nplt = []
    rads = []
    for (i = 0; i < pc; i++)
    {
        c = plte[i]
        nplt.push([((c >>> 0) & 255),((c >>> 8) & 255),((c >>> 16) & 255),((c >>> 24) & 255)])
    }
    for (i = 0; i < pc; i++)
    {
        ne = 0xffffffff
        ni = 0
        for (j = 0; j < pc; j++)
        {
            ce = D(nplt[i],nplt[j])
            if (j !== i && ce < ne)
            {
                ne = ce
                ni = j
            }
        }
        hd = Math.sqrt(ne) / 2
        rads[i] = ~~(hd * hd)
    }
    tb32 = new Uint32Array(tb.buffer)
    err = new Int16Array(w * h * 4)
    S = 4
    M = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
    for (i = 0; i < M.length; i++)
    {
        M[i] = 255 * (-0.5 + (M[i] + 0.5) / (S * S))
    }
    for (y = 0; y < h; y++)
    {
        for (x = 0; x < w; x++)
        {
            i = (y * w + x) * 4
            if (MTD !== 2)
            {
                cc = [N(sb[i] + err[i]),N(sb[i + 1] + err[i + 1]),N(sb[i + 2] + err[i + 2]),N(sb[i + 3] + err[i + 3])]
            }
            else
            {
                ce = M[(y & (S - 1)) * S + (x & (S - 1))]
                cc = [N(sb[i] + ce),N(sb[i + 1] + ce),N(sb[i + 2] + ce),N(sb[i + 3] + ce)]
            }
            ni = 0
            nd = 0xffffff
            for (j = 0; j < pc; j++)
            {
                cd = D(cc,nplt[j])
                if (cd < nd)
                {
                    nd = cd
                    ni = j
                }
            }
            nc = nplt[ni]
            er = [cc[0] - nc[0],cc[1] - nc[1],cc[2] - nc[2],cc[3] - nc[3]]
            if (MTD === 1)
            {
                if (x !== w - 1)
                {
                }
                addErr(er,err,i + 4,7)
                if (y !== h - 1)
                {
                    if (x !== 0)
                    {
                        addErr(er,err,i + 4 * w - 4,3)
                        addErr(er,err,i + 4 * w,5)
                    }
                    if (x !== w - 1)
                    {
                        addErr(er,err,i + 4 * w + 4,1)
                    }
                }
            }
            oind[i >> 2] = ni
            tb32[i >> 2] = plte[ni]
        }
    }
}

encode = function (bufs, w, h, ps, dels, tabs, forbidPlte)
{
    var anim, b, c, cicc, crc, data, dl, fi, fr, g, i, imgd, ioff, j, leng, nimg, offset, pltAlpha, r, sl, ti, wAs, wr, wUi, wUs, _299_38_

    ps = (ps != null ? ps : 0)
    forbidPlte = (forbidPlte != null ? forbidPlte : false)
    dither = false
    nimg = compress(bufs,w,h,ps,dither)
    compressPNG(nimg,-1)
    tabs = (tabs != null ? tabs : {})
    crc = crcLib.crc
    wUs = function (buff, p, n)
    {
        buff[p] = (n >> 8) & 255
        return buff[p + 1] = n & 255
    }
    wUi = function (buff, p, n)
    {
        buff[p] = (n >> 24) & 255
        buff[p + 1] = (n >> 16) & 255
        buff[p + 2] = (n >> 8) & 255
        return buff[p + 3] = n & 255
    }
    wAs = function (data, p, s)
    {
        var i

        for (i = 0; i < s.length; i++)
        {
            data[p + i] = s.charCodeAt(i)
        }
    }
    offset = 8
    anim = nimg.frames.length > 1
    pltAlpha = false
    leng = 8 + (16 + 5 + 4) + ((anim ? 20 : 0))
    if ((typeof tabs["sRGB"] === "function" ? tabs["sRGB"](leng += 8 + 1 + 4) : undefined))
    {
    }
    if ((typeof tabs["pHYs"] === "function" ? tabs["pHYs"](leng += 8 + 9 + 4) : undefined))
    {
    }
    if ((tabs["iCCP"] != null))
    {
        cicc = zlib.deflateSync(tabs["iCCP"])
        leng += 8 + 11 + 2 + cicc.length + 4
    }
    if (nimg.ctype === 3)
    {
        dl = nimg.plte.length
        for (i = 0; i < dl; i++)
        {
            if ((nimg.plte[i] >>> 24) !== 255)
            {
                pltAlpha = true
            }
        }
        leng += (8 + dl * 3 + 4) + ((pltAlpha ? (8 + dl * 1 + 4) : 0))
    }
    for (j = 0; j < nimg.frames.length; j++)
    {
        fr = nimg.frames[j]
        if (anim)
        {
            leng += 38
        }
        leng += fr.cimg.length + 12
        if (j !== 0)
        {
            leng += 4
        }
    }
    leng += 12
    data = new Uint8Array(leng)
    wr = [0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]
    for (i = 0; i < 8; i++)
    {
        data[i] = wr[i]
    }
    wUi(data,offset,13)
    offset += 4
    wAs(data,offset,"IHDR")
    offset += 4
    wUi(data,offset,w)
    offset += 4
    wUi(data,offset,h)
    offset += 4
    data[offset] = nimg.depth
    offset++
    data[offset] = nimg.ctype
    offset++
    data[offset] = 0
    offset++
    data[offset] = 0
    offset++
    data[offset] = 0
    offset++
    wUi(data,offset,crc(data,offset - 17,17))
    offset += 4
    if ((tabs["sRGB"] != null))
    {
        wUi(data,offset,1)
        offset += 4
        wAs(data,offset,"sRGB")
        offset += 4
        data[offset] = tabs["sRGB"]
        offset += 1
        wUi(data,offset,crc(data,offset - 5,5))
        offset += 4
    }
    if ((tabs["iCCP"] != null))
    {
        sl = 11 + 2 + cicc.length
        wUi(data,offset,sl)
        offset += 4
        wAs(data,offset,"iCCP")
        offset += 4
        wAs(data,offset,"ICC profile")
        offset += 13
        data.set(cicc,offset)
        offset += cicc.length
        wUi(data,offset,crc(data,offset - (sl + 4),sl + 4))
        offset += 4
    }
    if ((tabs["pHYs"] != null))
    {
        wUi(data,offset,9)
        offset += 4
        wAs(data,offset,"pHYs")
        offset += 4
        wUi(data,offset,tabs["pHYs"][0])
        offset += 4
        wUi(data,offset,tabs["pHYs"][1])
        offset += 4
        data[offset] = tabs["pHYs"][2]
        offset += 1
        wUi(data,offset,crc(data,offset - 13,13))
        offset += 4
    }
    if (anim)
    {
        wUi(data,offset,8)
        offset += 4
        wAs(data,offset,"acTL")
        offset += 4
        wUi(data,offset,nimg.frames.length)
        offset += 4
        wUi(data,offset,(((_299_38_=tabs["loop"]) != null ? _299_38_ : 0)))
        offset += 4
        wUi(data,offset,crc(data,offset - 12,12))
        offset += 4
    }
    if (nimg.ctype === 3)
    {
        dl = nimg.plte.length
        wUi(data,offset,dl * 3)
        offset += 4
        wAs(data,offset,"PLTE")
        offset += 4
        for (i = 0; i < dl; i++)
        {
            ti = i * 3
            c = nimg.plte[i]
            r = (c) & 255
            g = (c >>> 8) & 255
            b = (c >>> 16) & 255
            data[offset + ti + 0] = r
            data[offset + ti + 1] = g
            data[offset + ti + 2] = b
        }
        offset += dl * 3
        wUi(data,offset,crc(data,offset - dl * 3 - 4,dl * 3 + 4))
        offset += 4
        if (pltAlpha)
        {
            wUi(data,offset,dl)
            offset += 4
            wAs(data,offset,"tRNS")
            offset += 4
            for (i = 0; i < dl; i++)
            {
                data[offset + i] = (nimg.plte[i] >>> 24) & 255
            }
            offset += dl
            wUi(data,offset,crc(data,offset - dl - 4,dl + 4))
            offset += 4
        }
    }
    fi = 0
    for (j = 0; j < nimg.frames.length; j++)
    {
        fr = nimg.frames[j]
        if (anim)
        {
            wUi(data,offset,26)
            offset += 4
            wAs(data,offset,"fcTL")
            offset += 4
            wUi(data,offset,fi++)
            offset += 4
            wUi(data,offset,fr.rect.width)
            offset += 4
            wUi(data,offset,fr.rect.height)
            offset += 4
            wUi(data,offset,fr.rect.x)
            offset += 4
            wUi(data,offset,fr.rect.y)
            offset += 4
            wUs(data,offset,dels[j])
            offset += 2
            wUs(data,offset,1000)
            offset += 2
            data[offset] = fr.dispose
            offset += 1
            data[offset] = fr.blend
            offset += 1
            wUi(data,offset,crc(data,offset - 30,30))
            offset += 4
        }
        imgd = fr.cimg
        dl = imgd.length
        wUi(data,offset,dl + ((j === 0 ? 0 : 4)))
        offset += 4
        ioff = offset
        wAs(data,offset,((j === 0 ? "IDAT" : "fdAT")))
        offset += 4
        if (j !== 0)
        {
            wUi(data,offset,fi++)
            offset += 4
        }
        data.set(imgd,offset)
        offset += dl
        wUi(data,offset,crc(data,ioff,offset - ioff))
        offset += 4
    }
    wUi(data,offset,0)
    offset += 4
    wAs(data,offset,"IEND")
    offset += 4
    wUi(data,offset,crc(data,offset - 4,4))
    offset += 4
    return data.buffer
}

compressPNG = function (out, filter, levelZero)
{
    var fdata, frm, i, nh, nw

    for (i = 0; i < out.frames.length; i++)
    {
        frm = out.frames[i]
        nw = frm.rect.width
        nh = frm.rect.height
        fdata = new Uint8Array(nh * frm.bpl + nh)
        frm.cimg = filterZero(frm.img,nh,frm.bpp,frm.bpl,fdata,filter,levelZero)
    }
}

compress = function (bufs, w, h, ps, dith)
{
    var abuf, alphaAnd, area, bb, bln, bpl, bpp, c, cc, cimg, cimg32, cmap, cmc, cof, ctype, depth, evenCrd, forbidPlte, forbidPrev, frm, frms, gotAlpha, i, ii, ilen, img, img32, ind, inds, inj, j, nbufs, nh, nimg, nw, nx, ny, onlyBlend, plte, qi, qres, ti, x, y

    onlyBlend = false
    evenCrd = false
    forbidPrev = false
    forbidPlte = false
    ctype = 6
    depth = 8
    alphaAnd = 255
    for (j = 0; j < bufs.length; j++)
    {
        img = new Uint8Array(bufs[j])
        ilen = img.length
        i = 0
        while (i < ilen)
        {
            alphaAnd &= img[i + 3]
            i += 4
        }
    }
    gotAlpha = alphaAnd !== 255
    frms = framize(bufs,w,h,onlyBlend,evenCrd,forbidPrev)
    cmap = {}
    plte = []
    inds = []
    if (ps !== 0)
    {
        nbufs = []
        for (i = 0; i < frms.length; i++)
        {
            nbufs.push(frms[i].img.buffer)
        }
        abuf = concatRGBA(nbufs)
        qres = quantize(abuf,ps)
        for (i = 0; i < qres.plte.length; i++)
        {
            plte.push(qres.plte[i].est.rgba)
        }
        cof = 0
        for (i = 0; i < frms.length; i++)
        {
            frm = frms[i]
            bln = frm.img.length
            ind = new Uint8Array(qres.inds.buffer,cof >> 2,bln >> 2)
            inds.push(ind)
            bb = new Uint8Array(qres.abuf,cof,bln)
            if (dith)
            {
                dither(frm.img,frm.rect.width,frm.rect.height,plte,bb,ind)
            }
            frm.img.set(bb)
            cof += bln
        }
    }
    else
    {
        for (j = 0; j < frms.length; j++)
        {
            frm = frms[j]
            img32 = new Uint32Array(frm.img.buffer)
            nw = frm.rect.width
            ilen = img32.length
            ind = new Uint8Array(ilen)
            inds.push(ind)
            for (i = 0; i < ilen; i++)
            {
                c = img32[i]
                if (i !== 0 && c === img32[i - 1])
                {
                    ind[i] = ind[i - 1]
                }
                else if (i > nw && c === img32[i - nw])
                {
                    ind[i] = ind[i - nw]
                }
                else
                {
                    cmc = cmap[c]
                    if (cmc === null)
                    {
                        cmap[c] = cmc = plte.length
                        plte.push(c)
                        if (plte.length >= 300)
                        {
                            break
                        }
                    }
                    ind[i] = cmc
                }
            }
        }
    }
    cc = plte.length
    if (cc <= 256 && forbidPlte === false)
    {
        if (cc <= 2)
        {
            depth = 1
        }
        else if (cc <= 4)
        {
            depth = 2
        }
        else if (cc <= 16)
        {
            depth = 4
        }
        else
        {
            depth = 8
        }
        depth = _k_.max(depth,0)
    }
    for (j = 0; j < frms.length; j++)
    {
        frm = frms[j]
        nx = frm.rect.x
        ny = frm.rect.y
        nw = frm.rect.width
        nh = frm.rect.height
        cimg = frm.img
        cimg32 = new Uint32Array(cimg.buffer)
        bpl = 4 * nw
        bpp = 4
        if (cc <= 256 && forbidPlte === false)
        {
            bpl = Math.ceil(depth * nw / 8)
            nimg = new Uint8Array(bpl * nh)
            inj = inds[j]
            for (y = 0; y < nh; y++)
            {
                i = y * bpl
                ii = y * nw
                if (depth === 8)
                {
                    for (x = 0; x < nw; x++)
                    {
                        nimg[i + (x)] = (inj[ii + x])
                    }
                }
                else if (depth === 4)
                {
                    for (x = 0; x < nw; x++)
                    {
                        nimg[i + (x >> 1)] |= (inj[ii + x] << (4 - (x & 1) * 4))
                    }
                }
                else if (depth === 2)
                {
                    for (x = 0; x < nw; x++)
                    {
                        nimg[i + (x >> 2)] |= (inj[ii + x] << (6 - (x & 3) * 2))
                    }
                }
                else if (depth === 1)
                {
                    for (x = 0; x < nw; x++)
                    {
                        nimg[i + (x >> 3)] |= (inj[ii + x] << (7 - (x & 7) * 1))
                    }
                }
            }
            cimg = nimg
            ctype = 3
            bpp = 1
        }
        else if (gotAlpha === false && frms.length === 1)
        {
            nimg = new Uint8Array(nw * nh * 3)
            area = nw * nh
            for (i = 0; i < area; i++)
            {
                ti = i * 3
                qi = i * 4
                nimg[ti] = cimg[qi]
                nimg[ti + 1] = cimg[qi + 1]
                nimg[ti + 2] = cimg[qi + 2]
            }
            cimg = nimg
            ctype = 2
            bpp = 3
            bpl = 3 * nw
        }
        frm.img = cimg
        frm.bpl = bpl
        frm.bpp = bpp
    }
    return {ctype:ctype,depth:depth,plte:plte,frames:frms}
}

framize = function (bufs, w, h, alwaysBlend, evenCrd, forbidPrev)
{
    var area, blend, cimg, cimg32, frm, frms, i, it, j, maX, maY, mix, miX, miy, miY, mx, my, nh, nimg, nw, nx, ny, p32, pimg, r, r0, r1, sarea, tarea, tlim, tstp, x, y

    frms = []
    for (j = 0; j < bufs.length; j++)
    {
        cimg = new Uint8Array(bufs[j])
        cimg32 = new Uint32Array(cimg.buffer)
        nx = ny = 0
        nw = w
        nh = h
        blend = (alwaysBlend ? 1 : 0)
        if (j !== 0)
        {
            tlim = ((forbidPrev || alwaysBlend || j === 1 || frms[j - 2].dispose !== 0) ? 1 : 2)
            tstp = 0
            tarea = 1e9
            for (it = 0; it < tlim; it++)
            {
                pimg = new Uint8Array(bufs[j - 1 - it])
                p32 = new Uint32Array(bufs[j - 1 - it])
                mix = w
                miy = h
                mx = -1
                my = -1
                for (y = 0; y < h; y++)
                {
                    for (x = 0; x < w; x++)
                    {
                        i = y * w + x
                        if (cimg32[i] !== p32[i])
                        {
                            if (x < mix)
                            {
                                mix = x
                            }
                            if (x > mx)
                            {
                                mx = x
                            }
                            if (y < miy)
                            {
                                miy = y
                            }
                            if (y > my)
                            {
                                my = y
                            }
                        }
                    }
                }
                if (mx === -1)
                {
                    mix = miy = mx = my = 0
                }
                if (evenCrd)
                {
                    if ((mix & 1) === 1)
                    {
                        mix--
                    }
                    if ((miy & 1) === 1)
                    {
                        miy--
                    }
                }
                sarea = (mx - mix + 1) * (my - miy + 1)
                if (sarea < tarea)
                {
                    tarea = sarea
                    tstp = it
                    nx = mix
                    ny = miy
                    nw = mx - mix + 1
                    nh = my - miy + 1
                }
            }
            pimg = new Uint8Array(bufs[j - 1 - tstp])
            if (tstp === 1)
            {
                frms[j - 1].dispose = 2
            }
            nimg = new Uint8Array(nw * nh * 4)
            copyTile(pimg,w,h,nimg,nw,nh,-nx,-ny,0)
            blend = (copyTile(cimg,w,h,nimg,nw,nh,-nx,-ny,3) ? 1 : 0)
            if (blend === 1)
            {
                prepareDiff(cimg,w,h,nimg,{x:nx,y:ny,width:nw,height:nh})
            }
            else
            {
                copyTile(cimg,w,h,nimg,nw,nh,-nx,-ny,0)
            }
        }
        else
        {
            nimg = cimg.slice(0)
        }
        frms.push({rect:{x:nx,y:ny,width:nw,height:nh},img:nimg,blend:blend,dispose:0})
    }
    if (alwaysBlend)
    {
        for (j = 0; j < frms.length; j++)
        {
            frm = frms[j]
            if (frm.blend === 1)
            {
                continue
            }
            r0 = frm.rect
            r1 = frms[j - 1].rect
            miX = _k_.min(r0.x,r1.x)
            miY = _k_.min(r0.y,r1.y)
            maX = _k_.max(r0.x + r0.width,r1.x + r1.width)
            maY = _k_.max(r0.y + r0.height,r1.y + r1.height)
            r = {x:miX,y:miY,width:maX - miX,height:maY - miY}
            frms[j - 1].dispose = 1
            if (j - 1 !== 0)
            {
                updateFrame(bufs,w,h,frms,j - 1,r,evenCrd)
                updateFrame(bufs,w,h,frms,j,r,evenCrd)
            }
        }
    }
    area = 0
    if (bufs.length !== 1)
    {
        for (i = 0; i < frms.length; i++)
        {
            frm = frms[i]
            area += frm.rect.width * frm.rect.height
        }
    }
    return frms
}

updateFrame = function (bufs, w, h, frms, i, r, evenCrd)
{
    var cc, cimg, cimg32, cx, cy, fr, j, mix, miy, mxx, mxy, nimg, pimg, pimg32, U32, U8, x, y

    U8 = Uint8Array
    U32 = Uint32Array
    pimg = new U8(bufs[i - 1])
    pimg32 = new U32(bufs[i - 1])
    nimg = ((i + 1 < bufs.length) ? new U8(bufs[i + 1]) : null)
    cimg = new U8(bufs[i])
    cimg32 = new U32(cimg.buffer)
    mix = w
    miy = h
    mxx = -1
    mxy = -1
    for (y = 0; y < r.height; y++)
    {
        for (x = 0; x < r.width; x++)
        {
            cx = r.x + x
            cy = r.y + y
            j = cy * w + cx
            cc = cimg32[j]
            if (cc === 0 || (frms[i - 1].dispose === 0 && pimg32[j] === cc && (nimg === null || nimg[j * 4 + 3] !== 0)))
            {
                true
            }
            else
            {
                if (cx < mix)
                {
                    mix = cx
                }
                if (cx > mxx)
                {
                    mxx = cx
                }
                if (cy < miy)
                {
                    miy = cy
                }
                if (cy > mxy)
                {
                    mxy = cy
                }
            }
        }
    }
    if (mxx === -1)
    {
        mix = miy = mxx = mxy = 0
    }
    if (evenCrd)
    {
        if ((mix & 1) === 1)
        {
            mix--
        }
        if ((miy & 1) === 1)
        {
            miy--
        }
    }
    r = {x:mix,y:miy,width:mxx - mix + 1,height:mxy - miy + 1}
    fr = frms[i]
    fr.rect = r
    fr.blend = 1
    fr.img = new Uint8Array(r.width * r.height * 4)
    if (frms[i - 1].dispose === 0)
    {
        copyTile(pimg,w,h,fr.img,r.width,r.height,-r.x,-r.y,0)
        return prepareDiff(cimg,w,h,fr.img,r)
    }
    else
    {
        return copyTile(cimg,w,h,fr.img,r.width,r.height,-r.x,-r.y,0)
    }
}

prepareDiff = function (cimg, w, h, nimg, rec)
{
    return copyTile(cimg,w,h,nimg,rec.width,rec.height,-rec.x,-rec.y,2)
}

filterZero = function (img, h, bpp, bpl, data, filter, levelZero)
{
    var fls, ftry, i, opts, ti, tsize, y

    fls = []
    ftry = [0,1,2,3,4]
    if (filter !== -1)
    {
        ftry = [filter]
    }
    else if (h * bpl > 500000 || bpp === 1)
    {
        ftry = [0]
    }
    if (levelZero)
    {
        opts = {level:0}
    }
    for (i = 0; i < ftry.length; i++)
    {
        for (y = 0; y < h; y++)
        {
            filterLine(data,img,y,bpl,bpp,ftry[i])
        }
        fls.push(zlib.deflateSync(data,opts))
    }
    tsize = 1e9
    for (i = 0; i < fls.length; i++)
    {
        if (fls[i].length < tsize)
        {
            ti = i
            tsize = fls[i].length
        }
    }
    return fls[ti]
}

filterLine = function (data, img, y, bpl, bpp, type)
{
    var di, i, x

    i = y * bpl
    di = i + y
    data[di] = type
    di++
    if (type === 0)
    {
        if (bpl < 500)
        {
            for (x = 0; x < bpl; x++)
            {
                data[di + x] = img[i + x]
            }
        }
        else
        {
            return data.set(new Uint8Array(img.buffer,i,bpl)(di))
        }
    }
    else if (type === 1)
    {
        for (x = 0; x < bpp; x++)
        {
            data[di + x] = img[i + x]
        }
        for (x = bpp; x < bpl; x++)
        {
            data[di + x] = (img[i + x] - img[i + x - bpp] + 256) & 255
        }
    }
    else if (y === 0)
    {
        for (x = 0; x < bpp; x++)
        {
            data[di + x] = img[i + x]
        }
        if (type === 2)
        {
            for (x = bpp; x < bpl; x++)
            {
                data[di + x] = img[i + x]
            }
        }
        if (type === 3)
        {
            for (x = bpp; x < bpl; x++)
            {
                data[di + x] = (img[i + x] - (img[i + x - bpp] >> 1) + 256) & 255
            }
        }
        if (type === 4)
        {
            for (x = bpp; x < bpl; x++)
            {
                data[di + x] = (img[i + x] - paeth(img[i + x - bpp],0,0) + 256) & 255
            }
        }
    }
    else
    {
        if (type === 2)
        {
            for (x = 0; x < bpl; x++)
            {
                data[di + x] = (img[i + x] + 256 - img[i + x - bpl]) & 255
            }
        }
        if (type === 3)
        {
            for (x = 0; x < bpp; x++)
            {
                data[di + x] = (img[i + x] + 256 - (img[i + x - bpl] >> 1)) & 255
            }
            for (x = bpp; x < bpl; x++)
            {
                data[di + x] = (img[i + x] + 256 - ((img[i + x - bpl] + img[i + x - bpp]) >> 1)) & 255
            }
        }
        if (type === 4)
        {
            for (x = 0; x < bpp; x++)
            {
                data[di + x] = (img[i + x] + 256 - paeth(0,img[i + x - bpl],0)) & 255
            }
            for (x = bpp; x < bpl; x++)
            {
                data[di + x] = (img[i + x] + 256 - paeth(img[i + x - bpp],img[i + x - bpl],img[i + x - bpp - bpl])) & 255
            }
        }
    }
}

quantize = function (abuf, ps, doKmeans)
{
    var a, b, ce, cl32, clr8, g, i, inds, K, KD, le, leafs, len, nd, r, root, sb, tb, tb32

    sb = new Uint8Array(abuf)
    tb = sb.slice(0)
    tb32 = new Uint32Array(tb.buffer)
    KD = getKDtree(tb,ps)
    root = KD[0]
    leafs = KD[1]
    K = leafs.length
    cl32 = new Uint32Array(K)
    clr8 = new Uint8Array(cl32.buffer)
    for (i = 0; i < K; i++)
    {
        cl32[i] = leafs[i].est.rgba
    }
    len = sb.length
    inds = new Uint8Array(len >> 2)
    if (K <= 60)
    {
        findNearest(sb,inds,clr8)
        remap(inds,tb32,cl32)
    }
    else if (sb.length < 32e6)
    {
        i = 0
        while (i < len)
        {
            r = sb[i] * (1 / 255)
            g = sb[i + 1] * (1 / 255)
            b = sb[i + 2] * (1 / 255)
            a = sb[i + 3] * (1 / 255)
            nd = getNearest(root,r,g,b,a)
            inds[i >> 2] = nd.ind
            tb32[i >> 2] = nd.est.rgba
            i += 4
        }
    }
    else
    {
        i = 0
        while (i < len)
        {
            r = sb[i] * (1 / 255)
            g = sb[i + 1] * (1 / 255)
            b = sb[i + 2] * (1 / 255)
            a = sb[i + 3] * (1 / 255)
            nd = root
            while (nd.left)
            {
                nd = ((planeDst(nd.est,r,g,b,a) <= 0) ? nd.left : nd.right)
            }
            inds[i >> 2] = nd.ind
            tb32[i >> 2] = nd.est.rgba
            i += 4
        }
    }
    if (doKmeans || sb.length * K < 4e7)
    {
        le = 1e9
        for (i = 0; i < 10; i++)
        {
            ce = kmeans(sb,inds,clr8)
            if (ce / le > 0.997)
            {
                break
            }
            le = ce
        }
        for (i = 0; i < K; i++)
        {
            leafs[i].est.rgba = cl32[i]
        }
        remap(inds,tb32,cl32)
    }
    return {abuf:tb.buffer,inds:inds,plte:leafs}
}

remap = function (inds, tb32, pl32)
{
    var i

    for (i = 0; i < inds.length; i++)
    {
        tb32[i] = pl32[inds[i]]
    }
}

kmeans = function (sb, inds, plte)
{
    updatePalette(sb,inds,plte)
    return findNearest(sb,inds,plte)
}

updatePalette = function (sb, inds, plte)
{
    var cnts, i, ind, K, qi, sums

    K = plte.length >>> 2
    sums = new Uint32Array(K * 4)
    cnts = new Uint32Array(K)
    i = 0
    while (i < sb.length)
    {
        ind = inds[i >>> 2]
        qi = ind * 4
        cnts[ind]++
        sums[qi] += sb[i]
        sums[qi + 1] += sb[i + 1]
        sums[qi + 2] += sb[i + 2]
        sums[qi + 3] += sb[i + 3]
        i += 4
    }
    for (i = 0; i < plte.length; i++)
    {
        plte[i] = Math.round(sums[i] / cnts[i >>> 2])
    }
}

findNearest = function (sb, inds, plte)
{
    var a, b, da, db, dg, dr, err, g, i, j, K, nd, qi, qj, r, te, terr, ti

    terr = 0
    K = plte.length >>> 2
    nd = []
    for (i = 0; i < K; i++)
    {
        qi = i * 4
        r = plte[qi]
        g = plte[qi + 1]
        b = plte[qi + 2]
        a = plte[qi + 3]
        ti = 0
        te = 1e9
        for (j = 0; j < K; j++)
        {
            if (i === j)
            {
                continue
            }
            qj = j * 4
            dr = r - plte[qj]
            dg = g - plte[qj + 1]
            db = b - plte[qj + 2]
            da = a - plte[qj + 3]
            err = dr * dr + dg * dg + db * db + da * da
            if (err < te)
            {
                te = err
                ti = j
            }
        }
        nd[i] = Math.sqrt(te) * 0.5
        nd[i] = nd[i] * nd[i]
    }
    i = 0
    while (i < sb.length)
    {
        r = sb[i]
        g = sb[i + 1]
        b = sb[i + 2]
        a = sb[i + 3]
        ti = inds[i >>> 2]
        qi = ti * 4
        dr = r - plte[qi]
        dg = g - plte[qi + 1]
        db = b - plte[qi + 2]
        da = a - plte[qi + 3]
        te = dr * dr + dg * dg + db * db + da * da
        if (te > nd[ti])
        {
            for (j = 0; j < K; j++)
            {
                qi = j * 4
                dr = r - plte[qi]
                dg = g - plte[qi + 1]
                db = b - plte[qi + 2]
                da = a - plte[qi + 3]
                err = dr * dr + dg * dg + db * db + da * da
                if (err < te)
                {
                    te = err
                    ti = j
                    if (te < nd[j])
                    {
                        break
                    }
                }
            }
        }
        inds[i >>> 2] = ti
        terr += te
        i += 4
    }
    return terr / (sb.length >>> 2)
}

getKDtree = function (nimg, ps, err)
{
    var i, leafs, ln, maxL, mi, nimg32, node, rn, root, s0, s0wrong

    err = (err != null ? err : 0.0001)
    nimg32 = new Uint32Array(nimg.buffer)
    root = {i0:0,i1:nimg.length,bst:null,est:null,tdst:0,left:null,right:null}
    root.bst = stats(nimg,root.i0,root.i1)
    root.est = estats(root.bst)
    leafs = [root]
    while (leafs.length < ps)
    {
        maxL = 0
        mi = 0
        for (i = 0; i < leafs.length; i++)
        {
            if (leafs[i].est.L > maxL)
            {
                maxL = leafs[i].est.L
                mi = i
            }
        }
        if (maxL < err)
        {
            break
        }
        node = leafs[mi]
        s0 = splitPixels(nimg,nimg32,node.i0,node.i1,node.est.e,node.est.eMq255)
        s0wrong = node.i0 >= s0 || node.i1 <= s0
        if (s0wrong)
        {
            node.est.L = 0
            continue
        }
        ln = {i0:node.i0,i1:s0,bst:null,est:null,tdst:0,left:null,right:null}
        ln.bst = stats(nimg,ln.i0,ln.i1)
        ln.est = estats(ln.bst)
        rn = {i0:s0,i1:node.i1,bst:null,est:null,tdst:0,left:null,right:null}
        rn.bst = {R:[],m:[],N:node.bst.N - ln.bst.N}
        for (i = 0; i < 16; i++)
        {
            rn.bst.R[i] = node.bst.R[i] - ln.bst.R[i]
        }
        for (i = 0; i < 4; i++)
        {
            rn.bst.m[i] = node.bst.m[i] - ln.bst.m[i]
        }
        rn.est = estats(rn.bst)
        node.left = ln
        node.right = rn
        leafs[mi] = ln
        leafs.push(rn)
    }
    leafs.sort(function (a, b)
    {
        return b.bst.N - a.bst.N
    })
    for (i = 0; i < leafs.length; i++)
    {
        leafs[i].ind = i
    }
    return [root,leafs]
}

getNearest = function (nd, r, g, b, a)
{
    var ln, node0, node1, pd, rn

    if (nd.left === null)
    {
        nd.tdst = dist(nd.est.q,r,g,b,a)
        return nd
    }
    pd = planeDst(nd.est,r,g,b,a)
    node0 = nd.left
    node1 = nd.right
    if (pd > 0)
    {
        node0 = nd.right
        node1 = nd.left
    }
    ln = getNearest(node0,r,g,b,a)
    if (ln.tdst <= pd * pd)
    {
        return ln
    }
    rn = getNearest(node1,r,g,b,a)
    return ((rn.tdst < ln.tdst) ? rn : ln)
}

planeDst = function (est, r, g, b, a)
{
    var e

    e = est.e
    return e[0] * r + e[1] * g + e[2] * b + e[3] * a - est.eMq
}

dist = function (q, r, g, b, a)
{
    var d0, d1, d2, d3

    d0 = r - q[0]
    d1 = g - q[1]
    d2 = b - q[2]
    d3 = a - q[3]
    return d0 * d0 + d1 * d1 + d2 * d2 + d3 * d3
}

splitPixels = function (nimg, nimg32, i0, i1, e, eMq)
{
    var shfs, t

    i1 -= 4
    shfs = 0
    while (i0 < i1)
    {
        while (vecDot(nimg,i0,e) <= eMq)
        {
            i0 += 4
        }
        while (vecDot(nimg,i1,e) > eMq)
        {
            i1 -= 4
        }
        if (i0 >= i1)
        {
            break
        }
        t = nimg32[i0 >> 2]
        nimg32[i0 >> 2] = nimg32[i1 >> 2]
        nimg32[i1 >> 2] = t
        i0 += 4
        i1 -= 4
    }
    while (vecDot(nimg,i0,e) > eMq)
    {
        i0 -= 4
    }
    return i0 + 4
}

vecDot = function (nimg, i, e)
{
    return nimg[i] * e[0] + nimg[i + 1] * e[1] + nimg[i + 2] * e[2] + nimg[i + 3] * e[3]
}

stats = function (nimg, i0, i1)
{
    var a, b, g, i, m, r, R

    R = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    m = [0,0,0,0]
    N = (i1 - i0) >> 2
    i = i0
    while (i < i1)
    {
        r = nimg[i] * (1 / 255)
        g = nimg[i + 1] * (1 / 255)
        b = nimg[i + 2] * (1 / 255)
        a = nimg[i + 3] * (1 / 255)
        m[0] += r
        m[1] += g
        m[2] += b
        m[3] += a
        R[0] += r * r
        R[1] += r * g
        R[2] += r * b
        R[3] += r * a
        R[5] += g * g
        R[6] += g * b
        R[7] += g * a
        R[10] += b * b
        R[11] += b * a
        R[15] += a * a
        i += 4
    }
    R[4] = R[1]
    R[8] = R[2]
    R[9] = R[6]
    R[12] = R[3]
    R[13] = R[7]
    R[14] = R[11]
    return {R:R,m:m,N:N}
}

estats = function (stats)
{
    var A, b, eMq255, i, iN, m, M, m0, m1, m2, m3, mi, q, R, Rj, tmi

    R = stats.R
    m = stats.m
    N = stats.N
    m0 = m[0]
    m1 = m[1]
    m2 = m[2]
    m3 = m[3]
    iN = ((N === 0 ? 0 : 1 / N))
    Rj = [R[0] - m0 * m0 * iN,R[1] - m0 * m1 * iN,R[2] - m0 * m2 * iN,R[3] - m0 * m3 * iN,R[4] - m1 * m0 * iN,R[5] - m1 * m1 * iN,R[6] - m1 * m2 * iN,R[7] - m1 * m3 * iN,R[8] - m2 * m0 * iN,R[9] - m2 * m1 * iN,R[10] - m2 * m2 * iN,R[11] - m2 * m3 * iN,R[12] - m3 * m0 * iN,R[13] - m3 * m1 * iN,R[14] - m3 * m2 * iN,R[15] - m3 * m3 * iN]
    A = Rj
    M = M4
    b = [Math.random(),Math.random(),Math.random(),Math.random()]
    mi = tmi = 0
    if (N !== 0)
    {
        for (i = 0; i < 16; i++)
        {
            b = M.multVec(A,b)
            tmi = Math.sqrt(M.dot(b,b))
            b = M.sml(1 / tmi,b)
            if (i !== 0 && Math.abs(tmi - mi) < 1e-9)
            {
                break
            }
            mi = tmi
        }
    }
    q = [m0 * iN,m1 * iN,m2 * iN,m3 * iN]
    eMq255 = M.dot(M.sml(255,q),b)
    return {Cov:Rj,q:q,e:b,L:mi,eMq255:eMq255,eMq:M.dot(b,q),rgba:(((Math.round(255 * q[3]) << 24) | (Math.round(255 * q[2]) << 16) | (Math.round(255 * q[1]) << 8) | (Math.round(255 * q[0]) << 0)) >>> 0)}
}
M4 = {multVec:function (m, v)
{
    return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2] + m[3] * v[3],m[4] * v[0] + m[5] * v[1] + m[6] * v[2] + m[7] * v[3],m[8] * v[0] + m[9] * v[1] + m[10] * v[2] + m[11] * v[3],m[12] * v[0] + m[13] * v[1] + m[14] * v[2] + m[15] * v[3]]
},dot:function (x, y)
{
    return x[0] * y[0] + x[1] * y[1] + x[2] * y[2] + x[3] * y[3]
},sml:function (a, y)
{
    return [a * y[0],a * y[1],a * y[2],a * y[3]]
}}

concatRGBA = function (bufs)
{
    var a, b, g, i, il, img, j, nimg, noff, r, tlen

    tlen = 0
    for (i = 0; i < bufs.length; i++)
    {
        tlen += bufs[i].byteLength
    }
    nimg = new Uint8Array(tlen)
    noff = 0
    for (i = 0; i < bufs.length; i++)
    {
        img = new Uint8Array(bufs[i])
        il = img.length
        j = 0
        while (j < il)
        {
            r = img[j]
            g = img[j + 1]
            b = img[j + 2]
            a = img[j + 3]
            if (a === 0)
            {
                r = g = b = 0
            }
            nimg[noff + j] = r
            nimg[noff + j + 1] = g
            nimg[noff + j + 2] = b
            nimg[noff + j + 3] = a
            j += 4
        }
        noff += il
    }
    return nimg.buffer
}
export default {encode:encode};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG5nLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9wbmcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQU1JLFdBQUE7OztBQUVKLG1CQUFTOzs7O0lBRUwsT0FBTyxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUUsS0FBSyxHQUFHLElBQUk7V0FDaEMsTUFBTSxJQUFJOzs7QUFFZCx1QkFBYSxNQUFLLEtBQUksS0FBSSxHQUFFOzs7O0lBRXhCLE1BQU0sT0FBTztJQUNiLGdCQUFXLElBQUUsTUFBSTtJQUNqQixnQkFBVyxNQUFJO0lBRWYsT0FBTyxLQUFLO0lBQ1osSUFBSTtRQUVELE9BQU87O1FBQUksS0FBSyxRQUFRLEVBQUUsRUFBRSxHQUFHLE9BQUs7O1FBQ3BDLFNBQVE7O2FBQ0gsSUFBSyxTQUFNOztZQUNYLEtBQUssSUFBRSxNQUFNLEtBQUssSUFBRSxNQUFNLEtBQUssSUFBRSxJQUFFLFNBQU8sTUFBSTs7O1NBRWxELElBQUssT0FBSTs7UUFDVCxJQUFPLE1BQUksSUFBRTtRQUNiLEtBQU8sSUFBRSxJQUFFO1FBQ1gsT0FBTyxLQUFLLEtBQUc7UUFDZixJQUFPO1lBRUgsU0FBTTs7bUJBQ1EsSUFBRTs7Z0JBQU0sS0FBSyxJQUFFLEtBQU0sS0FBSyxLQUFHO2dCQUFJOzs7aUJBQy9DLFNBQU07O21CQUNRLElBQUU7O2dCQUFNLEtBQUssSUFBRSxLQUFNLEtBQUssS0FBRztnQkFBSTs7bUJBQ2pDLElBQUU7O2dCQUFNLEtBQUssSUFBRSxNQUFNLEtBQUssS0FBRyxLQUFLLEtBQUssSUFBRSxJQUFFO2dCQUFPOzs7aUJBQ2hFLFNBQU07O21CQUNRLElBQUU7O2dCQUFNLEtBQUssSUFBRSxNQUFNLEtBQUssS0FBRyxLQUFLLEtBQUssSUFBRSxJQUFFO2dCQUFPOzs7aUJBQ2hFLFNBQU07O21CQUNRLElBQUU7O2dCQUFNLEtBQUssSUFBRSxNQUFNLEtBQUssS0FBRyxNQUFPLEtBQUssSUFBRSxJQUFFLFNBQU87Z0JBQUs7O21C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
//# sourceURL=../../../../kode/ked/util/img/png.kode
