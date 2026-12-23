var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var keyscript

import kxk from "../../kxk.js"
let kstr = kxk.kstr


keyscript = (function ()
{
    function keyscript ()
    {}

    keyscript["keys"] = {'up':'\x1b[A','down':'\x1b[B','right':'\x1b[C','left':'\x1b[D','home':'\x1b[H','end':'\x1b[F','pageup':'\x1b[5~','pagedown':'\x1b[6~','insert':'\x1b[2~','delete':'\x1b[3~','enter':'\r','return':'\r','tab':'\t','esc':'\x1b[27u','space':' ','backspace':'\x7f','f1':'\x1bOP','f2':'\x1bOQ','f3':'\x1bOR','f4':'\x1bOS'}
    keyscript["csi"] = {'up':'A','down':'B','right':'C','left':'D','home':'H','end':'F'}
    keyscript["kitty"] = {'tab':9,'return':13,'enter':13,'esc':27,'space':32,'backspace':127}
    keyscript["modbits"] = {'shift':1,'alt':2,'ctrl':4,'cmd':8,'super':8,'meta':8}
    keyscript["bytes"] = function (word)
    {
        var ch, chars, combo, known

        if (_k_.empty(word))
        {
            return
        }
        if (word.startsWith('\x1b'))
        {
            return word
        }
        if (known = this.keys[word])
        {
            return known
        }
        if (combo = keyscript.combo(word))
        {
            return combo
        }
        chars = ''
        var list = _k_.list(word.split(''))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            chars += ch
        }
        return chars
    }

    keyscript["combo"] = function (word)
    {
        var base, c, code, m, mod, part, parts

        parts = word.split('+')
        if (parts.length < 2)
        {
            return
        }
        mod = 0
        var list = _k_.list(parts.slice(0, -1))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            part = list[_a_]
            m = this.modbits[part]
            if (!m)
            {
                return
            }
            mod += m
        }
        base = parts.slice(-1)[0]
        if (_k_.empty(base))
        {
            return
        }
        if (code = this.kitty[base])
        {
            return `\x1b[${code};${mod + 1}u`
        }
        if (c = this.csi[base])
        {
            return `\x1b[1;${mod + 1}${c}`
        }
        if (base.length !== 1)
        {
            return
        }
        code = base.charCodeAt(0)
        if (!code)
        {
            return
        }
        return `\x1b[${code};${mod + 1}u`
    }

    keyscript["script"] = function (text)
    {
        var out, word

        out = ''
        var list = _k_.list(kstr.chunks(text))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            word = list[_a_]
            out += keyscript.bytes(word)
        }
        return out
    }

    keyscript["steps"] = function (text)
    {
        var ch, combo, known, out, word

        out = []
        var list = _k_.list(kstr.chunks(text))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            word = list[_a_]
            if (known = this.keys[word])
            {
                out.push([word,known])
                continue
            }
            if (combo = keyscript.combo(word))
            {
                out.push([word,combo])
                continue
            }
            if (word.startsWith('\x1b'))
            {
                out.push([word,word])
                continue
            }
            var list1 = _k_.list(word.split(''))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                ch = list1[_b_]
                out.push([ch,ch])
            }
        }
        return out
    }

    return keyscript
})()

export default keyscript;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2V5c2NyaXB0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2tleXNjcmlwdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQVUsVUFBQTtJQUFNOzs7QUFFZixhQUFEOzs7OztJQUVJLFdBQUMsVUFDRyxLQUFhLFNBQ2IsT0FBYSxTQUNiLFFBQWEsU0FDYixPQUFhLFNBQ2IsT0FBYSxTQUNiLE1BQWEsU0FDYixTQUFhLFVBQ2IsV0FBYSxVQUNiLFNBQWEsVUFDYixTQUFhLFVBQ2IsUUFBYSxLQUNiLFNBQWEsS0FDYixNQUFhLEtBQ2IsTUFBYSxXQUNiLFFBQWEsSUFDYixZQUFhLE9BQ2IsS0FBYSxTQUNiLEtBQWEsU0FDYixLQUFhLFNBQ2IsS0FBYTtJQUVqQixXQUFDLFNBQ0csS0FBUyxJQUNULE9BQVMsSUFDVCxRQUFTLElBQ1QsT0FBUyxJQUNULE9BQVMsSUFDVCxNQUFTO0lBRWIsV0FBQyxXQUNHLE1BQWEsRUFDYixTQUFhLEdBQ2IsUUFBYSxHQUNiLE1BQWEsR0FDYixRQUFhLEdBQ2IsWUFBYTtJQUVqQixXQUFDLGFBQ0csUUFBUyxFQUNULE1BQVMsRUFDVCxPQUFTLEVBQ1QsTUFBUyxFQUNULFFBQVMsRUFDVCxPQUFTO0lBRWIsV0FBQyxvQkFBTzs7OztzQkFFUTs7OztZQUVULEtBQUssV0FBVzs7bUJBQ2I7O1lBRUgsUUFBUSxLQUFDLEtBQUs7O21CQUNYOztZQUVILFFBQVEsVUFBVSxNQUFNOzttQkFDckI7O1FBRU4sUUFBUTs0QkFFRSxLQUFLLE1BQU07OztZQUFqQjtZQUNBLFNBQVM7O2VBRWI7OztJQUVKLFdBQUMsb0JBQU87Ozs7UUFFSixRQUFRLEtBQUssTUFBTTtZQUViLE1BQU0sU0FBUzs7OztRQUVyQixNQUFNOzRCQUVNLFlBQU07OztZQUFkO1lBQ0EsSUFBSSxLQUFDLFFBQVE7aUJBQ0g7Ozs7WUFDVixPQUFPOztRQUVYLE9BQU87c0JBRUs7Ozs7WUFFVCxPQUFPLEtBQUMsTUFBTTs7MkJBQ0gsUUFBUSxNQUFJOztZQUV2QixJQUFJLEtBQUMsSUFBSTs7NkJBQ0ksTUFBSSxJQUFJOztZQUVsQixLQUFLLFdBQVU7Ozs7UUFFckIsT0FBTyxLQUFLLFdBQVc7YUFFYjs7Ozt1QkFFRixRQUFRLE1BQUk7OztJQUV4QixXQUFDLHFCQUFROzs7O1FBRUwsTUFBTTs0QkFFTSxLQUFLLE9BQU87OztZQUFwQjtZQUNBLE9BQU8sVUFBVSxNQUFNOztlQUMzQjs7O0lBRUosV0FBQyxvQkFBTzs7OztRQUVKOzRCQUVZLEtBQUssT0FBTzs7O1lBQXBCO2dCQUVHLFFBQVEsS0FBQyxLQUFLOztnQkFDYixJQUFJLE1BQU0sS0FBSztnQkFDZjs7Z0JBRUQsUUFBUSxVQUFVLE1BQU07O2dCQUN2QixJQUFJLE1BQU0sS0FBSztnQkFDZjs7Z0JBRUQsS0FBSyxXQUFXOztnQkFDZixJQUFJLE1BQU0sS0FBSztnQkFDZjs7aUNBRU0sS0FBSyxNQUFNOzs7Z0JBQWpCO2dCQUNBLElBQUksTUFBTSxHQUFHOzs7ZUFFckI7OztXQWhJUDs7O2VBa0lNIn0=
