var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var kometflow

import kometcards from "./kometcards.js"

import kometiles from "./img/kometiles.js"


kometflow = (function ()
{
    function kometflow ()
    {}

    kometflow["EDGE"] = {power:'p',water:'w',crew:'h',food:'h',ore:'h',parts:'h'}
    kometflow["edge"] = function (tile, side)
    {
        return tile.edges[(side - tile.turn + 4) % 4]
    }

    kometflow["beside"] = function (tiles, tile, side)
    {
        var dx, dy

        ;[dx,dy] = kometiles.DIRS[side]
        return tiles[`${tile.x + dx} ${tile.y + dy}`]
    }

    kometflow["joined"] = function (tiles, tile, side)
    {
        var line, other

        other = this.beside(tiles,tile,side)
        if (!other)
        {
            return false
        }
        line = this.edge(tile,side)
        return line !== '-' && line === this.edge(other,(side + 2) % 4)
    }

    kometflow["links"] = function (tiles, tile)
    {
        return [0,1,2,3].map((function (i)
        {
            return this.link(tiles,tile,(i + tile.turn) % 4)
        }).bind(this)).join('')
    }

    kometflow["link"] = function (tiles, tile, side)
    {
        if (!this.beside(tiles,tile,side))
        {
            return 'o'
        }
        return (this.joined(tiles,tile,side) ? '1' : 'x')
    }

    kometflow["clashes"] = function (tiles, tile, side)
    {
        var a, b, other

        other = this.beside(tiles,tile,side)
        if (!other)
        {
            return false
        }
        a = this.edge(tile,side)
        b = this.edge(other,(side + 2) % 4)
        return a !== b && (_k_.in(a,'pw') || _k_.in(b,'pw'))
    }

    kometflow["fits"] = function (tiles, tile)
    {
        if ([0,1,2,3].some((function (side)
            {
                return this.clashes(tiles,tile,side)
            }).bind(this)))
        {
            return false
        }
        return [0,1,2,3].some((function (side)
        {
            return this.joined(tiles,tile,side)
        }).bind(this))
    }

    kometflow["needs"] = function (tile)
    {
        return (tile.kind === 'line' ? [] : kometcards.module(tile.kind).needs)
    }

    kometflow["gives"] = function (tile)
    {
        return (tile.kind === 'line' ? [] : kometcards.module(tile.kind).gives)
    }

    kometflow["missing"] = function (tile)
    {
        return this.needs(tile).filter(function (good)
        {
            return !tile.has[good]
        })
    }

    kometflow["isAwake"] = function (tile)
    {
        return _k_.empty(this.missing(tile))
    }

    kometflow["isHome"] = function (tile)
    {
        return (tile != null ? tile.kind : undefined) === 'hab' && this.isAwake(tile)
    }

    kometflow["inhabitants"] = function (tiles, tile)
    {
        if (!this.isHome(tile))
        {
            return 0
        }
        return 2 + [0,1,2,3].filter((function (side)
        {
            return this.joined(tiles,tile,side) && this.isHome(this.beside(tiles,tile,side))
        }).bind(this)).length
    }

    kometflow["population"] = function (tiles)
    {
        return Object.values(tiles).reduce(((function (sum, tile)
        {
            return sum + this.inhabitants(tiles,tile)
        }).bind(this)),0)
    }

    kometflow["lights"] = function (tile)
    {
        return ((tile.has.power ? 'p' : '')) + ((tile.has.water ? 'w' : ''))
    }

    kometflow["arriving"] = function (tiles, tile)
    {
        var dir, good, has, line, other, side

        has = {}
        var list = _k_.list(Object.keys(tile.has))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            has[good] = true
        }
        var list1 = _k_.list(kometiles.DIRS)
        for (side = 0; side < list1.length; side++)
        {
            dir = list1[side]
            if (!this.joined(tiles,tile,side))
            {
                continue
            }
            line = this.edge(tile,side)
            other = this.beside(tiles,tile,side)
            var list2 = _k_.list(Object.keys(other.has))
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                good = list2[_c_]
                if (this.EDGE[good] === line)
                {
                    has[good] = true
                }
            }
        }
        return has
    }

    kometflow["step"] = function (tiles)
    {
        var changed, i, list, next, tile

        list = Object.values(tiles)
        next = list.map((function (tile)
        {
            var good, has

            has = this.arriving(tiles,tile)
            if (this.isAwake(tile))
            {
                var list1 = _k_.list(this.gives(tile))
                for (var _a_ = 0; _a_ < list1.length; _a_++)
                {
                    good = list1[_a_]
                    has[good] = true
                }
            }
            return has
        }).bind(this))
        changed = false
        var list1 = _k_.list(list)
        for (i = 0; i < list1.length; i++)
        {
            tile = list1[i]
            if (Object.keys(next[i]).length > Object.keys(tile.has).length)
            {
                changed = true
            }
            tile.has = next[i]
        }
        return changed
    }

    return kometflow
})()

