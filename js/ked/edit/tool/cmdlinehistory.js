var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var cmdlinehistory


cmdlinehistory = (function ()
{
    function cmdlinehistory (kind)
    {
        this.kind = kind
        this.key = `novim▸history▸${kind}`
        this.limit = 100
        this.index = 0
        this.draft = ''
        this.active = false
    }

    cmdlinehistory.prototype["session"] = function ()
    {
        var session

        session = global.ked.session
        if (!!_k_.empty(session))
        {
            return
        }
        if (!!_k_.empty(session.get))
        {
            return
        }
        if (!!_k_.empty(session.set))
        {
            return
        }
        return session
    }

    cmdlinehistory.prototype["list"] = function ()
    {
        var entries, session

        session = this.session()
        if (!session)
        {
            return []
        }
        entries = session.get(this.key)
        if (!!_k_.empty(entries))
        {
            return []
        }
        if (!Array.isArray(entries))
        {
            return []
        }
        return entries
    }

    cmdlinehistory.prototype["store"] = function (entries)
    {
        var session

        session = this.session()
        if (!session)
        {
            return false
        }
        session.set(this.key,entries)
        return true
    }

    cmdlinehistory.prototype["add"] = function (text)
    {
        var entries, old, stored

        if (!!_k_.empty(text))
        {
            return false
        }
        entries = this.list()
        old = entries.indexOf(text)
        if (old >= 0)
        {
            entries.splice(old,1)
        }
        entries.push(text)
        if (entries.length > this.limit)
        {
            entries.splice(0,entries.length - this.limit)
        }
        stored = this.store(entries)
        this.reset()
        return stored
    }

    cmdlinehistory.prototype["reset"] = function ()
    {
        this.active = false
        this.draft = ''
        this.index = this.list().length
        return true
    }

    cmdlinehistory.prototype["prev"] = function (text)
    {
        var entries

        entries = this.list()
        if (_k_.empty(entries))
        {
            return
        }
        if (!this.active)
        {
            this.draft = (text != null ? text : '')
            this.index = entries.length
            this.active = true
        }
        if (this.index <= 0)
        {
            return
        }
        this.index -= 1
        return entries[this.index]
    }

    cmdlinehistory.prototype["next"] = function (text)
    {
        var entries

        if (!this.active)
        {
            return
        }
        entries = this.list()
        if (this.index < entries.length)
        {
            this.index += 1
        }
        if (this.index === entries.length)
        {
            return this.draft
        }
        return entries[this.index]
    }

    return cmdlinehistory
})()

export default cmdlinehistory;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY21kbGluZWhpc3RvcnkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvdG9vbC9jbWRsaW5laGlzdG9yeS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUFDLGtCQUFEOzthQU9JLGdCQUFHOztRQUVDLEtBQUMsT0FBUTtRQUNULEtBQUMsdUJBQXlCO1FBQzFCLEtBQUMsUUFBUTtRQUNULEtBQUMsUUFBUTtRQUNULEtBQUMsUUFBUTtRQUNULEtBQUMsU0FBUzs7OzhCQUVkOzs7O1FBRUksVUFBVSxPQUFPLElBQUk7d0JBRU47Ozs7d0JBQ0EsUUFBUTs7Ozt3QkFDUixRQUFROzs7O2VBRXZCOzs7OEJBRUo7Ozs7UUFFSSxVQUFVLEtBQUM7YUFFQzs7OztRQUVaLFVBQVUsUUFBUSxJQUFJLEtBQUM7d0JBRUw7Ozs7YUFDTixNQUFNLFFBQVE7Ozs7ZUFFMUI7Ozs4QkFFSixvQkFBTzs7OztRQUVILFVBQVUsS0FBQzthQUVJOzttQkFBYjs7UUFFRixRQUFRLElBQUksS0FBQyxJQUFJO2VBRWpCOzs7OEJBRUosa0JBQUs7Ozs7d0JBRW9COzttQkFBbkI7O1FBRUYsVUFBVSxLQUFDO1FBRVgsTUFBTSxRQUFRLFFBQVE7WUFFRSxPQUFPOztZQUEvQixRQUFRLE9BQU8sSUFBSTs7UUFFbkIsUUFBUSxLQUFLO1lBRTZCLFFBQVEsU0FBUyxLQUFDOztZQUE1RCxRQUFRLE9BQU8sRUFBRSxRQUFRLFNBQU8sS0FBQzs7UUFFakMsU0FBUyxLQUFDLE1BQU07UUFFaEIsS0FBQztlQUVEOzs7OEJBRUo7O1FBRUksS0FBQyxTQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxRQUFTLEtBQUMsT0FBTztlQUVsQjs7OzhCQUVKLG1CQUFNOzs7O1FBRUYsVUFBVSxLQUFDO3NCQUVBOzs7O2FBRUosS0FBQzs7WUFDSixLQUFDLFNBQVMsZUFBQSxPQUFPO1lBQ2pCLEtBQUMsUUFBUyxRQUFRO1lBQ2xCLEtBQUMsU0FBUzs7WUFFVCxLQUFDLFNBQVM7Ozs7UUFFZixLQUFDLFNBQVM7ZUFFVixRQUFRLEtBQUM7Ozs4QkFFYixtQkFBTTs7OzthQUVPLEtBQUM7Ozs7UUFFVixVQUFVLEtBQUM7WUFFSSxLQUFDLFFBQVEsUUFBUTs7WUFBaEMsS0FBQyxTQUFTOztZQUVFLEtBQUMsVUFBUyxRQUFROzttQkFBNUIsS0FBQzs7ZUFFSCxRQUFRLEtBQUM7OztXQXhHaEI7OztlQTBHTSJ9
//# sourceURL=../../../../kode/ked/edit/tool/cmdlinehistory.kode
