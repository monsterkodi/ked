# nutshell

claude in a nutshell, the coconutshell: a place in ked to talk to claude and to see what claude does

## aim

- write prompts in ked: a full editor, return is a newline, unicode through uniko, no terminal quirks
- see everything that coco brings from claude (messages, events) in one place and keep it as a history
- the titlemsg is left to ked itself again: `↻ alt+R` after a rebuild, errors, hints, nothing from claude overwrites them

## names

- `nutshell` the whole view, the file `view/nutshell/nutshell.kode`
- `turns` the upper area, a `choices` of entries
- `prompt` the lower area, an `editor`
- in the session `nutshell▸…`, the posts `nutshell.…`

## layout

- at the bottom of the screen, full width, below title, dircol, funcol and editor: `ked.arrange` takes its rows off the editor
- clearly separated from the rest: its own background and a frame line on top (theme keys `nutshell.bg`, `nutshell.frame`)
- `turns` above `prompt`. the prompt grows with its lines up to a limit, turns takes the rest of the nutshell height
- not shown until needed: raised by `alt+cmd+c`, a message from claude shows it without taking the focus?
  hidden again with `esc` in the prompt (open: see below)
- a popup (finder, quicky ...) lays out over the editor area only, it must not cover the nutshell
- too small a screen: the nutshell takes at most half of the rows

## turns

- one entry per thing that happened: a message from claude, an event, a prompt that was sent
- an entry is a plain object `{text level symbol fg body time kind}`, the same fields the `message` post has today
  plus `time` and `kind`: `message` `event` `prompt` `ked`
- the drawing of one message (symbol, text, level colors from `theme.message`, the ellipsis) is taken out of `titlemsg`
  and shared: `titlemsg` shows its newest one, `turns` shows a list of them. one mechanism, two places
- newest at the bottom, the view follows unless scrolled up
- a long entry wraps (full wrap like the message tab), `body` is folded to its first line and opens on click:
  a message tab as today (`message.tab`) or inside the entry, to decide
- the entries are the history: the last ones (~200) are in the session `nutshell▸turns` and come back after a restart.
  the log keeps logging them as it does today

## prompt

- an editor: wrap on, `md` syntax, markd on, the novim and brckts modes as in any editor, uniko, no gutter, no minimap
- `alt+cmd+c` when the prompt has no focus: raise the nutshell, put the text in the prompt, focus the prompt. it never sends.
  the text is the same as today: the whole buffer of a note, else the selection or the cursor lines
  (`cocoTools.promptText`). an empty prompt is replaced, a non-empty one gets the text appended after a blank line
- `alt+cmd+c` in the prompt sends it. `ked.nextCocoTurnPrompt` moves into the prompt: the only one that talks to kitty
  through `coco.prompt`
- after sending: the text goes to turns as a `prompt` entry, the prompt is cleared, up and down on the first or last row
  walk through the prompts sent before
- the draft stays in the session like a note

## messages

- the split: what ked says to the user stays `post.emit 'message'` and the titlemsg.
  what comes from claude through coco (the `showMessage` tool, the `ked-events` plugin) is a turn: `post.emit 'nutshell.turn' entry`
- `showMessage` makes a `message` entry, with a body it is folded. the message tab for bodies stays, the entry opens it
- coco's own `claude window not found` and the like are `ked` entries, shown in the titlemsg too
- the log gets the title and the body once per entry, as now

## claude's answers

- the prompt goes into the claude window through kitty, the answer appears there, ked doesn't see it
- the events plugin knows when a turn ends (`session.state`): it can send the last assistant text with it,
  as a `message` entry with a body, so the answer lands in turns too. to decide, big

## open

- raise by key only, or also by a message from claude
- does `esc` in the prompt hide the nutshell, or only the focus goes back to the editor
- which claude window: the last one that called, shown in the nutshell frame
- the state of the turn (working, waiting for permission, done) from the events plugin as a symbol in the frame
- the prompt in the headless test ked: kitty is faked as in `test/coco.kode`
- where the nutshell goes later: the right side, a tab of its own
