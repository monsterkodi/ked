var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var data, file, items, macro, run, sent

import kxk from "../../kxk.js"
let post = kxk.post

import config from "../util/config.js"

macro = ked.macro

function posted (events, f)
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

function merged (on)
{
    return config.data = Object.assign({},config.data,{macro:{appendMenu:on}})
}

function shown ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFjcm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFjcm8ua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQU07O09BQ0EsYUFBVDs7QUFFUCxRQUFRLElBQUk7O1NBRVosUUFBUyxRQUFPOzs7O0lBQ1o7SUFDQSxZQUFZLE9BQU87SUFDbkIsT0FBUyxLQUFLO0lBQ2QsS0FBSyxpQkFBUSxPQUFNOzttQkFBZSxNQUFTOzttQkFBUyxLQUFLLE1BQU0sT0FBTyxPQUFPOzs7O21CQUFXLEtBQUssTUFBTSxNQUFNLE9BQU8sT0FBTzs7O0lBQ3ZIO0lBQ0EsS0FBSyxPQUFPO1dBQ1o7OztTQUVKLFFBQVM7O1dBQU0sT0FBTyxPQUFPLE9BQU8sVUFBVSxPQUFPLE1BQUssT0FBTyxXQUFXOzs7U0FFNUU7O0lBQ0ksTUFBTTtXQUNOLE1BQU0sUUFBUSxNQUFNLGNBQUs7Ozs7MEJBQU8sRUFBRSwwQkFBTyxJQUFHOzs7Ozs7O1FBTXhDLE9BQU8sT0FBTztRQUVkLE9BQU87UUFDa0IsUUFBekIsUUFBUSxTQUFTLFFBQVU7UUFDRixRQUF6QixRQUFRLEdBQW1CO1FBQzNCLE1BQU07UUFFTixPQUFPLE9BQU8sT0FBTyxVQUFVLE1BQUssTUFBTTtRQUMxQyxRQUFRO1FBQ2lCLFFBQXpCLG1CQUEyQjtRQUMzQixNQUFNO1FBRU4sT0FBTztRQUNQLFFBQVE7UUFDbUIsUUFBM0IsWUFBTSxLQUF3QixXQUFXLE1BQU0sT0FBTztRQUMzQixRQUEzQixNQUFNLEdBQXVCO1FBQ3NCLFFBQW5ELE1BQU0sUUFBUSxXQUFXLE1BQU0sUUFBUSxZQUFjO1FBQ3JELE1BQU07UUFFTixPQUFPLE9BQU87Ozs7UUFJZCxPQUFPLE9BQU87UUFDZCxPQUFPLE9BQU87UUFDZCxPQUFPLE9BQU87UUFDZCxPQUFPO1FBQ1AsTUFBTTtRQUNOLE1BQU0sTUFBTSxJQUFJO1FBRWhCOzttQkFBUyxNQUFNLFlBQVk7O1FBQ0MsUUFBNUIsT0FBTyxnQkFBZ0IsT0FBUyxnQkFBZ0IsSUFBSTtRQUN4QixRQUE1QixPQUFPLElBQUksaUJBQW1CO1FBRTlCLE1BQU0sTUFBTSxJQUFJO1FBQ1ksUUFBNUIsT0FBTyxnQkFBZ0IsT0FBUyxnQkFBZ0IsSUFBSTtRQUN4QixRQUE1QixPQUFPLElBQUksaUJBQW1CO1FBRTlCLE1BQU0sTUFBTSxJQUFJO1FBQ1ksUUFBNUIsT0FBTyxnQkFBZ0IsT0FBUyxnQkFBZ0IsSUFBSTtRQUN2QixRQUE3QixPQUFPLElBQUksaUJBQW9CO1FBQ0QsUUFBOUIsT0FBTyxJQUFJLG1CQUFxQjtRQUVoQyxNQUFNLE1BQU0sSUFBSTtRQUNZLFFBQTVCLE9BQU8sZ0JBQWdCLE9BQVMsZ0JBQWdCLElBQUk7UUFDdEIsUUFBOUIsT0FBTyxJQUFJLG1CQUFxQjtRQUVoQyxNQUFNLE1BQU0sSUFBSTtRQUNZLFFBQTVCLE9BQU8sZ0JBQWdCLE9BQVMsZ0JBQWdCLElBQUk7UUFDdEIsUUFBOUIsT0FBTyxJQUFJLG1CQUFxQjtRQUVoQyxNQUFNO1FBQ04sT0FBTyxPQUFPO1FBQ2QsT0FBTyxPQUFPOzs7O1FBSWQsT0FBTyxPQUFPO1FBQ2QsT0FBTztRQUNQLE1BQU07UUFFTjs7WUFDSSxNQUFNLFlBQVk7WUFDbEIsTUFBTSxZQUFZO1lBQ2xCLE1BQU0sWUFBWTttQkFDbEIsTUFBTSxZQUFZOztRQUV0QixPQUFPLFFBQVEsV0FBVyxhQUFhLE9BQU8sYUFBYTtRQUVyQyxRQUF0QixLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBTyxXQUFXLGFBQWEsT0FBTztRQUMxQixRQUE5QixLQUFLLEdBQUcsR0FBRyxTQUFTLFdBQVk7UUFFaEMsT0FBTyxPQUFPIn0=
