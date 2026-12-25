var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var kometflow

import kometcards from "./kometcards.js"

import kometiles from "./img/kometiles.js"


kometflow = (function ()
{
    function kometflow ()
    {}

    kometflow["EDGE"] = {power:'p',water:'w',crew:'h',food:'h',ore:'h',parts:'h'}
    kometflow["RATIONED"] = ['water','power','food','ore','parts']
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

    kometflow["receives"] = function (tile, good)
    {
        if (!tile.has[good])
        {
            return false
        }
        return tile.fed[good] || !(_k_.in(good,this.RATIONED)) || !(_k_.in(good,this.needs(tile)))
    }

    kometflow["missing"] = function (tile)
    {
        return this.needs(tile).filter((function (good)
        {
            return !this.receives(tile,good)
        }).bind(this))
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
        return ((this.receives(tile,'power') ? 'p' : '')) + ((this.receives(tile,'water') ? 'w' : ''))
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
        var fed, given, good, key, loads, makers, manned, most, net, past, share, shares, supply, tile, twins, used, users

        fed = {}
        shares = {}
        loads = []
        for (key in tiles)
        {
            fed[key] = {}
        }
        var list = _k_.list(this.RATIONED)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            var list1 = _k_.list(this.nets(tiles,this.EDGE[good]))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                net = list1[_b_]
                manned = net.some(function (tile)
                {
                    return tile.kind === 'hub'
                })
                supply = 0
                makers = net.filter((function (tile)
                {
                    var got

                    if (!(_k_.in(good,this.gives(tile))))
                    {
                        return false
                    }
                    got = fed[this.key(tile)]
                    return this.needs(tile).every((function (need)
                    {
                        return ((_k_.in(need,this.RATIONED)) ? got[need] : manned)
                    }).bind(this))
                }).bind(this))
                var list2 = _k_.list(makers)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    tile = list2[_c_]
                    twins = this.twins(tiles,tile).filter(function (twin)
                    {
                        return _k_.in(twin,makers)
                    })
                    most = kometcards.feeds(tile) + twins.length * kometcards.bonus(tile)
                    shares[this.key(tile)] = {used:0,most:most}
                    supply += most
                }
                users = net.filter((function (tile)
                {
                    return _k_.in(good,this.needs(tile))
                }).bind(this))
                users = users.filter(function (tile)
                {
                    return tile.fed[good]
                }).concat(users.filter(function (tile)
                {
                    return !tile.fed[good]
                }))
                var list3 = _k_.list(users.slice(0,supply))
                for (var _d_ = 0; _d_ < list3.length; _d_++)
                {
                    tile = list3[_d_]
                    fed[this.key(tile)][good] = true
                }
                used = _k_.min(supply,users.length)
                past = 0
                given = 0
                var list4 = _k_.list(makers)
                for (var _e_ = 0; _e_ < list4.length; _e_++)
                {
                    tile = list4[_e_]
                    share = shares[this.key(tile)]
                    past += share.most
                    share.used = Math.round(used * past / supply) - given
                    given += share.used
                }
                loads.push({good:good,tiles:net,supply:supply,users:users.length})
            }
        }
        return {fed:fed,loads:loads,shares:shares}
    }

    kometflow["twins"] = function (tiles, tile)
    {
        var sides

        sides = [0,1,2,3].filter((function (side)
        {
            return this.joined(tiles,tile,side)
        }).bind(this))
        return sides.map((function (side)
        {
            return this.beside(tiles,tile,side)
        }).bind(this)).filter(function (other)
        {
            return other.kind === tile.kind
        })
    }

    kometflow["total"] = function (tiles, good)
    {
        var loads

        loads = this.ration(tiles).loads.filter(function (load)
        {
            return load.good === good
        })
        return loads.reduce((function (sum, load)
        {
            return sum + load.supply
        }),0)
    }

    kometflow["gain"] = function (tiles, tile)
    {
        var gains, good, next

        good = this.gives(tile)[0]
        next = Object.assign({},tiles)
        next[this.key(tile)] = tile
        gains = [{good:'crew',count:this.population(this.settled(next)) - this.population(tiles)}]
        if (_k_.in(good,this.RATIONED))
        {
            gains.unshift({good:good,count:this.total(next,good) - this.total(tiles,good)})
        }
        return gains.filter(function (gain)
        {
            return gain.count > 0
        })
    }

    kometflow["preview"] = function (tiles, tile)
    {
        var next

        next = Object.assign({},tiles)
        next[this.key(tile)] = tile
        tile.has = this.arriving(next,tile)
        return tile.fed = this.ration(next).fed[this.key(tile)]
    }

    kometflow["settled"] = function (tiles)
    {
        var bare, key, tile

        bare = {}
        for (key in tiles)
        {
            tile = tiles[key]
            bare[key] = Object.assign({},tile,{has:{}})
        }
        while (this.step(bare))
        {
            continue
        }
        return bare
    }

    kometflow["drain"] = function (tiles)
    {
        var bare, key, tile

        bare = this.settled(tiles)
        for (key in tiles)
        {
            tile = tiles[key]
            tile.has = bare[key].has
            tile.fed = bare[key].fed
        }
    }

    kometflow["load"] = function (ration, tile, good)
    {
        return ration.loads.find(function (load)
        {
            return load.good === good && _k_.in(tile,load.tiles)
        })
    }

    kometflow["overload"] = function (ration, tile)
    {
        return this.missing(tile).find((function (good)
        {
            var load

            load = this.load(ration,tile,good)
            return (load != null ? load.supply : undefined) && load.users > load.supply
        }).bind(this))
    }

    kometflow["encodeFed"] = function (tile)
    {
        var goods

        goods = Object.keys(tile.fed).filter(function (good)
        {
            return tile.fed[good]
        })
        return (!_k_.empty((goods)) ? goods.join(',') : '-')
    }

    kometflow["decodeFed"] = function (tile, code)
    {
        var fed, good, goods

        goods = (code === '1' ? this.needs(tile) : ((code != null ? code : '-')).split(','))
        fed = {}
        var list = _k_.list(goods)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            good = list[_a_]
            if (_k_.in(good,this.RATIONED))
            {
                fed[good] = true
            }
        }
        return fed
    }

    kometflow["step"] = function (tiles)
    {
        var changed, fed, i, list, next, now, tile

        fed = this.ration(tiles).fed
        list = Object.values(tiles)
        changed = false
        var list1 = _k_.list(list)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            tile = list1[_a_]
            now = fed[this.key(tile)]
            if (this.RATIONED.some(function (good)
                {
                    return now[good] !== tile.fed[good]
                }))
            {
                changed = true
            }
            tile.fed = now
        }
        next = list.map((function (tile)
        {
            var good, has

            has = this.arriving(tiles,tile)
            if (this.isAwake(tile))
            {
                var list2 = _k_.list(this.gives(tile))
                for (var _b_ = 0; _b_ < list2.length; _b_++)
                {
                    good = list2[_b_]
                    has[good] = true
                }
            }
            return has
        }).bind(this))
        var list2 = _k_.list(list)
        for (i = 0; i < list2.length; i++)
        {
            tile = list2[i]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRmbG93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2tvbWV0Zmxvdy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0saUJBQUE7O09BQ00sZ0JBQU47OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxVQUFPLE1BQU0sSUFBSSxNQUFNLElBQUksS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksTUFBTTtJQUU1RCxXQUFDLGNBQVcsUUFBUSxRQUFRLE9BQU8sTUFBTTtJQUV6QyxXQUFDLG1CQUFNLE1BQUs7O2VBQVEsS0FBSyxPQUFPLE9BQUssS0FBSyxPQUFLLEtBQUc7OztJQUVsRCxXQUFDLHFCQUFRLE9BQU0sTUFBSzs7OztVQUVmLEdBQUcsTUFBTSxVQUFVLEtBQUs7ZUFDekIsU0FBUyxLQUFLLElBQUUsTUFBTSxLQUFLLElBQUU7OztJQUVqQyxXQUFDLHFCQUFRLE9BQU0sTUFBSzs7OztRQUVoQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7YUFDWjs7bUJBQWI7O1FBQ0YsT0FBTyxLQUFDLEtBQUssS0FBSztlQUNsQixTQUFRLE9BQVEsU0FBUSxLQUFDLEtBQUssT0FBTyxPQUFLLEtBQUc7OztJQUVqRCxXQUFDLG9CQUFPLE9BQU07O3lCQUVILGVBQUs7O21CQUFNLEtBQUMsS0FBSyxNQUFNLE1BQU0sSUFBRSxLQUFLLFFBQU07dUJBQUcsS0FBSzs7O0lBRTdELFdBQUMsbUJBQU0sT0FBTSxNQUFLOzthQUVELEtBQUMsT0FBTyxNQUFNLEtBQUs7O21CQUE5Qjs7Z0JBQ0YsS0FBQyxPQUFPLE1BQU0sS0FBSyxRQUFRLE1BQU07OztJQUVyQyxXQUFDLHNCQUFTLE9BQU0sTUFBSzs7OztRQUVqQixRQUFRLEtBQUMsT0FBTyxNQUFNLEtBQUs7YUFDWixTQUFTLEtBQUssU0FBUSxXQUFXLE1BQU0sU0FBUTs7bUJBQTVEOztRQUNGLElBQUksS0FBQyxLQUFLLEtBQUs7UUFDZixJQUFJLEtBQUMsS0FBSyxPQUFPLE9BQUssS0FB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
