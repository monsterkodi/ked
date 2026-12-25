var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var kometcards


kometcards = (function ()
{
    function kometcards ()
    {}

    kometcards["GOODS"] = {power:[255,84,68],water:[90,165,250],crew:[240,215,175],food:[130,215,95],ore:[240,140,70],parts:[200,170,230]}
    kometcards["LINES"] = [['power line','power'],['water pipe','water'],['tube','crew']]
    kometcards["MODULES"] = [{kind:'hub',name:'landing hub',text:'every station starts here',needs:[],gives:['crew'],where:'rock',color:[226,178,86],cards:['hhhh']},{kind:'hab',name:'habitat',text:'home of the crew',needs:['food'],gives:['crew'],where:'any',color:[235,215,180],cards:['hhhh']},{kind:'farm',name:'greenhouse',text:'grows food and fresh air',needs:['water','crew'],gives:['food'],where:'any',color:[120,200,90],cards:['hhhw']},{kind:'reactor',name:'reactor',text:'lots of power, needs cooling',needs:['water'],gives:['power'],where:'rock',color:[255,170,40],cards:['hwhp'],levels:3},{kind:'solar',name:'solar array',text:'a little power, for free',needs:[],gives:['power'],where:'space',color:[90,130,240],cards:['pppp']},{kind:'mine',name:'mine',text:'digs ore out of the asteroid',needs:['power','crew'],gives:['ore'],where:'rock',color:[240,180,60],cards:['hhhp']},{kind:'factory',name:'factory',text:'turns ore into parts',needs:['power','crew','ore'],gives:['parts'],where:'any',color:[225,130,80],cards:['hhhp']},{kind:'tank',name:'water tank',text:'stores water and hands it out',needs:[],gives:['water'],where:'any',color:[120,185,240],cards:['hwhw']},{kind:'dock',name:'space dock',text:'ships bring crew, take parts',needs:['power','parts'],gives:['crew'],where:'space',color:[220,110,130],cards:['hhhp']},{kind:'line',name:'power line',text:'carries power',needs:[],gives:[],where:'any',color:[255,84,68],cards:['p-p-','pp--','ppp-']},{kind:'line',name:'water pipe',text:'carries water',needs:[],gives:[],where:'any',color:[90,165,250],cards:['w-w-','ww--','www-']},{kind:'line',name:'tube',text:'carries crew, food, ore and parts',needs:[],gives:[],where:'any',color:[240,215,175],cards:['h-h-','hh--','hhh-']},{kind:'line',name:'crossing',text:'power or water over a tube',needs:[],gives:[],where:'any',color:[150,157,172],cards:['hphp','hwhw']}]
    kometcards["START"] = ['tank hwhw 1','farm hhhw 1','hab hhhh 1']
    kometcards["card"] = function (module, edges)
    {
        return {kind:module.kind,name:module.name,color:module.color,where:module.where,edges:edges}
    }

    kometcards["deck"] = function ()
    {
        var card, cards, edges, module, _164_44_

        cards = []
        var list = _k_.list(this.MODULES)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            module = list[_a_]
            if (module.kind === 'hub')
            {
                continue
            }
            var list1 = _k_.list(module.cards)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                edges = list1[_b_]
                card = this.card(module,edges)
                card.levels = ((_164_44_=module.levels) != null ? _164_44_ : 1)
                cards.push(card)
            }
        }
        return cards
    }

    kometcards["draw"] = function (deck)
    {
        var card, level

        card = deck[Math.floor(Math.random() * deck.length)]
        level = 1 + Math.floor(Math.random() * card.levels)
        return {kind:card.kind,name:card.name,color:card.color,where:card.where,edges:card.edges,level:level}
    }

    kometcards["encode"] = function (card)
    {
        var _174_62_

        return `${card.kind} ${card.edges} ${((_174_62_=card.level) != null ? _174_62_ : 1)}`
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjYXJkcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb21ldGNhcmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsY0FBRDs7Ozs7SUFFSSxZQUFDLFdBQ0csT0FBUyxJQUFJLEdBQUcsSUFDaEIsT0FBUyxHQUFHLElBQUksS0FDaEIsTUFBUyxJQUFJLElBQUksS0FDakIsTUFBUyxJQUFJLElBQUksSUFDakIsS0FBUyxJQUFJLElBQUksSUFDakIsT0FBUyxJQUFJLElBQUk7SUFHckIsWUFBQyxZQUNJLGFBQWEsVUFDYixhQUFhLFVBQ2IsT0FBYTtJQUdsQixZQUFDLGNBRU8sS0FBTyxNQUNQLEtBQU8sY0FDUCxLQUFPLDRCQUNQLFNBQ0EsT0FBUSxRQUNSLE1BQU8sT0FDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFVBR1IsS0FBTyxNQUNQLEtBQU8sVUFDUCxLQUFPLG1CQUNQLE9BQVEsUUFDUixPQUFRLFFBQ1IsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsVUFHUixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sMkJBQ1AsT0FBUSxRQUFRLFFBQ2hCLE9BQVEsUUFDUixNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksSUFDaEIsT0FBUSxVQUdSLEtBQU8sVUFDUCxLQUFPLFVBQ1AsS0FBTywrQkFDUCxPQUFRLFNBQ1IsT0FBUSxTQUNSLE1BQU8sT0FDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFFBQ1IsT0FBUSxJQUdSLEtBQU8sUUFDUCxLQUFPLGNBQ1AsS0FBTywyQkFDUCxTQUNBLE9BQVEsU0FDUixNQUFPLFFBQ1AsT0FBUSxHQUFHLElBQUksS0FDZixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sT0FDUCxLQUFPLCtCQUNQLE9BQVEsUUFBUSxRQUNoQixPQUFRLE9BQ1IsTUFBTyxPQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEsVUFHUixLQUFPLFVBQ1AsS0FBTyxVQUNQLEtBQU8sdUJBQ1AsT0FBUSxRQUFRLE9BQU8sT0FDdkIsT0FBUSxTQUNSLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sYUFDUCxLQUFPLGdDQUNQLFNBQ0EsT0FBUSxTQUNSLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxLQUNoQixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sYUFDUCxLQUFPLCtCQUNQLE9BQVEsUUFBUSxTQUNoQixPQUFRLFFBQ1IsTUFBTyxRQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsVUFHUixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sZ0JBQ1AsU0FDQSxTQUNBLE1BQU8sTUFDUCxPQUFRLElBQUksR0FBRyxJQUNmLE9BQVEsT0FBTyxPQUFPLFVBR3RCLEtBQU8sT0FDUCxLQUFPLGFBQ1AsS0FBTyxnQkFDUCxTQUNBLFNBQ0EsTUFBTyxNQUNQLE9BQVEsR0FBRyxJQUFJLEtBQ2YsT0FBUSxPQUFPLE9BQU8sVUFHdEIsS0FBTyxPQUNQLEtBQU8sT0FDUCxLQUFPLG9DQUNQLFNBQ0EsU0FDQSxNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksS0FDaEIsT0FBUSxPQUFPLE9BQU8sVUFHdEIsS0FBTyxPQUNQLEtBQU8sV0FDUCxLQUFPLDZCQUNQLFNBQ0EsU0FDQSxNQUFPLE1BQ1AsT0FBUSxJQUFJLElBQUksS0FDaEIsT0FBUSxPQUFPO0lBSXZCLFlBQUMsV0FBUSxjQUFjLGNBQWM7SUFFckMsWUFBQyxtQkFBTSxRQUFPOztnQkFBVSxLQUFLLE9BQU8sS0FBSyxLQUFLLE9BQU8sS0FBSyxNQUFNLE9BQU8sTUFBTSxNQUFNLE9BQU8sTUFBTSxNQUFNOzs7SUFFdEcsWUFBQzs7OztRQUVHOzRCQUNjLEtBQUM7OztZQUFYO2dCQUNZLE9BQU8sU0FBUTs7Z0JBQTNCOztpQ0FDYSxPQUFPOzs7Z0JBQWhCO2dCQUNBLE9BQU8sS0FBQyxLQUFLLE9BQU87Z0JBQ3BCLEtBQUssb0JBQVMsT0FBTyw2QkFBUztnQkFDOUIsTUFBTSxLQUFLOzs7ZUFDbkI7OztJQUVKLFlBQUMsbUJBQU07Ozs7UUFFSCxPQUFRLEtBQUssS0FBSyxNQUFNLEtBQUssV0FBUyxLQUFLO1FBQzNDLFFBQVEsSUFBRSxLQUFLLE1BQU0sS0FBSyxXQUFTLEtBQUs7Z0JBQ3ZDLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU0sS0FBSyxNQUFNLE1BQU0sS0FBSyxNQUFNLE1BQU0sS0FBSyxNQUFNLE1BQU07OztJQUU1RixZQUFDLHFCQUFROzs7O2tCQUFXLEtBQUssUUFBUSxLQUFLLG9CQUFTLEtBQUssNEJBQVE7OztJQUU1RCxZQUFDLHFCQUFROzs7O1VBRUosS0FBSyxNQUFNLFNBQVMsS0FBSyxNQUFNO1FBQ2hDLFNBQVMsS0FBQyxRQUFRLGVBQU07O21CQUFNLEVBQUUsU0FBUSxlQUFTLE1BQVMsRUFBRTs7YUFDOUM7O21CQUFaOztRQUNGLE9BQU8sS0FBQyxLQUFLLE9BQU87UUFDcEIsS0FBSyxpQkFBWTtlQUNqQjs7O0lBRUosWUFBQyxxQkFBUTs7ZUFBUSxLQUFDLFFBQVEsZUFBTTs7bUJBQU0sRUFBRSxTQUFROzs7O1dBdkxuRDs7O2VBeUxNIn0=
