var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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

    kometflow["lights"] = function (tile)
    {
        return ((tile.has.power ? 'p' : '')) + ((tile.has.water ? 'w' : ''))
    }

    kometflow["arriving"] = function (tiles, tile)
    {
        var dir, dx, dy, good, has, line, other, side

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
            ;[dx,dy] = dir
            other = tiles[`${tile.x + dx} ${tile.y + dy}`]
            if (!other)
            {
                continue
            }
            line = this.edge(tile,side)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRmbG93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2tvbWV0Zmxvdy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0saUJBQUE7O09BQ00sZ0JBQU47OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksTUFBTTtJQUU1RCxXQUFDLG1CQUFNLE1BQUs7O2VBQVEsS0FBSyxPQUFPLE9BQUssS0FBSyxPQUFLLEtBQUc7OztJQUVsRCxXQUFDLG9CQUFPOztnQkFBUSxLQUFLLFNBQVEsY0FBYyxXQUFXLE9BQU8sS0FBSyxNQUFNOzs7SUFDeEUsV0FBQyxvQkFBTzs7Z0JBQVEsS0FBSyxTQUFRLGNBQWMsV0FBVyxPQUFPLEtBQUssTUFBTTs7O0lBRXhFLFdBQUMsc0JBQVM7O2VBQVEsS0FBQyxNQUFNLE1BQU0saUJBQVE7O29CQUFhLEtBQUssSUFBSTs7OztJQUM3RCxXQUFDLHNCQUFTOzt5QkFBYyxLQUFDLFFBQVE7OztJQUVqQyxXQUFDLHFCQUFROztpQkFBUyxLQUFLLElBQUksUUFBUSxNQUFNLFNBQUssS0FBSyxJQUFJLFFBQVEsTUFBTTs7O0lBRXJFLFdBQUMsdUJBQVUsT0FBTTs7OztRQUViOzRCQUNZLE9BQU8sS0FBSyxLQUFLOzs7WUFBekI7WUFDQSxJQUFJLFFBQVE7OzZCQUVBLFVBQVU7YUFBbEI7O1lBQUo7Y0FDQyxHQUFHLE1BQU07WUFDVixRQUFRLFNBQVMsS0FBSyxJQUFFLE1BQU0sS0FBSyxJQUFFO2lCQUNyQjs7Z0JBQWhCOztZQUNBLE9BQU8sS0FBQyxLQUFLLEtBQUs7aUNBQ04sT0FBTyxLQUFLLE1BQU07OztnQkFBMUI7b0JBQ29CLEtBQUMsS0FBSyxVQUFTOztvQkFBbkMsSUFBSSxRQUFROzs7O2VBRXBCOzs7SUFFSixXQUFDLG1CQUFNOzs7O1FBRUgsT0FBTyxPQUFPLE9BQU87UUFDckIsT0FBTyxLQUFLLGVBQUs7Ozs7WUFDYixNQUFNLEtBQUMsU0FBUyxNQUFNO2dCQUNuQixLQUFDLFFBQVE7O3FDQUNJLEtBQUMsTUFBTTs7O29CQUFmO29CQUNBLElBQUksUUFBUTs7O21CQUNwQjs7UUFFSixVQUFVOzZCQUNJO2FBQUw7O1lBQUw7Z0JBQ2tCLE9BQU8sS0FBSyxLQUFLLElBQUksU0FBUyxPQUFPLEtBQUssS0FBSyxLQUFLOztnQkFBdEUsVUFBVTs7WUFDVixLQUFLLE1BQU0sS0FBSzs7ZUFDcEI7OztXQTVDUDs7O2VBOENNIn0=
