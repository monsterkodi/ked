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
    config["setDefaults"] = function ()
    {
        if (_k_.empty(this.data.sourceFileExtensions))
        {
            return this.data.sourceFileExtensions = fileutil.sourceFileExtensions
        }
    }

    config["load"] = async function ()
    {
        var _19_14_

        this.loaded = new Promise((function (resolve)
        {
            return this.resolveLoaded = resolve
        }).bind(this))
        this.file = ((_19_14_=this.file) != null ? _19_14_ : slash.path(_k_.dir(),'../../../config'))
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
        return post.removeListener('config.toggle',config.onConfigToggle)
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

    config["read"] = async function ()
    {
        await watcher.snapshot(this.file)
        this.data = await noon.load(this.file)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7SUFBTTtJQUFLO0lBQVE7O09BQ2xDLGVBQUE7OztBQUNMLFVBQUQ7Ozs7Ozs7O0lBS0ksUUFBQyxnQkFBYTtJQUVkLFFBQUM7O3NCQUVZLEtBQUMsS0FBSzs7bUJBQ1gsS0FBQyxLQUFLLHVCQUF1QixTQUFTOzs7O0lBRTlDLFFBQUM7Ozs7UUFFRyxLQUFDLGFBQWEsbUJBQVM7O21CQUFZLEtBQUMsZ0JBQWdCOztRQUNwRCxLQUFDLGlCQUFELEtBQUMsMEJBQVEsTUFBTSxLQUFNLFVBQUk7Y0FFdkIsUUFBUSxNQUFNLEtBQUMsTUFBSyxVQUFVO2NBQzlCLEtBQUM7UUFFSCxLQUFLLEtBQUssZ0JBQWdCLE9BQU87UUFDakMsS0FBSyxHQUFHLGdCQUFnQixPQUFPO2VBRS9CLEtBQUM7OztJQUVMLFFBQUMsNkJBQWdCOztlQUFRLE9BQU8sSUFBSSxNQUFTLElBQUksSUFBSSxPQUFPLEtBQUs7OztJQUVqRSxRQUFDOztZQUVnQyxLQUFDOztZQUE5QixhQUFhLEtBQUM7O1FBQ2QsS0FBQyxjQUFjO2VBQ2YsS0FBSyxlQUFlLGdCQUFnQixPQUFPOzs7SUFFL0MsUUFBQyxrQkFBSyxNQUFLOztlQUFTLElBQUksSUFBSSxPQUFPLEtBQUssS0FBSzs7O0lBQzdDLFFBQUMsa0JBQUssTUFBSzs7UUFBUyxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7ZUFBTyxLQUFLLEtBQUssT0FBTyxLQUFLLE9BQU87OztJQUVqRixRQUFDOztjQUVLLFFBQVEsU0FBUyxLQUFDO1FBQ3BCLEtBQUMsYUFBUSxLQUFLLEtBQUssS0FBQztRQUNwQixLQUFDO2VBQ0QsS0FBQzs7O0lBRUwsUUFBQywyQkFBYzs7WUFFTixNQUFNLFNBQVEsS0FBQzs7OztxQkFDZixNQUFNLFFBQWUsU0FBUzs7OztZQUVOLEtBQUM7O1lBQTlCLGFBQWEsS0FBQzs7ZUFDZCxLQUFDLGNBQWM7O21CQUFlLEtBQUM7dUJBQVU7OztJQUU3QyxRQUFDOztRQUVHLEtBQUMsYUFBYSxtQkFBUzs7bUJBQVksS0FBQyxnQkFBZ0I7Ozs7a0JBRzlDLEtBQUM7WUFDSCxLQUFLLEtBQUssZ0JBQWdCLE9BQU87O2VBQy9COztZQUNGLFlBQUksdUJBQXVCOztlQUUvQixLQUFDOzs7V0E3RFI7OztBQStERCxLQUFLLEdBQUcseUJBQWU7O1dBQVUsT0FBTyxhQUFhOztlQUU5QyJ9
//# sourceURL=../../../kode/ked/util/config.kode
