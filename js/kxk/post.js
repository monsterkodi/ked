var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isFunc: function (o) {return typeof o === 'function'}}

var count, IGNORED, MAXKEYS, MAXTEXT, MEMORY, post, poster, recorded

import events from "./events.js"

MEMORY = 500
IGNORED = ['redraw']
MAXKEYS = 6
MAXTEXT = 40
recorded = []
count = 0

function short (text)
{
    return (text.length > MAXTEXT ? text.slice(0,MAXTEXT) + '…' : text)
}

function keysOf (obj)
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

function summary (value, inner = false)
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

function record (event, args)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcG9zdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7QUFFTixTQUFVO0FBQ1YsV0FBVztBQUNYLFVBQVU7QUFDVixVQUFVO0FBRVY7QUFDQSxRQUFXOztTQUVYLE9BQVE7O1lBQVEsS0FBSyxTQUFTLFVBQVUsS0FBSyxNQUFNLEVBQUUsV0FBVyxNQUFNOzs7U0FFdEUsUUFBUzs7OztJQUVMLE9BQU8sT0FBTyxLQUFLO0lBQ25CLE9BQU8sS0FBSyxNQUFNLEVBQUU7UUFDSCxLQUFLLFNBQVM7O1FBQS9CLEtBQUssS0FBSzs7V0FDVjs7O1NBRUosU0FBVSxPQUFNLFFBQU07Ozs7OztRQUdkLE9BQU8sT0FBTztZQUNHLFNBQVE7O21CQUF2Qjs7WUFDZSxTQUFROzttQkFBdkI7O1lBQ2UsVUFBUzs7bUJBQXhCOztZQUM2QyxTQUFROztvQkFBckQsWUFBWSxNQUFNLFlBQVcsTUFBTTs7WUFDbEIsU0FBUTs7bUJBQXpCLE9BQU87O1lBQ2dCLE1BQU0sUUFBUTs7dUJBQWpDLE1BQU07O1FBQ1osUUFBUSxPQUFPLGVBQWU7WUFDaUIsVUFBUyxPQUFPLGFBQWMsVUFBUzs7a0NBQWhGLE1BQU0sc0JBQU4sTUFBTSxZQUFhLHVDQUFPOztZQUNHOzt1QkFBN0IsT0FBTyxPQUFPLEtBQUs7O1FBQ3pCLFFBQVEsT0FBTyxPQUFPLGNBQUs7O29CQUFRLFFBQU8sTUFBTSxTQUFTLE9BQU8sUUFBUSxNQUFNLEtBQUs7O21CQUMvRSxNQUFNLEtBQUs7O1dBQ2I7O2VBQ0Y7Ozs7U0FFUixRQUFTLE9BQU07O0lBRVgsU0FBUztJQUNULFNBQVMsTUFBSyxFQUFFLE1BQU0sS0FBSyxLQUFLLE1BQU0sS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLGNBQUs7O2VBQU0sUUFBUTtPQUFHLEtBQUs7UUFDbEQsU0FBUyxTQUFTOztlQUE5RCxTQUFTLE9BQU8sRUFBRSxTQUFTLFNBQU87Ozs7QUFFckMsUUFBRDs7cUJBQU07Ozs7Ozs7O29CQUVGLG1CQUFNLE9BQU07O2VBQVEsS0FBQyxLQUFLLFNBQU07OztvQkFFaEM7O2VBQVksS0FBQyxVQUFVOzs7V0FKMUI7OztBQU1ELGFBQWE7O0lBSVQsT0FBUTtJQUVSLE9BQVE7SUFFUixlQUFNLFVBQU07O3FCQUNhLE1BQWE7O1lBQWxDLE9BQU8sTUFBTTs7ZUFDYixPQUFPLEtBQUssU0FBTTs7SUFFdEIsYUFBSSxPQUFNOztZQUNHLFdBQU47O21CQUNDLE9BQU8sR0FBRyxNQUFNOzs7O1lBRWhCLFlBQUksbUJBQW1CLE1BQU07OztJQUVyQyx5QkFBZ0IsT0FBTTs7ZUFBTSxPQUFPLGVBQWUsTUFBTTs7SUFFeEQ7O2VBQVk7O0lBRVosaUJBQVE7Ozs7UUFFSixtQkFBUyxjQUFBLElBQUssd0NBQVE7UUFDdEIsbUJBQVMsY0FBQSxJQUFLLHdDQUFRO1FBQ3RCLG9CQUFTLGNBQUEsSUFBSyx5Q0FBUztRQUN2QixPQUFTLFNBQVMsaUJBQVE7O21CQUFNLEVBQUUsSUFBSSxTQUFVLEVBQUUsS0FBSyxXQUFXOztlQUNsRSxLQUFLLE1BQU0sS0FBSyxJQUFJLEVBQUUsS0FBSyxTQUFPLFNBQVMsY0FBSzs7bUJBQU0sT0FBTyxVQUFVIn0=
