var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var kometmap


kometmap = (function ()
{
    function kometmap ()
    {}

    kometmap["SHAPES"] = [[[2,1],[1,2]],[[1,1],[2,0]],[[1,2],[2,0]],[[2,1],[0,2]],[[1,1],[0,2]]]
    kometmap["AWAY"] = 6
    kometmap["SPEED"] = 0.965
    kometmap["first"] = function (seed)
    {
        return {x:0,y:0,shape:0,seed:seed,off:0}
    }

    kometmap["goal"] = function (count)
    {
        return 4 * count * (count + 1)
    }

    kometmap["covers"] = function (rock, x, y)
    {
        var dx, dy

        dx = Math.abs(x - rock.x)
        dy = Math.abs(y - rock.y)
        return this.SHAPES[rock.shape].some(function (box)
        {
            return dx <= box[0] && dy <= box[1]
        })
    }

    kometmap["isRock"] = function (rocks, x, y)
    {
        return rocks.some((function (rock)
        {
            return rock.off === 0 && this.covers(rock,x,y)
        }).bind(this))
    }

    kometmap["squares"] = function (rock)
    {
        var dx, dy, list, x, y

        list = []
        for (dy = -2; dy <= 2; dy++)
        {
            for (dx = -2; dx <= 2; dx++)
            {
                x = rock.x + dx
                y = rock.y + dy
                if (this.covers(rock,x,y))
                {
                    list.push([x,y])
                }
            }
        }
        return list
    }

    kometmap["gap"] = function (rock, tiles)
    {
        var far, tile, x, y

        far = 99
        var list = _k_.list(this.squares(rock))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            x = list[_a_][0]
            y = list[_a_][1]
            var list1 = _k_.list(tiles)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                tile = list1[_b_]
                far = _k_.min(far,_k_.max(Math.abs(tile.x - x),Math.abs(tile.y - y)))
            }
        }
        return far
    }

    kometmap["bounds"] = function (rocks, station)
    {
        var spots, xs, ys

        spots = Object.values(station).concat(rocks)
        xs = spots.map(function (spot)
        {
            return spot.x
        })
        ys = spots.map(function (spot)
        {
            return spot.y
        })
        return [Math.min.apply(null,xs),Math.min.apply(null,ys),Math.max.apply(null,xs),Math.max.apply(null,ys)]
    }

    kometmap["next"] = function (rocks, station)
    {
        var best, cost, gap, maxX, maxY, minX, minY, rock, shape, tiles, x, y

        tiles = Object.values(station)
        shape = Math.floor(Math.random() * this.SHAPES.length)
        best = null
        ;[minX,minY,maxX,maxY] = this.bounds([],station)
        for (y = minY - this.AWAY; y <= maxY + this.AWAY; y++)
        {
            for (x = minX - this.AWAY; x <= maxX + this.AWAY; x++)
            {
                if (rocks.some(function (rock)
                    {
                        return _k_.max(Math.abs(rock.x - x),Math.abs(rock.y - y)) < 6
                    }))
                {
                    continue
                }
                rock = {x:x,y:y,shape:shape,seed:0,off:1}
                gap = this.gap(rock,tiles)
                if (gap < 2)
                {
                    continue
                }
                cost = 2 * gap + 0.4 * Math.hypot(x,y * 1.6) + 2 * Math.random()
                if (!best || cost < best.cost)
                {
                    best = {rock:rock,cost:cost}
                }
            }
        }
        best.rock.seed = Math.floor(Math.random() * 1000)
        return best.rock
    }

    kometmap["drift"] = function (rock)
    {
        return rock.off = (rock.off < 0.004 ? 0 : rock.off * this.SPEED)
    }

    kometmap["place"] = function (rock)
    {
        var far

        far = Math.max(1,Math.hypot(rock.x,rock.y))
        return [rock.x + rock.x / far * rock.off * 9,rock.y + rock.y / far * rock.off * 9]
    }

    kometmap["side"] = function (rock)
    {
        if (Math.abs(rock.x) >= Math.abs(rock.y))
        {
            return (rock.x > 0 ? 'right' : 'left')
        }
        return (rock.y > 0 ? 'bottom' : 'top')
    }

    kometmap["encode"] = function (rock)
    {
        return `${rock.x} ${rock.y} ${rock.shape} ${rock.seed}`
    }

    kometmap["decode"] = function (code)
    {
        var seed, shape, x, y

        ;[x,y,shape,seed] = code.split(' ').map(function (n)
        {
            return parseInt(n)
        })
        return {x:x,y:y,shape:shape,seed:seed,off:0}
    }

    return kometmap
})()

