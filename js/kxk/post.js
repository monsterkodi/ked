var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isFunc: function (o) {return typeof o === 'function'}}

var count, IGNORED, keysOf, MAXKEYS, MAXTEXT, MEMORY, post, poster, record, recorded, short, summary

import events from "./events.js"

MEMORY = 500
IGNORED = ['redraw']
MAXKEYS = 6
MAXTEXT = 40
recorded = []
count = 0

short = function (text)
{
    return (text.length > MAXTEXT ? text.slice(0,MAXTEXT) + '…' : text)
}

keysOf = function (obj)
{
    var keys, text

    keys = Object.keys(obj)
    text = keys.slice(0,MAXKEYS)
    if (keys.length > MAXKEYS)
    {
        text.push('…')
    }
    return text
}

summary = function (value, inner = false)
{
    var kind, pairs, proto, _31_38_

    try
    {
        kind = typeof(value)
        if (kind === 'function')
        {
            return 'ƒ'
        }
        if (kind === 'undefined')
        {
            return 'undefined'
        }
        if (value === null)
        {
            return 'null'
        }
        if (kind === 'string')
        {
            return (inner ? `'${short(value)}'` : short(value))
        }
        if (kind !== 'object')
        {
            return String(value)
        }
        if (Array.isArray(value))
        {
            return `[${value.length}]`
        }
        proto = Object.getPrototypeOf(value)
        if (proto !== Object.prototype && proto !== null)
        {
            return `<${((_31_38_=(value.constructor != null ? value.constructor.name : undefined)) != null ? _31_38_ : 'object')}>`
        }
        if (inner)
        {
            return `{${keysOf(value).join(' ')}}`
        }
        pairs = keysOf(value).map(function (key)
        {
            return (key === '…' ? key : `${key}:${summary(value[key],true)}`)
        })
        return `{${pairs.join(' ')}}`
    }
    catch (err)
    {
        return '?'
    }
}

record = function (event, args)
{
    count += 1
    recorded.push({n:count,time:Date.now(),name:String(event),args:args.map(function (a)
    {
        return summary(a)
    }).join(' ')})
    if (recorded.length > MEMORY)
    {
        return recorded.splice(0,recorded.length - MEMORY)
    }
}

post = (function ()
{
    _k_.extend(post, events)
    function post ()
    {
        this["dispose"] = this["dispose"].bind(this)
        this["post"] = this["post"].bind(this)
        return post.__super__.constructor.apply(this, arguments)
    }

    post.prototype["post"] = function (event, args)
    {
        return this.emit(event,...args)
    }

    post.prototype["dispose"] = function ()
    {
        return this.listeners.clear()
    }

    return post
})()

