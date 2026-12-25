var joltsounds

import synth from "./synth.js"
let note = synth.note
let render = synth.render
let rumble = synth.rumble
let sweep = synth.sweep
let bell = synth.bell
let tune = synth.tune
let grains = synth.grains


joltsounds = (function ()
{
    function joltsounds ()
    {}

    joltsounds["VARIANTS"] = {brick:15,armor:4,paddle:3,wall:3,launch:1,wide:1,multi:1,fire:1,net:1,pick:1,glue:1,stick:1,saved:1,lost:1,won:1,over:1}
    joltsounds["SCALE"] = [0,2,4,7,9,12,14,16,19,21,24,26,28,31,33]
    joltsounds["knock"] = function (pitch)
    {
        return grains([{at:0,loud:1,pitch:pitch,fade:0.03},{at:0,loud:0.5,pitch:pitch * 2.7,fade:0.012},{at:0,loud:0.25,pitch:pitch * 5.1,fade:0.005}])
    }

    joltsounds["make"] = function (name, v)
    {
        var glass, low, pitch, tone

        switch (name)
        {
            case 'brick':
                pitch = note(10 + this.SCALE[v])
                return render(0.4,0.3,function (t)
                {
                    return bell(t,pitch,0.08)
                })

            case 'armor':
                glass = grains([{at:0,loud:1,pitch:1500 + v * 170,fade:0.012},{at:0,loud:0.7,pitch:2630 + v * 230,fade:0.008},{at:0,loud:0.4,pitch:5100 + v * 310,fade:0.004}])
                return render(0.12,0.25,glass)

            case 'paddle':
                return render(0.22,0.5,this.knock(230 + v * 25))

            case 'wall':
                return render(0.12,0.16,this.knock(520 + v * 60))

            case 'launch':
                tone = sweep(function (t)
                {
                    return 260 + 1400 * t
                })
                return render(0.2,0.3,function (t)
                {
                    return tone(t) * Math.sin(Math.PI * t / 0.2)
                })

            case 'wide':
                return tune([10,14,17],0.06,0.12,0.35)

            case 'multi':
                return tune([22,26,29,34],0.045,0.1,0.35)

            case 'fire':
                low = rumble(function (t)
                {
                    return 400 + 5000 * t
                })
                return render(0.4,0.4,function (t)
                {
                    return low(t) * Math.sin(Math.PI * t / 0.4)
                })

            case 'net':
                return tune([17,22],0.08,0.14,0.35)

            case 'saved':
                return tune([10,22],0.05,0.16,0.4)

            case 'pick':
                return tune([22,29],0.05,0.1,0.3)

            case 'stick':
                return render(0.2,0.4,this.knock(150))

            case 'glue':
                tone = sweep(function (t)
                {
                    return 180 + 320 * t + 60 * Math.sin(t * 50)
                })
                return render(0.35,0.35,function (t)
                {
                    return tone(t) * Math.sin(Math.PI * t / 0.35)
                })

            case 'lost':
                tone = sweep(function (t)
                {
                    return 420 * Math.exp(-t * 2.6)
                })
                return render(0.6,0.4,function (t)
                {
                    return tone(t) * Math.exp(-t / 0.25)
                })

            case 'won':
                return tune([10,14,17,22,26,29,34],0.08,0.22,0.45)

            case 'over':
                return tune([17,14,10,5,-2],0.18,0.3,0.45)

        }

    }

    return joltsounds
})()

