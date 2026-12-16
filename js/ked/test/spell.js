var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var bad, data, editor, fake, prompt, saved, squiggles, state, words, _89_28_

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

fake = function (bad)
{
    return function (words)
    {
        return Promise.resolve(new Set(words.filter(function (w)
        {
            return _k_.in(w,bad)
        })))
    }
}

squiggles = function ()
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

words = function (text, md = false)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3BlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc3BlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVM7SUFBTTtJQUFLO0lBQUs7O09BQ2hCLFdBQVo7O09BQ1ksWUFBTjs7T0FDTSxVQUFQO09BQVcsV0FBWDs7T0FDTyxZQUFaOztPQUNZLGFBQVo7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPOztBQUVoQixpQkFBTzs7cUJBQVE7O2VBQVUsUUFBUSxZQUFZLElBQUksTUFBTSxpQkFBUTs7MEJBQU0sRUFBSzs7Ozs7QUFFMUU7Ozs7c0JBQWdCLE1BQU0sRUFBRSw4QkFBVSxpQkFBUTs7ZUFBTSxFQUFFLE1BQU0sT0FBTTtPQUFLLGNBQUs7O2dCQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNOzs7O0FBRS9GLGtCQUFRLE1BQUssS0FBRzs7V0FBUyxNQUFNLGFBQWEsS0FBSyxhQUFhLE1BQU0sSUFBSSxjQUFLOztnQkFBTyxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUU7Ozs7Ozs7UUFNdEUsUUFBbkIsTUFBTSxlQUFpQixPQUFPLEVBQUUsSUFBSSxPQUFPLEVBQUU7UUFDbkIsUUFBMUIsTUFBTSxzQkFBd0IsUUFBUSxFQUFFLElBQUksT0FBTyxFQUFFLElBQUksT0FBTyxFQUFFO1FBQy9DLFFBQW5CLE1BQU0sZUFBaUIsS0FBSyxFQUFFO1FBQ3VCLFFBQXJELE1BQU0saURBQW1ELE1BQU0sRUFBRSxJQUFJLE1BQU0sR0FBRyxJQUFJLE9BQU8sR0FBRztRQUN2RCxRQUFyQyxNQUFNLGlDQUFtQyxNQUFNLEdBQUc7UUFDVixRQUF4QyxNQUFNLDRCQUE0QixRQUFVLE1BQU0sRUFBRTtRQUNqQixRQUFuQyxNQUFNLCtCQUFpQyxNQUFNLEVBQUUsSUFBSSxNQUFNLEVBQUUsSUFBSSxNQUFNLEVBQUU7Ozs7UUFJdkUsUUFBUSxNQUFNO1FBQ2QsTUFBTSxVQUFVLE1BQU0sT0FBTztRQUM3QixNQUFNLE1BQU07Y0FFVixJQUFJLEtBQUs7UUFDWCxNQUFNLFdBQVcsaUJBQWlCO1FBQ2xDLEtBQUssTUFBTSxNQUFNO2NBQ2YsTUFBTTtRQUVJLFFBQVosY0FBZ0IsRUFBRSxFQUFFLElBQUksR0FBRyxFQUFFO1FBQ0wsUUFBeEIsTUFBTSxFQUFFLElBQUksR0FBRyxNQUFNLEdBQUssTUFBTSxNQUFNO1FBRXRDLE1BQU0sYUFBYSxHQUFHO1FBQ3RCLE1BQU0sT0FBTztjQUNYLE1BQU07UUFDSSxRQUFaLGNBQWdCLEVBQUUsRUFBRTtRQUVwQixLQUFLLEtBQUssTUFBTTtRQUNKLFFBQVo7UUFFQSxNQUFNLFVBQVU7Ozs7UUFJaEIsUUFBUSxNQUFNO1FBQ2QsTUFBTSxVQUFVLE1BQU07UUFDdEIsTUFBTSxNQUFNO2NBRVYsSUFBSSxLQUFLO1FBQ1gsTUFBTSxXQUFXO1FBQ2pCLEtBQUssTUFBTSxNQUFNO2NBQ2YsTUFBTTtRQUNJLFFBQVosY0FBZ0IsRUFBRSxFQUFFO1FBQ3BCLEtBQUssS0FBSyxNQUFNO1FBRWhCLE9BQU8sT0FBTztRQUNkLE9BQU8sT0FBTyxPQUFPLFVBQVUsTUFBSyxPQUFPLE9BQU87UUFDbEQsS0FBSyxNQUFNLE1BQU07Y0FDZixNQUFNO1FBQ0ksUUFBWjtRQUNBLEtBQUssS0FBSyxNQUFNO1FBQ2hCLE9BQU8sT0FBTztRQUVkLE1BQU0sVUFBVTs7OztRQUloQixTQUFTLElBQUksU0FBUztRQUN0QixRQUFTLE1BQU07UUFDZixNQUFNLFVBQVUsTUFBTTtRQUN0QixNQUFNLE1BQU07UUFFd0IsUUFBcEMsS0FBSyxTQUFTLE9BQU8sTUFBTSxTQUFXO1FBQ3hCLFNBQWQsT0FBTyxlQUFTO1FBRWhCLE9BQU8sTUFBTSxXQUFXO2NBQ3RCLE1BQU07UUFFb0YsbUJBQTNGLE9BQU8sTUFBTSxFQUFFLDhCQUFVLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTTtXQUFLLGNBQUs7O29CQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNO2FBQVMsRUFBRSxFQUFFO1FBRXBHLE9BQU8sTUFBTSxXQUFXO1FBQ3hCLE1BQU0sVUFBVTs7OztRQUloQixPQUFPLE9BQU87UUFDZCxPQUFPLE9BQU8sT0FBTyxVQUFVLE1BQUssT0FBTyxLQUFLO1FBQ2hELFlBQU8sTUFBTSxVQUFVO1FBQ25CLFFBQUosSUFBTTtRQUNOLE9BQU8sT0FBTyJ9
