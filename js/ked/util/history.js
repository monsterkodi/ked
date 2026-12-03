var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
        entries = ked.session.get(name,[])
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
        ked.session.set(name,entries)
        delete this.index[name]
        return true
    }

    history["prev"] = function (name, entry)
    {
        var entries, index, _33_29_

        entries = ked.session.get(name,[])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGlzdG9yeS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oaXN0b3J5LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsV0FBRDs7Ozs7SUFFSSxTQUFDO0lBRUQsU0FBQyxrQkFBSyxNQUFLOzs7O3NCQUVJOzs7O3NCQUNBOzs7O1FBRVgsVUFBVSxJQUFJLFFBQVEsSUFBSTtRQUUxQixNQUFNLFFBQVEsUUFBUTtZQUNFLE9BQU87O1lBQS9CLFFBQVEsT0FBTyxJQUFJOztRQUNuQixRQUFRLEtBQUs7UUFFYixRQUFRO1lBQ2lDLFFBQVEsU0FBUzs7WUFBMUQsUUFBUSxPQUFPLEVBQUUsUUFBUSxTQUFPOztRQUVoQyxJQUFJLFFBQVEsSUFBSSxLQUFLO2VBR2QsS0FBQyxNQUFNO2VBRWQ7OztJQUVKLFNBQUMsbUJBQU0sTUFBSzs7OztRQUVSLFVBQVUsSUFBSSxRQUFRLElBQUk7c0JBRWY7Ozs7UUFFWCxrQkFBUSxLQUFDLE1BQU0sMkJBQVE7UUFDdkIsU0FBUyxRQUFNLEtBQUssUUFBUTtZQUV6QixRQUFRLFFBQVEsU0FBTyxXQUFVOztZQUNoQyxTQUFTLFFBQU0sS0FBSyxRQUFROztRQUVoQyxLQUFDLE1BQU0sUUFBUTtZQUVrQixVQUFTOzttQkFBMUMsUUFBUSxRQUFRLFNBQU87Ozs7V0F2QzlCOzs7ZUF5Q00ifQ==
//# sourceURL=../../../kode/ked/util/history.kode
