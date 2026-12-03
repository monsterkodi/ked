var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var loader

import child_process from "child_process"
import fs from "fs"

import kxk from "../../../kxk.js"
let slash = kxk.slash


loader = (function ()
{
    function loader ()
    {}

    loader["infos"] = {}
    loader["images"] = {}
    loader["file"] = function (path)
    {
        return slash.untilde(path)
    }

    loader["mtime"] = function (file)
    {
        try
        {
            return fs.statSync(file).mtimeMs
        }
        catch (err)
        {
            return null
        }
    }

    loader["size"] = function (file, mtime)
    {
        var h, info, key, result, w

        key = `${file}:${mtime}`
        info = this.infos[key]
        if ((info != null))
        {
            return info
        }
        result = child_process.spawnSync('magick',['identify','-format','%w %h',`${file}[0]`],{maxBuffer:0x100000})
        if (result.status !== 0)
        {
            return null
        }
        ;[w,h] = String(result.stdout).trim().split(' ').map(function (s)
        {
            return parseInt(s)
        })
        if (!(w > 0 && h > 0))
        {
            return null
        }
        return this.infos[key] = {w:w,h:h}
    }

    loader["fit"] = function (info, pw, ph)
    {
        var s

        s = _k_.min(pw / info.w,ph / info.h)
        return {w:_k_.max(1,Math.round(info.w * s)),h:_k_.max(1,Math.round(info.h * s))}
    }

    loader["render"] = function (file, w, h)
    {
        var result

        result = child_process.spawnSync('magick',[`${file}[0]`,'-resize',`${w}x${h}!`,'-strip','png:-'],{maxBuffer:0x10000000})
        if (result.status !== 0)
        {
            return null
        }
        return result.stdout
    }

    loader["get"] = function (t, path, pw, ph)
    {
        var dim, file, have, img, info, key, mtime, png, _68_20_, _68_24_

        if (!(pw > 0 && ph > 0))
        {
            return null
        }
        file = this.file(path)
        mtime = this.mtime(file)
        if (!(mtime != null))
        {
            return null
        }
        info = this.size(file,mtime)
        if (!(info != null))
        {
            return null
        }
        dim = this.fit(info,pw,ph)
        key = `${mtime}:${dim.w}x${dim.h}`
        have = this.images[file]
        if ((have != null ? have.key : undefined) === key)
        {
            return have.img
        }
        if (((have != null ? (_68_20_=have.img) != null ? _68_20_.id : undefined : undefined) != null))
        {
            t.deleteImage(have.img.id)
            delete this.images[file]
        }
        png = this.render(file,dim.w,dim.h)
        if (!(png != null))
        {
            return null
        }
        img = {png:png,w:dim.w,h:dim.h,name:file}
        t.sendImg(img)
        this.images[file] = {key:key,img:img}
        return img
    }

    return loader
})()

export default loader;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibG9hZGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9sb2FkZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLG9CQUFBO09BQWMsU0FBQTs7T0FDTCxVQUFBO0lBQU07OztBQUVsQixVQUFEOzs7OztJQU1JLFFBQUM7SUFDRCxRQUFDO0lBRUQsUUFBQyxtQkFBTTs7ZUFBUSxNQUFNLFFBQVE7OztJQUU3QixRQUFDLG9CQUFPOzs7O21CQUdFLEdBQUcsU0FBUyxNQUFNOztlQUNsQjs7bUJBQ0E7Ozs7SUFFVixRQUFDLG1CQUFNLE1BQUs7Ozs7UUFFUixTQUFVLFFBQVE7UUFDbEIsT0FBTyxLQUFDLE1BQU07YUFDSjs7bUJBQVI7O1FBRUYsU0FBUyxjQUFjLFVBQVUsVUFBVSxXQUFXLFVBQVUsV0FBVyxZQUFXLFVBQVU7WUFFdEYsT0FBTyxXQUFVOzttQkFBekI7O1VBRUQsRUFBRSxLQUFLLE9BQU8sT0FBTyxRQUFRLE9BQU8sTUFBTSxLQUFLLGNBQUs7OzRCQUFVOztjQUNoRCxJQUFJLEtBQU0sSUFBSTs7bUJBQTNCOztlQUVGLEtBQUMsTUFBTSxRQUFRLEVBQUUsRUFBRSxFQUFFOzs7SUFFekIsUUFBQyxrQkFBSyxNQUFLLElBQUc7Ozs7UUFFVixZQUFRLEtBQUcsS0FBSyxFQUFFLEtBQUcsS0FBSztnQkFFekIsVUFBTyxhQUFRLEtBQUssSUFBRSxJQUFJLFVBQU8sYUFBUSxLQUFLLElBQUU7OztJQUVyRCxRQUFDLHFCQUFRLE1BQUssR0FBRTs7OztRQUVaLFNBQVMsY0FBYyxVQUFVLGFBQWEsVUFBVSxhQUFhLEtBQUssS0FBSyxTQUFTLFVBQVMsVUFBVTtZQUVqRyxPQUFPLFdBQVU7O21CQUF6Qjs7ZUFFRixPQUFPOzs7SUFFWCxRQUFDLGtCQUFLLEdBQUUsTUFBSyxJQUFHOzs7O2NBRUcsS0FBSyxLQUFNLEtBQUs7O21CQUE3Qjs7UUFFRixPQUFRLEtBQUMsS0FBSztRQUNkLFFBQVEsS0FBQyxNQUFNO2NBQ0Q7O21CQUFaOztRQUVGLE9BQU8sS0FBQyxLQUFLLEtBQUs7Y0FDSjs7bUJBQVo7O1FBRUYsTUFBTSxLQUFDLElBQUksS0FBSyxHQUFHO1FBQ25CLFNBQVMsU0FBUyxJQUFJLEtBQUssSUFBSTtRQUUvQixPQUFPLEtBQUMsT0FBTzthQUNELGVBQUEsS0FBTSxxQkFBTzs7bUJBQXpCLEtBQUs7O2NBRUosd0JBQUEsS0FBTSx1QkFBSzs7WUFDVixFQUFFLFlBQVksS0FBSyxJQUFJO21CQUNoQixLQUFDLE9BQU87O1FBRW5CLE1BQU0sS0FBQyxPQUFPLEtBQUssSUFBSSxFQUFFLElBQUk7Y0FDZjs7bUJBQVo7O1FBRUYsT0FBTSxJQUFJLElBQUksRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsS0FBSztRQUNuQyxFQUFFLFFBQVE7UUFFVixLQUFDLE9BQU8sU0FBUyxJQUFJLElBQUksSUFBSTtlQUU3Qjs7O1dBNUVQOzs7ZUE4RU0ifQ==
//# sourceURL=../../../../kode/ked/util/img/loader.kode
