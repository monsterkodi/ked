var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var kometcards


kometcards = (function ()
{
    function kometcards ()
    {}

    kometcards["GOODS"] = {power:[255,84,68],water:[90,165,250],crew:[240,215,175],food:[130,215,95],ore:[240,140,70],parts:[200,170,230]}
    kometcards["LINES"] = [['power line','power'],['water pipe','water'],['tube','crew']]
    kometcards["MODULES"] = [{kind:'hub',name:'landing hub',text:'every station starts here',needs:[],gives:['crew'],where:'rock',color:[226,178,86],cards:['hhhh']},{kind:'hab',name:'habitat',text:'crew quarters, best in groups',needs:['food'],gives:['crew'],where:'any',color:[235,215,180],cards:['hhhh']},{kind:'farm',name:'greenhouse',text:'grows food, best in groups',needs:['water','crew'],gives:['food'],where:'any',color:[120,200,90],cards:['hhhw'],feeds:[4],bonus:1},{kind:'reactor',name:'reactor',text:'lots of power, needs cooling',needs:['water'],gives:['power'],where:'any',color:[255,170,40],cards:['hwhp'],feeds:[2,3,4]},{kind:'solar',name:'solar array',text:'free power, best in groups',needs:[],gives:['power'],where:'any',color:[90,130,240],cards:['pppp'],feeds:[1],bonus:1},{kind:'mine',name:'mine',text:'digs ore out of the asteroid',needs:['power','crew'],gives:['ore'],where:'rock',color:[240,180,60],cards:['hhhp'],feeds:[1]},{kind:'factory',name:'factory',text:'turns ore into parts',needs:['power','crew','ore'],gives:['parts'],where:'any',color:[225,130,80],cards:['hhhp'],feeds:[2]},{kind:'tank',name:'water tank',text:'stores water and hands it out',needs:[],gives:['water'],where:'any',color:[120,185,240],cards:['hwhw'],feeds:[2]},{kind:'dock',name:'space dock',text:'ships bring crew, take parts',needs:['power','parts'],gives:['crew'],where:'space',color:[220,110,130],cards:['hhhp']},{kind:'dozer',name:'bulldozer',text:'puts a module or line back in hand',needs:[],gives:[],where:'built',color:[255,170,40],cards:['----']},{kind:'line',name:'power line',text:'carries power',needs:[],gives:[],where:'any',color:[255,84,68],cards:['p-p-','pp--','ppp-']},{kind:'line',name:'water pipe',text:'carries water',needs:[],gives:[],where:'any',color:[90,165,250],cards:['w-w-','ww--','www-']},{kind:'line',name:'tube',text:'carries crew, food, ore and parts',needs:[],gives:[],where:'any',color:[240,215,175],cards:['h-h-','hh--','hhh-']},{kind:'line',name:'crossing',text:'power or water over a tube',needs:[],gives:[],where:'any',color:[150,157,172],cards:['hphp','hwhw']}]
    kometcards["START"] = ['tank hwhw 1','farm hhhw 1','hab hhhh 1']
    kometcards["EARNS"] = {tank:['farm','reactor','factory'],solar:['mine','factory','dock'],farm:['hab','tank','solar'],mine:['hab','factory','tank'],factory:['dock','reactor','solar'],reactor:['mine','solar','tank'],hab:['mine','farm','solar','tank','dock'],dock:['hab','farm','reactor','solar','mine','factory','tank','dock','dozer']}
    kometcards["EXTRA"] = 1
    kometcards["SUITED"] = {p:['p-p-','pp--','ppp-','hphp'],w:['w-w-','ww--','www-','hwhw'],h:['h-h-','hh--','hhh-']}
    kometcards["card"] = function (module, edges)
    {
        return {kind:module.kind,name:module.name,color:module.color,where:module.where,edges:edges}
    }

    kometcards["rank"] = function (card)
    {
        return (card.kind === 'line' ? 1 + this.MODULES.findIndex(function (module)
        {
            return module.name === card.name
        }) : 0)
    }

    kometcards["any"] = function (list)
    {
        return list[Math.floor(Math.random() * list.length)]
    }

    kometcards["earns"] = function (kind)
    {
        var _197_33_

        return ((_197_33_=this.EARNS[kind]) != null ? _197_33_ : [])
    }

    kometcards["offer"] = function (kind)
    {
        var first, list, second

        list = this.earns(kind)
        if (_k_.empty(list))
        {
            return null
        }
        first = (list.length > 2 ? this.any(list) : list[0])
        second = this.any(list.filter(function (other)
        {
            return other !== first
        }))
        return {from:kind,cards:[this.fresh(first),this.fresh(second)]}
    }

    kometcards["fresh"] = function (kind)
    {
        var card, module, _212_70_

        module = this.module(kind)
        card = this.card(module,this.any(module.cards))
        card.level = 1 + Math.floor(Math.random() * (((_212_70_=(module.feeds != null ? module.feeds.length : undefined)) != null ? _212_70_ : 1)))
        return card
    }

    kometcards["feeds"] = function (card)
    {
        var _215_44_, _215_60_

        return ((_215_60_=((_215_44_=this.module(card.kind).feeds) != null ? _215_44_[card.level - 1] : undefined)) != null ? _215_60_ : 0)
    }

    kometcards["bonus"] = function (card)
    {
        var _217_45_

        return ((_217_45_=this.module(card.kind).bonus) != null ? _217_45_ : 0)
    }

    kometcards["label"] = function (card)
    {
        var _219_44_

        return (((_219_44_=this.module(card.kind).feeds) != null ? _219_44_.length : undefined) > 1 ? `${card.name} for ${this.feeds(card)}` : card.name)
    }

    kometcards["extras"] = function (card)
    {
        var first, types

        types = ['p','w','h'].filter(function (type)
        {
            return _k_.in(type,card.edges)
        })
        if (_k_.empty(types))
        {
            return []
        }
        first = Math.floor(Math.random() * types.length)
        return (function() { var r = []; for (var i = 0; i < this.EXTRA; i++){ r.push(i); } return r; }).apply(this).map((function (i)
        {
            var type

            type = types[(first + i) % types.length]
            return this.decode(`line ${this.any(this.SUITED[type])} 1`)
        }).bind(this))
    }

    kometcards["encode"] = function (card)
    {
        var _231_62_

        return `${card.kind} ${card.edges} ${((_231_62_=card.level) != null ? _231_62_ : 1)}`
    }

    kometcards["decode"] = function (code)
    {
        var card, edges, kind, level, module

        ;[kind,edges,level] = code.split(' ')
        module = this.MODULES.find(function (m)
        {
            return m.kind === kind && _k_.in(edges,m.cards)
        })
        if (!module)
        {
            return null
        }
        card = this.card(module,edges)
        card.level = parseInt(level)
        return card
    }

    kometcards["module"] = function (kind)
    {
        return this.MODULES.find(function (m)
        {
            return m.kind === kind
        })
    }

    return kometcards
})()

