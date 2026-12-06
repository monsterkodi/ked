var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var session

import noon from "../../kxk/noon.js"
import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import nfs from "../../kxk/nfs.js"
import sds from "../../kxk/sds.js"

import util from "../../kxk/util.js"
let isEqual = util.isEqual
let defaults = util.defaults
let sessionId = util.sessionId
let testDir = util.testDir

import frecent from "./frecent.js"

import fs from "fs"


session = (function ()
{
    _k_.extend(session, events)
    function session (opt)
    {
        var _28_25_, _30_31_, _32_30_, _34_33_

        this["cleanSessions"] = this["cleanSessions"].bind(this)
        this["listSessions"] = this["listSessions"].bind(this)
        this["newestSessionFile"] = this["newestSessionFile"].bind(this)
        this["pruneMissing"] = this["pruneMissing"].bind(this)
        this["missingFiles"] = this["missingFiles"].bind(this)
        this["loadAndMerge"] = this["loadAndMerge"].bind(this)
        this["save"] = this["save"].bind(this)
        this["load"] = this["load"].bind(this)
        this["reload"] = this["reload"].bind(this)
        this["recentFiles"] = this["recentFiles"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["close"] = this["close"].bind(this)
        this["delayedSave"] = this["delayedSave"].bind(this)
        this["del"] = this["del"].bind(this)
        this["set"] = this["set"].bind(this)
        this["get"] = this["get"].bind(this)
        this["keypath"] = this["keypath"].bind(this)
        opt = (opt != null ? opt : {})
        this.name = ((_28_25_=opt.name) != null ? _28_25_ : sessionId())
        this.timeout = ((_30_31_=opt.timeout) != null ? _30_31_ : 1000)
        this.sep = ((_32_30_=opt.separator) != null ? _32_30_ : '▸')
        this.headless = ((_34_33_=opt.headless) != null ? _34_33_ : false)
        this.dir = slash.absolute("~/.config/ked/sessions/")
        if (this.headless)
        {
            this.dir = slash.absolute("~/.config/ked/headless-sessions/")
        }
        if (opt.test)
        {
            this.dir = testDir("sessions")
        }
        this.file = slash.path(this.dir,`${this.name}.noon`)
        this.loaded = new Promise((function (resolve)
        {
            return this.resolveLoaded = resolve
        }).bind(this))
        if (!opt.fresh)
        {
            this.loadAndMerge()
            this.cleanSessions()
        }
        else
        {
            this.resolveLoaded()
        }
        return session.__super__.constructor.apply(this, arguments)
    }

    session.prototype["keypath"] = function (key)
    {
        return key.split(this.sep)
    }

    session.prototype["get"] = function (key, value)
    {
        if (!((key != null ? key.split : undefined) != null))
        {
            return _k_.clone((value))
        }
        return _k_.clone(sds.get(this.data,this.keypath(key),value))
    }

    session.prototype["set"] = function (key, value)
    {
        var _63_14_

        if (!(_k_.isStr(key)))
        {
            return
        }
        if (_k_.eql(this.get(key), value))
        {
            return
        }
        if (this.get(key) === value)
        {
            return
        }
        if (_k_.empty(value))
        {
            return this.del(key)
        }
        this.data = ((_63_14_=this.data) != null ? _63_14_ : {})
        sds.set(this.data,this.keypath(key),value)
        return this.delayedSave()
    }

    session.prototype["del"] = function (key)
    {
        if (!this.data)
        {
            return
        }
        sds.del(this.data,this.keypath(key))
        return this.delayedSave()
    }

    session.prototype["delayedSave"] = function ()
    {
        if (this.closed)
        {
            return
        }
        clearTimeout(this.timer)
        return this.timer = setTimeout(((function ()
        {
            return this.save()
        }).bind(this)),this.timeout)
    }

    session.prototype["close"] = async function ()
    {
        await this.save()
        clearTimeout(this.timer)
        this.timer = null
        return this.closed = true
    }

    session.prototype["clear"] = function ()
    {
        this.data = {}
        return clearTimeout(this.timer)
    }

    session.prototype["recentFiles"] = function ()
    {
        return Object.keys(this.get('files▸recent',{}))
    }

    session.prototype["reload"] = function ()
    {
        return this.load()
    }

    session.prototype["load"] = async function ()
    {
        try
        {
            return this.data = await noon.load(this.file)
        }
        catch (err)
        {
            console.error(`session -- can't load '${this.file}':`,err)
            return {}
        }
    }

    session.prototype["save"] = async function ()
    {
        var result, text

        if (!this.file)
        {
            return
        }
        if (_k_.empty(this.data))
        {
            return
        }
        clearTimeout(this.timer)
        this.timer = null
        try
        {
            text = noon.stringify(this.data,{indent:4,maxalign:8}) + '\n'
            result = await nfs.write(this.file,text)
            if (result.error)
            {
                console.log('session.save failed!',this.file,result)
            }
        }
        catch (err)
        {
            console.log(`session -- can't save to '${this.file}':`,err)
        }
    }

    session.prototype["loadAndMerge"] = async function ()
    {
        var file, recent

        if (await nfs.fileExists(this.file))
        {
            file = this.file
        }
        else
        {
            file = await this.newestSessionFile()
        }
        if (!_k_.empty(file))
        {
            recent = await noon.read(file)
            post.emit('session.merge',recent)
            this.set('files',recent.files)
            this.set('editor',recent.editor)
            this.set('novim',recent.novim)
        }
        this.emit('loaded')
        post.emit('session.loaded',this)
        this.resolveLoaded()
        return this.pruneMissing()
    }

    session.prototype["missingFiles"] = async function (files)
    {
        var found

        found = await Promise.all(files.map(function (f)
        {
            return nfs.fileExists(f)
        }))
        return files.filter(function (f, i)
        {
            return !found[i]
        })
    }

    session.prototype["pruneMissing"] = async function ()
    {
        var file, missing, posfiles, recent

        recent = Object.keys(frecent.buckets['file'])
        missing = await this.missingFiles(recent)
        var list = _k_.list(missing)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            delete frecent.buckets['file'][file]
        }
        if (!_k_.empty(missing))
        {
            this.set('files▸recent',frecent.store('file'))
        }
        posfiles = Object.keys(this.get('editor▸filepos',{}))
        missing = await this.missingFiles(posfiles)
        var list1 = _k_.list(missing)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            file = list1[_b_]
            this.del(`editor▸filepos▸${file}`)
        }
    }

    session.prototype["newestSessionFile"] = async function ()
    {
        var files

        files = await this.listSessions()
        return files.slice(-1)[0]
    }

    session.prototype["listSessions"] = async function ()
    {
        var f, files

        files = await nfs.list(this.dir)
        return (function () { var r_a_ = []; var list = _k_.list(files); for (var _b_ = 0; _b_ < list.length; _b_++)  { f = list[_b_];r_a_.push(f.path)  } return r_a_ }).bind(this)()
    }

    session.prototype["cleanSessions"] = async function ()
    {
        var file, files, maxFiles

        maxFiles = 100
        files = await this.listSessions()
        var list = _k_.list(files.slice(0, files.length - maxFiles))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            await nfs.remove(file)
        }
    }

    return session
})()

