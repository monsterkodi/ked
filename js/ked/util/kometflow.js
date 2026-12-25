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
        if (!other || tile.kind === 'solar' || other.kind === 'solar')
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

    kometflow["key"] = function (tile)
    {
        return `${tile.x} ${tile.y}`
    }

    kometflow["nets"] = function (tiles, line)
    {
        var home, list, net, nets, next, open, other, side, tile

        list = Object.values(tiles).filter(function (tile)
        {
            return _k_.in(line,tile.edges)
        })
        home = {}
        nets = []
        var list1 = _k_.list(list)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            tile = list1[_a_]
            if (home[this.key(tile)])
            {
                continue
            }
            net = []
            open = [tile]
            home[this.key(tile)] = net
            nets.push(net)
            while (!_k_.empty(open))
            {
                next = open.pop()
                for (side = 0; side <= 3; side++)
                {
                    if (this.edge(next,side) !== line || !this.joined(tiles,next,side))
                    {
                        continue
                    }
                    other = this.beside(tiles,next,side)
                    if (home[this.key(other)])
                    {
                        continue
                    }
                    home[this.key(other)] = net
                    open.push(other)
                }
            }
        }
        var list2 = _k_.list(list)
        for (var _b_ = 0; _b_ < list2.length; _b_++)
        {
            tile = list2[_b_]
            home[this.key(tile)].push(tile)
        }
        return nets
    }

    kometflow["ration"] = function (tiles)
    {
        var fed, good, loads, net, supply, tile, users

        fed = {}
        loads = []
        var list = ['water','power']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            var list1 = _k_.list(this.nets(tiles,this.EDGE[good]))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                net = list1[_b_]
                supply = 0
                var list2 = _k_.list(net)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    tile = list2[_c_]
                    if (!(_k_.in(good,this.gives(tile))))
                    {
                        continue
                    }
                    if (!_k_.empty((this.needs(tile))) && !fed[this.key(tile)])
                    {
                        continue
                    }
                    supply += kometcards.feeds(tile)
                }
                users = net.filter((function (tile)
                {
                    return _k_.in(good,this.needs(tile))
                }).bind(this))
                users = users.filter(function (tile)
                {
                    return tile.fed
                }).concat(users.filter(function (tile)
                {
                    return !tile.fed
                }))
                var list3 = _k_.list(users.slice(0,supply))
                for (var _d_ = 0; _d_ < list3.length; _d_++)
                {
                    tile = list3[_d_]
                    fed[this.key(tile)] = true
                }
                loads.push({good:good,tiles:net,supply:supply,users:users.length})
            }
        }
        return {fed:fed,loads:loads}
    }

    kometflow["deny"] = function (tile, has, fed)
    {
        var good

        if (fed[this.key(tile)])
        {
            return has
        }
        var list = _k_.list(this.needs(tile))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            if (_k_.in(good,['water','power']))
            {
                delete has[good]
            }
        }
        return has
    }

    kometflow["preview"] = function (tiles, tile)
    {
        var next

        next = Object.assign({},tiles)
        next[this.key(tile)] = tile
        return this.deny(tile,this.arriving(next,tile),this.ration(next).fed)
    }

    kometflow["load"] = function (tiles, tile)
    {
        var good

        good = this.missing(tile).concat(this.gives(tile))[0]
        if (tile.kind === 'line')
        {
            good = (((_k_.in('w',tile.edges)) ? 'water' : 'power'))
        }
        return this.ration(tiles).loads.find(function (load)
        {
            return load.good === good && _k_.in(tile,load.tiles)
        })
    }

    kometflow["step"] = function (tiles)
    {
        var changed, fed, i, list, next, tile

        fed = this.ration(tiles).fed
        list = Object.values(tiles)
        next = list.map((function (tile)
        {
            var good, has, _149_39_

            tile.fed = ((_149_39_=fed[this.key(tile)]) != null ? _149_39_ : false)
            has = this.deny(tile,this.arriving(tiles,tile),fed)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRmbG93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2tvbWV0Zmxvdy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0saUJBQUE7O09BQ00sZ0JBQU47OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksTUFBTTtJQUU1RCxXQUFDLG1CQUFNLE1BQUs7O2VBQVEsS0FBSyxPQUFPLE9BQUssS0FBSyxPQUFLLEtBQUc7OztJQUVsRCxXQUFDLHFCQUFRLE9BQU0sTUFBSzs7OztVQUVmLEdBQUcsTUFBTSxVQUFVLEtBQUs7ZUFDekIsU0FBUyxLQUFLLElBQUUsTUFBTSxLQUFLLElBQUU7OztJQUVqQyxXQUFDLHFCQUFRLE9BQU0sTUFBSzs7OztRQUVoQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7YUFDWjs7bUJBQWI7O1FBQ0YsT0FBTyxLQUFDLEtBQUssS0FBSztlQUNsQixTQUFRLE9BQVEsU0FBUSxLQUFDLEtBQUssT0FBTyxPQUFLLEtBQUc7OztJQUVqRCxXQUFDLG9CQUFPLE9BQU07O3lCQUVILGVBQUs7O21CQUFNLEtBQUMsS0FBSyxNQUFNLE1BQU0sSUFBRSxLQUFLLFFBQU07dUJBQUcsS0FBSzs7O0lBRTdELFdBQUMsbUJBQU0sT0FBTSxNQUFLOzthQUVELEtBQUMsT0FBTyxNQUFNLEtBQUs7O21CQUE5Qjs7Z0JBQ0YsS0FBQyxPQUFPLE1BQU0sS0FBSyxRQUFRLE1BQU07OztJQUVyQyxXQUFDLHNCQUFTLE9BQU0sTUFBSzs7OztRQUVqQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7YUFDWixTQUFTLEtBQUssU0FBUSxXQUFXLE1BQU0sU0FBUTs7bUJBQTVEOztRQUNGLElBQUksS0FBQyxLQUFLLEtBQUs7UUFDZixJQUFJLEtBQUMsS0FBSyxPQUFPLE9BQUssS0FBRztlQUN6QixNQUFLLGFBQU8sRUFBSyxnQkFBUSxFQUFLOzs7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
