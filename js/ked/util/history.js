var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var history


history = (function ()
{
    function history ()
    {}

    history["index"] = {}
    history["add"] = function (name, entry)
    {
        var entries, limit

        if (_k_.empty(entry))
        {
            return
        }
        if (_k_.empty(name))
        {
            return
        }
        entries = this.list(name)
        if (!(_k_.in(entry,entries)))
        {
            entries.unshift(entry)
        }
        limit = 10
        entries = entries.slice(0, typeof limit === 'number' ? limit : -1)
        ked.session.set(name,entries)
        return true
    }

    history["list"] = function (name)
    {
        return ked.session.get(name,[])
    }

    history["prev"] = function (name, entry)
    {
        var entries, index, _31_29_

        entries = this.list(name)
        if (_k_.empty(entries))
        {
            return
        }
        index = ((_31_29_=this.index[name]) != null ? _31_29_ : -1)
        index = (index + 1) % entries.length
        if (entries[index] === entry)
        {
            index = (index + 1) % entries.length
        }
        this.index[name] = index
        return entries[index]
    }

    return history
})()

export default history;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGlzdG9yeS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oaXN0b3J5LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsV0FBRDs7Ozs7SUFFSSxTQUFDO0lBRUQsU0FBQyxrQkFBSyxNQUFLOzs7O3NCQUVJOzs7O3NCQUNBOzs7O1FBRVgsVUFBVSxLQUFDLEtBQUs7cUJBRWIsTUFBYTs7WUFDWixRQUFRLFFBQVE7O1FBRXBCLFFBQVE7UUFDUixVQUFVLHdCQUFXLHFCQUFBO1FBRXJCLElBQUksUUFBUSxJQUFJLEtBQUs7ZUFFckI7OztJQUVKLFNBQUMsbUJBQU07O2VBQVEsSUFBSSxRQUFRLElBQUk7OztJQUUvQixTQUFDLG1CQUFNLE1BQUs7Ozs7UUFFUixVQUFVLEtBQUMsS0FBSztzQkFFTDs7OztRQUVYLGtCQUFRLEtBQUMsTUFBTSwyQkFBUTtRQUN2QixTQUFTLFFBQU0sS0FBSyxRQUFRO1lBRXpCLFFBQVEsV0FBVTs7WUFDakIsU0FBUyxRQUFNLEtBQUssUUFBUTs7UUFFaEMsS0FBQyxNQUFNLFFBQVE7ZUFFZixRQUFROzs7V0FyQ2Y7OztlQXVDTSJ9
//# sourceURL=../../../kode/ked/util/history.kode
