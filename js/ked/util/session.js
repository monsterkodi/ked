var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
let pidAlive = util.pidAlive

import frecent from "./frecent.js"

import fs from "fs"


session = (function ()
{
    _k_.extend(session, events)
    function session (opt)
    {
        var _24_25_, _26_31_, _28_30_, _30_33_

        this["cleanOldSessions"] = this["cleanOldSessions"].bind(this)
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
        this.name = ((_24_25_=opt.name) != null ? _24_25_ : sessionId())
        this.timeout = ((_26_31_=opt.timeout) != null ? _26_31_ : 1000)
        this.sep = ((_28_30_=opt.separator) != null ? _28_30_ : '▸')
        this.headless = ((_30_33_=opt.headless) != null ? _30_33_ : false)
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
            this.cleanOldSessions()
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
        var _59_14_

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
        this.data = ((_59_14_=this.data) != null ? _59_14_ : {})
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
        files = files.filter(function (f)
        {
            return slash.ext(f.path) === 'noon' && !slash.file(f.path).startsWith('.')
        })
        return (function () { var r_a_ = []; var list = _k_.list(files); for (var _b_ = 0; _b_ < list.length; _b_++)  { f = list[_b_];r_a_.push(f.path)  } return r_a_ }).bind(this)()
    }

    session.prototype["cleanOldSessions"] = async function (max = 12)
    {
        var dead, file, files

        files = await this.listSessions()
        if (files.length <= max)
        {
            return
        }
        dead = files.filter(function (f)
        {
            return !pidAlive(parseInt(slash.name(f).split('-')[1]))
        })
        var list = _k_.list(dead.slice(0, files.length - max))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            await nfs.remove(file)
        }
    }

    return session
})()

export default session;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9zZXNzaW9uLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsV0FBTjtPQUFXLGFBQVg7T0FBa0IsWUFBbEI7T0FBd0IsV0FBeEI7T0FBNkIsVUFBN0I7T0FBaUMsVUFBakM7O09BQ0ssV0FBQTtJQUFNO0lBQVE7SUFBUztJQUFVO0lBQVE7O09BQ2xELGNBQUE7O09BQ0YsU0FBQTs7O0FBQ0gsV0FBRDs7d0JBQVM7YUFjTCxTQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxPQUFBLGNBQUE7UUFFQSxLQUFDLGlCQUFPLElBQUksMEJBQU87UUFFbkIsS0FBQyxvQkFBVSxJQUFJLDZCQUFVO1FBRXpCLEtBQUMsZ0JBQU8sSUFBSSwrQkFBWTtRQUV4QixLQUFDLHFCQUFXLElBQUksOEJBQVc7UUFFM0IsS0FBQyxNQUFPLE1BQU0sU0FBUztZQUNzQyxLQUFDOztZQUE5RCxLQUFDLE1BQU8sTUFBTSxTQUFTOztZQUNPLElBQUk7O1lBQWxDLEtBQUMsTUFBTyxRQUFROztRQUNoQixLQUFDLE9BQU8sTUFBTSxLQUFLLEtBQUMsT0FBTyxLQUFDO1FBRTVCLEtBQUMsYUFBYSxtQkFBUzs7bUJBQVksS0FBQyxnQkFBZ0I7O2FBRTdDLElBQUk7O1lBQ1AsS0FBQztZQUNELEtBQUM7Ozs7WUFFRCxLQUFDOzs7Ozt1QkFFVCxzQkFBUzs7ZUFBTyxJQUFJLE1BQU0sS0FBQzs7O3VCQUUzQixrQkFBSyxLQUFJOztlQUVpQixjQUFBLElBQUs7OzhCQUFuQjs7eUJBQ0YsSUFBSSxJQUFJLEtBQUMsS0FBSyxLQUFDLFFBQVEsS0FBSzs7O3VCQUV0QyxrQkFBSyxLQUFJOzs7O2NBRVcsVUFBUDs7OztvQkFDSixLQUFDLElBQUksTUFBUzs7OztZQUNkLEtBQUMsSUFBSSxTQUFROzs7O3NCQUNHOzttQkFBbkIsS0FBQyxJQUFJOztRQUVQLEtBQUMsaUJBQUQsS0FBQztRQUNELElBQUksSUFBSSxLQUFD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
