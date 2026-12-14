var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var data, file, items, macro, merged, posted, run, sent, shown

import kxk from "../../kxk.js"
let post = kxk.post

import config from "../util/config.js"

macro = ked.macro

posted = function (events, f)
{
    var orig, sent

    sent = []
    events = [].concat(events)
    orig = post.emit
    post.emit = function (event, ...args)
    {
        if (_k_.in(event,events))
        {
            return sent.push([event].concat(args))
        }
        else
        {
            return orig.apply(post,[event].concat(args))
        }
    }
    f()
    post.emit = orig
    return sent
}

merged = function (on)
{
    return config.data = Object.assign({},config.data,{macro:{appendMenu:on}})
}

shown = function ()
{
    macro.show()
    return macro.choices.items.map(function (i)
    {
        var _19_43_

        return (((_19_43_=i.line) != null ? _19_43_ : i)).trim()
    })
}
toExport["macro"] = async function ()
{
    await section("the menu items are appended by config", async function ()
    {
        data = config.data
        merged(false)
        compare(shown().includes('quit'),false)
        compare(shown()[0],'status')
        macro.hide()
        config.data = Object.assign({},data,{macro:undefined})
        items = shown()
        compare(items.slice(-1)[0],'quit')
        macro.hide()
        merged(true)
        items = shown()
        compare(items.slice(-4),['open ...','new','help','quit'])
        compare(items[0],'status')
        compare(items.indexOf('spell') < items.indexOf('open ...'),true)
        macro.hide()
        config.data = data
    })
    await section("vibrant is stored in the config", async function ()
    {
        data = config.data
        file = config.file
        config.file = '/tmp/ked-macro-vibrant-config'
        config.data = {}
        macro.show()
        macro.input.set('vibrant 0.5')
        run = function ()
        {
            return macro.applyChoice('')
        }
        compare(posted('theme.vibrant',run),[['theme.vibrant',0.5,1]])
        compare(config.get('theme.vibrant'),0.5)
        macro.input.set('vibrant x')
        compare(posted('theme.vibrant',run),[['theme.vibrant',NaN,1]])
        compare(config.get('theme.vibrant'),0.5)
        macro.input.set('vibrant 0.4 0.8')
        compare(posted('theme.vibrant',run),[['theme.vibrant',0.4,0.8]])
        compare(config.get('theme.vibrant'),0.4)
        compare(config.get('theme.lightness'),0.8)
        macro.input.set('vibrant 0.3')
        compare(posted('theme.vibrant',run),[['theme.vibrant',0.3,0.8]])
        compare(config.get('theme.lightness'),0.8)
        macro.input.set('vibrant 0.3 x')
        compare(posted('theme.vibrant',run),[['theme.vibrant',0.3,0.8]])
        compare(config.get('theme.lightness'),0.8)
        macro.hide()
        config.data = data
        config.file = file
    })
    await section("appended items run the actions of the menu", async function ()
    {
        data = config.data
        merged(true)
        macro.show()
        run = function ()
        {
            macro.applyChoice('new')
            macro.applyChoice('open ...')
            macro.applyChoice('quit')
            return macro.applyChoice('help')
        }
        sent = posted(['file.new','browse.dir','quit','file.open'],run)
        compare(sent.map(function (s)
        {
            return s[0]
        }),['file.new','browse.dir','quit','file.open'])
        compare(sent[3][1].endsWith('help.md'),true)
        config.data = data
    })
}
toExport["macro"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFjcm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFjcm8ua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQU07O09BQ0EsYUFBVDs7QUFFUCxRQUFRLElBQUk7O0FBRVosbUJBQVMsUUFBTzs7OztJQUNaO0lBQ0EsWUFBWSxPQUFPO0lBQ25CLE9BQVMsS0FBSztJQUNkLEtBQUssaUJBQVEsT0FBTTs7bUJBQWUsTUFBUzs7bUJBQVMsS0FBSyxNQUFNLE9BQU8sT0FBTzs7OzttQkFBVyxLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU87OztJQUN2SDtJQUNBLEtBQUssT0FBTztXQUNaOzs7QUFFSixtQkFBUzs7V0FBTSxPQUFPLE9BQU8sT0FBTyxVQUFVLE9BQU8sTUFBSyxPQUFPLFdBQVc7OztBQUU1RTs7SUFDSSxNQUFNO1dBQ04sTUFBTSxRQUFRLE1BQU0sY0FBSzs7OzswQkFBTyxFQUFFLDBCQUFPLElBQUc7Ozs7Ozs7UUFNeEMsT0FBTyxPQUFPO1FBRWQsT0FBTztRQUNrQixRQUF6QixRQUFRLFNBQVMsUUFBVTtRQUNGLFFBQXpCLFFBQVEsR0FBbUI7UUFDM0IsTUFBTTtRQUVOLE9BQU8sT0FBTyxPQUFPLFVBQVUsTUFBSyxNQUFNO1FBQzFDLFFBQVE7UUFDaUIsUUFBekIsbUJBQTJCO1FBQzNCLE1BQU07UUFFTixPQUFPO1FBQ1AsUUFBUTtRQUNtQixRQUEzQixZQUFNLEtBQXdCLFdBQVcsTUFBTSxPQUFPO1FBQzNCLFFBQTNCLE1BQU0sR0FBdUI7UUFDc0IsUUFBbkQsTUFBTSxRQUFRLFdBQVcsTUFBTSxRQUFRLFlBQWM7UUFDckQsTUFBTTtRQUVOLE9BQU8sT0FBTzs7OztRQUlkLE9BQU8sT0FBTztRQUNkLE9BQU8sT0FBTztRQUNkLE9BQU8sT0FBTztRQUNkLE9BQU87UUFDUCxNQUFNO1FBQ04sTUFBTSxNQUFNLElBQUk7UUFFaEI7O21CQUFTLE1BQU0sWUFBWTs7UUFDQyxRQUE1QixPQUFPLGdCQUFnQixPQUFTLGdCQUFnQixJQUFJO1FBQ3hCLFFBQTVCLE9BQU8sSUFBSSxpQkFBbUI7UUFFOUIsTUFBTSxNQUFNLElBQUk7UUFDWSxRQUE1QixPQUFPLGdCQUFnQixPQUFTLGdCQUFnQixJQUFJO1FBQ3hCLFFBQTVCLE9BQU8sSUFBSSxpQkFBbUI7UUFFOUIsTUFBTSxNQUFNLElBQUk7UUFDWSxRQUE1QixPQUFPLGdCQUFnQixPQUFTLGdCQUFnQixJQUFJO1FBQ3ZCLFFBQTdCLE9BQU8sSUFBSSxpQkFBb0I7UUFDRCxRQUE5QixPQUFPLElBQUksbUJBQXFCO1FBRWhDLE1BQU0sTUFBTSxJQUFJO1FBQ1ksUUFBNUIsT0FBTyxnQkFBZ0IsT0FBUyxnQkFBZ0IsSUFBSTtRQUN0QixRQUE5QixPQUFPLElBQUksbUJBQXFCO1FBRWhDLE1BQU0sTUFBTSxJQUFJO1FBQ1ksUUFBNUIsT0FBTyxnQkFBZ0IsT0FBUyxnQkFBZ0IsSUFBSTtRQUN0QixRQUE5QixPQUFPLElBQUksbUJBQXFCO1FBRWhDLE1BQU07UUFDTixPQUFPLE9BQU87UUFDZCxPQUFPLE9BQU87Ozs7UUFJZCxPQUFPLE9BQU87UUFDZCxPQUFPO1FBQ1AsTUFBTTtRQUVOOztZQUNJLE1BQU0sWUFBWTtZQUNsQixNQUFNLFlBQVk7WUFDbEIsTUFBTSxZQUFZO21CQUNsQixNQUFNLFlBQVk7O1FBRXRCLE9BQU8sUUFBUSxXQUFXLGFBQWEsT0FBTyxhQUFhO1FBRXJDLFFBQXRCLEtBQUssY0FBSzs7bUJBQU0sRUFBRTtZQUFPLFdBQVcsYUFBYSxPQUFPO1FBQzFCLFFBQTlCLEtBQUssR0FBRyxHQUFHLFNBQVMsV0FBWTtRQUVoQyxPQUFPLE9BQU8ifQ==