export default joltsounds;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdHNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9qb2x0c291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQU0sWUFBQTtJQUFRO0lBQUs7SUFBTztJQUFPO0lBQU07SUFBSztJQUFLOzs7QUFFaEQsY0FBRDs7Ozs7SUFFSSxZQUFDLGNBQVcsTUFBTSxHQUFHLE1BQU0sRUFBRSxPQUFPLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSztJQUNqSSxZQUFDLFdBQVcsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHO0lBRWpELFlBQUMsb0JBQU87O2VBQVMsU0FDWixHQUFHLEVBQUUsS0FBSyxFQUFLLE1BQU0sTUFBVSxLQUFLLE9BQ3BDLEdBQUcsRUFBRSxLQUFLLElBQUssTUFBTSxRQUFNLElBQUksS0FBSyxRQUNwQyxHQUFHLEVBQUUsS0FBSyxLQUFLLE1BQU0sUUFBTSxJQUFJLEtBQUs7OztJQUd6QyxZQUFDLG1CQUFNLE1BQUs7Ozs7Z0JBRUQ7O2lCQUVIO2dCQUNJLFFBQVEsS0FBSyxLQUFHLEtBQUMsTUFBTTt1QkFDckIsT0FBTyxJQUFJLGNBQUs7OzJCQUFNLEtBQUssRUFBRSxNQUFNOzs7aUJBRXpDO2dCQUNJLFFBQVEsU0FDSCxHQUFHLEVBQUUsS0FBSyxFQUFJLE1BQU0sT0FBSyxJQUFFLElBQU0sS0FBSyxRQUN0QyxHQUFHLEVBQUUsS0FBSyxJQUFJLE1BQU0sT0FBSyxJQUFFLElBQU0sS0FBSyxRQUN0QyxHQUFHLEVBQUUsS0FBSyxJQUFJLE1BQU0sT0FBSyxJQUFFLElBQU0sS0FBSzt1QkFFekMsT0FBTyxLQUFLLEtBQUs7O2lCQUV2Qjt1QkFBYSxPQUFPLEtBQUssSUFBSSxLQUFDLE1BQU0sTUFBSSxJQUFFOztpQkFDMUM7dUJBQWEsT0FBTyxLQUFLLEtBQUssS0FBQyxNQUFNLE1BQUksSUFBRTs7aUJBRTNDO2dCQUNJLE9BQU8sZ0JBQU87OzJCQUFNLE1BQUksT0FBSzs7dUJBQzNCLE9BQU8sSUFBSSxjQUFLOzsyQkFBTSxLQUFLLEtBQUcsS0FBSyxJQUFJLEtBQUssS0FBRyxJQUFFOzs7aUJBRXZEO3VCQUFZLE1BQU0sR0FBRyxHQUFHLElBQUksS0FBSyxLQUFLOztpQkFDdEM7dUJBQVksTUFBTSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sSUFBSTs7aUJBRXpDO2dCQUNJLE1BQU0saUJBQVE7OzJCQUFNLE1BQUksT0FBSzs7dUJBQzNCLE9BQU8sSUFBSSxjQUFLOzsyQkFBTSxJQUFJLEtBQUcsS0FBSyxJQUFJLEtBQUssS0FBRyxJQUFFOzs7aUJBRXREO3VCQUFZLE1BQU0sR0FBRyxJQUFJLEtBQUssS0FBSzs7aUJBQ25DO3VCQUFZLE1BQU0sR0FBRyxJQUFJLEtBQUssS0FBSzs7aUJBRW5DO3VCQUFZLE1BQU0sR0FBRyxJQUFJLEtBQUssSUFBSTs7aUJBQ2xDO3VCQUFZLE9BQU8sSUFBSSxJQUFJLEtBQUMsTUFBTTs7aUJBRWxDO2dCQUNJLE9BQU8sZ0JBQU87OzJCQUFNLE1BQUksTUFBSSxJQUFFLEtBQUcsS0FBSyxJQUFJLElBQUU7O3VCQUMxQyxPQUFPLEtBQUssZUFBTTs7MkJBQU0sS0FBSyxLQUFHLEtBQUssSUFBSSxLQUFLLEtBQUcsSUFBRTs7O2lCQUV6RDtnQkFDSSxPQUFPLGdCQUFPOzsyQkFBTSxNQUFJLEtBQUssS0FBSyxJQUFFOzt1QkFDbEMsT0FBTyxJQUFJLGNBQUs7OzJCQUFNLEtBQUssS0FBRyxLQUFLLEtBQUssSUFBRTs7O2lCQUVoRDt1QkFBWSxNQUFNLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUksS0FBSyxLQUFLOztpQkFDbEQ7dUJBQVksTUFBTSxHQUFHLEdBQUcsR0FBRyxFQUFFLElBQUksS0FBSyxJQUFJOzs7Ozs7V0F4RHJEOzs7ZUEwRE0ifQ==
