var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var kometcards


kometcards = (function ()
{
    function kometcards ()
    {}

    kometcards["GOODS"] = {power:[255,84,68],water:[90,165,250],crew:[240,215,175],food:[130,215,95],ore:[240,140,70],parts:[200,170,230]}
    kometcards["LINES"] = [['power line','power'],['water pipe','water'],['tube','crew']]
    kometcards["MODULES"] = [{kind:'hub',name:'landing hub',text:'every station starts here',needs:[],gives:['crew'],where:'rock',color:[226,178,86],cards:['hhhh']},{kind:'hab',name:'habitat',text:'home of the crew',needs:['food'],gives:['crew'],where:'any',color:[235,215,180],cards:['hhhh']},{kind:'farm',name:'greenhouse',text:'grows food and fresh air',needs:['water','crew'],gives:['food'],where:'any',color:[120,200,90],cards:['hhhw'],feeds:[4]},{kind:'reactor',name:'reactor',text:'lots of power, needs cooling',needs:['water'],gives:['power'],where:'any',color:[255,170,40],cards:['hwhp'],feeds:[2,3,4]},{kind:'solar',name:'solar array',text:'a little power, for free',needs:[],gives:['power'],where:'any',color:[90,130,240],cards:['pppp'],feeds:[1]},{kind:'mine',name:'mine',text:'digs ore out of the asteroid',needs:['power','crew'],gives:['ore'],where:'rock',color:[240,180,60],cards:['hhhp']},{kind:'factory',name:'factory',text:'turns ore into parts',needs:['power','crew','ore'],gives:['parts'],where:'any',color:[225,130,80],cards:['hhhp']},{kind:'tank',name:'water tank',text:'stores water and hands it out',needs:[],gives:['water'],where:'any',color:[120,185,240],cards:['hwhw'],feeds:[2]},{kind:'dock',name:'space dock',text:'ships bring crew, take parts',needs:['power','parts'],gives:['crew'],where:'space',color:[220,110,130],cards:['hhhp']},{kind:'dozer',name:'bulldozer',text:'puts a module or line back in hand',needs:[],gives:[],where:'built',color:[255,170,40],cards:['----']},{kind:'line',name:'power line',text:'carries power',needs:[],gives:[],where:'any',color:[255,84,68],cards:['p-p-','pp--','ppp-']},{kind:'line',name:'water pipe',text:'carries water',needs:[],gives:[],where:'any',color:[90,165,250],cards:['w-w-','ww--','www-']},{kind:'line',name:'tube',text:'carries crew, food, ore and parts',needs:[],gives:[],where:'any',color:[240,215,175],cards:['h-h-','hh--','hhh-']},{kind:'line',name:'crossing',text:'power or water over a tube',needs:[],gives:[],where:'any',color:[150,157,172],cards:['hphp','hwhw']}]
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
        var _193_33_

        return ((_193_33_=this.EARNS[kind]) != null ? _193_33_ : [])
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
        var card, module, _208_70_

        module = this.module(kind)
        card = this.card(module,this.any(module.cards))
        card.level = 1 + Math.floor(Math.random() * (((_208_70_=(module.feeds != null ? module.feeds.length : undefined)) != null ? _208_70_ : 1)))
        return card
    }

    kometcards["feeds"] = function (card)
    {
        var _211_44_, _211_60_

        return ((_211_60_=((_211_44_=this.module(card.kind).feeds) != null ? _211_44_[card.level - 1] : undefined)) != null ? _211_60_ : 0)
    }

    kometcards["label"] = function (card)
    {
        var _213_44_

        return (((_213_44_=this.module(card.kind).feeds) != null ? _213_44_.length : undefined) > 1 ? `${card.name} for ${this.feeds(card)}` : card.name)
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
        var _225_62_

        return `${card.kind} ${card.edges} ${((_225_62_=card.level) != null ? _225_62_ : 1)}`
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjYXJkcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb21ldGNhcmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsY0FBRDs7Ozs7SUFFSSxZQUFDLFdBQ0csT0FBUyxJQUFJLEdBQUcsSUFDaEIsT0FBUyxHQUFHLElBQUksS0FDaEIsTUFBUyxJQUFJLElBQUksS0FDakIsTUFBUyxJQUFJLElBQUksSUFDakIsS0FBUyxJQUFJLElBQUksSUFDakIsT0FBUyxJQUFJLElBQUk7SUFHckIsWUFBQyxZQUNJLGFBQWEsVUFDYixhQUFhLFVBQ2IsT0FBYTtJQUdsQixZQUFDLGNBRU8sS0FBTyxNQUNQLEtBQU8sY0FDUCxLQUFPLDRCQUNQLFNBQ0EsT0FBUSxRQUNSLE1BQU8sT0FDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFVBR1IsS0FBTyxNQUNQLEtBQU8sVUFDUCxLQUFPLG1CQUNQLE9BQVEsUUFDUixPQUFRLFFBQ1IsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsVUFHUixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sMkJBQ1AsT0FBUSxRQUFRLFFBQ2hCLE9BQVEsUUFDUixNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksSUFDaEIsT0FBUSxRQUNSLE9BQVEsS0FHUixLQUFPLFVBQ1AsS0FBTyxVQUNQLEtBQU8sK0JBQ1AsT0FBUSxTQUNSLE9BQVEsU0FDUixNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksSUFDaEIsT0FBUSxRQUNSLE9BQVEsRUFBRSxFQUFFLEtBR1osS0FBTyxRQUNQLEtBQU8sY0FDUCxLQUFPLDJCQUNQLFNBQ0EsT0FBUSxTQUNSLE1BQU8sTUFDUCxPQUFRLEdBQUcsSUFBSSxLQUNmLE9BQVEsUUFDUixPQUFRLEtBR1IsS0FBTyxPQUNQLEtBQU8sT0FDUCxLQUFPLCtCQUNQLE9BQVEsUUFBUSxRQUNoQixPQUFRLE9BQ1IsTUFBTyxPQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEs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
