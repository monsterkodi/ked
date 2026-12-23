var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var config

import kxk from "../../kxk.js"
let noon = kxk.noon
let slash = kxk.slash
let post = kxk.post
let watcher = kxk.watcher
let sds = kxk.sds

import fileutil from "./fileutil.js"


config = (function ()
{
    function config ()
    {}




    config["reloadTimer"] = null
    config["saveTimer"] = null
    config["setDefaults"] = function ()
    {
        if (_k_.empty((this.data.files != null ? this.data.files.sources : undefined)))
        {
            return sds.set(this.data,'files.sources',fileutil.sourceFileExtensions)
        }
    }

    config["load"] = async function ()
    {
        var _20_14_

        this.loaded = new Promise((function (resolve)
        {
            return this.resolveLoaded = resolve
        }).bind(this))
        this.file = ((_20_14_=this.file) != null ? _20_14_ : slash.path(_k_.dir(),'../../../config'))
        await watcher.watch(this.file,{recursive:false})
        await this.read()
        post.emit('config.loaded',config.data)
        post.on('config.toggle',config.onConfigToggle)
        return this.resolveLoaded()
    }

    config["onConfigToggle"] = function (path)
    {
        return config.set(path,!sds.get(config.data,path))
    }

    config["close"] = function ()
    {
        if (this.reloadTimer)
        {
            clearTimeout(this.reloadTimer)
        }
        this.reloadTimer = null
        post.removeListener('config.toggle',config.onConfigToggle)
        return config.flush()
    }

    config["get"] = function (path, value)
    {
        return sds.get(config.data,path,value)
    }

    config["set"] = function (path, value)
    {
        sds.set(config.data,path,value)
        return noon.save(config.file,config.data)
    }

    config["change"] = function (path, value)
    {
        var _47_20_

        config.data = ((_47_20_=config.data) != null ? _47_20_ : {})
        sds.set(config.data,path,value)
        clearTimeout(config.saveTimer)
        config.saveTimer = setTimeout(config.flush,300)
        return post.emit('config.loaded',config.data)
    }

    config["flush"] = function ()
    {
        if (!config.saveTimer)
        {
            return
        }
        clearTimeout(config.saveTimer)
        config.saveTimer = null
        if (!config.file)
        {
            return
        }
        return noon.save(config.file,config.data)
    }

    config["read"] = async function ()
    {
        var data

        await watcher.snapshot(this.file)
        data = await noon.load(this.file)
        if (this.saveTimer && this.data)
        {
            return this.data
        }
        this.data = data
        this.setDefaults()
        return this.data
    }

    config["onFileChange"] = function (event)
    {
        if (event.path !== this.file)
        {
            return
        }
        if (!(_k_.in(event.change,['modify','rename'])))
        {
            return
        }
        if (this.reloadTimer)
        {
            clearTimeout(this.reloadTimer)
        }
        return this.reloadTimer = setTimeout(((function ()
        {
            return this.reload()
        }).bind(this)),100)
    }

    config["reload"] = async function ()
    {
        this.loaded = new Promise((function (resolve)
        {
            return this.resolveLoaded = resolve
        }).bind(this))
        try
        {
            await this.read()
            post.emit('config.loaded',config.data)
        }
        catch (err)
        {
            console.log('config reload failed',err)
        }
        return this.resolveLoaded()
    }

    return config
})()

