󠀡󠀰󠀰󠀱󠀱󠁛󠀴󠀲󠀬󠀭󠀱󠀬󠀴󠀸󠀳󠁝<img src="./img/kode.svg" />

**kode** is a programming language that transpiles to JavaScript.

# control flow

### if

```kode
if  
    a ➜ X
    b ➜ Y
      ➜ Z
```
is a shortcut for
```kode
if      a then X
else if b then Y
          else Z
```

### switch

```kode
switch x
    1
    2 3   ➜ X
    'abc' ➜ Y
          ➜ Z      
```
is a shortcut for
```kode
switch x
    when 1,2,3 then X
    when 'abc' then Y
    else            Z
```

Each `when` ends on its own, no `break` needed.
`break` inside a `when` leaves the switch, not an enclosing loop.

### for

```kode
x = null
for a in x
    log 'never reached'
```

**kode** generates code that doesn't fail if x is not an array.

A `for` loop is never an implicit return value: it doesn't collect its results, use `map` or a list comprehension instead.

### for ◯

```kode
f = ◯->
    for ◯ chunk in stream()
        log chunk
```

`for ◯ x in y` is `for await (x of y)`: it waits for each item of an async iterable, a stream or an async generator.
`y` is iterated as it is, not through the list guard of a plain `for`. The variable is declared at the top of the function, no `const`.
Only the `in` form, a single variable or an array pattern (`for ◯ [a b] in y`), and only inside a `◯->` function: anything else is a compile error.

### ◯

`◯ x` and `await x` bind like `not`: the operand is the next value with its calls, properties and `?.` chain, operators after it are outside.

```kode
◯ f(x) ? 1 : 2      ▸ (await f(x) ? 1 : 2)
◯ a and ◯ b         ▸ await a && await b
a ? ◯ b : ◯ c       ▸ (a ? await b : await c)
◯ f a b             ▸ await f(a,b)
```

### generators

```kode
count = n ->
    for i in 1..n
        yield i
    'done'

relay = (next) ◯->
    result = yield* next()
    result
```

A function that contains `yield` or `yield*` is a generator: `->` becomes `function*`, `◯->` becomes `async function*`,
methods get their `*` (`*a ()`, `static async *b ()`). Only the innermost function counts: a `yield` in a nested function
makes that one the generator. `yield` alone yields nothing, `yield* g()` hands on every item of `g` and is the value `g` returns.
`yield` outside of a function is a compile error, and it is no name.

The implicit return still applies: the last expression is the generator's return value, which `yield*` hands to its caller.
A generator whose return value matters to someone else, like a streaming hook whose result an engine takes,
ends with a bare `⮐` unless it means to return something.

### each

```kode
obj each (k,v) -> [k,v]
obj each (v) -> v
```

The `each` operator takes an object, array or string on the left hand side and 
a function on the right hand side.
The function is called for each key/value, index/item, index/character pair.
A new object, array or string is build from the results and returned:

```kode
'hello'   each (c) -> c+c                                           ▸ 'hheelllloo'
[1,3]     each (i,v) -> [1-i,v*v]                                   ▸ [9,1]
{a:1,b:3} each (k,v) -> ['▸'+k, k+v]                                ▸ { '▸a': 'a1', '▸b': 'b3' }
```

If the function takes only one argument, 
it is the value/item/character and a single return value is expected.

### list comprehension

```kode
l = [1,2,3]
a = [x for x in l]                                                  ▸ [1,2,3]
a = (x for x in l)                                                  ▸ [1,2,3]
```

**kode** doesn't distinguish between round and square brackets around list comprehensions.

# classes

### constructor

```kode
class C
    @: ->
```

is a shortcut for

```kode
class C
    constructor: ->
```

### old school classes

**kode** gives you two choices for class definitions:

#### function

```kode
function ES5
    @: ->
    f: -> 1
```
```js
ES5 = (function ()
{
    function ES5 ()
    {}
    ES5.prototype["f"] = function ()
    {
        return 1
    }
    return ES5
})()
```

```kode
■ Supr □ Base  # Supr extends Base
```

#### class

```kode
class ES2015
    @: ->
    f: -> 1
```
```js
class ES2015
{
    constructor ()
    {}

    f ()
    {
        return 1
    }
}
```