export default kometmap;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRtYXAuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwva29tZXRtYXAua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxZQUFEOzs7OztJQUVJLFVBQUMsY0FDSyxFQUFFLElBQUksRUFBRSxNQUNSLEVBQUUsSUFBSSxFQUFFLE1BQ1IsRUFBRSxJQUFJLEVBQUUsTUFDUixFQUFFLElBQUksRUFBRSxNQUNSLEVBQUUsSUFBSSxFQUFFO0lBR2QsVUFBQyxTQUFPO0lBQ1IsVUFBQyxVQUFPO0lBRVIsVUFBQyxvQkFBTzs7Z0JBQVMsRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsS0FBSyxLQUFLLElBQUk7OztJQUUvQyxVQUFDLG1CQUFNOztlQUFTLElBQUUsU0FBTyxRQUFNOzs7SUFFL0IsVUFBQyxxQkFBUSxNQUFLLEdBQUU7Ozs7UUFFWixjQUFTLElBQUUsS0FBSztRQUNoQixjQUFTLElBQUUsS0FBSztlQUNoQixLQUFDLE9BQU8sS0FBSyxPQUFPLGVBQU07O21CQUFRLE1BQU0sSUFBSSxNQUFPLE1BQU0sSUFBSTs7OztJQUVqRSxVQUFDLHFCQUFRLE9BQU0sR0FBRTs7ZUFBSyxNQUFNLGdCQUFNOzttQkFBUyxLQUFLLFFBQU8sS0FBTSxLQUFDLE9BQU8sS0FBSyxFQUFFOzs7O0lBRTVFLFVBQUMsc0JBQVM7Ozs7UUFFTjthQUNJLEtBQU0sVUFBSTs7aUJBQ04sS0FBTSxVQUFJOztnQkFDVixJQUFJLEtBQUssSUFBRTtnQkFDWCxJQUFJLEtBQUssSUFBRTtvQkFDUSxLQUFDLE9BQU8sS0FBSyxFQUFFOztvQkFBbEMsS0FBSyxNQUFNLEVBQUU7Ozs7ZUFDckI7OztJQUVKLFVBQUMsa0JBQUssTUFBSzs7OztRQUVQLE1BQU07NEJBQ08sS0FBQyxRQUFROzs7WUFBakI7WUFBRTtpQ0FDUzs7O2dCQUFSO2dCQUNBLGNBQVUscUJBQVksS0FBSyxJQUFFLFlBQU8sS0FBSyxJQUFFOzs7ZUFDbkQ7OztJQUVKLFVBQUMscUJBQVEsT0FBTTs7OztRQUVYLFFBQVEsT0FBTyxPQUFPLFNBQVMsT0FBTztRQUN0QyxLQUFRLE1BQU0sY0FBSzs7bUJBQVMsS0FBSzs7UUFDakMsS0FBUSxNQUFNLGNBQUs7O21CQUFTLEtBQUs7O2dCQUNoQyxLQUFLLElBQUksTUFBTSxLQUFLLElBQUksS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxLQUFLLElBQUksTUFBTSxLQUFLOzs7SUFFakcsVUFBQyxtQkFBTSxPQUFNOzs7O1FBRVQsUUFBUSxPQUFPLE9BQU87UUFDdEIsUUFBUSxLQUFLLE1BQU0sS0FBSyxXQUFTLEtBQUMsT0FBTztRQUN6QyxPQUFRO1VBRVAsS0FBSyxLQUFLLEtBQUssUUFBUSxLQUFDLFVBQVU7YUFFL0IsSUFBSyxPQUFLLEtBQUMsV0FBTSxPQUFLLEtBQUM7O2lCQUNuQixJQUFLLE9BQUssS0FBQyxXQUFNLE9BQUssS0FBQzs7b0JBQ1gsTUFBTSxlQUFNOztnREFBaUIsS0FBSyxJQUFFLFlBQU8sS0FBSyxJQUFFLE1BQU07OztvQkFBcEU7O2dCQUNBLFFBQVEsRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNLE1BQU0sS0FBSyxFQUFFLElBQUk7Z0JBQ3ZDLE1BQU8sS0FBQyxJQUFJLEtBQUs7b0JBQ0wsTUFBTTs7b0JBQWxCOztnQkFDQSxPQUFPLElBQUUsTUFBSSxNQUFJLEtBQUssTUFBTSxFQUFFLElBQUUsT0FBSyxJQUFFLEtBQUs7cUJBQ1IsUUFBUSxPQUFPLEtBQUs7O29CQUF4RCxRQUFRLEtBQUssS0FBSyxLQUFLOzs7O1FBRS9CLEtBQUssS0FBSyxPQUFPLEtBQUssTUFBTSxLQUFLLFdBQVM7ZUFDMUMsS0FBSzs7O0lBRVQsVUFBQyxvQkFBTzs7ZUFFSixLQUFLLE9BQU0sS0FBSyxNQUFNLFFBQVEsSUFBSSxLQUFLLE1BQUksS0FBQzs7O0lBRWhELFVBQUMsb0JBQU87Ozs7UUFFSixNQUFNLEtBQUssSUFBSSxFQUFFLEtBQUssTUFBTSxLQUFLLEVBQUUsS0FBSztnQkFDdkMsS0FBSyxJQUFFLEtBQUssSUFBRSxNQUFJLEtBQUssTUFBSSxFQUFFLEtBQUssSUFBRSxLQUFLLElBQUUsTUFBSSxLQUFLLE1BQUk7OztJQUU3RCxVQUFDLG1CQUFNOztxQkFFSSxLQUFLLGVBQVUsS0FBSzs7b0JBQU8sS0FBSyxJQUFJLElBQUksVUFBVTs7Z0JBQ3pELEtBQUssSUFBSSxJQUFJLFdBQVc7OztJQUU1QixVQUFDLHFCQUFROztrQkFBVyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssU0FBUyxLQUFLOzs7SUFFM0QsVUFBQyxxQkFBUTs7OztVQUVKLEVBQUUsRUFBRSxNQUFNLFFBQVEsS0FBSyxNQUFNLEtBQUssY0FBSzs7NEJBQVU7O2dCQUNqRCxFQUFFLEVBQUUsRUFBRSxFQUFFLE1BQU0sTUFBTSxLQUFLLEtBQUssSUFBSTs7O1dBekYxQzs7O2VBMkZNIn0=
