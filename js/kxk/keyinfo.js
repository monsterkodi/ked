var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var Keyinfo


Keyinfo = (function ()
{
    function Keyinfo ()
    {}

    Keyinfo["forEvent"] = function (event)
    {
        var combo, info

        combo = this.comboForEvent(event)
        info = {mod:this.modifiersForEvent(event),key:this.keynameForEvent(event),char:this.characterForEvent(event),combo:combo,short:this.short(combo)}
        return info
    }

    Keyinfo["modifierNames"] = ['shift','ctrl','alt','command','cmd']
    Keyinfo["modifierChars"] = ['⌂','⌃','⌥','⌘']
    Keyinfo["iconKeyNames"] = ['shift','ctrl','alt','command','backspace','delete','home','end','page up','page down','return','enter','up','down','left','right','tab','space','click']
    Keyinfo["iconKeyChars"] = ['⌂','⌃','⌥','⌘','⌫','⌦','↖','↘','⇞','⇟','↩','↩','▴','▾','◂','▸','⤠','␣','⍝']
    Keyinfo["forCombo"] = function (combo)
    {
        var c, char, key, mods

        mods = []
        char = null
        var list = _k_.list(combo.split('+'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            if (this.isModifier(c))
            {
                mods.push(c)
            }
            else
            {
                key = c
                if (c.length === 1)
                {
                    char = c
                }
            }
        }
        return {mod:mods.join('+'),key:key,combo:combo,char:char}
    }

    Keyinfo["isModifier"] = function (key)
    {
        return _k_.in(key,this.modifierNames)
    }

    Keyinfo["modifiersForEvent"] = function (event)
    {
        var mods

        mods = []
        if (event.metaKey || event.key === 'Meta')
        {
            mods.push('command')
        }
        if (event.altKey || event.key === 'Alt')
        {
            mods.push('alt')
        }
        if (event.ctrlKey || event.key === 'Control')
        {
            mods.push('ctrl')
        }
        if (event.shiftKey || event.key === 'Shift')
        {
            mods.push('shift')
        }
        return mods.join('+')
    }

    Keyinfo["comboForEvent"] = function (event)
    {
        var join, key

        join = function ()
        {
            var args

            args = [].slice.call(arguments,0)
            args = args.filter(function (e)
            {
                return (e != null ? e.length : undefined)
            })
            return args.join('+')
        }
        key = this.keynameForEvent(event)
        if (!(_k_.in(key,this.modifierNames)))
        {
            return join(this.modifiersForEvent(event),key)
        }
        return ''
    }

    Keyinfo["convertCmdCtrl"] = function (combo)
    {
        var index

        index = combo.indexOf('cmdctrl')
        if (index >= 0)
        {
            combo = combo.replace('cmdctrl','command')
            combo = combo.replace('alt+command','command+alt')
        }
        return combo
    }

    Keyinfo["keynameForEvent"] = function (event)
    {
        switch (event.code)
        {
            case 'IntlBackslash':
            case 'Backslash':
                return '\\'

            case 'Equal':
                return '='

            case 'Minus':
                return '-'

            case 'Plus':
                return '+'

            case 'Slash':
                return '/'

            case 'Quote':
                return "'"

            case 'Comma':
                return ','

            case 'Period':
                return '.'

            case 'Space':
                return 'space'

            case 'Escape':
                return 'esc'

            case 'Semicolon':
                return ';'

            case 'BracketLeft':
                return '['

            case 'BracketRight':
                return ']'

            case 'Backquote':
                return '`'

            default:
                if (!(event.key != null))
            {
                return ''
            }
            else if (event.key.startsWith('Arrow'))
            {
                return event.key.slice(5).toLowerCase()
            }
            else if (event.code.startsWith('Key'))
            {
                return event.code.slice(3).toLowerCase()
            }
            else if (event.code.startsWith('Digit'))
            {
                return event.code.slice(5)
            }
            else if (_k_.in(event.key,['Delete','Insert','Enter','Backspace','Home','End']))
            {
                return event.key.toLowerCase()
            }
            else if (event.key === 'PageUp')
            {
                return 'page up'
            }
            else if (event.key === 'PageDown')
            {
                return 'page down'
            }
            else if (event.key === 'Control')
            {
                return 'ctrl'
            }
            else if (event.key === 'Meta')
            {
                return 'command'
            }
            else if ((this.characterForEvent(event) != null ? this.characterForEvent(event).length : undefined) === 1)
            {
                return this.characterForEvent(event).toLowerCase()
            }
            else
            {
                return event.key.toLowerCase()
            }
        }

    }

    Keyinfo["characterForEvent"] = function (event)
    {
        if ((event.key != null ? event.key.length : undefined) === 1)
        {
            return event.key
        }
        else if (event.code === 'NumpadEqual')
        {
            return '='
        }
    }

    Keyinfo["short"] = function (combo)
    {
        var i, short

        short = this.convertCmdCtrl(combo.toLowerCase())
        for (i = 0; i < this.iconKeyNames.length; i++)
        {
            short = short.replace(new RegExp(this.iconKeyNames[i],'gi'),this.iconKeyChars[i])
        }
        short = short.replace(/\+/g,'')
        return short.toUpperCase()
    }

    return Keyinfo
})()

export default Keyinfo;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2V5aW5mby5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsva2V5aW5mby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLFdBQUQ7Ozs7O0lBRUksU0FBQyx1QkFBVTs7OztRQUVQLFFBQVEsS0FBQyxjQUFjO1FBQ3ZCLFFBQ0ksSUFBTyxLQUFDLGtCQUFrQixPQUMxQixJQUFPLEtBQUMsZ0JBQWdCLE9BQ3hCLEtBQU8sS0FBQyxrQkFBa0IsT0FDMUIsTUFBTyxNQUNQLE1BQU8sS0FBQyxNQUFNO2VBQ2xCOzs7SUFFSixTQUFDLG1CQUFnQixRQUFRLE9BQU8sTUFBTSxVQUFVO0lBQ2hELFNBQUMsbUJBQWdCLElBQUksSUFBSSxJQUFJO0lBRTdCLFNBQUMsa0JBQWdCLFFBQVEsT0FBTyxNQUFNLFVBQVUsWUFBWSxTQUFTLE9BQU8sTUFBTSxVQUFVLFlBQVksU0FBUyxRQUFRLEtBQUssT0FBTyxPQUFPLFFBQVEsTUFBTyxRQUFRO0lBQ25LLFNBQUMsa0JBQWdCLElBQVEsSUFBTyxJQUFNLElBQVUsSUFBWSxJQUFTLElBQU8sSUFBTSxJQUFVLElBQVksSUFBUyxJQUFRLElBQUssSUFBTyxJQUFPLElBQVEsSUFBTyxJQUFRO0lBR25LLFNBQUMsdUJBQVU7Ozs7UUFFUDtRQUNBLE9BQU87NEJBQ0UsTUFBTSxNQUFNOzs7WUFBakI7Z0JBQ0csS0FBQyxXQUFXOztnQkFDWCxLQUFLLEtBQUs7Ozs7Z0JBRVYsTUFBTTtvQkFDTSxFQUFFLFdBQVU7O29CQUF4QixPQUFPOzs7O2dCQUNmLElBQU8sS0FBSyxLQUFLLEtBQ2pCLElBQU8sSUFDUCxNQUFPLE1BQ1AsS0FBTzs7O0lBRVgsU0FBQyx5QkFBWTs7c0JBQU0sSUFBTyxLQUFDOzs7SUFFM0IsU0FBQyxnQ0FBbUI7Ozs7UUFFaEI7WUFDdUIsTUFBTSxXQUFZLE1BQU0sUUFBTzs7WUFBdEQsS0FBSyxLQUFLOztZQUNhLE1BQU0sVUFBWSxNQUFNLFFBQU87O1lBQXRELEtBQUssS0FBSzs7WUFDYSxNQUFNLFdBQVksTUFBTSxRQUFPOztZQUF0RCxLQUFLLEtBQUs7O1lBQ2EsTUFBTSxZQUFZLE1BQU0sUUFBTzs7WUFBdEQsS0FBSyxLQUFLOztlQUNILEtBQUssS0FBSzs7O0lBRXJCLFNBQUMsNEJBQWU7Ozs7UUFFWjs7OztZQUNJLFVBQVUsTUFBTSxLQUFLLFVBQVc7WUFDaEMsT0FBTyxLQUFLLGlCQUFROzt3QkFBTSxZQUFBLEVBQUc7O21CQUM3QixLQUFLLEtBQUs7O1FBRWQsTUFBTSxLQUFDLGdCQUFnQjtxQkFDcEIsSUFBVyxLQUFDOzttQkFDSixLQUFLLEtBQUMsa0JBQWtCLE9BQVE7O2VBQ3BDOzs7SUFFWCxTQUFDLDZCQUFnQjs7OztRQUViLFFBQVEsTUFBTSxRQUFRO1lBQ25CLFNBQVM7O1lBQ1IsUUFBUSxNQUFNLFFBQVEsVUFBVTtZQUNoQyxRQUFRLE1BQU0sUUFBUSxjQUFjOztlQUN4Qzs7O0lBRUosU0FBQyw4QkFBaUI7O2dCQUVQLE1BQU07O2lCQUNUO2lCQUNBO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7aUJBQ2xCO3VCQUFrQjs7O3NCQUdOLE1BQU07O3VCQUF3Qjs7cUJBQ2xDLE1BQU0sSUFBSSxXQUFXOzt1QkFBYSxNQUFNLElBQUksTUFBTSxHQUFHOztxQkFDckQsTUFBTSxLQUFLLFdBQVc7O3VCQUFZLE1BQU0sS0FBSyxNQUFNLEdBQUc7O3FCQUN0RCxNQUFNLEtBQUssV0FBVzs7dUJBQVksTUFBTSxLQUFLLE1BQU07OzRCQUNuRCxNQUFNLEtBQVEsU0FBUyxTQUFTLFFBQVEsWUFBWSxPQUFPOzt1QkFBUyxNQUFNLElBQUk7O3FCQUM5RSxNQUFNLFFBQU87O3VCQUFxQjs7cUJBQ2xDLE1BQU0sUUFBTzs7dUJBQXFCOztxQkFDbEMsTUFBTSxRQUFPOzt1QkFBcUI7O3FCQUNsQyxNQUFNLFFBQU87O3VCQUFxQjs7c0JBQ2xDLEtBQUMsa0JBQWtCLGlCQUFuQixLQUFDLGtCQUFrQixPQUFRLHdCQUFVOzt1QkFBSSxLQUFDLGtCQUFrQixPQUFPOzs7O3VCQUM5RCxNQUFNLElBQUk7Ozs7OztJQUUvQixTQUFDLGdDQUFtQjs7YUFFYixNQUFNLGNBQU4sTUFBTSxJQUFLLHdCQUFVOzttQkFDcEIsTUFBTTs7aUJBQ0YsTUFBTSxTQUFROzttQkFDbEI7Ozs7SUFFUixTQUFDLG9CQUFPOzs7O1FBRUosUUFBUSxLQUFDLGVBQWUsTUFBTTthQUMxQixJQUFLLE9BQUksS0FBQyxhQUFhOztZQUN2QixRQUFRLE1BQU0sWUFBWSxPQUFPLEtBQUMsYUFBYSxHQUFJLE1BQU8sS0FBQyxhQUFhOztRQUM1RSxRQUFRLE1BQU0sUUFBUSxNQUFPO2VBQzdCLE1BQU07OztXQS9HYjs7O2VBaUhNIn0=
//# sourceURL=../../kode/kxk/keyinfo.kode
