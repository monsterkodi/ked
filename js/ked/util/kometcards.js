var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var kometcards


kometcards = (function ()
{
    function kometcards ()
    {}

    kometcards["GOODS"] = {power:[255,205,80],water:[90,165,250],crew:[240,215,175],food:[130,215,95],ore:[240,140,70],parts:[200,170,230]}
    kometcards["LINES"] = [['power line','power'],['water pipe','water'],['tube','crew']]
    kometcards["MODULES"] = [{kind:'hub',name:'landing hub',text:'every station starts here',needs:[],gives:['power','water','crew'],where:'rock',color:[226,178,86],cards:['hphw']},{kind:'hab',name:'habitat',text:'home of the crew',needs:['power','water','food'],gives:['crew'],where:'any',color:[235,215,180],cards:['hwhp']},{kind:'farm',name:'greenhouse',text:'grows food and fresh air',needs:['water','crew'],gives:['food'],where:'any',color:[120,200,90],cards:['h-hw']},{kind:'reactor',name:'reactor',text:'lots of power, needs cooling',needs:['water'],gives:['power'],where:'rock',color:[110,220,245],cards:['pppw']},{kind:'solar',name:'solar array',text:'a little power, for free',needs:[],gives:['power'],where:'space',color:[90,130,240],cards:['p-p-']},{kind:'mine',name:'mine',text:'digs ore out of the asteroid',needs:['power','crew'],gives:['ore'],where:'rock',color:[240,180,60],cards:['h-p-']},{kind:'factory',name:'factory',text:'turns ore into parts',needs:['power','crew','ore'],gives:['parts'],where:'any',color:[225,130,80],cards:['ph-h']},{kind:'tank',name:'water tank',text:'stores water and hands it out',needs:[],gives:['water'],where:'any',color:[120,185,240],cards:['w-w-']},{kind:'dock',name:'space dock',text:'ships bring crew, take parts',needs:['power','parts'],gives:['crew'],where:'space',color:[220,110,130],cards:['h-p-']},{kind:'line',name:'power line',text:'carries power',needs:[],gives:[],where:'any',color:[255,205,80],cards:['p-p-','pp--','ppp-']},{kind:'line',name:'water pipe',text:'carries water',needs:[],gives:[],where:'any',color:[90,165,250],cards:['w-w-','ww--','www-']},{kind:'line',name:'tube',text:'carries crew, food, ore and parts',needs:[],gives:[],where:'any',color:[240,215,175],cards:['h-h-','hh--','hhh-']},{kind:'line',name:'crossing',text:'water passes over power',needs:[],gives:[],where:'any',color:[150,157,172],cards:['pwpw']}]
    kometcards["card"] = function (module, edges)
    {
        return {kind:module.kind,name:module.name,color:module.color,where:module.where,edges:edges}
    }

    kometcards["deck"] = function ()
    {
        var cards, edges, module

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
                cards.push(this.card(module,edges))
            }
        }
        return cards
    }

    return kometcards
})()

export default kometcards;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjYXJkcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb21ldGNhcmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsY0FBRDs7Ozs7SUFFSSxZQUFDLFdBQ0csT0FBUyxJQUFJLElBQUksSUFDakIsT0FBUyxHQUFHLElBQUksS0FDaEIsTUFBUyxJQUFJLElBQUksS0FDakIsTUFBUyxJQUFJLElBQUksSUFDakIsS0FBUyxJQUFJLElBQUksSUFDakIsT0FBUyxJQUFJLElBQUk7SUFHckIsWUFBQyxZQUNJLGFBQWEsVUFDYixhQUFhLFVBQ2IsT0FBYTtJQUdsQixZQUFDLGNBRU8sS0FBTyxNQUNQLEtBQU8sY0FDUCxLQUFPLDRCQUNQLFNBQ0EsT0FBUSxRQUFRLFFBQVEsUUFDeEIsTUFBTyxPQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEsVUFHUixLQUFPLE1BQ1AsS0FBTyxVQUNQLEtBQU8sbUJBQ1AsT0FBUSxRQUFRLFFBQVEsUUFDeEIsT0FBUSxRQUNSLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxLQUNoQixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sYUFDUCxLQUFPLDJCQUNQLE9BQVEsUUFBUSxRQUNoQixPQUFRLFFBQ1IsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEsVUFHUixLQUFPLFVBQ1AsS0FBTyxVQUNQLEtBQU8sK0JBQ1AsT0FBUSxTQUNSLE9BQVEsU0FDUixNQUFPLE9BQ1AsT0FBUSxJQUFJLElBQUksS0FDaEIsT0FBUSxVQUdSLEtBQU8sUUFDUCxLQUFPLGNBQ1AsS0FBTywyQkFDUCxTQUNBLE9BQVEsU0FDUixNQUFPLFFBQ1AsT0FBUSxHQUFHLElBQUksS0FDZixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sT0FDUCxLQUFPLCtCQUNQLE9BQVEsUUFBUSxRQUNoQixPQUFRLE9BQ1IsTUFBTyxPQUNQLE9BQVEsSUFBSSxJQUFJLElBQ2hCLE9BQVEsVUFHUixLQUFPLFVBQ1AsS0FBTyxVQUNQLEtBQU8sdUJBQ1AsT0FBUSxRQUFRLE9BQU8sT0FDdkIsT0FBUSxTQUNSLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sYUFDUCxLQUFPLGdDQUNQLFNBQ0EsT0FBUSxTQUNSLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxLQUNoQixPQUFRLFVBR1IsS0FBTyxPQUNQLEtBQU8sYUFDUCxLQUFPLCtCQUNQLE9BQVEsUUFBUSxTQUNoQixPQUFRLFFBQ1IsTUFBTyxRQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsVUFHUixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sZ0JBQ1AsU0FDQSxTQUNBLE1BQU8sTUFDUCxPQUFRLElBQUksSUFBSSxJQUNoQixPQUFRLE9BQU8sT0FBTyxVQUd0QixLQUFPLE9BQ1AsS0FBTyxhQUNQLEtBQU8sZ0JBQ1AsU0FDQSxTQUNBLE1BQU8sTUFDUCxPQUFRLEdBQUcsSUFBSSxLQUNmLE9BQVEsT0FBTyxPQUFPLFVBR3RCLEtBQU8sT0FDUCxLQUFPLE9BQ1AsS0FBTyxvQ0FDUCxTQUNBLFNBQ0EsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVEsT0FBTyxPQUFPLFVBR3RCLEtBQU8sT0FDUCxLQUFPLFdBQ1AsS0FBTywwQkFDUCxTQUNBLFNBQ0EsTUFBTyxNQUNQLE9BQVEsSUFBSSxJQUFJLEtBQ2hCLE9BQVE7SUFJaEIsWUFBQyxtQkFBTSxRQUFPOztnQkFBVSxLQUFLLE9BQU8sS0FBSyxLQUFLLE9BQU8sS0FBSyxNQUFNLE9BQU8sTUFBTSxNQUFNLE9BQU8sTUFBTSxNQUFNOzs7SUFFdEcsWUFBQzs7OztRQUVHOzRCQUNjLEtBQUM7OztZQUFYO2dCQUNZLE9BQU8sU0FBUTs7Z0JBQTNCOztpQ0FDYSxPQUFPOzs7Z0JBQWhCO2dCQUNBLE1BQU0sS0FBSyxLQUFDLEtBQUssT0FBTzs7O2VBQ2hDOzs7V0EvSlA7OztlQWlLTSJ9
