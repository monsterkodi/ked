var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var spell

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let slash = kxk.slash
let post = kxk.post

import config from "../../util/config.js"

import theme from "../../theme/theme.js"

import sue from "../tool/sue.js"
import belt from "../tool/belt.js"

import mode from "../mode.js"

import child_process from "child_process"
let spawn = child_process.spawn


spell = (function ()
{
    spell["DELAY"] = 400
    spell["known"] = new Map
    spell["knownDict"] = null
    spell["WORD"] = new RegExp("[\\p{L}\\p{M}]+(?:['’][\\p{L}\\p{M}]+)*",'gu')
    spell["SKIP"] = new RegExp("https?:\\/\\/\\S+|`[^`]*`|\\S*[\\/_@\\\\]\\S*",'g')
    spell["types"] = function ()
    {
        return config.get('spell.types',['md','txt','todo'])
    }

    spell["dict"] = function ()
    {
        return config.get('spell.dict','en_US')
    }

    spell["wordsOfLines"] = function (lines, md)
    {
        var fence, found, line, m, masked, text, word, x1, x2, y

        found = []
        fence = false
        var list = _k_.list(lines)
        for (y = 0; y < list.length; y++)
        {
            line = list[y]
            text = kseg.str(line)
            if (md && /^\s*```/.test(text))
            {
                fence = !fence
                continue
            }
            if (fence)
            {
                continue
            }
            masked = text.replace(spell.SKIP,function (m)
            {
                return ' '.repeat(m.length)
            })
            var list1 = _k_.list(Array.from(masked.matchAll(spell.WORD)))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                m = list1[_b_]
                word = m[0]
                if (word.length < 2 || word === word.toUpperCase())
                {
                    continue
                }
                x1 = belt.segiForCodeunitIndex(line,m.index)
                x2 = belt.segiForCodeunitIndex(line,m.index + word.length)
                found.push({word:word,x:x1,y:y,w:x2 - x1})
            }
        }
        return found
    }

    spell["hunspell"] = function (words)
    {
        return new Promise(function (resolve)
        {
            var out, p

            out = ''
            p = spawn('hunspell',['-l','-i','UTF-8','-d',spell.dict()])
            p.on('error',function ()
            {
                return resolve(null)
            })
            p.stdin.on('error',function ()
            {})
            p.stdout.on('data',function (d)
            {
                return out += d
            })
            p.on('close',function ()
            {
                return resolve(new Set(out.split('\n').filter(function (w)
                {
                    return w.length
                })))
            })
            return p.stdin.end(words.join('\n') + '\n')
        })
    }

    spell["checker"] = function (words)
    {
        return spell.hunspell(words)
    }

    function spell (state)
    {
        this.state = state
    
        this["check"] = this["check"].bind(this)
        this["withoutSquiggles"] = this["withoutSquiggles"].bind(this)
        this["enabled"] = this["enabled"].bind(this)
        this["onChange"] = this["onChange"].bind(this)
        this.name = 'spell'
        this.version = 0
    }

    spell.prototype["start"] = function ()
    {
        this.state.on('lines.changed',this.onChange)
        return this.schedule(0)
    }

    spell.prototype["stop"] = function ()
    {
        this.state.removeListener('lines.changed',this.onChange)
        clearTimeout(this.timer)
        this.version++
        this.state.setSul(this.withoutSquiggles())
        return post.emit('redraw')
    }

    spell.prototype["fileLoaded"] = function ()
    {
        return this.schedule()
    }

    spell.prototype["onChange"] = function ()
    {
        return this.schedule()
    }

    spell.prototype["schedule"] = function (delay = spell.DELAY)
    {
        this.version++
        clearTimeout(this.timer)
        this.timer = setTimeout(this.check,delay)
        return (typeof this.timer.unref === "function" ? this.timer.unref() : undefined)
    }

    spell.prototype["enabled"] = function ()
    {
        var _100_42_

        return _k_.in(slash.ext(((_100_42_=ked.currentFile) != null ? _100_42_ : '')),spell.types())
    }

    spell.prototype["withoutSquiggles"] = function ()
    {
        var _102_39_

        return (((_102_39_=this.state.s.sul) != null ? _102_39_ : [])).filter(function (a)
        {
            return !(a.value[0] === sue.STYLE && a.value[4] === '~')
        })
    }

    spell.prototype["check"] = async function ()
    {
        var areas, bad, dict, unknown, version, w, words

        version = this.version
        if (!this.enabled())
        {
            this.state.setSul(this.withoutSquiggles())
            post.emit('redraw')
            return
        }
        dict = spell.dict()
        if (spell.knownDict !== dict)
        {
            spell.known.clear()
            spell.knownDict = dict
        }
        words = spell.wordsOfLines(this.state.s.lines,slash.ext(ked.currentFile) === 'md')
        unknown = Array.from(new Set(words.map(function (w)
        {
            return w.word
        }))).filter(function (w)
        {
            return !spell.known.has(w)
        })
        if (!_k_.empty(unknown))
        {
            bad = await spell.checker(unknown)
            if (!bad)
            {
                post.emit('message',{error:'spell: hunspell failed'})
                return
            }
            var list = _k_.list(unknown)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                w = list[_a_]
                spell.known.set(w,bad.has(w))
            }
        }
        if (version !== this.version)
        {
            return
        }
        areas = words.filter(function (w)
        {
            return spell.known.get(w.word)
        }).map(function (w)
        {
            return {x:w.x,y:w.y,value:[sue.STYLE,w.w,1,theme.spell.ul,'~']}
        })
        this.state.setSul(this.withoutSquiggles().concat(areas))
        return post.emit('redraw')
    }

    return spell
})()

export default spell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3BlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9zcGVsbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNO0lBQUs7SUFBTTs7T0FDWCxhQUFSOztPQUNRLFlBQVQ7O09BQ1MsVUFBWjtPQUFnQixXQUFoQjs7T0FDWSxXQUFBOztPQUNmLG9CQUFBO0lBQWdCOzs7QUFFbkIsU0FBRDs7SUFhSSxPQUFDLFVBQU87SUFFUixPQUFDLGNBQWM7SUFDZixPQUFDLGNBQVc7SUFFWixPQUFDLGFBQVUsT0FBTywwQ0FBMEM7SUFDNUQsT0FBQyxhQUFVLE9BQU8sZ0RBQWdEO0lBRWxFLE9BQUM7O2VBQVUsT0FBTyxJQUFJLGVBQWUsS0FBSyxNQUFNOzs7SUFDaEQsT0FBQzs7ZUFBVSxPQUFPLElBQUksYUFBYTs7O0lBRW5DLE9BQUMsMkJBQWMsT0FBTTs7OztRQUVqQjtRQUNBLFFBQVE7NEJBRU07YUFBTDs7WUFBTDtZQUVBLE9BQU8sS0FBSyxJQUFJO2dCQUViLE1BQU8sVUFBVSxLQUFLOztnQkFDckIsU0FBWTtnQkFDWjs7Z0JBQ1E7O2dCQUFaOztZQUVBLFNBQVMsS0FBSyxRQUFRLE1BQU0sZUFBTTs7dUJBQU0sSUFBSSxPQUFPLEVBQUU7O2lDQUU1QyxNQUFNLEtBQUssT0FBTyxTQUFTLE1BQU07OztnQkFBdEM7Z0JBQ0EsT0FBTyxFQUFFO29CQUNHLEtBQUssU0FBUyxLQUFLLFNBQVEsS0FBSzs7b0JBQTVDOztnQkFDQSxLQUFLLEtBQUsscUJBQXFCLEtBQUssRUFBRTtnQkFDdEMsS0FBSyxLQUFLLHFCQUFxQixLQUFLLEVBQUUsUUFBTSxLQUFLO2dCQUNqRCxNQUFNLE1BQUssS0FBSyxLQUFLLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxLQUFHOzs7ZUFFM0M7OztJQUVKLE9BQUMsdUJBQVU7O21CQUVILGtCQUFTOzs7O1lBRVQsTUFBTTtZQUNOLElBQU0sTUFBTSxZQUFZLEtBQUssS0FBSyxRQUFRLEtBQUssTUFBTTtZQUNyRCxFQUFFLEdBQUc7O3VCQUFXLFFBQVE7O1lBQ3hCLEVBQUUsTUFBTSxHQUFHOztZQUNYLEVBQUUsT0FBTyxHQUFHLGlCQUFROzt1QkFBTSxPQUFPOztZQUNqQyxFQUFFLEdBQUc7O3VCQUFXLFlBQVksSUFBSSxJQUFJLE1BQU0sTUFBTSxpQkFBUTs7MkJBQU0sRUFBRTs7O21CQUNoRSxFQUFFLE1BQU0sSUFBSSxNQUFNLEtBQUssUUFBUTs7OztJQUV2QyxPQUFDLHNCQUFVOztlQUFVLE1BQU0sU0FBUzs7O2FBRXBDLE9BQUk7O1FBQUQ7Ozs7OztRQUVDLEtBQUMsT0FBVTtRQUNYLEtBQUMsVUFBVTs7O3FCQUVmOztRQUVJLEtBQUMsTUFBTSxHQUFHLGdCQUFnQixLQUFDO2VBQzNCLEtBQUMsU0FBUzs7O3FCQUVkOztRQUVJLEtBQUMsTUFBTSxlQUFlLGdCQUFnQixLQUFDO1FBQ3ZDLGFBQWEsS0FBQztRQUNkLEtBQUM7UUFDRCxLQUFDLE1BQU0sT0FBTyxLQUFDO2VBQ2YsS0FBSyxLQUFLOzs7cUJBRWQ7O2VBQWUsS0FBQzs7O3FCQUVoQjs7ZUFBYSxLQUFDOzs7cUJBRWQsdUJBQVUsUUFBTSxNQUFNOztRQUVsQixLQUFDO1FBQ0QsYUFBYSxLQUFDO1FBQ2QsS0FBQyxRQUFRLFdBQVcsS0FBQyxNQUFNO3VCQUMzQixLQUFDLE1BQU0sdUJBQVAsS0FBQyxNQUFNOzs7cUJBRVg7Ozs7c0JBQVksTUFBTSxlQUFJLElBQUksa0NBQWMsS0FBTyxNQUFNOzs7cUJBRXJEOzs7OzJCQUFzQixLQUFDLE1BQU0sRUFBRSwrQkFBVSxpQkFBUTs7cUJBQVcsRUFBRSxNQUFNLE9BQU0sSUFBSSxTQUFVLEVBQUUsTUFBTSxPQUFNOzs7O3FCQUV0Rzs7OztRQUVJLFVBQVUsS0FBQzthQUVKLEtBQUM7O1lBQ0osS0FBQyxNQUFNLE9BQU8sS0FBQztZQUNmLEtBQUssS0FBSzs7O1FBR2QsT0FBTyxNQUFNO1lBQ1YsTUFBTSxjQUFhOztZQUNsQixNQUFNLE1BQU07WUFDWixNQUFNLFlBQVk7O1FBRXRCLFFBQVUsTUFBTSxhQUFhLEtBQUMsTUFBTSxFQUFFLE1BQU0sTUFBTSxJQUFJLElBQUksaUJBQWdCO1FBQzFFLFVBQVUsTUFBTSxTQUFTLElBQUksTUFBTSxjQUFLOzttQkFBTSxFQUFFO2FBQVEsaUJBQVE7O29CQUFVLE1BQU0sTUFBTSxJQUFJOzt1QkFFakY7O1lBQ0wsWUFBTyxNQUFNLFFBQVE7aUJBQ2Q7O2dCQUNILEtBQUssS0FBSyxXQUFVLE1BQU07OztnQ0FFckI7OztnQkFBTDtnQkFBZSxNQUFNLE1BQU0sSUFBSSxFQUFFLElBQUksSUFBSTs7O1lBRTVDLFlBQVcsS0FBQzs7OztRQUVqQixRQUFRLE1BQU0saUJBQVE7O21CQUFNLE1BQU0sTUFBTSxJQUFJLEVBQUU7V0FBTSxjQUFLOztvQkFBTSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLElBQUksTUFBTSxFQUFFLEVBQUUsRUFBRSxNQUFNLE1BQU0sR0FBRzs7UUFFakgsS0FBQyxNQUFNLE9BQU8sS0FBQyxtQkFBbUIsT0FBTztlQUN6QyxLQUFLLEtBQUs7OztXQTdIakI7OztlQStITSJ9
