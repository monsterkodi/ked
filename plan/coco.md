# coco

coco, the co-coder, is claude seen from ked. the module `kode/ked/coco` is the whole connection:

- `coco`      the orchestrator in ked: the socket, the lock, the tool calls, the transcript feed, the prompts
- `kedbridge` the claude end of the mcp: claude runs `js/ked/coco/kedbridge.js` as its mcp server, it forwards the tool calls to the socket of ked
- `kedmcp`    the ked end of the mcp: the tools ked serves to claude and their schemas
- `kitty`    types the prompts into claude's terminal
- `sessions` reads claude's transcripts, see plan/nutshell.md
- `dodo`     the diff of the files claude changed in a turn
- the tests never reach a real kitty: the harness replaces `kitty.run`

## aim

- claude calls ked's tools: reveal a file, show a diff, show a message, read the fishy smells
- ked types claude's prompts: the selection, a mention of lines
- claude's events show in ked's title (the `ked-events` plugin)

## names

- in claude the server is `ked`: registered with `claude mcp add -s user ked -- node ~/s/ked/js/ked/coco/kedbridge.js`,
  the tools are `mcp__ked__revealFile` …, the bridge answers `initialize` with `serverInfo.name` ked
- in ked it is `coco`: the module, the class, the config switch `coco.enable`, the post `coco.prompt`

## history

- first ked spoke claude's `/ide` protocol: a websocket, lock files in `~/.claude/ide`, an auth token, `ide_connected`,
  `selection_changed`, `at_mentioned`, `openDiff` with diff tabs claude waited on, `getDiagnostics`
- dropped: the ide tools never reach the model, only `getDiagnostics` did. the review of every edit in a diff tab felt archaic.
  a plain mcp server is visible to the model and grows by adding a schema and a handler

## in ked

- `coco` starts when `coco.enable` is set and ked is not headless
- it listens on the unix socket `/tmp/coco/<pid>.sock` and writes `/tmp/coco/<pid>.json` `{pid folders}`.
  the dir is 0700, the files of other users can't reach it, no token is needed
- `folders` are the indexed projects, `project.indexed` adds one and rewrites the lock
- a restart (`execve`) keeps the pid and so the socket path: the bridge reconnects by itself
- quitting removes the socket and the lock
- one json object per line: the bridge sends the hello `{pid cwd session}` first, then calls `{id name args}`, ked answers `{id result}`.
  the result is an mcp tool result, the bridge passes it on as it is. the session is `CLAUDE_CODE_SESSION_ID`, the name of claude's transcript
- many claudes connect: the window's claude, background hosts and pre-warmed `bg-spare` claudes all start a bridge.
  one claude owns the feed and the prompts: the first one with a transcript, another takes over only when its transcript was written
  after the owner's (`coco.adopts`), so a spare without a transcript never does, not even as the first hello after a restart, where it
  would drop the restored turns. the others still get their tool calls answered, relative to their own cwd
- the feed follows the owner's transcript `<project dir>/<session>.jsonl`, the newest transcript without a session.
  a prompt from the nutshell starts the feed too, before any hello, of the claude it was typed into: the pid of the claude
  in the kitty window leads to `~/.claude/sessions/<pid>.json`, so the ked you prompt from follows, whichever ked the bridge talks to.
  the window's claude may only front a daemon (`bg-pty-host`) whose claude runs the session, the pid file of the front stays stale.
  so the pid and all claudes below it are asked and the freshest transcript wins, and a prompt never switches to an older transcript. `coco.session` tells the nutshell which session its turns belong to,
  `▸ follow <session> <dir>` in ked's log shows every switch
- all of the above is guessing from the outside. the session itself knows: the `ked-events` plugin sends the events `prompt.submit`
  and `session.load` with the transcript path from `$.session.info()` (see events from claude). coco handles the call
  itself (`announce`, `▸ announce <session>` in the log): that session owns the feed, even before its transcript exists, and from then on
  only announcements move it. hellos and tool calls of other claudes, the pid lookup of a prompt and the fallback to the newest transcript
  are off. a prompt typed into any claude, a spare of the background sessions view included, takes the feed with it
- an announcement of another session than the one followed (`/resume`, the session dropdown of the nutshell) replays it: the feed
  reads that transcript from its start and emits the last `coco.REPLAY` (200) turns. the first read is history (`sessions.history`):
  its deltas come from the hunks of the transcript only, `dodo.turnDiff edits root false`, the files on disk changed since.
  the first announcement after a start doesn't replay, the restored turns and the saved position cover that
