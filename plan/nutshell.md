# nutshell

claude in a nutshell, the coconutshell: a place in ked to talk to claude and to see what claude does

## aim

- write prompts in ked: a full editor, return is a newline, unicode through uniko, no terminal quirks
- see what coco brings from claude (messages, events) and what ked wants to say, in one place, kept as a history
- take it in steps, nothing is planned ahead of the phase we are in

## names

- `nutshell` the whole view, the file `view/nutshell/nutshell.kode`
- `turns` the upper area, a `choices` of bubbles
- `prompt` the lower area, an `editor`
- in the session `nutshell▸…`, the posts `nutshell.…`

## layout

- at the bottom of the screen, full width, below title, dircol, funcol and editor: `ked.arrange` takes its rows off the editor
- clearly separated from the rest: its own background and a divider line on top (theme keys `nutshell.bg`, `nutshell.frame`)
- the divider is empty. on hover and while resizing it shows a dashed line like the dircol and funcol borders do, horizontal
- `turns` above `prompt`. the prompt grows with its lines up to a limit, turns takes the rest of the nutshell height
- not raised by anything but the keys. no auto-raise on messages from claude
- popups stay as they are, they may cover the nutshell. to judge when it is in use

## keys

- `alt+cmd+c` raises the nutshell and focuses the prompt. with a selection it replaces the prompt with it, undoable.
  without a selection the prompt stays and the cursor goes to the end of its last line. a note still gives its whole buffer
  the text is as today: the whole buffer of a note, else the selection or the cursor lines (`kedmcp.promptText`)
- `alt+cmd+c` with the prompt focused moves the focus to the turns. `cmd+return` sends the prompt
- `cmd+return` sends it too, only while the prompt is focused, otherwise the editor keeps its own `cmd+return`
- the prompt never sends the same text twice: after a send the text is remembered until the prompt changes
- `ctrl+alt+cmd+c` appends the text to the prompt after a blank line without raising and without the focus
- the size has three states (`nutshell.sizeState`): `normal`, `max` (`limit Infinity`) and `min` (2 rows). `setSize target` goes to one of them,
  leaving `normal` remembers the height (`@unmaxed`), going back restores it, `nutshell.height` from the config when it got out of normal by a drag.
  a drag or `resizeBy` forgets the remembered height
- `toggleMaximized dir` loops the states: `ctrl+cmd+right` and `ctrl+alt+cmd+c` in the prompt go normal ➜ max ➜ min ➜ normal,
  `ctrl+cmd+left` goes the other way. they work with any focus while the nutshell is visible
- `ctrl+cmd+up` and `ctrl+cmd+down` make the nutshell one row taller or shorter (`resizeBy`)
- the title is a `dropdown` (`titleDrop`) in front of the nutshell's mouse items, its value the claude session, its label the title.
  a click lists the sessions of claude's project (`coco.sessionList`: `sessions.list` of the project dir, newest first, named by their
  title or first prompt, without the ones nobody prompted and the ones another live claude runs). picking one types `/resume <id>`
  into claude (`coco.resumeSession`), not while claude works. the plugin announces the resumed transcript on `session.load`,
  the feed follows it. equal titles get a number. the list gives the focus to the prompt when it closes.
  alt+click in `normal` maximizes, shift+click minimizes, alt/shift+click in `max` or `min` restores the remembered size (`onTitleClick`)
- `shift+alt+cmd+c` shows and hides the nutshell
- `esc` doesn't hide it
- `esc` in the prompt without a selection or extra cursors gives the focus back to the view that had it (`view.returnFocus`),
  see the focus history below. with a selection it clears the selection first
- `ked.nextCocoTurnPrompt` moves to the nutshell: the prompt is the only one that talks to kitty through `coco.prompt`

## turns

- the first phase: message bubbles only, one line each, the way the title shows one
- one message is a `msg` view (`view/base/msg.kode`, extends `bubble`): the title owns one, `turns` owns a list. one mechanism, two places, the display matches
  - its `type` (a key of `theme.message`) decides the icon (`icons`) and the colors (`theme.message`), hovering brightens the bubble (`msg.HOVER`),
    a click emits the `action` `click`. `msg.parse` turns the arguments of the `message` post into the fields `{text type symbol fg body timeout}`,
    `symbol` and `fg` override the icon of the type for one message. the owner keeps its own data in `msg.item`
  - a body is the text itself or a `ref` the owner fetches it with. the `timeout` only counts in the title
