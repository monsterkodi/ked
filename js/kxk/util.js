var _k_ = {isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var tmpTestDir, util

import slash from "./slash.js"

import fs from "fs"

tmpTestDir = null
util = {isEqual:function (a, b)
{
    var index

    if (_k_.isArr(a) && _k_.isArr(b))
    {
        if (a.length !== b.length)
        {
            return false
        }
        for (index = 0; index < a.length; index++)
        {
            if (!util.isEqual(a[index],b[index]))
            {
                return false
            }
        }
        return true
    }
    if (_k_.isObj(a) && _k_.isObj(b))
    {
        return util.isEqual(Object.keys(a),Object.keys(b)) && util.isEqual(Object.values(a),Object.values(b))
    }
    return a === b
},isSame:function (a, b)
{
    var index, item, keys, rest

    if (_k_.isArr(a) && _k_.isArr(b))
    {
        if (a.length !== b.length)
        {
            return false
        }
        rest = b.slice()
        var list = _k_.list(a)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            index = rest.findIndex(function (r)
            {
                return _k_.eql(r, item)
            })
            if (index < 0)
            {
                return false
            }
            rest.splice(index,1)
        }
        return true
    }
    if (_k_.isObj(a) && _k_.isObj(b))
    {
        keys = Object.keys(a)
        return keys.length === Object.keys(b).length && keys.every(function (k)
        {
            return Object.hasOwn(b,k) && _k_.eql(a[k], b[k])
        })
    }
    return _k_.eql(a, b)
},zip:function (...args)
{
    var i, maxLen, result

    if (_k_.empty(args))
    {
        return []
    }
    result = []
    maxLen = _k_.max(args.map(function (a)
    {
        return a.length
    }))
    for (i = 0; i < maxLen; i++)
    {
        result.push(args.map(function (a)
        {
            return a[i]
        }))
    }
    return result
},fold:function (l, a)
{
    var i, result

    result = []
    i = 0
    while (i <= a.length - l)
    {
        result.push(a.slice(i,i + l))
        i += l
    }
    return result
},reversed:function (arr)
{
    return arr.slice(0).reverse()
},max:function (arr)
{
    return Math.max(...arr)
},min:function (arr)
{
    return Math.min(...arr)
},pull:function (arr, item)
{
    var index

    if (_k_.isArr(arr))
    {
        index = arr.indexOf(item)
        if (index >= 0)
        {
            arr.splice(index,1)
        }
    }
    return arr
},pullIf:function (arr, pred)
{
    var index

    for (index = arr.length - 1; index >= 0; index--)
    {
        if (pred(arr[index]))
        {
            arr.splice(index,1)
        }
    }
    return arr
},keepIf:function (arr, pred)
{
    return util.pullIf(arr,function (m)
    {
        return !pred(m)
    })
},splitWith:function (arr, pred)
{
    var exc, inc, item

    inc = []
    exc = []
    if (!_k_.empty(arr) && _k_.isArr(arr))
    {
        var list = _k_.list(arr)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            item = list[_b_]
            if (pred(item))
            {
                inc.push(item)
            }
            else
            {
                exc.push(item)
            }
        }
    }
    else if (!(_k_.isArr(arr)))
    {
        console.log('not an array!?',arr)
    }
    return [inc,exc]
},findIf:function (arr, pred)
{
    var v

    var list = _k_.list(arr)
    for (var _c_ = 0; _c_ < list.length; _c_++)
    {
        v = list[_c_]
        if (pred(v))
        {
            return v
        }
    }
},findIndex:function (arr, pred)
{
    var i, v

    var list = _k_.list(arr)
    for (i = 0; i < list.length; i++)
    {
        v = list[i]
        if (pred(v))
        {
            return i
        }
    }
},pullAll:function (arr, items, cmp = util.isEqual)
{
    var index, item

    if (!_k_.empty(arr) && _k_.isArr(arr))
    {
        var list = _k_.list(items)
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            item = list[_e_]
            for (index = arr.length - 1; index >= 0; index--)
            {
                if (cmp(arr[index],item))
                {
                    arr.splice(index,1)
                }
            }
        }
    }
    return arr
},uniq:function (arr)
{
    var item, result

    result = []
    var list = _k_.list(arr)
    for (var _f_ = 0; _f_ < list.length; _f_++)
    {
        item = list[_f_]
        if (!(_k_.in(item,result)))
        {
            result.push(item)
        }
    }
    return result
},uniqEqual:function (arr)
{
    var add, item, result, ritem

    result = []
    var list = _k_.list(arr)
    for (var _10_ = 0; _10_ < list.length; _10_++)
    {
        item = list[_10_]
        add = true
        var list1 = _k_.list(result)
        for (var _11_ = 0; _11_ < list1.length; _11_++)
        {
            ritem = list1[_11_]
            if (util.isEqual(item,ritem))
            {
                add = false
                break
            }
        }
        if (add)
        {
            result.push(item)
        }
    }
    return result
},uniqBy:function (arr, prop)
{
    var add, item, key, result, ritem

    if (_k_.isStr(prop))
    {
        key = prop
        prop = function (o)
        {
            return o[key]
        }
    }
    result = []
    var list = _k_.list(arr)
    for (var _12_ = 0; _12_ < list.length; _12_++)
    {
        item = list[_12_]
        add = true
        var list1 = _k_.list(result)
        for (var _13_ = 0; _13_ < list1.length; _13_++)
        {
            ritem = list1[_13_]
            if (prop(item) === prop(ritem))
            {
                add = false
                break
            }
        }
        if (add)
        {
            result.push(item)
        }
    }
    return result
},sortBy:function (arr, prop)
{
    var key

    if (_k_.isStr(prop))
    {
        key = prop
        prop = function (o)
        {
            return o[key]
        }
    }
    return arr.sort(function (a, b)
    {
        var pa, pb

        pa = prop(a)
        pb = prop(b)
        if (_k_.isStr(pa) && _k_.isStr(pb))
        {
            return pa.localeCompare(pb,'en',{sensitivity:'variant',caseFirst:'upper',numeric:true})
        }
        else
        {
            return Number(pa) - Number(pb)
        }
    })
},replace:function (array, index, numToRemove, arrayToInsert)
{
    if (_k_.isArr(array))
    {
        return array.splice(index,numToRemove,...arrayToInsert)
    }
},insert:function (array, index, arrayToInsert)
{
    return util.replace(array,index,0,arrayToInsert)
},defaults:function (obj, def)
{
    var key, val, _180_21_

    for (key in def)
    {
        val = def[key]
        obj[key] = ((_180_21_=obj[key]) != null ? _180_21_ : val)
    }
    return obj
},pickBy:function (obj, pred)
{
    var key, result, val

    result = {}
    for (key in obj)
    {
        val = obj[key]
        if (pred(key,val))
        {
            result[key] = val
        }
    }
    return result
},deleteBy:function (obj, pred)
{
    var key, val

    for (key in obj)
    {
        val = obj[key]
        if (pred(key,val))
        {
            delete obj[key]
        }
    }
    return obj
},toPairs:function (obj)
{
    var key, result, val

    result = []
    if (_k_.isObj(obj))
    {
        for (key in obj)
        {
            val = obj[key]
            result.push([key,val])
        }
    }
    else if (_k_.isArr(obj))
    {
        result = util.fold(2,obj)
    }
    return result
},fromPairs:function (pairs)
{
    var pair, result

    result = {}
    var list = _k_.list(pairs)
    for (var _14_ = 0; _14_ < list.length; _14_++)
    {
        pair = list[_14_]
        result[pair[0]] = pair[1]
    }
    return result
},sleep:async function (ms)
{
    await new Promise((function (r)
    {
        return setTimeout(r,ms)
    }).bind(this))
    return true
},uuid:function ()
{
    return crypto.randomUUID()
},sessionId:function ()
{
    var now, seconds, year, yearStart

    now = new Date()
    year = now.getFullYear()
    yearStart = new Date(year,0,1)
    seconds = Math.floor((now.getTime() - yearStart.getTime()) / 522).toString(36)
    return (year - 2025).toString(36) + _k_.lpad(5,seconds,'0') + '-' + process.pid
},pidAlive:function (pid)
{
    if (!pid)
    {
        return false
    }
    try
    {
        process.kill(pid,0)
        return true
    }
    catch (err)
    {
        return err.code === 'EPERM'
    }
},rad2deg:function (r)
{
    return 180 * r / Math.PI
},deg2rad:function (d)
{
    return Math.PI * d / 180
},randInt:function (r)
{
    return Math.floor(Math.random() * r)
},randIntRange:function (l, h)
{
    return Math.floor(l + Math.random() * (h - l + 1))
},randRange:function (l, h)
{
    return l + Math.random() * (h - l)
},absMax:function (a, b)
{
    return ((Math.abs(a) >= Math.abs(b)) ? a : b)
},absMin:function (a, b)
{
    return ((Math.abs(a) < Math.abs(b)) ? a : b)
},fade:function (a, b, v)
{
    var c

    c = _k_.clamp(0,1,v)
    return a * (1 - c) + b * c
},floatOrString:function (s)
{
    return (/^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : s)
},testDir:function (path)
{
    var dir, _260_56_

    if (!tmpTestDir)
    {
        tmpTestDir = fs.mkdtempSync(slash.path(slash.tmpdir(),'test-'))
    }
    dir = tmpTestDir
    if (path)
    {
        dir = util.testPath(path)
        if (!((_260_56_=fs.statSync(dir,{throwIfNoEntry:false})) != null ? _260_56_.isDirectory() : undefined))
        {
            fs.mkdirSync(dir,{recursive:true})
        }
    }
    return dir
},testFile:function (path)
{
    return slash.path(util.testDir(slash.dir(path)),slash.file(path))
},testDirName:function ()
{
    return slash.file(util.testDir())
},testPath:function (path)
{
    return slash.path(util.testDir(),path)
}}
process.on('exit',function ()
{
    if (tmpTestDir)
    {
        return fs.rmSync(tmpTestDir,{recursive:true,force:true})
    }
})
export default util;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvdXRpbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sWUFBQTs7T0FDRixTQUFBOztBQUdKLGFBQWE7QUFFYixRQUlJLGtCQUFTLEdBQUU7Ozs7UUFFQyxVQUFMLE1BQWtCLFVBQUw7O1lBRUQsRUFBRSxXQUFVLEVBQUU7O21CQUF2Qjs7YUFFRSxRQUFTLFdBQUksRUFBRTs7aUJBQ0EsS0FBSyxRQUFRLEVBQUUsT0FBTyxFQUFFOzt1QkFBckM7OztlQUVKOztRQUVFLFVBQUwsTUFBa0IsVUFBTDs7ZUFFVixLQUFLLFFBQVEsT0FBTyxLQUFLLEdBQUcsT0FBTyxLQUFLLE9BQVEsS0FBSyxRQUFRLE9BQU8sT0FBTyxHQUFHLE9BQU8sT0FBTzs7V0FFbEcsTUFBSztFQUVULGlCQUFRLEdBQUU7Ozs7UUFFRSxVQUFMLE1BQWtCLFVBQUw7O1lBRUQsRUFBRSxXQUFVLEVBQUU7O21CQUF2Qjs7UUFFRixPQUFPLEVBQUU7NEJBQ0c7OztZQUFSO1lBQ0EsUUFBUSxLQUFLLG9CQUFXOzsrQkFBTSxHQUFNOztnQkFDekIsUUFBUTs7dUJBQWpCOztZQUNGLEtBQUssT0FBTyxNQUFNOztlQUNwQjs7UUFFRSxVQUFMLE1BQWtCLFVBQUw7O1FBRVosT0FBTyxPQUFPLEtBQUs7ZUFDakIsS0FBSyxXQUFVLE9BQU8sS0FBSyxHQUFHLFVBQVcsS0FBSyxnQkFBTzs7bUJBQU0sT0FBTyxPQUFPLEVBQUUsY0FBTyxFQUFFLElBQU8sRUFBRTs7O21CQUVuRyxHQUFNO0VBSVYsY0FBSzs7OztrQkFFYTs7OztJQUVkO0lBQ0EsaUJBQWEsS0FBSyxjQUFLOztlQUFNLEVBQUU7O1NBQzNCLElBQUssT0FBSTs7UUFDVCxPQUFPLEtBQUssS0FBSyxjQUFLOzttQkFBTSxFQUFFOzs7V0FDbEM7RUFFSixlQUFNLEdBQUU7Ozs7SUFFSjtJQUNBLElBQUk7V0FDRSxLQUFLLEVBQUUsU0FBTzs7UUFDaEIsT0FBTyxLQUFLLEVBQUUsTUFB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
