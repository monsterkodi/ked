var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var config

import kxk from "../../kxk.js"
let noon = kxk.noon
let slash = kxk.slash
let post = kxk.post
let watcher = kxk.watcher
let sds = kxk.sds

import configschema from "./configschema.js"


config = (function ()
{
    function config ()
    {}




    config["reloadTimer"] = null
    config["saveTimer"] = null
    config["setDefaults"] = function (data)
    {
        var key, preset, section, spec, specs

        for (section in configschema)
        {
            specs = configschema[section]
            for (key in specs)
            {
                spec = specs[key]
                if (!(_k_.in(spec.type,['map','words'])) || !spec.preset)
                {
                    continue
                }
                if (!_k_.empty((data[section] != null ? data[section][key] : undefined)))
                {
                    continue
                }
                preset = (spec.type === 'words' ? spec.preset.split(' ') : _k_.clone((spec.preset)))
                sds.set(data,[section,key],preset)
            }
        }
        return data
    }

    config["load"] = async function ()
    {
        var _26_14_

        this.loaded = new Promise((function (resolve)
        {
            return this.resolveLoaded = resolve
        }).bind(this))
        this.file = ((_26_14_=this.file) != null ? _26_14_ : slash.path(_k_.dir(),'../../../config'))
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
        var _53_20_

        config.data = ((_53_20_=config.data) != null ? _53_20_ : {})
        sds.set(config.data,path,value)
        return config.changed()
    }

    config["replace"] = function (data)
    {
        config.data = data
        return config.changed()
    }

    config["changed"] = function ()
    {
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
        this.data = this.setDefaults((data != null ? data : {}))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7SUFBTTtJQUFLO0lBQVE7O09BQ2xDLG1CQUFBOzs7QUFDTCxVQUFEOzs7Ozs7OztJQUtJLFFBQUMsZ0JBQWE7SUFDZCxRQUFDLGNBQWE7SUFFZCxRQUFDLDBCQUFhOzs7O2FBRU4sV0FBaUI7O1lBQVQsUUFBUztpQkFDYixPQUFZOztnQkFBUixPQUFROzZCQUNBLEtBQUssTUFBYSxNQUFNLGVBQWdCLEtBQUs7O29CQUF6RDs7Z0NBQ2tCLEtBQUssbUJBQUwsS0FBSyxTQUFVOztvQkFBakM7O2dCQUNBLFVBQVMsS0FBSyxTQUFRLFVBQVUsS0FBSyxPQUFPLE1BQU0sa0JBQWEsS0FBSztnQkFDcEUsSUFBSSxJQUFJLE1BQU0sUUFBUSxLQUFLOzs7ZUFFbkM7OztJQUVKLFFBQUM7Ozs7UUFFRyxLQUFDLGFBQWEsbUJBQVM7O21CQUFZLEtBQUMsZ0JBQWdCOztRQUNwRCxLQUFDLGlCQUFELEtBQUMsMEJBQVEsTUFBTSxLQUFNLFVBQUk7Y0FFdkIsUUFBUSxNQUFNLEtBQUMsTUFBSyxVQUFVO2NBQzlCLEtBQUM7UUFFSCxLQUFLLEtBQUssZ0JBQWdCLE9BQU87UUFDakMsS0FBSyxHQUFHLGdCQUFnQixPQUFPO2VBRS9CLEtBQUM7OztJQUVMLFFBQUMsNkJBQWdCOztlQUFRLE9BQU8sSUFBSSxNQUFTLElBQUksSUFBSSxPQUFPLEtBQUs7OztJQUVqRSxRQUFDOztZQUVnQyxLQUFDOztZQUE5QixhQUFhLEtBQUM7O1FBQ2QsS0FBQyxjQUFjO1FBQ2YsS0FBSyxlQUFlLGdCQUFnQixPQUFPO2VBQzNDLE9BQU87OztJQUVYLFFBQUMsa0JBQUssTUFBSzs7ZUFBUyxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7OztJQUM3QyxRQUFDLGtCQUFLLE1BQUs7O1FBQVMsSUFBSSxJQUFJLE9BQU8sS0FBSyxLQUFLO2VBQU8sS0FBSyxLQUFLLE9BQU8sS0FBSyxPQUFPOzs7SUFLakYsUUFBQyxxQkFBUSxNQUFLOzs7O1FBRVYsT0FBTyxpQkFBUCxPQUFPO1FBQ1AsSUFBSSxJQUFJLE9BQU8sS0FBSyxLQUFLO2VBQ3pCLE9BQU87OztJQUVYLFFBQUMsc0JBQVM7O1FBRU4sT0FBTyxPQUFPO2VBQ2QsT0FBTzs7O0lBRVgsUUFBQzs7UUFFRyxhQUFhLE9BQU87UUFDcEIsT0FBTyxZQUFZLFdBQVcsT0FBTyxNQUFNO2VBQzNDLEtBQUssS0FBSyxnQkFBZ0IsT0FBTzs7O0lBRXJDLFFBQUM7O2FBRWEsT0FBTzs7OztRQUNqQixhQUFhLE9BQU87UUFDcEIsT0FBTyxZQUFZO2FBQ1QsT0FBTzs7OztlQUNqQixLQUFLLEtBQUssT0FBTyxLQUFLLE9BQU87OztJQUVqQyxRQUFDOzs7O2NBRUssUUFBUSxTQUFTLEtBQUM7UUFDcEIsYUFBUSxLQUFLLEtBQUssS0FBQztZQUNSLEtBQUMsYUFBYyxLQUFDOzttQkFBekIsS0FBQzs7UUFDSCxLQUFDLE9BQU8sS0FBQyxhQUFZLGVBQUE7ZUFDckIsS0FBQzs7O0lBRUwsUUFBQywyQkFBYzs7WUFFTCxNQUFNLFNBQVEsS0FBQzs7OztxQkFDZixNQUFNLFFBQWUsU0FBUzs7OztZQUVQLEtBQUM7O1lBQTlCLGFBQWEsS0FBQzs7ZUFDZCxLQUFDLGNBQWM7O21CQUFlLEtBQUM7dUJBQVU7OztJQUU3QyxRQUFDOztRQUVHLEtBQUMsYUFBYSxtQkFBUzs7bUJBQVksS0FBQyxnQkFBZ0I7Ozs7a0JBRzlDLEtBQUM7WUFDSCxLQUFLLEtBQUssZ0JBQWdCLE9BQU87O2VBQy9COztZQUNGLFlBQUksdUJBQXVCOztlQUUvQixLQUFDOzs7V0FsR1I7OztBQW9HRCxLQUFLLEdBQUcseUJBQWU7O1dBQVUsT0FBTyxhQUFhOztlQUU5QyJ9