export default session;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9zZXNzaW9uLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsV0FBTjtPQUFXLGFBQVg7T0FBa0IsWUFBbEI7T0FBd0IsV0FBeEI7T0FBNkIsVUFBN0I7T0FBaUMsVUFBakM7O09BQ0ssV0FBQTtJQUFNO0lBQVE7SUFBUztJQUFVOztPQUMxQyxjQUFBOztPQUNGLFNBQUE7OztBQUNILFdBQUQ7O3dCQUFTO2FBa0JMLFNBQUc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLE9BQUEsY0FBQTtRQUVBLEtBQUMsaUJBQU8sSUFBSSwwQkFBTztRQUVuQixLQUFDLG9CQUFVLElBQUksNkJBQVU7UUFFekIsS0FBQyxnQkFBTyxJQUFJLCtCQUFZO1FBRXhCLEtBQUMscUJBQVcsSUFBSSw4QkFBVztRQUUzQixLQUFDLE1BQU8sTUFBTSxTQUFTO1lBQ3NDLEtBQUM7O1lBQTlELEtBQUMsTUFBTyxNQUFNLFNBQVM7O1lBQ08sSUFBSTs7WUFBbEMsS0FBQyxNQUFPLFFBQVE7O1FBQ2hCLEtBQUMsT0FBTyxNQUFNLEtBQUssS0FBQyxPQUFPLEtBQUM7UUFFNUIsS0FBQyxhQUFhLG1CQUFTOzttQkFBWSxLQUFDLGdCQUFnQjs7YUFFN0MsSUFBSTs7WUFDUCxLQUFDO1lBQ0QsS0FBQzs7OztZQUVELEtBQUM7Ozs7O3VCQUVULHNCQUFTOztlQUFPLElBQUksTUFBTSxLQUFDOzs7dUJBRTNCLGtCQUFLLEtBQUk7O2VBRWlCLGNBQUEsSUFBSzs7OEJBQW5COzt5QkFDRixJQUFJLElBQUksS0FBQyxLQUFLLEtBQUMsUUFBUSxLQUFLOzs7dUJBRXRDLGtCQUFLLEtBQUk7Ozs7Y0FFVyxVQUFQOzs7O29CQUNKLEtBQUMsSUFBSSxNQUFTOzs7O1lBQ2QsS0FBQyxJQUFJLFNBQVE7Ozs7c0JBQ0c7O21CQUFuQixLQUFDLElBQUk7O1FBRVAsS0FBQyxpQkFBRCxLQUFDO1FBQ0QsSUFBSSxJQUFJLEtBQUMsS0FBSyxLQUFDLFFBQVEsS0FBSztlQUM1QixLQUFDOzs7dUJBRUwsa0JBQUs7O2FBRVEsS0FBQzs7OztRQUNWLElBQUksSUFBSSxLQUFDLEtBQUssS0FBQyxRQUFRO2VBQ3ZCLEtBQUM7Ozt1QkFFTDs7WUFFUyxLQUFDOzs7O1FBRU4sYUFBYSxLQUFDO2VBQ2QsS0FBQyxRQUFROzttQkFBZSxLQUFDO3VCQUFRLEtBQUM7Ozt1QkFFdEM7O2NBRU0sS0FBQztRQUVILGFBQWEsS0FBQztRQUNkLEtBQUMsUUFBUTtlQUNULEtBQUMsU0FBUzs7O3VCQUVkOztRQUVJLEtBQUM7ZUFFRCxhQUFhLEtBQUM7Ozt1QkFFbEI7O2VBQWdCLE9BQU8sS0FBSyxLQUFDLElBQUk7Ozt1QkFFakM7O2VBQVcsS0FBQzs7O3VCQUVaOzs7O21CQUdRLEtBQUMsYUFBUSxLQUFLLEtBQUssS0FBQzs7ZUFDbEI7O1lBQ0Ysd0NBQWdDLEtBQUMsU0FBUzs7Ozs7dUJBR2xEOzs7O2FBRWEsS0FBQzs7OztzQkFDQyxLQUFDOzs7O1FBRVosYUFBYSxLQUFDO1FBQ2QsS0FBQyxRQUFROzs7WUFHTCxPQUFPLEtBQUssVUFBVSxLQUFDLE1BQU0sT0FBTyxFQUFFLFNBQVMsTUFBSTtZQUVuRCxlQUFVLElBQUksTUFBTSxLQUFDLEtBQUs7Z0JBQ3ZCLE9BQU87O2dCQUNOLFlBQUksdUJBQXVCLEtBQUMsS0FBSzs7O2VBSW5DOztZQUNGLHlDQUFpQyxLQUFDLFNBQVM7Ozs7dUJBRW5EOzs7O2tCQUVTLElBQUksV0FBVyxLQUFDOztZQUNqQixPQUFPLEtBQUM7Ozs7WUFFUixhQUFRLEtBQUM7O3VCQUVKOztZQUVMLGVBQVUsS0FBSyxLQUFLO1lBRXBCLEtBQUssS0FBSyxnQkFBZ0I7WUFFMUIsS0FBQyxJQUFJLFFBQVMsT0FBTztZQUNyQixLQUFDLElBQUksU0FBUyxPQUFPO1lBQ3JCLEtBQUMsSUFBSSxRQUFTLE9BQU87O1FBRXpCLEtBQUMsS0FBSztRQUNOLEtBQUssS0FBSyxpQkFBaUI7UUFDM0IsS0FBQztlQUVELEtBQUM7Ozt1QkFFTCxpQ0FBYzs7OztRQUVWLGNBQVMsUUFBUSxJQUFJLE1BQU0sY0FBSzs7bUJBQU0sSUFBSSxXQUFXOztlQUNyRCxNQUFNLGlCQUFRLEdBQUU7O29CQUFVLE1BQU07Ozs7dUJBRXBDOzs7O1FBRUksU0FBUyxPQUFPLEtBQUssUUFBUSxRQUFRO1FBQ3JDLGdCQUFXLEtBQUMsYUFBYTs0QkFDYjs7O1lBQVI7bUJBRU8sUUFBUSxRQUFRLFFBQVE7O3VCQUMxQjs7WUFDTCxLQUFDLElBQUksZUFBZSxRQUFRLE1BQU07O1FBRXRDLFdBQVcsT0FBTyxLQUFLLEtBQUMsSUFBSTtRQUM1QixnQkFBVyxLQUFDLGFBQWE7NkJBQ2I7OztZQUFSO1lBRUEsS0FBQyxzQkFBc0I7Ozs7dUJBRS9COzs7O1FBRUksY0FBUyxLQUFDO2VBQ1Y7Ozt1QkFFSjs7OztRQUVJLGNBQVMsSUFBSSxLQUFLLEtBQUM7aUVBQ0YsdURBQUwsd0JBQVgsRUFBRTs7O3VCQUVQOzs7O1FBRUksV0FBVztRQUNYLGNBQVMsS0FBQzs0QkFDRSxZQUFNLEdBQUksTUFBTSxTQUFPOzs7WUFBL0I7a0JBQ0UsSUFBSSxPQUFPOzs7O1dBbkx4Qjs7O2VBcUxNIn0=
