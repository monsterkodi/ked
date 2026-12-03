var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

import kxk from "../../../kxk.js"
let post = kxk.post

export default function ()
{
    return {macroEvent:(function (key, event)
    {
        var char, combo, _7_29_

        combo = ((_7_29_=(event != null ? event.combo : undefined)) != null ? _7_29_ : key)
        char = (event != null ? event.char : undefined)
        return {key:key,combo:combo,char:char}
    }).bind(this),markMacroControlKey:(function ()
    {
        return this.novim.macroSkipKey = true
    }).bind(this),startMacroRecording:(function (register, append)
    {
        var name, _18_71_

        if ((this.sheetPage != null))
        {
            return this.sheetPage.startMacroRecording(register,append)
        }
        if (!register)
        {
            return false
        }
        name = register.toLowerCase()
        if (name.length !== 1)
        {
            return false
        }
        if (!(_k_.in(name,'abcdefghijklmnopqrstuvwxyz')))
        {
            return false
        }
        this.macroRecording = {register:name,append:append,keys:[]}
        post.emit('novim.macro.start',{state:this.name,register:name,append:append})
        return true
    }).bind(this),stopMacroRecording:(function ()
    {
        var name, recording, _37_55_

        if ((this.sheetPage != null))
        {
            return this.sheetPage.stopMacroRecording()
        }
        recording = this.macroRecording
        if (!recording)
        {
            return false
        }
        delete this.macroRecording
        name = recording.register
        if (recording.append)
        {
            name = name.toUpperCase()
        }
        this.novim.register.setMacro(name,recording.keys)
        post.emit('novim.macro.stop',{state:this.name,register:recording.register})
        return true
    }).bind(this),macroError:(function (text)
    {
        post.emit('novim.error',text)
        return false
    }).bind(this),playLastMacro:(function (count)
    {
        if (!this.novim.macroLastRegister)
        {
            return this.macroError('no previous macro')
        }
        return this.playMacro(this.novim.macroLastRegister,count)
    }).bind(this),playMacro:(function (register, count)
    {
        var i, keys, n, value

        if (!register)
        {
            return this.macroError('invalid register')
        }
        value = this.novim.register.read(register)
        if (!value)
        {
            return this.macroError(`register ${register} is empty`)
        }
        keys = value.keys
        keys = (keys != null ? keys : this.novim.register.keysForText(this.novim.register.textForValue(value)))
        if (_k_.empty(keys))
        {
            return this.macroError(`register ${register} is empty`)
        }
        this.novim.macroLastRegister = register
        n = _k_.max(1,((count != null ? count : 1)))
        for (i = 0; i < n; i++)
        {
            this.replayMacroKeys(keys)
        }
        return true
    }).bind(this),replayMacroKeys:(function (events)
    {
        var event

        if (this.novim.macroReplaying >= 100)
        {
            return this.macroError('macro recursion too deep')
        }
        this.novim.macroReplaying += 1
        try
        {
            var list = _k_.list(events)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                event = list[_a_]
                this.feedKey(event.key,event)
            }
        }
        catch (err)
        {
            this.macroError(`macro failed: ${err.message}`)
        }
        finally
        {
            this.novim.macroReplaying -= 1
        }
        return true
    }).bind(this),recordMacroKey:(function (key, event)
    {
        var _116_29_

        if ((this.sheetPage != null))
        {
            return false
        }
        if (this.novim.macroSkipKey)
        {
            this.novim.macroSkipKey = false
            return false
        }
        if (this.novim.macroReplaying > 0)
        {
            return false
        }
        if (!this.macroRecording)
        {
            return false
        }
        this.macroRecording.keys.push(this.macroEvent(key,event))
        return true
    }).bind(this),feedKey:(function (key, event)
    {
        var char, combo, result, _139_28_

        result = this.handleKey(key,event)
        this.recordMacroKey(key,event)
        if (result !== 'unhandled')
        {
            return 'handled'
        }
        if (!event)
        {
            return 'unhandled'
        }
        char = event.char
        combo = ((_139_28_=event.combo) != null ? _139_28_ : key)
        if (!_k_.empty(char) && (char === combo || _k_.in(combo,['space','shift+space','return','tab']) || combo.slice(0, -1) === 'shift+'))
        {
            this.insert(char)
            return 'inserted'
        }
        return 'unhandled'
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFjcm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L21hY3JvLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQWEsVUFBQTtJQUFNOzs7O1lBSWYsc0JBQVksS0FBSTs7OztRQUVaLGtCQUFRLGdCQUFBLE1BQU8sdUNBQVE7UUFDdkIsUUFBUSxnQkFBQSxNQUFPO2dCQUViLElBQUssSUFBSyxNQUFPLE1BQU8sS0FBTTtrQkFFcEM7O2VBQXdCLEtBQUMsTUFBTSxlQUFlO2tCQUk5QywrQkFBcUIsVUFBUzs7OzthQUUyQixLQUFDOzttQkFBcEQsS0FBQyxVQUFVLG9CQUFvQixTQUFTOzthQUMzQjs7bUJBQWI7O1FBRUYsT0FBTyxTQUFTO1lBRUwsS0FBSyxXQUFVOzttQkFBeEI7O3FCQUNTLEtBQVk7O21CQUFyQjs7UUFFRixLQUFDLGtCQUNHLFNBQVUsS0FDVixPQUFVLE9BQ1Y7UUFFSixLQUFLLEtBQUsscUJBQW9CLE1BQU0sS0FBQyxLQUFLLFNBQVMsS0FBSyxPQUFPO2VBRS9EO2tCQUVKOzs7O2FBRXlDLEtBQUM7O21CQUFwQyxLQUFDLFVBQVU7O1FBRWIsWUFBWSxLQUFDO2FBRUU7O21CQUFiOztlQUVLLEtBQUM7UUFFUixPQUFPLFVBQVU7WUFDWSxVQUFVOztZQUF2QyxPQUFPLEtBQUs7O1FBRVosS0FBQyxNQUFNLFNBQVMsU0FBUyxLQUFLLFVBQVU7UUFFeEMsS0FBSyxLQUFLLG9CQUFtQixNQUFNLEtBQUMsS0FBSyxTQUFTLFVBQVU7ZUFFNUQ7a0JBRUosc0JBQVk7O1FBRVIsS0FBSyxLQUFLLGNBQWM7ZUFFeEI7a0JBRUoseUJBQWU7O2FBRStCLEtBQUMsTUFBTTs7bUJBQS9DLEtBQUMsV0FBVzs7ZUFFZCxLQUFDLFVBQVUsS0FBQyxNQUFNLGtCQUFrQjtrQkFFeEMscUJBQVcsVUFBUzs7OzthQUV5Qjs7bUJBQXZDLEtBQUMsV0FBVzs7UUFFZCxRQUFRLEtBQUMsTUFBTSxTQUFTLEtBQUs7YUFFeUI7O21CQUFwRCxLQUFDLHVCQUF1Qjs7UUFFMUIsT0FBTyxNQUFNO1FBRWIsUUFBQSxlQUFBLE9BQVEsS0FBQyxNQUFNLFNBQVMsWUFBWSxLQUFDLE1BQU0sU0FBUyxhQUFhO3NCQUVUOzttQkFBdEQsS0FBQyx1QkFBdUI7O1FBRTFCLEtBQUMsTUFBTSxvQkFBb0I7UUFFM0IsWUFBUSxJQUFHLGdCQUFBLFFBQVE7YUFFZixJQUFLLE9BQUk7O1lBQ1QsS0FBQyxnQkFBZ0I7O2VBRXJCO2tCQUlKLDJCQUFpQjs7OztZQUtWLEtBQUMsTUFBTSxrQkFBa0I7O21CQUN0QixLQUFDLFdBQVc7O1FBRWxCLEtBQUMsTUFBTSxrQkFBa0I7OztnQ0FHUjs7O2dCQUFUO2dCQUlBLEtBQUMsUUFBUSxNQUFNLElBQUk7OztlQUNyQjs7WUFDRixLQUFDLDRCQUE0QixJQUFJOzs7O1lBRWpDLEtBQUMsTUFBTSxrQkFBa0I7O2VBRTdCO2tCQUVKLDBCQUFpQixLQUFJOzs7O2FBRU4sS0FBQzs7bUJBQVY7O1lBRUMsS0FBQyxNQUFNOztZQUNOLEtBQUMsTUFBTSxlQUFlO21CQUNwQjs7WUFFSyxLQUFDLE1BQU0saUJBQWlCOzttQkFBakM7O2FBQ2EsS0FBQzs7bUJBQWQ7O1FBRUYsS0FBQyxlQUFlLEtBQUssS0FBSyxLQUFDLFdBQVcsSUFBSTtlQUUxQztrQkFFSixtQkFBVSxLQUFJOzs7O1FBRVYsU0FBUyxLQUFDLFVBQVUsSUFBSTtRQUV4QixLQUFDLGVBQWUsSUFBSTtZQUVMLFdBQVU7O21CQUF2Qjs7YUFDbUI7O21CQUFuQjs7UUFFRixPQUFRLE1BQU07UUFDZCxtQkFBUSxNQUFNLDRCQUFRO3VCQUViLFVBQ0EsU0FBUSxnQkFDVCxPQUFVLFFBQVEsY0FBYyxTQUFTLFdBQ3pDLFlBQU0sV0FBVTs7WUFDcEIsS0FBQyxPQUFPO21CQUNOOztlQUVOIn0=
//# sourceURL=../../../../kode/ked/edit/act/macro.kode
