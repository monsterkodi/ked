var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var kometcrowd

import kometflow from "./kometflow.js"

import kometcrew from "./img/kometcrew.js"
import sprite from "./img/sprite.js"


kometcrowd = (function ()
{
    kometcrowd["MOST"] = 8
    kometcrowd["SHARE"] = 3
    kometcrowd["SWAY"] = 0.2
    kometcrowd["SPEED"] = 0.05
    function kometcrowd (settled = false)
    {
        this.settled = settled
    
        this.floaters = []
        this.ready = 0
    }

    kometcrowd.prototype["squares"] = function (tiles, spanX, spanY)
    {
        var dx, dy, key, list, name, seen, tile, x, y

        seen = {}
        list = []
        for (key in tiles)
        {
            tile = tiles[key]
            for (dy = -1; dy <= 1; dy++)
            {
                for (dx = -1; dx <= 1; dx++)
                {
                    x = tile.x + dx
                    y = tile.y + dy
                    name = `${x} ${y}`
                    if (seen[name] || tiles[name] || Math.abs(x) > spanX || Math.abs(y) > spanY)
                    {
                        continue
                    }
                    seen[name] = true
                    list.push({name:name,x:x,y:y})
                }
            }
        }
        return list
    }

    kometcrowd.prototype["follow"] = function (tiles, spanX, spanY)
    {
        var count, door, free, homes, i, one, open, taken

        free = this.squares(tiles,spanX,spanY)
        homes = Object.values(tiles).filter(function (tile)
        {
            return kometflow.isHome(tile)
        })
        count = _k_.min(kometcrowd.MOST,free.length,Math.ceil(kometflow.population(tiles) / kometcrowd.SHARE))
        this.floaters = this.floaters.slice(0,count)
        for (i = this.floaters.length; i < count; i++)
        {
            door = homes[i % homes.length]
            this.floaters.push({id:i,age:0,x:door.x,y:door.y,home:null})
        }
        var list = _k_.list(this.floaters)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            one = list[_a_]
            if (!free.some(function (square)
                {
                    return square.name === (one.home != null ? one.home.name : undefined)
                }))
            {
                one.home = null
            }
        }
        var list1 = _k_.list(this.floaters)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            one = list1[_b_]
            if (one.home)
            {
                continue
            }
            taken = this.floaters.map(function (other)
            {
                return (other.home != null ? other.home.name : undefined)
            })
            open = free.filter(function (square)
            {
                return !(_k_.in(square.name,taken))
            })
            open = open.sort(function (a, b)
            {
                return sprite.hash(a.x + 50,a.y + 50,one.id) - sprite.hash(b.x + 50,b.y + 50,one.id)
            })
            one.home = open[0]
            if (this.settled)
            {
                ;[one.x,one.y] = [one.home.x,one.home.y]
            }
        }
        return this.settled = false
    }

    kometcrowd.prototype["step"] = function ()
    {
        var one, t

        this.ready = _k_.min(kometcrew.FRAMES - 1,this.ready + 1)
        var list = _k_.list(this.floaters)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            one = list[_a_]
            one.age += 1
            t = one.age * 0.03 + one.id * 2
            one.x += (one.home.x + kometcrowd.SWAY * Math.sin(t) - one.x) * kometcrowd.SPEED
            one.y += (one.home.y + kometcrowd.SWAY * Math.sin(t * 0.7 + one.id) - one.y) * kometcrowd.SPEED
        }
    }

    kometcrowd.prototype["frame"] = function (one)
    {
        var at, last

        last = kometcrew.FRAMES - 1
        at = (one.id * 17 + Math.floor(one.age / 2)) % (2 * last)
        return _k_.min(this.ready,((at > last ? 2 * last - at : at)))
    }

    return kometcrowd
})()

