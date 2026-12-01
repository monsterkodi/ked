var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var history


history = (function ()
{
    function history ()
    {}

    history["index"] = {}
    history["add"] = function (name, entry)
    {
        var entries, limit, old

        if (_k_.empty(entry))
        {
            return
        }
        if (_k_.empty(name))
        {
            return
        }
        entries = global.ked.session.get(name,[])
        old = entries.indexOf(entry)
        if (old >= 0)
        {
            entries.splice(old,1)
        }
        entries.push(entry)
        limit = 10
        if (entries.length > limit)
        {
            entries.splice(0,entries.length - limit)
        }
        global.ked.session.set(name,entries)
        delete this.index[name]
        return true
    }

    history["prev"] = function (name, entry)
    {
        var entries, index, _33_29_

        entries = global.ked.session.get(name,[])
        if (_k_.empty(entries))
        {
            return
        }
        index = ((_33_29_=this.index[name]) != null ? _33_29_ : 0)
        index = (index + 1) % entries.length
        if (entries[entries.length - index] === entry)
        {
            index = (index + 1) % entries.length
        }
        this.index[name] = index
        if (index !== 0)
        {
            return entries[entries.length - index]
        }
    }

    return history
})()

export default history;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGlzdG9yeS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oaXN0b3J5LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsV0FBRDs7Ozs7SUFFSSxTQUFDO0lBRUQsU0FBQyxrQkFBSyxNQUFLOzs7O3NCQUVJOzs7O3NCQUNBOzs7O1FBRVgsVUFBVSxPQUFPLElBQUksUUFBUSxJQUFJO1FBRWpDLE1BQU0sUUFBUSxRQUFRO1lBQ0UsT0FBTzs7WUFBL0IsUUFBUSxPQUFPLElBQUk7O1FBQ25CLFFBQVEsS0FBSztRQUViLFFBQVE7WUFDaUMsUUFBUSxTQUFTOztZQUExRCxRQUFRLE9BQU8sRUFBRSxRQUFRLFNBQU87O1FBRWhDLE9BQU8sSUFBSSxRQUFRLElBQUksS0FBSztlQUdyQixLQUFDLE1BQU07ZUFFZDs7O0lBRUosU0FBQyxtQkFBTSxNQUFLOzs7O1FBRVIsVUFBVSxPQUFPLElBQUksUUFBUSxJQUFJO3NCQUV0Qjs7OztRQUVYLGtCQUFRLEtBQUMsTUFBTSwyQkFBUTtRQUN2QixTQUFTLFFBQU0sS0FBSyxRQUFRO1lBRXpCLFFBQVEsUUFBUSxTQUFPLFdBQVU7O1lBQ2hDLFNBQVMsUUFBTSxLQUFLLFFBQVE7O1FBRWhDLEtBQUMsTUFBTSxRQUFRO1lBRWtCLFVBQVM7O21CQUExQyxRQUFRLFFBQVEsU0FBTzs7OztXQXZDOUI7OztlQXlDTSJ9
//# sourceURL=../../../kode/ked/util/history.kode
