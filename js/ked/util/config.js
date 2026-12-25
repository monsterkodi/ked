var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var config

import kxk from "../../kxk.js"
let noon = kxk.noon
let slash = kxk.slash
let post = kxk.post
let watcher = kxk.watcher
let sds = kxk.sds
let kstr = kxk.kstr

import configschema from "./configschema.js"


config = (function ()
{
    function config ()
    {}


    config["presets"] = {}


    config["reloadTimer"] = null
    config["saveTimer"] = null
    config["setDefaults"] = function (data)
    {
        var key, section, spec, specs

        for (section in configschema)
        {
            specs = configschema[section]
            for (key in specs)
            {
                spec = specs[key]
                if (!(_k_.in(spec.type,['map','list'])) || !spec.preset)
                {
                    continue
                }
                if (!_k_.empty((data[section] != null ? data[section][key] : undefined)))
                {
                    continue
                }
                sds.set(data,[section,key],(_k_.clone(spec.preset)))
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
        this.loadPresets()
        await watcher.watch(this.file,{recursive:false})
        await this.read()
        post.emit('config.loaded',config.data)
        post.on('config.toggle',config.onConfigToggle)
        return this.resolveLoaded()
    }

    config["onConfigToggle"] = function (path)
    {
        return config.set(path,!config.get(path))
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
        var entry, found, key, preset, section

        ;[section,key,entry] = (_k_.isStr(path) ? path.split('.') : path)
        found = sds.get(config.data,path)
        preset = sds.get(config.presets,path)
        if (!(key != null) && preset)
        {
            return Object.assign({},preset,found)
        }
        if ((entry != null) && (sds.get(config.data,[section,key]) != null))
        {
            return (found != null ? found : value)
        }
        return (found != null ? found : (preset != null ? preset : value))
    }

    config["loadPresets"] = function ()
    {
        var key, section, spec, specs, words

        this.presets = {}
        for (section in configschema)
        {
            specs = configschema[section]
            this.presets[section] = {}
            for (key in specs)
            {
                spec = specs[key]
                if (!(spec.preset != null))
                {
                    continue
                }
                words = spec.type === 'words' && _k_.isStr(spec.preset)
                this.presets[section][key] = (words ? kstr.chunks(spec.preset) : _k_.clone((spec.preset)))
            }
        }
    }

    config["set"] = function (path, value)
    {
        sds.set(config.data,path,value)
        return noon.save(config.file,config.data)
    }

    config["change"] = function (path, value)
    {
        var _75_20_

        config.data = ((_75_20_=config.data) != null ? _75_20_ : {})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvbmZpZy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7SUFBTTtJQUFLO0lBQVE7SUFBSTs7T0FDdEMsbUJBQUE7OztBQUNMLFVBQUQ7Ozs7OztJQUdJLFFBQUM7OztJQUdELFFBQUMsZ0JBQWE7SUFDZCxRQUFDLGNBQWE7SUFFZCxRQUFDLDBCQUFhOzs7O2FBRU4sV0FBaUI7O1lBQVQsUUFBUztpQkFDYixPQUFZOztnQkFBUixPQUFROzZCQUNBLEtBQUssTUFBYSxNQUFNLGNBQWUsS0FBSzs7b0JBQXhEOztnQ0FDa0IsS0FBSyxtQkFBTCxLQUFLLFNBQVU7O29CQUFqQzs7Z0JBQ0EsSUFBSSxJQUFJLE1BQU0sUUFBUSxnQkFBWSxLQUFLOzs7ZUFFL0M7OztJQUVKLFFBQUM7Ozs7UUFFRyxLQUFDLGFBQWEsbUJBQVM7O21CQUFZLEtBQUMsZ0JBQWdCOztRQUNwRCxLQUFDLGlCQUFELEtBQUMsMEJBQVEsTUFBTSxLQUFNLFVBQUk7UUFDekIsS0FBQztjQUVDLFFBQVEsTUFBTSxLQUFDLE1BQUssVUFBVTtjQUM5QixLQUFDO1FBRUgsS0FBSyxLQUFLLGdCQUFnQixPQUFPO1FBQ2pDLEtBQUssR0FBRyxnQkFBZ0IsT0FBTztlQUUvQixLQUFDOzs7SUFFTCxRQUFDLDZCQUFnQjs7ZUFBUSxPQUFPLElBQUksTUFBUyxPQUFPLElBQUk7OztJQUV4RCxRQUFDOztZQUVnQyxLQUFDOztZQUE5QixhQUFhLEtBQUM7O1FBQ2QsS0FBQyxjQUFjO1FBQ2YsS0FBSyxlQUFlLGdCQUFnQixPQUFPO2VBQzNDLE9BQU87OztJQUVYLFFBQUMsa0JBQUssTUFBSzs7OztVQUVOLFFBQVEsSUFBSSxVQUFpQixVQUFSLFFBQWMsS0FBSyxNQUFNLE9BQU87UUFFdEQsUUFBUyxJQUFJLElBQUksT0FBTyxLQUFLO1FBQzdCLFNBQVMsSUFBSSxJQUFJLE9BQU8sUUFBUTtjQUVPLGdCQUFTOzttQkFBOUMsT0FBTyxVQUFVLE9BQU87O2FBQ1AsbUJBQVcsSUFBSSxJQUFJLE9BQU8sTUFBTSxRQUFROztvQkFBekQsZ0JBQUEsUUFBUTs7Z0JBRVYsZ0JBQUEsU0FBUSxpQkFBQSxTQUFTOzs7SUFFckIsUUFBQzs7OztRQUVHLEtBQUM7YUFDRyxXQUFpQjs7WUFBVCxRQUFTO1lBQ2pCLEtBQUMsUUFBUTtpQkFDTCxPQUFZOztnQkFBUixPQUFRO3NCQUNJLEtBQUs7O29CQUFyQjs7Z0JBQ0EsUUFBUSxLQUFLLFNBQVEsV0FBMkIsVUFBZixLQUFLO2dCQUN0QyxLQUFDLFFBQVEsU0FBUyxRQUFPLFFBQVEsS0FBSyxPQUFPLEtBQUsscUJBQWdCLEtBQUs7Ozs7O0lBRW5GLFFBQUMsa0JBQUssTUFBSzs7UUFBUyxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7ZUFBTyxLQUFLLEtBQUssT0FBTyxLQUFLLE9BQU87OztJQUtqRixRQUFDLHFCQUFRLE1BQUs7Ozs7UUFFVixPQUFPLGlCQUFQLE9BQU87UUFDUCxJQUFJLElBQUksT0FBTyxLQUFLLEtBQUs7ZUFDekIsT0FBTzs7O0lBRVgsUUFBQyxzQkFBUzs7UUFFTixPQUFPLE9BQU87ZUFDZCxPQUFPOzs7SUFFWCxRQUFDOztRQUVHLGFBQWEsT0FBTztRQUNwQixPQUFPLFlBQVksV0FBVyxPQUFPLE1BQU07ZUFDM0MsS0FBSyxLQUFLLGdCQUFnQixPQUFPOzs7SUFFckMsUUFBQzs7YUFFYSxPQUFPOzs7O1FBQ2pCLGFBQWEsT0FBTztRQUNwQixPQUFPLFlBQVk7YUFDVCxPQUFPOzs7O2VBQ2pCLEtBQUssS0FBSyxPQUFPLEtBQUssT0FBTzs7O0lBRWpDLFFBQUM7Ozs7Y0FFSyxRQUFRLFNBQVMsS0FBQztRQUNwQixhQUFRLEtBQUssS0FBSyxLQUFDO1lBQ1IsS0FBQyxhQUFjLEtBQUM7O21CQUF6QixLQUFDOztRQUNILEtBQUMsT0FBTyxLQUFDLGFBQVksZUFBQTtlQUNyQixLQUFDOzs7SUFFTCxRQUFDLDJCQUFjOztZQUVMLE1BQU0sU0FBUSxLQUFDOzs7O3FCQUNmLE1BQU0sUUFBZSxTQUFTOzs7O1lBRVAsS0FBQzs7WUFBOUIsYUFBYSxLQUFDOztlQUNkLEtBQUMsY0FBYzs7bUJBQWUsS0FBQzt1QkFBVTs7O0lBRTdDLFFBQUM7O1FBRUcsS0FBQyxhQUFhLG1CQUFTOzttQkFBWSxLQUFDLGdCQUFnQjs7OztrQkFHOUMsS0FBQztZQUNILEtBQUssS0FBSyxnQkFBZ0IsT0FBTzs7ZUFDL0I7O1lBQ0YsWUFBSSx1QkFBdUI7O2VBRS9CLEtBQUM7OztXQXhIUjs7O0FBMEhELEtBQUssR0FBRyx5QkFBZTs7V0FBVSxPQUFPLGFBQWE7O2VBRTlDIn0=
