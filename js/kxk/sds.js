var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

var find


function regexp (s)
{
    s = String(s)
    s = s.replace(/([^.]+\|[^.]+)/g,'($1)')
    s = s.replace(/\./g,'\\.')
    s = s.replace(/\^/g,'\\^')
    s = s.replace(/\?/g,'[^.]')
    s = s.replace(/\*\*/g,'####')
    s = s.replace(/\*/g,'[^.]*')
    s = s.replace(/####/g,'.*')
    return new RegExp("^" + s + "$")
}

function collect (object, filter, map, count = -1, keyPath = [], result = [])
{
    var i, k, v

    filter = (filter != null ? filter : function (p, k, v)
    {
        return true
    })
    map = (map != null ? map : function (p, v)
    {
        return [p,v]
    })
    switch (object.constructor.name)
    {
        case "Array":
            for (i = 0; i < object.length; i++)
            {
                v = object[i]
                keyPath.push(i)
                if (filter(keyPath,i,v))
                {
                    result.push(map([].concat(keyPath),v))
                    if (count > 0 && result.length >= count)
                    {
                        return result
                    }
                }
                if (_k_.in((v != null ? v.constructor.name : undefined),["Array","Object"]))
                {
                    collect(v,filter,map,count,keyPath,result)
                }
                keyPath.pop()
            }
            break
        case "Object":
            for (k in object)
            {
                v = object[k]
                keyPath.push(k)
                if (filter(keyPath,k,v))
                {
                    result.push(map([].concat(keyPath),v))
                    if (count > 0 && result.length >= count)
                    {
                        return result
                    }
                }
                if (_k_.in((v != null ? v.constructor.name : undefined),["Array","Object"]))
                {
                    collect(v,filter,map,count,keyPath,result)
                }
                keyPath.pop()
            }
            break
    }

    return result
}

find = (function ()
{
    function find ()
    {}

    find["key"] = function (object, key)
    {
        var keyReg

        keyReg = this.reg(key)
        return this.traverse(object,(function (p, k, v)
        {
            return this.match(k,keyReg)
        }).bind(this))
    }

    find["path"] = function (object, path)
    {
        var pthReg

        pthReg = this.reg(path)
        return this.traverse(object,(function (p, k, v)
        {
            return this.matchPath(p,pthReg)
        }).bind(this))
    }

    find["value"] = function (object, val)
    {
        var valReg

        valReg = this.reg(val)
        return this.traverse(object,(function (p, k, v)
        {
            return this.match(v,valReg)
        }).bind(this))
    }

    find["keyValue"] = function (object, key, val)
    {
        var keyReg, valReg

        keyReg = this.reg(key)
        valReg = this.reg(val)
        return this.traverse(object,(function (p, k, v)
        {
            return this.match(k,keyReg) && this.match(v,valReg)
        }).bind(this))
    }

    find["pathValue"] = function (object, path, val)
    {
        var pthReg, valReg

        pthReg = this.reg(path)
        valReg = this.reg(val)
        return this.traverse(object,(function (p, k, v)
        {
            return this.matchPath(p,pthReg) && this.match(v,valReg)
        }).bind(this))
    }

    find["traverse"] = function (object, func)
    {
        return collect(object,func,function (p, v)
        {
            return p
        })
    }

    find["matchPath"] = function (a, r)
    {
        return this.match(a.join('.'),r)
    }

    find["match"] = function (a, r)
    {
        var _94_30_

        if (!(a instanceof Array))
        {
            return ((_94_30_=String(a).match(r)) != null ? _94_30_.length : undefined)
        }
        else
        {
            return false
        }
    }

    find["reg"] = function (s)
    {
        return regexp(s)
    }

    return find
})()


function get (object, keypath, defaultValue)
{
    var kp

    if (!object)
    {
        return defaultValue
    }
    if (!(keypath != null ? keypath.length : undefined))
    {
        return defaultValue
    }
    if (typeof(keypath) === 'string')
    {
        keypath = keypath.split('.')
    }
    kp = [].concat(keypath)
    while (kp.length)
    {
        object = object[kp.shift()]
        if (!(object != null))
        {
            return defaultValue
        }
    }
    return object
}

function set (object, keypath, value)
{
    var k, kp, o

    if (_k_.isStr(keypath))
    {
        keypath = keypath.split('.')
    }
    if (!(_k_.isArr(keypath)))
    {
        throw `invalid keypath: ${JSON.stringify(keypath)}`
    }
    kp = _k_.clone(keypath)
    o = object
    while (kp.length > 1)
    {
        k = kp.shift()
        if (!(o[k] != null))
        {
            if (!Number.isNaN(parseInt(k)))
            {
                o = o[k] = []
            }
            else
            {
                o = o[k] = {}
            }
        }
        else
        {
            o = o[k]
        }
    }
    if (kp.length === 1 && (o != null))
    {
        if (value === undefined)
        {
            delete o[kp[0]]
        }
        else
        {
            o[kp[0]] = value
            if (o[kp[0]] !== value)
            {
                throw `couldn't set value ${JSON.stringify(value)} for keypath ${keypath.join('.')} in ${JSON.stringify(object)}`
            }
        }
    }
    else
    {
        console.log('no keypath?',kp,keypath)
    }
    return object
}

function del (object, keypath)
{
    var k, kp, o

    if (typeof(keypath) === 'string')
    {
        keypath = keypath.split('.')
    }
    if (!(keypath instanceof Array))
    {
        throw `invalid keypath: ${JSON.stringify(keypath)}`
    }
    kp = [].concat(keypath)
    o = object
    while (kp.length > 1)
    {
        k = kp.shift()
        o = o[k]
        if (!o)
        {
            break
        }
    }
    if (kp.length === 1 && (o != null))
    {
        if (o instanceof Array)
        {
            o.splice(parseInt(kp[0]))
        }
        else if (o instanceof Object)
        {
            delete o[kp[0]]
        }
    }
    return object
}
export default {
    find:find,
    get:get,
    set:set,
    del:del
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2RzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2t4ay9zZHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7U0FFQSxRQUFVOztJQUNOLElBQUksT0FBTztJQUNYLElBQUksRUFBRSxRQUFRLGtCQUFtQjtJQUNqQyxJQUFJLEVBQUUsUUFBUSxNQUFPO0lBQ3JCLElBQUksRUFBRSxRQUFRLE1BQU87SUFDckIsSUFBSSxFQUFFLFFBQVEsTUFBTztJQUNyQixJQUFJLEVBQUUsUUFBUSxRQUFTO0lBQ3ZCLElBQUksRUFBRSxRQUFRLE1BQU87SUFDckIsSUFBSSxFQUFFLFFBQVEsUUFBUztlQUNuQixPQUFPLE1BQUksSUFBRTs7O1NBaUJyQixTQUFXLFFBQVEsUUFBUSxLQUFLLFFBQU0sSUFBSSxjQUFZOzs7O0lBRWxELFVBQUEsaUJBQUEsbUJBQVcsR0FBRSxHQUFFOztlQUFNOztJQUNyQixPQUFBLGNBQUEsZ0JBQVcsR0FBRTs7Z0JBQU8sRUFBRTs7WUFFZixPQUFPLFlBQVk7O2FBRWpCO2lCQUNHLElBQU0sT0FBSSxPQUFPOztnQkFDakIsSUFBSSxPQUFPO2dCQUNYLFFBQVEsS0FBSztvQkFDVixPQUFPLFFBQVMsRUFBRTs7b0JBQ2pCLE9BQU8sS0FBSyxPQUFPLE9BQU8sU0FBVTt3QkFDbkIsUUFBUSxLQUFNLE9BQU8sVUFBVTs7K0JBQXpDOzs7NEJBQ1IsWUFBQSxFQUFHLFlBQVksbUJBQVMsUUFBUzs7b0JBQ2hDLFFBQVEsRUFBRyxPQUFRLElBQUssTUFBTyxRQUFTOztnQkFDNUMsUUFBUTs7O2FBRVg7aUJBQ0csS0FBTzs7Z0JBQUwsSUFBSztnQkFDUCxRQUFRLEtBQUs7b0JBQ1YsT0FBTyxRQUFTLEVBQUU7O29CQUNqQixPQUFPLEtBQUssT0FBTyxPQUFPLFNBQVU7d0JBQ25CLFFBQVEsS0FBTSxPQUFPLFVBQVU7OytCQUF6Qzs7OzRCQUNSLFlBQUEsRUFBRyxZQUFZLG1CQUFTLFFBQVM7O29CQUNoQyxRQUFRLEVBQUcsT0FBUSxJQUFLLE1BQU8sUUFBUzs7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