- the nutshell saves the feed's `{file pos}` with its turns as `nutshell▸feed`. a restarted ked restores the nutshell before coco starts
  and the first feed of that file starts there, so what claude wrote while no ked was running shows up. otherwise a feed starts at the end
- the tests never reach a real kitty: the harness replaces `kitty.run`. ked reruns `kk -tP ked` on saves, a leaked test listener
  once typed a test prompt into claude's window

## the bridge

- claude starts `kedbridge.js`, `◆main` runs the bridge, one per claude: mcp over stdio, stdout is the protocol
- it answers `initialize`, `ping` and `tools/list` itself from the `tools` table, the tools are there before ked runs.
  only `tools/call` goes to ked
- it finds its ked in `/tmp/coco/*.json`: the pid alive, the longest folder that holds claude's cwd, else the newest lock
- it connects at the first call and again after the connection closed. a call on a connection that drops is sent once more
  on a new one. without a ked the answer is the error `ked is not running`
- it fills `repo` with claude's cwd for the tools that have it
- the tool list is ked's: after connecting the bridge asks `{id list:true}`, ked answers `{id tools}` from its own table.
  without a ked the bridge lists its own table. `initialize` announces `tools.listChanged`
- when the connection closes the bridge reconnects by itself (quick retries, then every few seconds without end), a restarted or a new ked is found again.
  a list that differs from the one claude got sends `notifications/tools/list_changed`, claude asks `tools/list` again.
  so a new tool needs a ked restart, not `/mcp`. a change of the bridge itself still needs `/mcp`
- tested in process: the lock dir is injected, the bridge's stdio is a pair of streams, its pid is given

## tools

- `revealFile {filePath line endLine}`: opens the file, the cursor on the 1-based line clamped to the file,
  `endLine` selects the lines, without it the selection is cleared. a missing file is an error, ked stays where it is
- `revealFiles {files}`: `files` is a list of `{filePath line endLine}`, each opens in its own tab (`ked.openTab`), placed like `revealFile`,
  the last stays active. answers one line per file, a missing file is a line `no such file: …`, an error only when no file was revealed
- `showDiff {rev paths repo tab}`: a git diff in a new tab, delta side by side. `rev` is a commit (`git show`), a range `base..head`
  (`git diff`, `HEAD~3..HEAD` the last 3 commits as one diff), or nothing for the working tree against HEAD with the new files.
  `paths` are git pathspecs (files, dirs, `*.kode`), without them `diff.ignore` leaves the js out.
  answers with the files and their status, `no changes`, or an error for an unknown revision
- a diff tab parks and restores like a file tab, `shift+cmd+t` closes it, cmd+s and cmd+r do nothing.
  the same diff again replaces its tab, a named tab (`tab`) is updated in place. `dir` is the repo for the crumbs
- `showMessage {title body timeout}`: `title` goes to the title msg with the symbol ☻. with a `body` the symbol is U+F075,
  the message is not shown in the title: it is logged (`symbol title`, then the body) and `message.tab` appends a tab
  at the end with the body, the title is its label. the current buffer and focus stay. the tab is wrapped, `md` syntax with markd,
  cmd+s keeps the edited text in the tab, cmd+r brings it back
- a buffer without a file is a note: `titletabs.active` is `{text}` for an untitled buffer and `{label text}` for a message tab,
  `newFile` sets it and `loadFile` clears it, so one buffer never carries the meta of another. cmd+n and opening a file park a note
  that has a label or content instead of replacing it
- the session key `editor▸tabs` is one ordered list: a path for a file tab, `{label text}` for a note, `current` marks the note in the editor.
  a restored note is clean, its text is the saved content. noon keeps multi-line text as one value
  (`saveTabs` and `restoreTabs` run at shutdown and startup)
- `diagnostics {filePath}`: the fishy smells of a kode file, one per line `line:column rule message`, 1-based.
  the unsaved text when the file is open and dirty, else the file on disk. without a path the current file.
  errors: `fishy.ipc is off` (read when coco starts), `not a kode file`, `no such file`. no hits: `no smells in <path>`.
  the model calls it itself now, nobody calls it around edits anymore
- `queryKedFiles {unsavedChanges tabs}`: plain text, the first block one line per file:
  `current  <path>  line 3  selected 2-3 7  unsaved`, paths relative to claude's cwd when inside it.
  a diff tab is `diff <label>  <repo>`, a message tab `message <title>`, a buffer without a file `untitled`.
  then the selected text, when the current buffer is a file with a selection.
  `tabs` adds a `tab` line per parked tab, `unsavedChanges` adds `diff -u` of every dirty file buffer,
  the current one and parked ones, against its file on disk (`/dev/null` for a new file). both off: a cheap "where is the user"