Both forms can be used in the same module, but not in the same class hierarchy. 

# modules

### use

```kode
use ./utils ▪ kc ke        ▸ import utils from "./utils.js"
                             let kc = utils.kc
                             let ke = utils.ke

use ../kxk ◆ slash nfs     ▸ import slash from "../kxk/slash.js"
                             import nfs from "../kxk/nfs.js"
                             
use fs os                  ▸ import fs from "fs"
                             import os from "os"
```

### export

```kode
export ked                 ▸ export default ked;
export ▪ register shorten  ▸ export { register, shorten };
```

`export` alone is the default export. `export ▪` lists names for named exports, it takes only names.
Both can be in the same module.

### ◆dir & ◆file

```kode
log ◆file   ▸ [source file path]
log ◆dir    ▸ [source directory]
```

### ◆main

```kode
◆main
    log 'executed as a script'
```

The body only runs when the module is the one node was started with.

# commata

In **kode**, commata are optional almost anywhere.
Those are all valid expressions:

```kode
a = [ 1 2 3 ]
a = { b:1 c:2 d:3 }
a =   b:1 c:2 d:3
a =   b:[ c:2 'd' 3 ]
a = [ [1 2] [d:3] ]

test 'something' ->
    it 'should' ->

on 'event' @myCallback
```

#### operators

Operators - unlike calls - take only one argument:

```kode
not a and not b     ▸ !a && !b
empty x and valid y ▸ empty(x) && valid(y)
```

They are `not` `delete` `new` `noon` `copy` `clone` `empty`
`valid` `first` and `last`.

# misc

### ranges

```kode
for i in 0..2               ▸ i : [0,1,2]
    a = 1...3               ▸ a = [1,2]
for i in 3...0              ▸ i : [3,2,1]
for i in a...b              ▸ empty when a >= b
for i in a...b by -1        ▸ counts down from a
for i in 0..10 by 5         ▸ i : [0,5,10]
```

`..` includes the end, `...` excludes it.
Ranges with two number literals count in the direction they are written.
All other ranges only count up, unless a step is given with `by`.
`by` is only a keyword directly after a range in a `for`; elsewhere it is a plain name.

### slices

```kode
a = [1 2 3 4]
a[1..2]                     ▸ [2,3]
a[1...2]                    ▸ [2]
a[1..]                      ▸ [2,3,4]
a[1...]                     ▸ [2,3]
a[..1]                      ▸ [1,2]
a[..]                       ▸ [1,2,3,4]
a[...]                      ▸ [1,2,3]
a[1..-1]                    ▸ [2,3,4]
'hello'[1...]               ▸ 'ell'
```

A range inside an index slices arrays and strings, with the same `..` and `...` as ranges.
A missing start is the first element, a missing end or `-1` is the last one,
so `a[..]` is a copy and `a[...]` drops the last element.

### destructuring

```kode
[a b] = [1 2]               ▸ a = 1, b = 2
{a b} = o                   ▸ ;({a, b} = o)
{a:x b} = o                 ▸ x = o.a, b = o.b
```

Object destructuring is passed through to JS as is, so the right side is evaluated once.
Only names and renames are allowed between the braces, and only as a statement.

### spread and rest

```kode
Math.max nums…              ▸ Math.max(...nums)
a = [x ys… z]               ▸ [x, ...ys, z]
f = (a b…) -> g b…          ▸ function (a, ...b) { return g(...b) }
f = args... -> log args…    ▸ args... is the same as args…
```

`…` (one character, not `...`) goes after what it spreads and binds to its left,
so spaces don't matter: `[a … b]` is `[...a, b]`.
It works in call arguments and array literals, and on the last parameter as a rest parameter.
Strings spread into their characters (code points): `['ab'…]` is `['a', 'b']`.
Spreading a number, boolean, regex or `null` (`1…`) is an error: ranges are written `1..5`.

### empty

```kode
empty [] and empty {} and empty '' and empty null and empty NaN     ▸ true
empty 0 or empty 'a' or empty [null] or empty Infinity              ▸ false
```

Returns true for null, undefined, NaN and empty array, object or string.