export default kometflow;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRmbG93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2tvbWV0Zmxvdy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0saUJBQUE7O09BQ00sZ0JBQU47OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksTUFBTTtJQUU1RCxXQUFDLG1CQUFNLE1BQUs7O2VBQVEsS0FBSyxPQUFPLE9BQUssS0FBSyxPQUFLLEtBQUc7OztJQUVsRCxXQUFDLHFCQUFRLE9BQU0sTUFBSzs7OztVQUVmLEdBQUcsTUFBTSxVQUFVLEtBQUs7ZUFDekIsU0FBUyxLQUFLLElBQUUsTUFBTSxLQUFLLElBQUU7OztJQUVqQyxXQUFDLHFCQUFRLE9BQU0sTUFBSzs7OztRQUVoQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7YUFDWjs7bUJBQWI7O1FBQ0YsT0FBTyxLQUFDLEtBQUssS0FBSztlQUNsQixTQUFRLE9BQVEsU0FBUSxLQUFDLEtBQUssT0FBTyxPQUFLLEtBQUc7OztJQUVqRCxXQUFDLG9CQUFPLE9BQU07O3lCQUVILGVBQUs7O21CQUFNLEtBQUMsS0FBSyxNQUFNLE1BQU0sSUFBRSxLQUFLLFFBQU07dUJBQUcsS0FBSzs7O0lBRTdELFdBQUMsbUJBQU0sT0FBTSxNQUFLOzthQUVELEtBQUMsT0FBTyxNQUFNLEtBQUs7O21CQUE5Qjs7Z0JBQ0YsS0FBQyxPQUFPLE1BQU0sS0FBSyxRQUFRLE1BQU07OztJQUVyQyxXQUFDLHNCQUFTLE9BQU0sTUFBSzs7OztRQUVqQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7YUFDWjs7bUJBQWI7O1FBQ0YsSUFBSSxLQUFDLEtBQUssS0FBSztRQUNmLElBQUksS0FBQyxLQUFLLE9BQU8sT0FBSyxLQUFHO2VBQ3pCLE1BQUssYUFBTyxFQUFLLGdCQUFRLEVBQUs7OztJQUVsQyxXQUFDLG1CQUFNLE9BQU07O3NCQUVTLGdCQUFNOzt1QkFBUyxLQUFDLFFBQVEsTUFBTSxLQUFLOzs7bUJBQW5EOzt5QkFDSyxnQkFBTTs7bUJBQVMsS0FBQyxPQUFPLE1BQU0sS0FBSzs7OztJQUU3QyxXQUFDLG9CQUFPOztnQkFBUSxLQUFLLFNBQVEsY0FBYyxXQUFXLE9BQU8sS0FBSyxNQUFNOzs7SUFDeEUsV0FBQyxvQkFBTzs7Z0JBQVEsS0FBSyxTQUFRLGNBQWMsV0FBVyxPQUFPLEtBQUssTUFBTTs7O0lBRXhFLFdBQUMsc0JBQVM7O2VBQVEsS0FBQyxNQUFNLE1BQU0saUJBQVE7O29CQUFhLEtBQUssSUFBSTs7OztJQUM3RCxXQUFDLHNCQUFTOzt5QkFBYyxLQUFDLFFBQVE7OztJQUVqQyxXQUFDLHFCQUFROztnQkFBUSxlQUFBLEtBQU0sc0JBQVEsU0FBVSxLQUFDLFFBQVE7OztJQUVsRCxXQUFDLDBCQUFhLE9BQU07O2FBRUwsS0FBQyxPQUFPOzttQkFBakI7O2VBQ0YsY0FBUyxrQkFBUTs7bUJBQVMsS0FBQyxPQUFPLE1BQU0sS0FBSyxTQUFVLEtBQUMsT0FBTyxLQUFDLE9BQU8sTUFBTSxLQUFLO3VCQUFROzs7SUFFOUYsV0FBQyx5QkFBWTs7ZUFBUyxPQUFPLE9BQU8sT0FBTyxtQkFBUyxLQUFJOzttQkFBUyxNQUFJLEtBQUMsWUFBWSxNQUFNO3VCQUFPOzs7SUFFL0YsV0FBQyxxQkFBUTs7aUJBQVMsS0FBSyxJQUFJLFFBQVEsTUFBTSxTQUFLLEtBQUssSUFBSSxRQUFRLE1BQU07OztJQUVyRSxXQUFDLHVCQUFVLE9BQU07Ozs7UUFFYjs0QkFDWSxPQUFPLEtBQUssS0FBSzs7O1lBQXpCO1lBQ0EsSUFBSSxRQUFROzs2QkFFQSxVQUFVO2FBQWxCOztZQUFKO2lCQUNnQixLQUFDLE9BQU8sTUFBTSxLQUFLOztnQkFBbkM7O1lBQ0EsT0FBUSxLQUFDLEtBQUssS0FBSztZQUNuQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7aUNBQ2YsT0FBTyxLQUFLLE1BQU07OztnQkFBMUI7b0JBQ29CLEtBQUMsS0FBSyxVQUFTOztvQkFBbkMsSUFBSSxRQUFROzs7O2VBRXBCOzs7SUFFSixXQUFDLG1CQUFNOzs7O1FBRUgsT0FBTyxPQUFPLE9BQU87UUFDckIsT0FBTyxLQUFLLGVBQUs7Ozs7WUFDYixNQUFNLEtBQUMsU0FBUyxNQUFNO2dCQUNuQixLQUFDLFFBQVE7O3FDQUNJLEtBQUMsTUFBTTs7O29CQUFmO29CQUNBLElBQUksUUFBUTs7O21CQUNwQjs7UUFFSixVQUFVOzZCQUNJO2FBQUw7O1lBQUw7Z0JBQ2tCLE9BQU8sS0FBSyxLQUFLLElBQUksU0FBUyxPQUFPLEtBQUssS0FBSyxLQUFLOztnQkFBdEUsVUFBVTs7WUFDVixLQUFLLE1BQU0sS0FBSzs7ZUFDcEI7OztXQXRGUDs7O2VBd0ZNIn0=
