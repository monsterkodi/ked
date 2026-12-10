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
        var _27_25_, _29_31_, _31_30_, _33_33_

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
        this.name = ((_27_25_=opt.name) != null ? _27_25_ : sessionId())
        this.timeout = ((_29_31_=opt.timeout) != null ? _29_31_ : 1000)
        this.sep = ((_31_30_=opt.separator) != null ? _31_30_ : '▸')
        this.headless = ((_33_33_=opt.headless) != null ? _33_33_ : false)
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
        var _62_14_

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
        this.data = ((_62_14_=this.data) != null ? _62_14_ : {})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9zZXNzaW9uLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsV0FBTjtPQUFXLGFBQVg7T0FBa0IsWUFBbEI7T0FBd0IsV0FBeEI7T0FBNkIsVUFBN0I7T0FBaUMsVUFBakM7O09BQ0ssV0FBQTtJQUFNO0lBQVE7SUFBUztJQUFVO0lBQVE7O09BQ2xELGNBQUE7O09BQ0YsU0FBQTs7O0FBQ0gsV0FBRDs7d0JBQVM7YUFpQkwsU0FBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsT0FBQSxjQUFBO1FBRUEsS0FBQyxpQkFBTyxJQUFJLDBCQUFPO1FBRW5CLEtBQUMsb0JBQVUsSUFBSSw2QkFBVTtRQUV6QixLQUFDLGdCQUFPLElBQUksK0JBQVk7UUFFeEIsS0FBQyxxQkFBVyxJQUFJLDhCQUFXO1FBRTNCLEtBQUMsTUFBTyxNQUFNLFNBQVM7WUFDc0MsS0FBQzs7WUFBOUQsS0FBQyxNQUFPLE1BQU0sU0FBUzs7WUFDTyxJQUFJOztZQUFsQyxLQUFDLE1BQU8sUUFBUTs7UUFDaEIsS0FBQyxPQUFPLE1BQU0sS0FBSyxLQUFDLE9BQU8sS0FBQztRQUU1QixLQUFDLGFBQWEsbUJBQVM7O21CQUFZLEtBQUMsZ0JBQWdCOzthQUU3QyxJQUFJOztZQUNQLEtBQUM7WUFDRCxLQUFDOzs7O1lBRUQsS0FBQzs7Ozs7dUJBRVQsc0JBQVM7O2VBQU8sSUFBSSxNQUFNLEtBQUM7Ozt1QkFFM0Isa0JBQUssS0FBSTs7ZUFFaUIsY0FBQSxJQUFLOzs4QkFBbkI7O3lCQUNGLElBQUksSUFBSSxLQUFDLEtBQUssS0FBQyxRQUFRLEtBQUs7Ozt1QkFFdEMsa0JBQUssS0FBSTs7OztjQUVXLFVBQVA7Ozs7b0JBQ0osS0FBQyxJQUFJLE1BQVM7Ozs7WUFDZCxLQUFDLElBQUksU0FBUTs7OztzQkFDRzs7bUJBQW5CLEtBQUMsSUFBSTs7UUFFUCxLQUFDLGlCQUFELEtBQUM7UUFDRCxJQUFJLElBQUksS0FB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