- the same message may go to both views, there is no rule which message goes where. whoever wants it in turns posts it
- turns listens to `nutshell.message` and holds a list of `msg` views, `turns.entries()` are their plain data for the session.
  newest at the bottom, the view follows unless scrolled up. when the turns change height (the prompt grows or shrinks, a resize)
  `turns.keepBottom` keeps the absolute bottom row in place, clamped to the top and the end
- a bubble with a body expands inline on click: the body below the clicked bubble, all later bubbles move down.
  a second click folds it. multiline texts of bubbles come in a later phase.
  asks and answers arrive expanded (`turns.OPEN_TYPES`), a click folds them. the restored history opens them too, the open state is not stored
- turns is a readonly editor (`turns□editor`, with wrap, mouse, scrollbar and markd), the way the delta panes are: the messages stay in `turns.msgs`,
  `turns.sync` turns `rowList()` into the text of the state in `turns.loadRows`
  - a bubble is an empty line, its msg view is laid out and drawn over it in `postDraw` (a hook of the draw base class). the body marker `▸` `▾` is `msg.mark`.
    turns hands the mouse events to the msgs it shows, which gives hover and click. bubbles are cut to the width with `…`
  - a body row is its wrapped line indented by `turns.INDENT`, colored per cell like before
  - cursors, selection, copy, word and line moves, wheel and scrollbar are the editor's. the cursor stays on its message when rows change.
    a new message moves the view to the bottom, and the cursor to the last row when it was there or turns has no focus
  - `return` on a bubble or one of its body rows folds or unfolds it (`turns.onKey`), a click on the bubble does too and also sets the cursor.
    a toggle does not reload the text, `turns.spliceRows` inserts or removes the body rows with `state.setSegls` and splices `items` and the syntax colors.
    an expand scrolls from the view before it as little as needed to show the whole body (`turns.revealRows`), the title wins when the body is taller than the turns
  - focus follows the mouse like in every editor. while turns has the focus the nutshell routes the keys to it, `esc` gives the focus back
  - a sync replaces the text, so it drops a selection. the selection of the bubble text includes the padding spaces of the bubble
  - `▾` inside a kode string is dropped by the renderer (the assert marker), tests build it with `String.fromCharCode 0x25be`
- the history in the session `nutshell▸turns`, the last `turns.MAX` messages, comes back after a restart
- the turns belong to one claude session, saved as `nutshell▸claude`. restored turns are held until coco posts `coco.session`
  for the same session, another session drops them. when the feed moves to another session the turns are cleared
- later: a dense mode, one line at the bottom like a very wide bottommsg, the last bubbles move out of turns into it

## prompt

- an editor: wrap on, `md` syntax, markd on, the usual modes, uniko, no gutter, no minimap
- the draft stays in the session like a note
- after sending the text goes to turns as a bubble, the prompt is cleared

## step 3 as built

- `view/nutshell/prompt.kode` is an `editor` with wrap, mouse, brckts and markd, `md` syntax, no gutter, no minimap, color `nutshell.prompt`, `nutshell.promptFocus` while it has the focus (the task bubble bg). its text starts in the column of the turns body texts (`1 + turns.INDENT`), the padding left and right is filled with `prompt.bgColor()` by the nutshell
- the nutshell gives it the bottom rows: as many as the wrapped text needs, at most `nutshell.maxAutoExpandRows`, turns takes the rest
- `ked.nextCocoTurnPrompt`: with the prompt focused it is `nutshell.send()`, else `nutshell.fill text` (raise, replace undoably, focus)
- `ked.appendCocoPrompt` (ctrl+alt+cmd+c) is `nutshell.append text`
- send: cleaned text, refused when empty, without coco, or when it equals `nutshell.lastSent`. it emits `coco.prompt`, adds a `❯` bubble
  to turns (a multi-line prompt as the body) and clears the prompt. the focus stays
- hiding the nutshell gives the focus back to the editor

## focus history

- ked records every focus change: `ked.focusHistory`, the last names before the current one (`FOCUS_HISTORY`), newest last, without duplicates
- `view.returnFocus()` posts `focus.return`, ked focuses the newest name that is not the caller and is still a visible view
  (`view.available name`, from `view.registry`), else `editor`. the change itself pushes the caller, so esc and the key that opened it toggle
- there is no borrowFocus: `grabFocus` already is one, the history is automatic. the shelf's own `prevFocus` and the many
  `post.emit 'focus' 'editor'` of the popups can move to `returnFocus` one by one

## config

the defaults are in the code, next to where each value is read

