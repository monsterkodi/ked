var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isFunc: function (o) {return typeof o === 'function'}}

var post, poster


post = (function ()
{
    function post ()
    {
        this["dispose"] = this["dispose"].bind(this)
        this["remove"] = this["remove"].bind(this)
        this["add"] = this["add"].bind(this)
        this["post"] = this["post"].bind(this)
        this.listeners = new Map()
    }

    post.prototype["post"] = function (event, args)
    {
        var entry, list

        list = this.listeners.get(event)
        if (!list)
        {
            return
        }
        var list1 = _k_.list(list.slice())
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            entry = list1[_a_]
            if (entry.removed)
            {
                continue
            }
            try
            {
                entry.cb.apply(entry.cb,args)
            }
            catch (err)
            {
                queueMicrotask(function ()
                {
                    throw err
                })
            }
        }
    }

    post.prototype["add"] = function (event, cb)
    {
        var list, _22_37_

        list = ((_22_37_=this.listeners.get(event)) != null ? _22_37_ : [])
        list.push({cb:cb})
        return this.listeners.set(event,list)
    }

    post.prototype["remove"] = function (event, cb)
    {
        var entry, list

        list = this.listeners.get(event)
        if (!list)
        {
            return
        }
        var list1 = _k_.list(list)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            entry = list1[_a_]
            if (entry.cb === cb)
            {
                entry.removed = true
            }
        }
        list = list.filter(function (entry)
        {
            return !entry.removed
        })
        if (list.length)
        {
            return this.listeners.set(event,list)
        }
        else
        {
            return this.listeners.delete(event)
        }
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
        return poster.post(event,args)
    },
    on:function (event, cb)
    {
        if (_k_.isFunc(cb))
        {
            return poster.add(event,cb)
        }
        else
        {
            console.log('post.on no func?',event,cb)
        }
    },
    removeListener:function (event, cb)
    {
        return poster.remove(event,cb)
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcG9zdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLFFBQUQ7O2FBRUk7Ozs7OztRQUVJLEtBQUMsZ0JBQWdCOzs7b0JBRXJCLG1CQUFNLE9BQU07Ozs7UUFFUixPQUFPLEtBQUMsVUFBVSxJQUFJO2FBQ2I7Ozs7NkJBRUksS0FBSzs7O1lBQWQ7Z0JBQ1ksTUFBTTs7Z0JBQWxCOzs7O2dCQUVJLE1BQU0sR0FBRyxNQUFNLE1BQU0sR0FBRzs7bUJBQ3RCOztnQkFDRjs7b0JBQWtCLE1BQU07Ozs7OztvQkFFcEMsa0JBQUssT0FBTTs7OztRQUVQLGlCQUFPLEtBQUMsVUFBVSxJQUFJO1FBQ3RCLEtBQUssTUFBSyxHQUFHO2VBQ2IsS0FBQyxVQUFVLElBQUksTUFBTTs7O29CQUV6QixxQkFBUSxPQUFNOzs7O1FBRVYsT0FBTyxLQUFDLFVBQVUsSUFBSTthQUNiOzs7OzZCQUVJOzs7WUFBVDtnQkFDd0IsTUFBTSxPQUFNOztnQkFBcEMsTUFBTSxVQUFVOzs7UUFFcEIsT0FBTyxLQUFLLGlCQUFROztvQkFBYyxNQUFNOztZQUVyQyxLQUFLOzttQkFBUyxLQUFDLFVBQVUsSUFBSSxNQUFNOzs7O21CQUNyQixLQUFDLFVBQVUsT0FBTzs7OztvQkFFdkM7O2VBRUksS0FBQyxVQUFVOzs7V0F2Q2xCOzs7QUF5Q0QsYUFBYTs7SUFJVCxPQUFRO0lBRVIsZUFBTSxPQUFNOztlQUFXLE9BQU8sS0FBSyxNQUFNOztJQUV6QyxhQUFJLE9BQU07O1lBQ0csV0FBTjs7bUJBQ0MsT0FBTyxJQUFJLE1BQU07Ozs7WUFFakIsWUFBSSxtQkFBbUIsTUFBTTs7O0lBRXJDLHlCQUFnQixPQUFNOztlQUFNLE9BQU8sT0FBTyxNQUFNIn0=
//# sourceURL=../../kode/kxk/post.kode