### valid

```kode
valid 0 and valid 'a' and valid [null] and valid Infinity           ▸ true
valid [] or valid {} or valid '' or valid null or valid NaN         ▸ false
```

### first & last

```kode
first [1 2 3]   ▸ 1
last [1 2 3]    ▸ 3
```

They are operators when an operand follows. Anywhere else, in assignments, parameters, `for` variables, destructuring and `use` items, they are plain variable names:

```kode
last = 3
last + 1        ▸ 4
f = (first) -> first
```

`last [1 2]` and `last a` stay the operator even when a variable `last` exists. A bare `last` that is declared nowhere in the file is still an error.

The same holds inside an implicit object: `send a:first b:x` is `send({a:first({b:x})})`, the rest of the line becomes the operand.
Don't name a variable `first` or `last` when it is used as a value in front of more arguments.

### negative indexing

```kode
"abc"[-2]       ▸ 'b'
[1,2,3][-2]     ▸ 2
```

### ternary

```kode
false ? 1 : 2   ▸ 2
```

### existence

```kode
a?              ▸ a != null
a.b?            ▸ a.b != null
a?.b            ▸ a != null ? a.b : undefined
a?[0]           ▸ a != null ? a[0] : undefined
a? b            ▸ typeof a === 'function' ? a(b) : undefined
x = a ? b       ▸ x = a != null ? a : b
a ?= b          ▸ a = a != null ? a : b
```