- `nutshell.height`: the rows when raised, between `minHeight` and `maxHeight`
- `nutshell.minHeight`: the least rows, for the config height and the drag
- `nutshell.maxHeight`: the most rows, for the config height and the drag, never more than the screen rows: at full height the divider is in the top row, over the title, and the editor gets 0 rows. no limit by default
- `nutshell.maxAutoExpandRows`: the rows the prompt grows to, then it scrolls
- `nutshell.maxMessageRows`: the most body rows of a message, then `… N more lines`
- `nutshell.spinnerFps`: the frames per second of the spinner, read when a turn starts
- `nutshell.promptSaveMs`: the milliseconds between saves of the unsent prompt into the session, 1000 by default, at least 50, read when the nutshell is restored
- `nutshell.spinnerFollowsAction`: the spinner takes the colors of the running tool's bubble, read every frame
- `nutshell.spinner.animation.<key>`: the animation per tool or bubble type, see the spinner
- the heights are read on every layout, so a change in the config file is live
- the turns keep one cell of margin on the left, the scrollbar takes the right one

## steps

next, top priority: the turns of every claude session in a map, `nutshell▸claudes` {session: turns}.
today one slot (`nutshell▸turns` + `nutshell▸claude`): a switch to another session clears the turns and going back shows nothing.
with the map a `coco.session` shows the turns of that session and keeps the others, pruned to a few recent sessions.

1. the shared message view: done, `view/base/msg` replaces `msgbubble` and `titlemsg`. the title keeps the timer, the log and the click
2. done: `view/nutshell/nutshell.kode` (divider row, theme `nutshell.bg/frame/hover`, its height from the config,
   `ked.arrange` takes its rows off the editor and the columns, `shift+alt+cmd+c` or the post `nutshell.toggle`, `nutshell▸active` in the session)
   and `turns.kode` (the list, wheel scroll, follows the newest). the `showMessage` tool posts `nutshell.message` too.
   the original step: `turns` with `nutshell.message`, and the layout in `ked.arrange`