- schema changes of a tool that exists (parameters, descriptions) reach claude only through `/mcp`, claude refreshes just the names
- `restartKed`: `execve` restart after 100ms. refused with the error `unsaved changes` and the message `restart refused`
  when the editor or any tab is dirty
- `queryKedLog {amount match}`: the last lines (default 10) of the log, optionally those that contain `match` (case insensitive).
  `logfile` keeps the last 1000 lines in memory, so the log of other keds writing to the same file doesn't mix in
- `queryKedScreen {fg bg from to img imgs}`: the last frame fed through a `vterm`, plain text. `from` and `to` limit the rows (1-based),
  an answer over `kedmcp.SCREEN_MAX` characters (a colored animation, for example) is refused with `screen too large`. `fg` and `bg` keep the colors (`ansi.stripFG`/`stripBG`).
  `img` adds a block `images` with the kitty placements, one per line: `name id I pl P row R col C WxHpx +x,y zZ` (kitty's image and placement id), or `none`.
  `ttio.write` feeds short writes (under 200 chars: cursor moves and graphics commands, not frames or image data) to a tracker vterm
- `queryKedConfig {value values}`: json, the whole config without the extension lists and counterparts of `files` by default. missing keys: `no such key: …`
- `queryKedModes {modes editor}`: without `modes` `{mode:active}`, with them the active flag and the plain data of the instances
  (two levels, long values as `…N chars`). `no such mode: …` for unknown names
- `queryKedOverlays {overlays rows}`: without args the shown popups. per overlay `visible editors input input2 total filtered current rows`.
  the differ adds `view` list or diff and, in the diff, `variant solo side files cursor top new old`
- `queryKedIndex {classes funcs posts files dir all match}`: the live index (`prjcts`). results in the js folders are left out
  unless `all` (the `searcher.exclude` extensions). the posts are the `✉`/`⊞` sites the indexer found
- `queryKedEditor {editor cursors selections highlights lines from to syntax}`: an overview as json, 1-based.
  `syntax` is the class and color at the cursor (`editor.syntaxAtPos`, exact, no char-before rule)
- editors have names and `editor.instances` maps them, the entry is removed only by its own instance.
  `editor` of `queryKedEditor` and `queryKedModes` takes any name, the overlays list theirs (`finder_input`, `differ_diffed`,
  `differ_diffed_gamma`, …). an unknown name answers with the known ones
- `queryKedPosts {match since amount}`: the recent posts of the bus, `#n HH:MM:SS.mmm name args`, kept by a ring buffer in `kxk/post`.
  `redraw` is not recorded. `since` is a number `#n` from an earlier answer
- `sendKeys {keys delay screen}`: key combos or `type:text` sent as key events, `delay` ms after each key (default 20, 0..2000).
  refused: quit and save combos (`not allowed: …`, checked before anything is sent), and `unsaved changes`. `screen` answers with the screen

## prompts from ked

- `post.emit 'coco.prompt' msg opt` types msg into claude's prompt, `opt.startTurn` also sends the return key
- through kitty's remote control, not mcp: mcp can't start a turn, a channel message arrives as untrusted data, not as a prompt
- `kitty.conf` has `listen_on unix:/tmp/kitty`, every kitty listens on `/tmp/kitty-<pid>`. coco's `kitty` asks each with `ls`
  and takes the window with claude's pid in the foreground, the pid comes from the bridge (its parent).
  without the pid, the only window running `claude`. none found: the message `claude window not found`
- `send-text --stdin --bracketed-paste enable`: the text as is, newlines don't submit. `send-key enter` starts the turn,
  claude queues it when a turn is running
- `alt+cmd+c` sends the selection, or the cursor line without one, and starts the turn. in a note (untitled or message tab)
  it sends the whole buffer, cleaned by `kedmcp.cleanPrompt`: line ends as `\n`, no trailing blanks on a line,
  runs of blank lines become one, no blank lines at the start or the end. claude code shows the prompt without the
  extra newlines but the model gets them as typed. an empty text sends nothing
- message bodies are detabbed per line in `makeNote`: a tab in a body used to throw in the syntax code and lose the message
- without coco ked shows the message `coco is not running`

## events from claude

- a claude code plugin `ked-events` (hooks module), no kitty, no screen reading. it reports facts, ked decides what they mean:
  one tool `sendEvent {event transcript data}`, the transcript path from `$.session.info()` names the session.
  the plugin sends in order (one promise chain), errors are swallowed, a missing ked never slows claude
- an event is named after the hook that sends it, a hook that sends twice adds a suffix. hook ➜ event {data}:
  `session.start` ➜ `{cwd}` (also at every reload of the plugin), `session.end` ➜ `{reason}`,
  `session.load` ➜ `{}` once the swapped conversation is bound (`/resume`, `/clear`, `/branch`, `/rewind`),
  `session.state` ➜ `{status waitingFor}`, `session.attach` ➜ `{surface client}`, `session.detach` ➜ `{surface client reason}`,
  `session.compact` ➜ `{trigger agent}`, `prompt.submit` ➜ `{text command isMeta}` (the full prompt, up to 20000 chars),
  `turn.start` ➜ `{turn agent}`, `turn.complete` ➜ `{turn agent reason}`,
  `tool.run` ➜ `tool.run {id name agent file pattern command description}` before the run and `tool.run.done` with `denied isError` after it
  (only calls that were allowed reach it; ked's own `sendEvent` is skipped). `turn.step` (one model request, an async generator hook)
  ➜ `turn.step {turn index model agent}`, `turn.step.text {turn index block text agent}` and `turn.step.done {turn index stop agent}`
- `turn.step.text` batches the streamed text of a block: when `FLUSH` (100 ms) has passed only the complete lines are sent, the rest
  waits for its line break. a new block, any other chunk and the end of the stream send everything. every chunk is passed on unchanged
- `tool.call` and `session.append` are commented out in the plugin: `tool.run` and the stream carry the same. any `tool.*` hook turns off
  the background move of web fetches and searches and the live output of served calls, for every tool it may match
- `coco.onEvent` logs every event as one `✉ name key:value …` line (newlines as `⏎`, values cut at `coco.LOGMAX`) and posts it as
  `coco.event name data`, unknown ones are answered and ignored. `prompt.submit` and `session.load` announce the session, see the feed above.
  the others count only for the followed session and the main loop (no agent):
  `session.state`: busy after idle ➜ `nutshell.update turn:'start'` and the stream texts reset, idle ➜ `turn:'end'` and the message `done`,
  waiting ➜ `waiting for permission` or `waiting for an answer`.
  `prompt.submit` posts a local prompt bubble (not meta, no commands, nothing that starts with `<`).
  `tool.run` posts a live tool bubble `{type toolId}` titled by `sessions.toolTitle`, sets the spinner's action and `running:id on:true`,
  `tool.run.done` turns it off (not ked's own tools). `turn.step.text` adds up the text per block and posts `nutshell.stream {key text}`
  with the whole text so far, key `turn:index:block`. once events arrive (`coco.live`) the feed's own `turn` and `action` updates are dropped
- the bubble of a running tool plays a spinner animation from its icon cell to one cell before its title (4 cells with the indent of 6).
  `spinner.toolAnimation title tool type` picks it: `spinner.TOOL` maps an animation name to `[regex alias]`, the first one whose regex
  matches the title wins. it plays the animation of that name, the alias while there is none of that name yet: try out existing ones
  as the alias, give the settled one its name (a flip in `flips.kode`) to hardwire it. the config's `nutshell.spinner.tool`
  (name: regex string, case insensitive) comes first and replaces a default of the same name. a rule that has neither an animation
  nor an alias is skipped, so are broken regexes. then the tool name and the bubble type through
  `nutshell.spinner.animation` and `spinner.ANIMATION`, else `spinner.FALLBACK`. each running tool has its own `spinner`
  (`turns.running[id].spin`, opt `{animation colors bg}`), laid out over those cells in `postDraw`, it ticks like the one of the prompt.
  a spinner whose bubble is scrolled away is laid out empty. the tool's end stops its spinner, `turn:'end'` stops all
- it lives in `~/.claude`, versioned there, not in the ked repo: the source `~/.claude/kode/ked-events.kode`, compiled with
  `~/s/ked/kk -k kode/ked-events.kode` (run in `~/.claude`) to `~/.claude/js/ked-events.js`, `js/hooks/hooks.json` names it.
  `claude plugin validate ~/.claude/js` checks it: a streaming hook must be an `async function*`, every hook a function literal.
  `CLAUDE_CODE_PLUGIN_DIRS` in the env of `~/.claude/settings.json` loads `~/.claude/js` in every session, a change reloads it
  when the turn that made it ends. its own failures go to `ked-events.err` in `~/.claude/js`.
  a send is one mcp call: the transcript path is asked once and again after `session.load`, the sends queue behind each other

## open

- more tools, to decide
- kode compile errors in `diagnostics`: fishy's parse error has no position
- several keds on the same folder: the newest lock wins
- running a single ked test file alone never exits, at HEAD too: a runner quirk, `kk -t` is fine
