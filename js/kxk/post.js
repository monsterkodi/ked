var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isFunc: function (o) {return typeof o === 'function'}}

var post, poster

import events from "./events.js"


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
    emit:function (event, ...args)
    {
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
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcG9zdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sYUFBQTs7O0FBRUwsUUFBRDs7cUJBQU07Ozs7Ozs7O29CQUVGLG1CQUFNLE9BQU07O2VBQVEsS0FBQyxLQUFLLFNBQU07OztvQkFFaEM7O2VBQVksS0FBQyxVQUFVOzs7V0FKMUI7OztBQU1ELGFBQWE7O0lBSVQsT0FBUTtJQUVSLGVBQU0sVUFBTTs7ZUFBUyxPQUFPLEtBQUssU0FBTTs7SUFFdkMsYUFBSSxPQUFNOztZQUNHLFdBQU47O21CQUNDLE9BQU8sR0FBRyxNQUFNOzs7O1lBRWhCLFlBQUksbUJBQW1CLE1BQU07OztJQUVyQyx5QkFBZ0IsT0FBTTs7ZUFBTSxPQUFPLGVBQWUsTUFBTSJ9
//# sourceURL=../../kode/kxk/post.kode
