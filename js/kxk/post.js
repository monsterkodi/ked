var _k_ = {isFunc: function (o) {return typeof o === 'function'}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var POST, poster, wrappers

POST = "__POST__"
import events from "events"

events.setMaxListeners(1000)
class Poster extends EventTarget
{
    constructor ()
    {
        super()
    
        this.dispose = this.dispose.bind(this)
        this.addEventListener(POST,this.onPostEvent)
    }

    onPostEvent (event)
    {
        var out

        out = new Event(event.event)
        out.args = event.args
        return this.dispatchEvent(out)
    }

    dispose ()
    {
        return this.removeEventListener(POST,this.onPostEvent)
    }

    post (event, args)
    {
        var e

        e = new Event(POST)
        e.event = event
        e.args = args
        return this.dispatchEvent(e)
    }
}

poster = new Poster
wrappers = new Map()
export default {
    poster:poster,
    emit:function (event, ...args)
    {
        return poster.post(event,args)
    },
    on:function (event, cb)
    {
        var list, wrap, _43_36_
    
        if (_k_.isFunc(cb))
        {
            wrap = function (e)
            {
                return cb.apply(cb,e.args)
            }
            list = ((_43_36_=wrappers.get(cb)) != null ? _43_36_ : [])
            list.push([event,wrap])
            wrappers.set(cb,list)
            return poster.addEventListener(event,wrap)
        }
        else
        {
            console.log('post.on no func?',event,cb)
        }
    },
    removeListener:function (event, cb)
    {
        var ev, keep, list, wrap
    
        list = wrappers.get(cb)
        if (!list)
        {
            return
        }
        keep = []
        var list1 = _k_.list(list)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            ev = list1[_a_][0]
            wrap = list1[_a_][1]
            if (ev === event)
            {
                poster.removeEventListener(ev,wrap)
            }
            else
            {
                keep.push([ev,wrap])
            }
        }
        if (!_k_.empty(keep))
        {
            return wrappers.set(cb,keep)
        }
        else
        {
            return wrappers.delete(cb)
        }
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9zdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvcG9zdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O0FBQ0EsT0FBTztPQUVILGFBQUE7O0FBQ0osT0FBTyxnQkFBZ0I7QUFFdkIsTUFBTSxlQUFlOztJQUVqQjs7Ozs7UUFFSSxLQUFDLGlCQUFpQixLQUFLLEtBQUM7OztJQUU1QixhQUFhOzs7O1FBRVQsVUFBVSxNQUFNLE1BQU07UUFDdEIsSUFBSSxPQUFZLE1BQU07ZUFDdEIsS0FBQyxjQUFjOzs7SUFFbkI7O2VBRUksS0FBQyxvQkFBb0IsS0FBSyxLQUFDOzs7SUFFL0IsTUFBTSxPQUFNOzs7O1FBRVIsUUFBUSxNQUFNO1FBQ2QsRUFBRSxRQUFRO1FBQ1YsRUFBRSxPQUFPO2VBQ1QsS0FBQyxjQUFjOzs7O0FBRXZCLGFBQWE7QUFFYixlQUFlOztJQUlYLE9BQVE7SUFFUixlQUFRLE9BQU07O2VBQVcsT0FBTyxLQUFLLE1BQU07O0lBRTNDLGFBQUksT0FBTTs7OztZQUNHLFdBQU47O1lBQ0MsaUJBQVE7O3VCQUFNLEdBQUcsTUFBTSxHQUFHLEVBQUU7O1lBQzVCLGlCQUFPLFNBQVMsSUFBSTtZQUNwQixLQUFLLE1BQU0sTUFBTTtZQUNqQixTQUFTLElBQUksR0FBRzttQkFDaEIsT0FBTyxpQkFBaUIsTUFBTTs7OztZQUU5QixZQUFJLG1CQUFtQixNQUFNOzs7SUFFckMseUJBQWdCLE9BQU07Ozs7UUFFbEIsT0FBTyxTQUFTLElBQUk7YUFDWDs7OztRQUVUOzZCQUNpQjs7O1lBQVo7WUFBRztnQkFDRCxPQUFNOztnQkFBUSxPQUFPLG9CQUFvQixHQUFHOzs7O2dCQUM5QixLQUFLLE1BQU0sR0FBRzs7O3VCQUUxQjs7bUJBQU8sU0FBUyxJQUFJLEdBQUc7Ozs7bUJBQ2hCLFNBQVMsT0FBTyJ9
//# sourceURL=../../kode/kxk/post.kode