export default kometcards;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjYXJkcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb21ldGNhcmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsY0FBRDs7Ozs7SUFFSSxZQUFDLFdBQ0csT0FBUyxJQUFJLEdBQUcsSUFDaEIsT0FBUyxHQUFHLElBQUksS0FDaEIsTUFBUyxJQUFJLElBQUksS0FDakIsTUFBUyxJQUFJLElBQUksSUFDakIsS0FBUyxJQUFJLElBQUksSUFDakIsT0FBUyxJQUFJLElBQUk7SUFHckIsWUFBQyxZQUNJLGFBQWEsVUFDYixhQUFhLFVBQ2IsT0FBYTtJQUdsQixZQUFDLGNBRU8sS0FBTyxNQUNQLEtBQU8sY0FDUCxLQUFPLDRCQUNQLFNBQ0EsT0FBUSxRQUNSLE1BQU8sT0FDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFVBR1IsS0FBTyxNQUNQLEtBQU8sVUFDUCxLQUFPLGdDQUNQLE9BQVEsUUFDUixPQUFRLFFBQ1IsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsVUFHUixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sNkJBQ1AsT0FBUSxRQUFRLFFBQ2hCLE9BQVEsUUFDUixNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksSUFDaEIsT0FBUSxRQUNSLE9BQVEsR0FDUixNQUFPLElBR1AsS0FBTyxVQUNQLEtBQU8sVUFDUCxLQUFPLCtCQUNQLE9BQVEsU0FDUixPQUFRLFNBQ1IsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEsUUFDUixPQUFRLEVBQUUsRUFBRSxLQUdaLEtBQU8sUUFDUCxLQUFPLGNBQ1AsS0FBTyw2QkFDUCxTQUNBLE9BQVEsU0FDUixNQUFPLE1BQ1AsT0FBUSxHQUFHLElBQUksS0FDZixPQUFRLFFBQ1IsT0FBUSxHQUNSLE1BQU8sSUFHUCxLQUFPLE9BQ1AsS0FBTyxPQUNQLEtBQU8sK0JBQ1AsT0FBUSxRQUFRLFFBQ2hCLE9BQVEsT0FDUixNQUFPLE9BQ1AsT0FBUSxJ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
