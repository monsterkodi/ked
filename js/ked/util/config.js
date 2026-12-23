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
        if (_k_.empty(this.data.sourceFileExtensions))
        {
            return this.data.sourceFileExtensions = fileutil.sourceFileExtensions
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7SUFBTTtJQUFLO0lBQVE7O09BQ2xDLGVBQUE7OztBQUNMLFVBQUQ7Ozs7Ozs7O0lBS0ksUUFBQyxnQkFBYTtJQUNkLFFBQUMsY0FBYTtJQUVkLFFBQUM7O3NCQUVZLEtBQUMsS0FBSzs7bUJBQ1gsS0FBQyxLQUFLLHVCQUF1QixTQUFTOzs7O0lBRTlDLFFBQUM7Ozs7UUFFRyxLQUFDLGFBQWEsbUJBQVM7O21CQUFZLEtBQUMsZ0JBQWdCOztRQUNwRCxLQUFDLGlCQUFELEtBQUMsMEJBQVEsTUFBTSxLQUFNLFVBQUk7Y0FFdkIsUUFBUSxNQUFNLEtBQUMsTUFBSyxVQUFVO2NBQzlCLEtBQUM7UUFFSCxLQUFLLEtBQUssZ0JBQWdCLE9BQU87UUFDakMsS0FBSyxHQUFHLGdCQUFnQixPQUFPO2VBRS9CLEtBQUM7OztJQUVMLFFBQUMsNkJBQWdCOztlQUFRLE9BQU8sSUFBSSxNQUFTLElBQUksSUFBSSxPQUFPLEtBQUs7OztJQUVqRSxRQUFDOztZQUVnQyxLQUFDOztZQUE5QixhQUFhLEtBQUM7O1FBQ2QsS0FBQyxjQUFjO1FBQ2YsS0FBSyxlQUFlLGdCQUFnQixPQUFPO2VBQzNDLE9BQU87OztJQUVYLFFBQUMsa0JBQUssTUFBSzs7ZUFBUyxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7OztJQUM3QyxRQUFDLGtCQUFLLE1BQUs7O1FBQVMsSUFBSSxJQUFJLE9BQU8sS0FBSyxLQUFLO2VBQU8sS0FBSyxLQUFLLE9BQU8sS0FBSyxPQUFPOzs7SUFLakYsUUFBQyxxQkFBUSxNQUFLOzs7O1FBRVYsT0FBTyxpQkFBUCxPQUFPO1FBQ1AsSUFBSSxJQUFJLE9BQU8sS0FBSyxLQUFLO1FBQ3pCLGFBQWEsT0FBTztRQUNwQixPQUFPLFlBQVksV0FBVyxPQUFPLE1BQU07ZUFDM0MsS0FBSyxLQUFLLGdCQUFnQixPQUFPOzs7SUFFckMsUUFBQzs7YUFFYSxPQUFPOzs7O1FBQ2pCLGFBQWEsT0FBTztRQUNwQixPQUFPLFlBQVk7YUFDVCxPQUFPOzs7O2VBQ2pCLEtBQUssS0FBSyxPQUFPLEtBQUssT0FBTzs7O0lBRWpDLFFBQUM7Ozs7Y0FFSyxRQUFRLFNBQVMsS0FBQztRQUNwQixhQUFRLEtBQUssS0FBSyxLQUFDO1lBQ1IsS0FBQyxhQUFjLEtBQUM7O21CQUF6QixLQUFDOztRQUNILEtBQUMsT0FBTztRQUNSLEtBQUM7ZUFDRCxLQUFDOzs7SUFFTCxRQUFDLDJCQUFjOztZQUVMLE1BQU0sU0FBUSxLQUFDOzs7O3FCQUNmLE1BQU0sUUFBZSxTQUFTOzs7O1lBRVAsS0FBQzs7WUFBOUIsYUFBYSxLQUFDOztlQUNkLEtBQUMsY0FBYzs7bUJBQWUsS0FBQzt1QkFBVTs7O0lBRTdDLFFBQUM7O1FBRUcsS0FBQyxhQUFhLG1CQUFTOzttQkFBWSxLQUFDLGdCQUFnQjs7OztrQkFHOUMsS0FBQztZQUNILEtBQUssS0FBSyxnQkFBZ0IsT0FBTzs7ZUFDL0I7O1lBQ0YsWUFBSSx1QkFBdUI7O2VBRS9CLEtBQUM7OztXQXBGUjs7O0FBc0ZELEtBQUssR0FBRyx5QkFBZTs7V0FBVSxPQUFPLGFBQWE7O2VBRTlDIn0=
