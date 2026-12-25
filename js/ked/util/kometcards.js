var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var kometcards


kometcards = (function ()
{
    function kometcards ()
    {}

    kometcards["GOODS"] = {power:[255,84,68],water:[90,165,250],crew:[240,215,175],food:[130,215,95],ore:[240,140,70],parts:[200,170,230]}
    kometcards["LINES"] = [['power line','power'],['water pipe','water'],['tube','crew']]
    kometcards["MODULES"] = [{kind:'hub',name:'landing hub',text:'every station starts here',needs:[],gives:['crew'],where:'rock',color:[226,178,86],cards:['hhhh']},{kind:'hab',name:'habitat',text:'home of the crew',needs:['food'],gives:['crew'],where:'any',color:[235,215,180],cards:['hhhh']},{kind:'farm',name:'greenhouse',text:'grows food and fresh air',needs:['water','crew'],gives:['food'],where:'any',color:[120,200,90],cards:['hhhw']},{kind:'reactor',name:'reactor',text:'lots of power, needs cooling',needs:['water'],gives:['power'],where:'any',color:[255,170,40],cards:['hwhp'],levels:3},{kind:'solar',name:'solar array',text:'a little power, for free',needs:[],gives:['power'],where:'any',color:[90,130,240],cards:['pppp']},{kind:'mine',name:'mine',text:'digs ore out of the asteroid',needs:['power','crew'],gives:['ore'],where:'rock',color:[240,180,60],cards:['hhhp']},{kind:'factory',name:'factory',text:'turns ore into parts',needs:['power','crew','ore'],gives:['parts'],where:'any',color:[225,130,80],cards:['hhhp']},{kind:'tank',name:'water tank',text:'stores water and hands it out',needs:[],gives:['water'],where:'any',color:[120,185,240],cards:['hwhw']},{kind:'dock',name:'space dock',text:'ships bring crew, take parts',needs:['power','parts'],gives:['crew'],where:'space',color:[220,110,130],cards:['hhhp']},{kind:'line',name:'power line',text:'carries power',needs:[],gives:[],where:'any',color:[255,84,68],cards:['p-p-','pp--','ppp-']},{kind:'line',name:'water pipe',text:'carries water',needs:[],gives:[],where:'any',color:[90,165,250],cards:['w-w-','ww--','www-']},{kind:'line',name:'tube',text:'carries crew, food, ore and parts',needs:[],gives:[],where:'any',color:[240,215,175],cards:['h-h-','hh--','hhh-']},{kind:'line',name:'crossing',text:'power or water over a tube',needs:[],gives:[],where:'any',color:[150,157,172],cards:['hphp','hwhw']}]
    kometcards["START"] = ['tank hwhw 1','farm hhhw 1','hab hhhh 1']
    kometcards["EARNS"] = {tank:['farm','reactor','factory'],solar:['mine','factory','dock'],farm:['hab','tank','solar'],mine:['hab','factory','tank'],factory:['dock','reactor','solar'],reactor:['mine','solar','tank'],hab:['mine','farm','solar','tank','dock'],dock:['hab','farm','reactor','solar','mine','factory','tank','dock']}
    kometcards["EXTRA"] = 2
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
        var _180_33_

        return ((_180_33_=this.EARNS[kind]) != null ? _180_33_ : [])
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
        var card, module, _195_63_

        module = this.module(kind)
        card = this.card(module,this.any(module.cards))
        card.level = 1 + Math.floor(Math.random() * (((_195_63_=module.levels) != null ? _195_63_ : 1)))
        return card
    }

    kometcards["extras"] = function (card)
    {
        var types

        types = ['p','w','h'].filter(function (type)
        {
            return _k_.in(type,card.edges)
        })
        return (function() { var r = []; for (var i = 0; i < this.EXTRA; i++){ r.push(i); } return r; }).apply(this).map((function (i)
        {
            var type

            type = types[i % types.length]
            return this.decode(`line ${this.any(this.SUITED[type])} 1`)
        }).bind(this))
    }

    kometcards["encode"] = function (card)
    {
        var _205_62_

        return `${card.kind} ${card.edges} ${((_205_62_=card.level) != null ? _205_62_ : 1)}`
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjYXJkcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb21ldGNhcmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsY0FBRDs7Ozs7SUFFSSxZQUFDLFdBQ0csT0FBUyxJQUFJLEdBQUcsSUFDaEIsT0FBUyxHQUFHLElBQUksS0FDaEIsTUFBUyxJQUFJLElBQUksS0FDakIsTUFBUyxJQUFJLElBQUksSUFDakIsS0FBUyxJQUFJLElBQUksSUFDakIsT0FBUyxJQUFJLElBQUk7SUFHckIsWUFBQyxZQUNJLGFBQWEsVUFDYixhQUFhLFVBQ2IsT0FBYTtJQUdsQixZQUFDLGNBRU8sS0FBTyxNQUNQLEtBQU8sY0FDUCxLQUFPLDRCQUNQLFNBQ0EsT0FBUSxRQUNSLE1BQU8sT0FDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFVBR1IsS0FBTyxNQUNQLEtBQU8sVUFDUCxLQUFPLG1CQUNQLE9BQVEsUUFDUixPQUFRLFFBQ1IsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsVUFHUixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sMkJBQ1AsT0FBUSxRQUFRLFFBQ2hCLE9BQVEsUUFDUixNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksSUFDaEIsT0FBUSxVQUdSLEtBQU8sVUFDUCxLQUFPLFVBQ1AsS0FBTywrQkFDUCxPQUFRLFNBQ1IsT0FBUSxTQUNSLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFFBQ1IsT0FBUSxJQUdSLEtBQU8sUUFDUCxLQUFPLGNBQ1AsS0FBTywyQkFDUCxTQUNBLE9BQVEsU0FDUixNQUFPLE1BQ1AsT0FBUSxHQUFHLElBQUksS0FDZixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sT0FDUCxLQUFPLCtCQUNQLE9BQVEsUUFBUSxRQUNoQixPQUFRLE9BQ1IsTUFBTyxPQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEsVUFHUixLQUFPLFVBQ1AsS0FBTyxVQUNQLEtBQU8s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
