var c, i, name, row

import klor from "../js/kxk/klor.js"

for (i = 1; i <= 8; i++)
{
    row = ''
    var list = ['W','R','G','B','C','M','Y']
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        c = list[_a_]
        name = c + i
        row += klor[name](klor[name.toLowerCase()]('\x1b]66;s=3; ' + name + ' \x07'))
    }
    console.log(row + '\n\n')
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29sb3JzLmpzIiwic291cmNlcyI6WyJrb2xvcnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FBZ0IsV0FBTjs7S0FFTixJQUFLLFFBQUc7O0lBQ1IsTUFBTTtnQkFDSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTs7O1FBQTlCO1FBQ0EsT0FBTyxJQUFJO1FBQ1gsT0FBTyxLQUFLLE1BQU0sS0FBSyxLQUFLLGVBQWUsa0JBQWtCLE9BQU87O0lBQ3hFLFlBQUksTUFBTSJ9
//# sourceURL=kolors.kode