poster = new post
export default {
    poster:poster,
    MEMORY:MEMORY,
    emit:function (event, ...args)
    {
        if (!(_k_.in(event,IGNORED)))
        {
            record(event,args)
        }
        return poster.emit(event,...args)
    },
    on:function (event, cb)
    {
        if (_k_.isFunc(cb))
        {
            return poster.on(event,cb)
        }
        else
        {
            console.log('post.on no func?',event,cb)
        }
    },
    removeListener:function (event, cb)
    {
        return poster.removeListener(event,cb)
    },
    counter:function ()
    {
        return count
    },
    recent:function (opt)
    {
        var amount, list, match, since, _74_28_, _75_28_, _76_29_
    
        match = ((_74_28_=(opt != null ? opt.match : undefined)) != null ? _74_28_ : '')
        since = ((_75_28_=(opt != null ? opt.since : undefined)) != null ? _75_28_ : 0)
        amount = ((_76_29_=(opt != null ? opt.amount : undefined)) != null ? _76_29_ : MEMORY)
        list = recorded.filter(function (e)
        {
            return e.n > since && e.name.startsWith(match)
        })
        return list.slice(Math.max(0,list.length - amount)).map(function (e)
        {
            return Object.assign({},e)
        })
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcG9zdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7QUFFTixTQUFVO0FBQ1YsV0FBVztBQUNYLFVBQVU7QUFDVixVQUFVO0FBRVY7QUFDQSxRQUFXOztBQUVYLGtCQUFROztZQUFRLEtBQUssU0FBUyxVQUFVLEtBQUssTUFBTSxFQUFFLFdBQVcsTUFBTTs7O0FBRXRFLG1CQUFTOzs7O0lBRUwsT0FBTyxPQUFPLEtBQUs7SUFDbkIsT0FBTyxLQUFLLE1BQU0sRUFBRTtRQUNILEtBQUssU0FBUzs7UUFBL0IsS0FBSyxLQUFLOztXQUNWOzs7QUFFSixvQkFBVSxPQUFNLFFBQU07Ozs7OztRQUdkLE9BQU8sT0FBTztZQUNHLFNBQVE7O21CQUF2Qjs7WUFDZSxTQUFROzttQkFBdkI7O1lBQ2UsVUFBUzs7bUJBQXhCOztZQUM2QyxTQUFROztvQkFBckQsWUFBWSxNQUFNLFlBQVcsTUFBTTs7WUFDbEIsU0FBUTs7bUJBQXpCLE9BQU87O1lBQ2dCLE1BQU0sUUFBUTs7dUJBQWpDLE1BQU07O1FBQ1osUUFBUSxPQUFPLGVBQWU7WUFDaUIsVUFBUyxPQUFPLGFBQWMsVUFBUzs7a0NBQWhGLE1BQU0sc0JBQU4sTUFBTSxZQUFhLHVDQUFPOztZQUNHOzt1QkFBN0IsT0FBTyxPQUFPLEtBQUs7O1FBQ3pCLFFBQVEsT0FBTyxPQUFPLGNBQUs7O29CQUFRLFFBQU8sTUFBTSxTQUFTLE9BQU8sUUFBUSxNQUFNLEtBQUs7O21CQUMvRSxNQUFNLEtBQUs7O1dBQ2I7O2VBQ0Y7Ozs7QUFFUixtQkFBUyxPQUFNOztJQUVYLFNBQVM7SUFDVCxTQUFTLE1BQUssRUFBRSxNQUFNLEtBQUssS0FBSyxNQUFNLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyxjQUFLOztlQUFNLFFBQVE7T0FBRyxLQUFLO1FBQ2xELFNBQVMsU0FBUzs7ZUFBOUQsU0FBUyxPQUFPLEVBQUUsU0FBUyxTQUFPOzs7O0FBRXJDLFFBQUQ7O3FCQUFNOzs7Ozs7OztvQkFFRixtQkFBTSxPQUFNOztlQUFRLEtBQUMsS0FBSyxTQUFNOzs7b0JBRWhDOztlQUFZLEtBQUMsVUFBVTs7O1dBSjFCOzs7QUFNRCxhQUFhOztJQUlULE9BQVE7SUFFUixPQUFRO0lBRVIsZUFBTSxVQUFNOztxQkFDYSxNQUFhOztZQUFsQyxPQUFPLE1BQU07O2VBQ2IsT0FBTyxLQUFLLFNBQU07O0lBRXRCLGFBQUksT0FBTTs7WUFDRyxXQUFOOzttQkFDQyxPQUFPLEdBQUcsTUFBTTs7OztZQUVoQixZQUFJLG1CQUFtQixNQUFNOzs7SUFFckMseUJBQWdCLE9BQU07O2VBQU0sT0FBTyxlQUFlLE1BQU07O0lBRXhEOztlQUFZOztJQUVaLGlCQUFROzs7O1FBRUosbUJBQVMsY0FBQSxJQUFLLHdDQUFRO1FBQ3RCLG1CQUFTLGNBQUEsSUFBSyx3Q0FBUTtRQUN0QixvQkFBUyxjQUFBLElBQUsseUNBQVM7UUFDdkIsT0FBUyxTQUFTLGlCQUFROzttQkFBTSxFQUFFLElBQUksU0FBVSxFQUFFLEtBQUssV0FBVzs7ZUFDbEUsS0FBSyxNQUFNLEtBQUssSUFBSSxFQUFFLEtBQUssU0FBTyxTQUFTLGNBQUs7O21CQUFNLE9BQU8sVUFBVSJ9
