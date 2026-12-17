var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var bad, data, editor, prompt, saved, state, _89_28_

import kxk from "../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg
let post = kxk.post
let sleep = kxk.sleep

import mode from "../edit/mode.js"

import spell from "../edit/mode/spell.js"

import sue from "../edit/tool/sue.js"
import belt from "../edit/tool/belt.js"

import theme from "../theme/theme.js"

import config from "../util/config.js"

editor = ked.editor
state = editor.state

function fake (bad)
{
    return function (words)
    {
        return Promise.resolve(new Set(words.filter(function (w)
        {
            return _k_.in(w,bad)
        })))
    }
}

function squiggles ()
{
    var _13_28_

    return (((_13_28_=state.s.sul) != null ? _13_28_ : [])).filter(function (a)
    {
        return a.value[4] === '~'
    }).map(function (a)
    {
        return [a.x,a.y,a.value[1]]
    })
}

function words (text, md = false)
{
    return spell.wordsOfLines(belt.linesForText(text),md).map(function (w)
    {
        return [w.word,w.x,w.y]
    })
}
toExport["spell"] = async function ()
{
    await section("words of lines", async function ()
    {
        compare(words('helo wrld'),[['helo',0,0],['wrld',5,0]])
        compare(words("don't stop\nit’s"),[["don't",0,0],['stop',6,0],['it’s',0,1]])
        compare(words('a TODO ok'),[['ok',7,0]])
        compare(words('see https://exa.mple/x and `code word` here'),[['see',0,0],['and',23,0],['here',39,0]])
        compare(words('path/to_file and snake_case'),[['and',13,0]])
        compare(words('x\n```\nfoo bar\n```\nbaz',true),[['baz',0,4]])
        compare(words('x\n```\nfoo bar\n```\nbaz'),[['foo',0,2],['bar',4,2],['baz',0,4]])
    })
    await section("squiggles", async function ()
    {
        saved = spell.checker
        spell.checker = fake(['helo','wrld'])
        spell.known.clear()
        await ked.load('files/text/new.txt')
        state.loadLines(['helo good wrld','fine'])
        mode.start(state,'spell')
        await sleep(50)
        compare(squiggles(),[[0,0,4],[10,0,4]])
        compare(state.s.sul[0].value[3],theme.spell.ul)
        state.setCursors([[14,0]])
        state.insert('x')
        await sleep(700)
        compare(squiggles(),[[0,0,4]])
        mode.stop(state,'spell')
        compare(squiggles(),[])
        spell.checker = saved
    })
    await section("file types", async function ()
    {
        saved = spell.checker
        spell.checker = fake(['helo'])
        spell.known.clear()
        await ked.load('files/text/new.txt')
        state.loadLines(['helo'])
        mode.start(state,'spell')
        await sleep(50)
        compare(squiggles(),[[0,0,4]])
        mode.stop(state,'spell')
        data = config.data
        config.data = Object.assign({},data,{spell:{types:['md']}})
        mode.start(state,'spell')
        await sleep(50)
        compare(squiggles(),[])
        mode.stop(state,'spell')
        config.data = data
        spell.checker = saved
    })
    await section("the nutshell prompt", async function ()
    {
        prompt = ked.nutshell.prompt
        saved = spell.checker
        spell.checker = fake(['helo'])
        spell.known.clear()
        compare(mode.isActive(prompt.state,'spell'),true)
        compare((prompt.susan != null),true)
        prompt.state.loadLines(['helo there'])
        await sleep(700)
        compare((((_89_28_=prompt.state.s.sul) != null ? _89_28_ : [])).filter(function (a)
        {
            return a.value[4] === '~'
        }).map(function (a)
        {
            return [a.x,a.y,a.value[1]]
        }),[[0,0,4]])
        prompt.state.loadLines([''])
        spell.checker = saved
    })
    await section("missing dictionary", async function ()
    {
        data = config.data
        config.data = Object.assign({},data,{spell:{dict:'xx_NODICT'}})
        bad = await spell.hunspell(['helo'])
        compare(bad,null)
        config.data = data
    })
}
toExport["spell"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3BlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc3BlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksWUFBTjs7T0FDTSxVQUFQO09BQVcsV0FBWDs7T0FDTyxZQUFaOztPQUNZLGFBQVo7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPOztTQUVoQixNQUFPOztxQkFBUTs7ZUFBVSxRQUFRLFlBQVksSUFBSSxNQUFNLGlCQUFROzswQkFBTSxFQUFLOzs7OztTQUUxRTs7OztzQkFBZ0IsTUFBTSxFQUFFLDhCQUFVLGlCQUFROztlQUFNLEVBQUUsTUFBTSxPQUFNO09BQUssY0FBSzs7Z0JBQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLE1BQU07Ozs7U0FFL0YsT0FBUSxNQUFLLEtBQUc7O1dBQVMsTUFBTSxhQUFhLEtBQUssYUFBYSxNQUFNLElBQUksY0FBSzs7Z0JBQU8sRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFOzs7Ozs7O1FBTXRFLFFBQW5CLE1BQU0sZUFBaUIsT0FBTyxFQUFFLElBQUksT0FBTyxFQUFFO1FBQ25CLFFBQTFCLE1BQU0sc0JBQXdCLFFBQVEsRUFBRSxJQUFJLE9BQU8sRUFBRSxJQUFJLE9BQU8sRUFBRTtRQUMvQyxRQUFuQixNQUFNLGVBQWlCLEtBQUssRUFBRTtRQUN1QixRQUFyRCxNQUFNLGlEQUFtRCxNQUFNLEVBQUUsSUFBSSxNQUFNLEdBQUcsSUFBSSxPQUFPLEdBQUc7UUFDdkQsUUFBckMsTUFBTSxpQ0FBbUMsTUFBTSxHQUFHO1FBQ1YsUUFBeEMsTUFBTSw0QkFBNEIsUUFBVSxNQUFNLEVBQUU7UUFDakIsUUFBbkMsTUFBTSwrQkFBaUMsTUFBTSxFQUFFLElBQUksTUFBTSxFQUFFLElBQUksTUFBTSxFQUFFOzs7O1FBSXZFLFFBQVEsTUFBTTtRQUNkLE1BQU0sVUFBVSxNQUFNLE9BQU87UUFDN0IsTUFBTSxNQUFNO2NBRVYsSUFBSSxLQUFLO1FBQ1gsTUFBTSxXQUFXLGlCQUFpQjtRQUNsQyxLQUFLLE1BQU0sTUFBTTtjQUNmLE1BQU07UUFFSSxRQUFaLGNBQWdCLEVBQUUsRUFBRSxJQUFJLEdBQUcsRUFBRTtRQUNMLFFBQXhCLE1BQU0sRUFBRSxJQUFJLEdBQUcsTUFBTSxHQUFLLE1BQU0sTUFBTTtRQUV0QyxNQUFNLGFBQWEsR0FBRztRQUN0QixNQUFNLE9BQU87Y0FDWCxNQUFNO1FBQ0ksUUFBWixjQUFnQixFQUFFLEVBQUU7UUFFcEIsS0FBSyxLQUFLLE1BQU07UUFDSixRQUFaO1FBRUEsTUFBTSxVQUFVOzs7O1FBSWhCLFFBQVEsTUFBTTtRQUNkLE1BQU0sVUFBVSxNQUFNO1FBQ3RCLE1BQU0sTUFBTTtjQUVWLElBQUksS0FBSztRQUNYLE1BQU0sV0FBVztRQUNqQixLQUFLLE1BQU0sTUFBTTtjQUNmLE1BQU07UUFDSSxRQUFaLGNBQWdCLEVBQUUsRUFBRTtRQUNwQixLQUFLLEtBQUssTUFBTTtRQUVoQixPQUFPLE9BQU87UUFDZCxPQUFPLE9BQU8sT0FBTyxVQUFVLE1BQUssT0FBTyxPQUFPO1FBQ2xELEtBQUssTUFBTSxNQUFNO2NBQ2YsTUFBTTtRQUNJLFFBQVo7UUFDQSxLQUFLLEtBQUssTUFBTTtRQUNoQixPQUFPLE9BQU87UUFFZCxNQUFNLFVBQVU7Ozs7UUFJaEIsU0FBUyxJQUFJLFNBQVM7UUFDdEIsUUFBUyxNQUFNO1FBQ2YsTUFBTSxVQUFVLE1BQU07UUFDdEIsTUFBTSxNQUFNO1FBRXdCLFFBQXBDLEtBQUssU0FBUyxPQUFPLE1BQU0sU0FBVztRQUN4QixTQUFkLE9BQU8sZUFBUztRQUVoQixPQUFPLE1BQU0sV0FBVztjQUN0QixNQUFNO1FBRW9GLG1CQUEzRixPQUFPLE1BQU0sRUFBRSw4QkFBVSxpQkFBUTs7bUJBQU0sRUFBRSxNQUFNLE9BQU07V0FBSyxjQUFLOztvQkFBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsTUFBTTthQUFTLEVBQUUsRUFBRTtRQUVwRyxPQUFPLE1BQU0sV0FBVztRQUN4QixNQUFNLFVBQVU7Ozs7UUFJaEIsT0FBTyxPQUFPO1FBQ2QsT0FBTyxPQUFPLE9BQU8sVUFBVSxNQUFLLE9BQU8sS0FBSztRQUNoRCxZQUFPLE1BQU0sVUFBVTtRQUNuQixRQUFKLElBQU07UUFDTixPQUFPLE9BQU8ifQ==