A `?` glued to its left side checks for `null` and `undefined`. Alone it is a boolean,
before `.` or `[` it guards the access, and before arguments it calls only functions.
With a space and a right side, `a ? b` is the default value of `a`, and `a ? b : c` the [ternary](#ternary).
`0`, `''` and `false` exist, so `0 ? 5` is `0`.

Builtins that want a number or a list reject a bare `a?`:
`ceil a?` and `last a?` are errors, `ceil a?.b` and `empty a?` are fine.

### copy & clone

```kode
a = copy b      # shallow copy of b
a = clone b     # deep copy of b
```
Only plain Objects, Arrays and Strings are copied. Functions, Maps, Sets, etc. are not copied.

### eql

```kode
a eql b        # deep comparison
```

Does a deep comparison of its operands. 
Only plain Objects, Arrays and Strings are compared.

### is

```kode
1 is 'number' and '' is 'string' and {} is Object and [] is Array   ▸ true
1 is Number or '' is String or [] is 'array'                        ▸ false
```

`is` is a shortcut for `typeof` and `instanceof`. 
The first is used, when the right hand side is a string.

#### is num 

```kode
"0xFF" is num and "-4.536" is num and 42 is num                     ▸  true
```

`is num` does a string coercion via `parseFloat` in the test.

#### is str

```kode
'' is str and "a" is str and new String("abc") is str               ▸  true
```

`is str` checks both, type == 'string' or instanceof String.

#### is obj

```kode
{} is obj and new Object() is obj                                   ▸  true
null is obj or new Map() is obj or [] is obj                        ▸  false
```

`is obj` evaluates to true for plain Objects only.

#### is arr

```kode
[] is arr and new Array() is arr                                    ▸  true
null is arr or new Set() is arr or {} is arr                        ▸  false
```

# output

### console

```kode
log 'hello'     ▸ hello
error 'world!'  ▸ world!
```

Simple shortcuts for `log`, `warn` and `error` methods of `console`.

### noon

```kode
s = noon a:1 b:2
log s           ▸ a   1
                ▸ b   2
```

Operator that converts argument into string in [noon](https://github.com/monsterkodi/noon) notation.
Handles recursion, unlike `JSON.stringify`.

### ansi colors

```kode
log Y5(r2('warning!')) ▸ output in dark red on bright yellow
```

**kode** injects color functions if it discovers calls with names like `R1` or `g8`.
Color functions: 'r' 'g' 'b' 'c' 'm' 'y' 'w' for foreground (uppercase for background) and a number between 1 and 8.


# debugging

### dbg

```kode
myObj = a:1 b:2 c:d:3
dbg myObj                       ▸ file.kode:2:0 myObj
                                ▸ a   1
                                ▸ b   2
                                ▸ c
                                ▸     d   3
dbg '1st' 0 '2nd' myObj.c       ▸ file.kode:7:0
                                ▸ 1st 0 2nd d   3
```

Logs file and position followed by arguments in [noon](https://github.com/monsterkodi/noon) notation.
If first argument is an identifier, appends its name to the file position.

### assert

```kode
f = (a) -> ▴ a ; a              ▸ file.kode:1:11 ▴ assert failed! a
▴ 'good' f(1)                     
▴ 'bad'  f(0)                   ▸ file.kode:3:0 ▴ bad f(0)
▴ f(0) 'bad'                    ▸ file.kode:4:0 ▴ bad f(0)
```

Logs file position, message and condition code if condition isn't truthy. 
If message is omitted, 'assert failed' will be used.
The message is a string literal and can come first or last.
`▴` checks one value and starts a statement: `▴ f a` is two values and an error, write `▴ f(a)`.
It only logs, it doesn't throw.

# profile

```kode
●▸ sunny times

fun = ->                              
    ● funny times                     
    Math.sqrt x for x in 0..100000    
                                      
fun() for i in 1..2     ▸ funny times 12 ms
                        ▸ funny times 11 ms
●▪ sunny times          ▸ sunny times 26 ms
```

Logs time difference between matching `●▸` `●▪` pairs.

`●` is a shortcut that can be used in functions: `●▪` is inserted automatically before the function returns.

# tests 

**kode** comes with its own testing framework

```kode
▸ test
    ▸ sub test
        something      ▸ result
        something else ▸ other result
```

If the `▸` has nothing on its left hand side, it denotes a test section.
Otherwise the expressions on both sides are compared.

# parens

In **kode**, `( )` has these uses:

```kode
g(b)              # a call, glued to the callee
(a b) ->          # function parameters
(a + b) * 2       # grouping operators
max 1 (count ? 1) # grouping operator expression arguments
```

and list comprehensions, which are rarely used.

Parens are never a scope for a list of expressions.
`(g b)` and `a (b)` mean nothing in **kode**, they are compile errors:

```kode
f a (b)       ▸ did you mean a(b)?
f a (g b)     ▸ did you mean a(g b)?
x = (g b)     ▸ did you mean [g b]?
```

#### calls without parens

```kode
f a b     ▸ f(a, b)
f a, b    ▸ f(a, b)
f(a, b)   ▸ f(a, b)

f a(b)    ▸ f(a(b))
f(a(b))   ▸ f(a(b))
```

only in top-level function calls can the parens be omitted. 

An operator inside an argument list does not end the argument list:

```kode
f a b         ▸ f(a, b)
f a and b     ▸ f(a && b)
f a b and c   ▸ f(a, b && c)
```

```kode
f('op') and b != 'op='   ▸ f('op') && b !== 'op='
```

#### parameters without parens

Directly after `=`, and after a `key:` in objects and classes, the words before `->` are parameters:

```kode
f = a b -> a + b        ▸ f = function (a, b) { return a + b }
f = a=1 b... -> b       ▸ f = function (a = 1, ...b) { return b }
@m = a b => a           ▸ this.m = (function (a, b) { return a }).bind(this)
o = k: a b -> a         ▸ o = {k:function (a, b) { return a }}
class C
    m: a b -> a         ▸ m (a, b) { return a }
```

Everywhere else the words are a call, and the `->` is its last argument, a function without parameters:

```kode
a b c -> d              ▸ a(b, c, function () { return d })
g x a b -> a            ▸ g(x, a, b, function () { return a })
x = [a b -> a]          ▸ x = [a, b, function () { return a }]
```

So a call that takes a callback can't follow `=` without parens around the callback's parameters:

```kode
x = g a -> a            ▸ x = function (g, a) { return a }
x = g (a) -> a          ▸ x = g(function (a) { return a })
x = g a (b) -> b        ▸ x = g(a, function (b) { return b })
```

A default value that is a call needs the parens and has to be the last parameter:

```kode
f = (b a=g(1)) -> a     ▸ f = function (b, a = g(1)) { return a }
```

# reporting

Agents: report every **kode** crash and silent mis-compile to the user at the end of your turn.
