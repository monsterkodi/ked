var _k_ = {isFunc: function (o) {return typeof o === 'function'}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var events


events = (function ()
{
    function events ()
    {
        this.listeners = new Map()
    }

    events.prototype["on"] = function (eventName, cb)
    {
        var list, _12_41_

        if (!(_k_.isFunc(cb)))
        {
            return console.error('cb NOT A FUNCTION',eventName,cb)
        }
        list = ((_12_41_=this.listeners.get(eventName)) != null ? _12_41_ : [])
        list.push({cb:cb})
        return this.listeners.set(eventName,list)
    }

    events.prototype["emit"] = function (eventName, ...args)
    {
        var entry, list

        list = this.listeners.get(eventName)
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

    events.prototype["removeListener"] = function (eventName, listener)
    {
        var entry, list

        list = this.listeners.get(eventName)
        if (!list)
        {
            return
        }
        var list1 = _k_.list(list)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            entry = list1[_a_]
            if (entry.cb === listener)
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
            return this.listeners.set(eventName,list)
        }
        else
        {
            return this.listeners.delete(eventName)
        }
    }

    return events
})()

export default events;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXZlbnRzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2t4ay9ldmVudHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxVQUFEOzthQUVJOztRQUVJLEtBQUMsZ0JBQWdCOzs7bUNBRXJCLElBQUksV0FBVTs7OztjQUVHLFdBQU47O21CQUFlLGNBQU0sb0JBQW9CLFVBQVU7O1FBRTFELGlCQUFPLEtBQUMsVUFBVSxJQUFJO1FBQ3RCLEtBQUssTUFBSyxHQUFHO2VBQ2IsS0FBQyxVQUFVLElBQUksVUFBVTs7O3NCQUU3QixtQkFBTSxXQUFVOzs7O1FBRVosT0FBTyxLQUFDLFVBQVUsSUFBSTthQUNiOzs7OzZCQUVJLEtBQUs7OztZQUFkO2dCQUNZLE1BQU07O2dCQUFsQjs7OztnQkFFSSxNQUFNLEdBQUcsTUFBTSxNQUFNLEdBQUc7O21CQUN0Qjs7Z0JBQ0Y7O29CQUFrQixNQUFNOzs7Ozs7c0JBRXBDLDZCQUFnQixXQUFVOzs7O1FBRXRCLE9BQU8sS0FBQyxVQUFVLElBQUk7YUFDYjs7Ozs2QkFFSTs7O1lBQVQ7Z0JBQ3dCLE1BQU0sT0FBTTs7Z0JBQXBDLE1BQU0sVUFBVTs7O1FBRXBCLE9BQU8sS0FBSyxpQkFBUTs7b0JBQWMsTUFBTTs7WUFFckMsS0FBSzs7bUJBQVMsS0FBQyxVQUFVLElBQUksVUFBVTs7OzttQkFDekIsS0FBQyxVQUFVLE9BQU87Ozs7V0FyQzFDOzs7ZUF1Q00ifQ==
//# sourceURL=../../kode/kxk/events.kode