export default kometcrowd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjcm93ZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb21ldGNyb3dkLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxnQkFBQTs7T0FDTSxnQkFBTjtPQUFnQixhQUFoQjs7O0FBRUwsY0FBRDs7SUFFSSxZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJOztRQUFEOztRQUVDLEtBQUM7UUFDRCxLQUFDLFFBQVc7OzswQkFFaEIsc0JBQVMsT0FBTSxPQUFNOzs7O1FBRWpCO1FBQ0E7YUFDSSxPQUFZOztZQUFSLE9BQVE7aUJBQ1IsS0FBTSxVQUFJOztxQkFDTixLQUFNLFVBQUk7O29CQUNWLElBQU8sS0FBSyxJQUFFO29CQUNkLElBQU8sS0FBSyxJQUFFO29CQUNkLFVBQVUsS0FBSzt3QkFDSCxLQUFLLFNBQVMsTUFBTSxrQkFBYSxLQUFLLGtCQUFhLEtBQUs7O3dCQUFwRTs7b0JBQ0EsS0FBSyxRQUFRO29CQUNiLEtBQUssTUFBTSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7Ozs7ZUFDdkM7OzswQkFFSixxQkFBUSxPQUFNLE9BQU07Ozs7UUFFaEIsT0FBUSxLQUFDLFFBQVEsTUFBTSxNQUFNO1FBQzdCLFFBQVEsT0FBTyxPQUFPLE9BQU8saUJBQVE7O21CQUFTLFVBQVUsT0FBTzs7UUFDL0QsZ0JBQVksV0FBVyxLQUFLLEtBQUssT0FBTyxLQUFLLEtBQUssVUFBVSxXQUFXLFNBQU8sV0FBVztRQUV6RixLQUFDLFdBQVcsS0FBQyxTQUFTLE1BQU0sRUFBRTthQUUxQixJQUFLLEtBQUMsU0FBUyxZQUFTOztZQUN4QixPQUFPLE1BQU0sSUFBRSxNQUFNO1lBQ3JCLEtBQUMsU0FBUyxNQUFNLEdBQUcsRUFBRSxJQUFJLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsS0FBSzs7NEJBRTNDLEtBQUM7OztZQUFSO2lCQUN1QixLQUFLLGVBQU07OzJCQUFXLE9BQU8sVUFBUSxJQUFJLGVBQUosSUFBSSxLQUFNOzs7Z0JBQXRFLElBQUksT0FBTzs7OzZCQUVKLEtBQUM7OztZQUFSO2dCQUNZLElBQUk7O2dCQUFoQjs7WUFDQSxRQUFXLEtBQUMsU0FBUyxjQUFLOzt3QkFBVSxNQUFNLGVBQU4sTUFBTSxLQUFNOztZQUNoRCxPQUFXLEtBQUssaUJBQVE7O2dDQUFnQixPQUFPLEtBQVE7O1lBQ3ZELE9BQVcsS0FBSyxlQUFNLEdBQUU7O3VCQUFNLE9BQU8sS0FBSyxFQUFFLElBQUUsR0FBRyxFQUFFLElBQUUsR0FBRyxJQUFJLE1BQUksT0FBTyxLQUFLLEVBQUUsSUFBRSxHQUFHLEVBQUUsSUFBRSxHQUFHLElBQUk7O1lBQzlGLElBQUksT0FBTyxLQUFLO2dCQUMyQixLQUFDOztrQkFBM0MsSUFBSSxFQUFFLElBQUksTUFBTSxJQUFJLEtBQUssRUFBRSxJQUFJLEtBQUs7OztlQUV6QyxLQUFDLFVBQVU7OzswQkFFZjs7OztRQUVJLEtBQUMsZ0JBQVksVUFBVSxTQUFPLEVBQUUsS0FBQyxRQUFNOzRCQUU1QixLQUFDOzs7WUFBUjtZQUNBLElBQUksT0FBTztZQUNYLElBQUksSUFBSSxNQUFJLE9BQUssSUFBSSxLQUFHO1lBQ3hCLElBQUksTUFBTSxJQUFJLEtBQUssSUFBRSxXQUFXLE9BQUssS0FBSyxJQUFJLEtBQUcsSUFBSSxLQUFHLFdBQVc7WUFDbkUsSUFBSSxNQUFNLElBQUksS0FBSyxJQUFFLFdBQVcsT0FBSyxLQUFLLElBQUksSUFBRSxNQUFJLElBQUksTUFBSSxJQUFJLEtBQUcsV0FBVzs7OzswQkFFdEYsb0JBQU87Ozs7UUFFSCxPQUFPLFVBQVUsU0FBTztRQUN4QixNQUFRLElBQUksS0FBRyxLQUFHLEtBQUssTUFBTSxJQUFJLE1BQUksT0FBTyxJQUFFO3VCQUMxQyxLQUFDLFFBQU8sS0FBSyxPQUFPLElBQUUsT0FBSyxLQUFLOzs7V0FsRTNDOzs7ZUFvRU0ifQ==