post.on('file.change',(function (event)
{
    return config.onFileChange(event)
}).bind(this))
export default config;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7SUFBTTtJQUFLO0lBQVE7O09BQ2xDLGVBQUE7OztBQUNMLFVBQUQ7Ozs7Ozs7O0lBS0ksUUFBQyxnQkFBYTtJQUNkLFFBQUMsY0FBYTtJQUVkLFFBQUM7O3VCQUVZLEtBQUMsS0FBSyxnQkFBTixLQUFDLEtBQUssTUFBTzs7bUJBQ2xCLElBQUksSUFBSSxLQUFDLEtBQUssZ0JBQWdCLFNBQVM7Ozs7SUFFL0MsUUFBQzs7OztRQUVHLEtBQUMsYUFBYSxtQkFBUzs7bUJBQVksS0FBQyxnQkFBZ0I7O1FBQ3BELEtBQUMsaUJBQUQsS0FBQywwQkFBUSxNQUFNLEtBQU0sVUFBSTtjQUV2QixRQUFRLE1BQU0sS0FBQyxNQUFLLFVBQVU7Y0FDOUIsS0FBQztRQUVILEtBQUssS0FBSyxnQkFBZ0IsT0FBTztRQUNqQyxLQUFLLEdBQUcsZ0JBQWdCLE9BQU87ZUFFL0IsS0FBQzs7O0lBRUwsUUFBQyw2QkFBZ0I7O2VBQVEsT0FBTyxJQUFJLE1BQVMsSUFBSSxJQUFJLE9BQU8sS0FBSzs7O0lBRWpFLFFBQUM7O1lBRWdDLEtBQUM7O1lBQTlCLGFBQWEsS0FBQzs7UUFDZCxLQUFDLGNBQWM7UUFDZixLQUFLLGVBQWUsZ0JBQWdCLE9BQU87ZUFDM0MsT0FBTzs7O0lBRVgsUUFBQyxrQkFBSyxNQUFLOztlQUFTLElBQUksSUFBSSxPQUFPLEtBQUssS0FBSzs7O0lBQzdDLFFBQUMsa0JBQUssTUFBSzs7UUFBUyxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7ZUFBTyxLQUFLLEtBQUssT0FBTyxLQUFLLE9BQU87OztJQUtqRixRQUFDLHFCQUFRLE1BQUs7Ozs7UUFFVixPQUFPLGlCQUFQLE9BQU87UUFDUCxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7UUFDekIsYUFBYSxPQUFPO1FBQ3BCLE9BQU8sWUFBWSxXQUFXLE9BQU8sTUFBTTtlQUMzQyxLQUFLLEtBQUssZ0JBQWdCLE9BQU87OztJQUVyQyxRQUFDOzthQUVhLE9BQU87Ozs7UUFDakIsYUFBYSxPQUFPO1FBQ3BCLE9BQU8sWUFBWTthQUNULE9BQU87Ozs7ZUFDakIsS0FBSyxLQUFLLE9BQU8sS0FBSyxPQUFPOzs7SUFFakMsUUFBQzs7OztjQUVLLFFBQVEsU0FBUyxLQUFDO1FBQ3BCLGFBQVEsS0FBSyxLQUFLLEtBQUM7WUFDUixLQUFDLGFBQWMsS0FBQzs7bUJBQXpCLEtBQUM7O1FBQ0gsS0FBQyxPQUFPO1FBQ1IsS0FBQztlQUNELEtBQUM7OztJQUVMLFFBQUMsMkJBQWM7O1lBRUwsTUFBTSxTQUFRLEtBQUM7Ozs7cUJBQ2YsTUFBTSxRQUFlLFNBQVM7Ozs7WUFFUCxLQUFDOztZQUE5QixhQUFhLEtBQUM7O2VBQ2QsS0FBQyxjQUFjOzttQkFBZSxLQUFDO3VCQUFVOzs7SUFFN0MsUUFBQzs7UUFFRyxLQUFDLGFBQWEsbUJBQVM7O21CQUFZLEtBQUMsZ0JBQWdCOzs7O2tCQUc5QyxLQUFDO1lBQ0gsS0FBSyxLQUFLLGdCQUFnQixPQUFPOztlQUMvQjs7WUFDRixZQUFJLHVCQUF1Qjs7ZUFFL0IsS0FBQzs7O1dBcEZSOzs7QUFzRkQsS0FBSyxHQUFHLHlCQUFlOztXQUFVLE9BQU8sYUFBYTs7ZUFFOUMifQ==