3. done: the prompt and the keys, see above
4. the session part is done: `nutshell.save()` at shutdown writes `nutshell▸turns`, `draft` (the prompt text),
   `sent` (the guard against a second send), `active`, `height` and `focus` (the prompt had it). empty values remove their key.
   `nutshell.restore()` runs in `ked.startup` after the tabs, `restoreFocus()` at the very end, so the prompt gets the focus back
   after the editor loaded its file. the session is read in `startup`, after it is loaded: the constructor is too early.
   two traps: a new ked process only merges `files`, `editor` and `novim` of the old session itself, everything else needs a `session.merge`
   listener (`nutshell.onSessionMerge`), and noon writes an `undefined` value as the text `undefined`, so `turns.entries()` leaves
   missing fields out and `turns.sanitized` checks every field on restore
   the inline body is done too: a bubble with a body shows `▸` (`▾` open) after it, a click opens the body below it, a second click folds it.
   `turns.rowList()` is the flat list of bubble rows and body rows, scrolling counts those rows. a body is wrapped to the width,
   tabs are replaced, at most `nutshell.maxMessageRows` lines are shown and then `… N more lines`. `turns.bodyOf msg` is the one place that gets a body,
   so a reference into the transcript can replace the string later. the open state is not stored in the session
   the transcript feed: `coco/sessions.kode` reads the jsonl transcript claude writes (`~/.claude/projects/<mangled cwd>/<session>.jsonl`)
   and turns prompts (❯), answers (❮, the first text block) and tool calls (⚙) into messages. a message carries a `ref` {file offset length kind id
   resOffset resLength}, the bytes of its entry, and `turns.bodyOf` reads the full text from the file only when a bubble is expanded,
   a tool body is the input plus the result. thinking, meta entries, sidechains and the ked tools are skipped.
   `coco.follow cwd session` (from the bridge hello, the session is claude's `CLAUDE_CODE_SESSION_ID`) polls the transcript of that session,
   the newest transcript of the project when there is no session or no such file. it starts at its end and reads a new
   file from its start. while it feeds, `nutshell.send` doesn't add its own prompt bubble. the hook plugin no longer sends `tool:` messages.
   an expanded body is a list of parts `{text ext}` (`sessions.partsOf ref`), each one highlighted by kulur with its own language:
   a Bash command is `sh`, Edit and Write take the language of the file for the code and `txt` for the path, a prompt or an answer is `md`,
   other tools show their input as `json`. the result of a Bash command is `txt` unless the command reads a file with a known extension
   (`cat head tail nl bat less sed awk`) or the output is json. the wrapped rows with their colors are cached on the message (`bodyRows`)
   and dropped when it folds. bodies without a transcript reference are md and keep the level color for their plain text
   the turns have a scrollbar (`view/base/scroll`, turns act as its state) in the right margin column, a drag scrolls the bubble rows.
   return in the prompt sends when the cursor sits in a blank last row below another blank row (`nutshell.blankEnd`), so a single
   blank line between paragraphs still works
   open: keep the read position over a restart, replay and lookup of older sessions, a dense mode
5. done: drag resizing. a horizontal `resizer` is the divider row, a dashed `╌` line shows on hover and while dragging.
   the divider follows the mouse: the height is the screen rows below it, between `minHeight` and `maxHeight`.
   the height is kept in `nutshell▸height` of the session and wins over `nutshell.height` of the config
6. the tool calls of claude go to the nutshell only, as `⚙` bubbles titled `Edit a.kode`, `Bash list files` (`sessions.toolTitle`, no `tool:` prefix).
   they come from the `tool.run` event first, the feed's bubble takes their place, see live bubbles.
   `showMessage` still takes `nutshellOnly` for messages that belong in the turns and not in the title
7. the delta bubble: the files claude changed in a turn, see below

## delta bubble

- one `delta` bubble per turn with file changes, inserted before the last answer of the turn (after the last prompt), else appended
- collapsed: the base names of the changed files, space separated, cut with `…`. not in `OPEN_TYPES`
- expanded: the rows of the solo delta with deleted lines (`belt.singleRowsForPatch patch true`):
  differfile headers over the file rows, syntax colors, add/del backgrounds, emph spans, the new line numbers in the indent
- the source is the transcript only, not git: the results of Edit and Write (`toolUseResult` with `filePath` and `structuredPatch`)
  between two `system`/`turn_duration` entries. a new prompt with pending edits flushes them too (interrupted turns)
- the transcript doesn't keep every original: `originalFile` is null for most Edits. so the diff is made when the turn ends:
  the final text (the content of a Write or the file on disk) is walked back through the structured patches of the turn
  (an `originalFile` checks that step), the start and final texts go through `git diff --no-index`.
  a patch that doesn't fit the text falls back to the hunks of the edits as they are.
  that happens for old turns of a transcript read from its start: the files on disk moved on
- the diff text is the `body` of the message and `root` the cwd of the entry, both are stored in the session.
  paths inside the root are relative, others absolute
- `coco/dodo` makes the diff, `sessions` collects the edits and emits the message
- `gamma` has static functions for the syntax spans, row backgrounds and emph spans of drows, used by gamma and turns
- `draw.rowBg` and `draw.bgSpans` are hooks of the editor that default to the modes, turns overrides them for its delta rows
- return on a delta row opens the file at the nearest new line, on the bubble it toggles. the file header crumbs and bubble act like in the differ
- not shown: changes made through Bash, the edits of the user

## edit runs

- Edit and Write calls of the same file in a row are one bubble: the first call's, the later ones join its run.
  any other bubble in between (read, bash, answer, prompt, delta) starts a new one, hidden entries (thinking, ked tools) don't
- no count in the title, the user doesn't want that detail
- when the result of an edit arrives, the reader makes the diff of the run so far (`dodo.turnDiff` with the run's ops)
  and queues an update `{update:id body root}` for the run's bubble. `reader.takeUpdates()`, `coco.pollFeed` posts them as `nutshell.update`
- every tool result of a bubble also queues `{update:id resOffset resLength}`: turns copies the ref of a message,
  so before this a result that came in a later poll than its call never reached the bubble
- `turns.onUpdate` finds the bubble by its tool id, sets the ref offsets, the body and the root, and drops the cached rows
- an edit or write bubble with a diff body is drawn with the delta rows (`turns.isDiff`). until then, or when no edit of the run succeeded,
  it shows the old and new strings from the call. a failed or denied edit adds nothing to the diff

## md bodies

- every md part of a body (answers, prompts, the bodies of `showMessage`) is drawn by markd, turns has the `markd` feature
- turns colors its rows by classes: each part is dissected on its own, without the indent, `syntax.setSpans turns.dissAt` shifts the spans by `INDENT`.
  color runs (`syntax.setColors`) only where a row has no classes: the line numbers of delta rows, plain rows, and the plain text of a body without a language, which keeps the level color
- markd asks `syntax.lineExt li` instead of the ext of the file, turns answers it per row (`turns.extAt`). fences and tables are only found inside one md part
- turns is readonly, so markd reveals no raw lines there. copy still gets the raw markdown
- no heading scale in turns: the ext of its syntax is not md
- the bubble titles of prompts and answers go through `markd.visibleText`: the first line without its markup
- the last answer of a turn gets the symbol `icons.final` (U+F075): at `turn_duration` the reader queues `{final file offset}`,
  `turns.onUpdate` finds the answer by its ref and sets its symbol, the session keeps it
- an expanded body of an ask, task or answer ends with a blank row (`turns.SPACED_TYPES`), it belongs to the message and folds with it
- code blocks keep the nutshell background in the indent, except its last `turns.CODE_PAD` columns: a padding of block background before the code

## spinner

- `view/nutshell/spinner.kode` sits left of the top prompt row, in the indent minus one cell on each side
- `spinner.animations` is a dictionary of pure functions `{step t cols colors} -> cols × {char fg}`. `colors` is the palette
  [head body tail], the animation doesn't know where it comes from, nor is it tied to a character set.
  `spinner.braille dots cols colors` is a helper for braille animations: `[x y level]` dots on the 2·cols × 4 canvas, level indexes the palette,
  a cell gets the brightest level of its dots
- `comet`: a short trail of dots runs clockwise around the edge. `bolide`: the comet twice as thick, each dot also lights its inward neighbor. `pulse`: a ring runs out from the middle.
  `raider`: a bar on the middle rows sweeps left and right with a fading tail. `radar`: a front turns around the middle of the rectangle,
  every dot lit by its angle behind the front, brighter the closer
- the animation: `nutshell.spinner.animation.<key>`, key the lowercased tool name (`bash`), then the bubble type (`edit`), else `thinking`.
  the defaults are `spinner.ANIMATION`. an unknown name is the comet. read every frame
- the thinking palette is theme `nutshell.spinnerHead` `spinnerBody` `spinnerTail` (the answer bubble colors), bg is `prompt.bgColor()`
- busy from a send in the nutshell and `{turn:'start'}`, idle at `{turn:'end'}`. the reader pushes those as `nutshell.update`:
  start for an ask or task (not the compaction summary), end at `turn_duration` and at `[Request interrupted…`
  (an interrupt often has no `turn_duration`). `coco.unfollow` ends it too
- full redraws draw it into the screen buffer. the timer ticks only write its own cells to the terminal (cursor saved and restored),
  no ked redraw. a tick skips cells whose char in the buffer isn't the one it drew there, so a popup over it stays intact.
  hidden with the nutshell
- `nutshell.spinnerFollowsAction` (on by default): while a tool call runs, the colors come from `theme.message[type]` of its bubble:
  head `symbol`, body `fg`, tail `fg` darkened. the reader keeps the open calls and pushes `{action:type}` at a tool_use and
  `{action:<newest still open or null>}` at a result, null means thinking: the spinner colors. a turn start or end clears it.
  the updates carry the tool name too (`{action tool}`) for the animation key.
  an action also starts the spinner: a ked restarted in the middle of a turn misses the turn start.
  with events (`coco.live`) the actions come from `tool.run` and `tool.run.done` instead of the reader

## claude's answers

- the prompt goes into the claude window through kitty. the answers stream back through the events while they are written,
  the transcript feed brings the finished ones, see live bubbles

## live bubbles

- the events come before the transcript: what an event carries makes its bubble right away, the feed's bubble takes its place
  in the same position (`turns.takePlace`) and brings the `ref` for the expanded body. no event carries tool results, diffs,
  the final answer icon, the session title or compact summaries, those come from the feed only
- answers: `nutshell.stream {key text}` makes a live `answer` bubble (`m.live` is the key) and replaces only its rows as it grows.
  the feed's next answer takes the place of the oldest live one, later text for a replaced key is ignored (`turns.streamed`)
- tools: a `nutshell.message` with `toolId` makes a live tool bubble, the spinner finds it by `m.ref?.id ? m.toolId`.
  the feed's bubble with that tool id takes its place. a tool id that already has a bubble makes none
- prompts: `prompt.submit` makes a local prompt bubble like a send from the nutshell. the newest prompt bubble being local with the same text
  makes it a double of the nutshell's own, it is skipped. the feed's prompt attaches its ref to the local one, matched by text
- live bubbles are not saved with the session, a turn start drops the ones the feed never replaced (an interrupted answer)
- appended or grown rows follow the end only when the view was at the bottom before (`turns.keepView`), a scrolled up view stays on its line

## open

- which claude window is the target. one window for now
- where the nutshell goes later: the right side, a tab of its own
