# coco

coco, the co-coder, is claude seen from ked. `kode/ked/util/coco.kode` is the whole connection, one file.

## aim

- claude calls ked's tools: reveal a file, show a diff, show a message, read the fishy smells
- ked types claude's prompts: the selection, a mention of lines
- claude's events show in ked's title (the `ked-events` plugin)

## names

- in claude the server is `ked`: registered with `claude mcp add -s user ked -- node ~/s/ked/js/ked/util/coco.js`,
  the tools are `mcp__ked__revealFile` …, the bridge answers `initialize` with `serverInfo.name` ked
- in ked it is `coco`: the file, the class, the config switch `coco.enable`, the post `coco.prompt`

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
- a restart (`execve`) keeps the pid and so the socket path: the bridge reconnects at its next call
- quitting removes the socket and the lock
- one json object per line: the bridge sends `{pid cwd}` first, then calls `{id name args}`, ked answers `{id result}`.
  the result is an mcp tool result, the bridge passes it on as it is
- the pid and cwd of the claude that called last are kept: the prompt goes to its window, the mention is relative to its cwd

## the bridge

- claude starts `coco.js`, `◆main` runs the bridge, one per claude: mcp over stdio, stdout is the protocol
- it answers `initialize`, `ping` and `tools/list` itself from the `tools` table, the tools are there before ked runs.
  only `tools/call` goes to ked
- it finds its ked in `/tmp/coco/*.json`: the pid alive, the longest folder that holds claude's cwd, else the newest lock
- it connects at the first call and again after the connection closed. a call on a connection that drops is sent once more
  on a new one. without a ked the answer is the error `ked is not running`
- it fills `repo` with claude's cwd for the tools that have it
- the tool list is ked's: after connecting the bridge asks `{id list:true}`, ked answers `{id tools}` from its own table.
  without a ked the bridge lists its own table. `initialize` announces `tools.listChanged`
- when the connection closes the bridge reconnects by itself (every 300ms, 30 times), a restarted ked is found again.
  a list that differs from the one claude got sends `notifications/tools/list_changed`, claude asks `tools/list` again.
  so a new tool needs a ked restart, not `/mcp`. a change of the bridge itself still needs `/mcp`
- tested in process: the lock dir is injected, the bridge's stdio is a pair of streams, its pid is given

## tools

- `revealFile {filePath line endLine}`: opens the file, the cursor on the 1-based line clamped to the file,
  `endLine` selects the lines, without it the selection is cleared. a missing file is an error, ked stays where it is
- `showDiff {rev paths repo tab}`: a git diff in a new tab, delta side by side. `rev` is a commit (`git show`), a range `base..head`
  (`git diff`, `HEAD~3..HEAD` the last 3 commits as one diff), or nothing for the working tree against HEAD with the new files.
  `paths` are git pathspecs (files, dirs, `*.kode`), without them `diff.ignore` leaves the js out.
  answers with the files and their status, `no changes`, or an error for an unknown revision
- a diff tab parks and restores like a file tab, `shift+cmd+t` closes it, cmd+s and cmd+r do nothing.
  the same diff again replaces its tab, a named tab (`tab`) is updated in place. `dir` is the repo for the crumbs
- `showMessage {title body timeout}`: `title` goes to the titlemsg with the symbol ☻. with a `body` the symbol is U+F075,
  the message stays until clicked and the click (`message.open`) opens a new tab with the title and the body
- `diagnostics {filePath}`: the fishy smells of a kode file, one per line `line:column rule message`, 1-based.
  the unsaved text when the file is open and dirty, else the file on disk. without a path the current file.
  errors: `fishy.ipc is off` (read when coco starts), `not a kode file`, `no such file`. no hits: `no smells in <path>`.
  the model calls it itself now, nobody calls it around edits anymore
- `queryFilesOpenedInKed {includeUnsavedChanges includeTabs}`: plain text, the first block one line per file:
  `current  <path>  line 3  selected 2-3 7  unsaved`, paths relative to claude's cwd when inside it.
  a diff tab is `diff <label>  <repo>`, a message tab `message <title>`, a buffer without a file `untitled`.
  then the selected text, when the current buffer is a file with a selection.
  `includeTabs` adds a `tab` line per parked tab, `includeUnsavedChanges` adds `diff -u` of every dirty file buffer,
  the current one and parked ones, against its file on disk (`/dev/null` for a new file). both off: a cheap "where is the user"

## prompts from ked

- `post.emit 'coco.prompt' msg opt` types msg into claude's prompt, `opt.startTurn` also sends the return key
- through kitty's remote control, not mcp: mcp can't start a turn, a channel message arrives as untrusted data, not as a prompt
- `kitty.conf` has `listen_on unix:/tmp/kitty`, every kitty listens on `/tmp/kitty-<pid>`. coco's `kitty` asks each with `ls`
  and takes the window with claude's pid in the foreground, the pid comes from the bridge (its parent).
  without the pid, the only window running `claude`. none found: the message `claude window not found`
- `send-text --stdin --bracketed-paste enable`: the text as is, newlines don't submit. `send-key enter` starts the turn,
  claude queues it when a turn is running
- `alt+cmd+c` sends the selection, or the cursor line without one, and starts the turn. trailing newlines are dropped,
  an empty line sends nothing
- `shift+alt+cmd+c` types `@path#L3-9 ` for the selected lines, or the cursor line, and leaves the turn to the user.
  a selection that ends at the start of a line leaves that line out. the path is relative when it is inside claude's cwd
- without coco ked shows the message `coco is not running`

## events from claude

- a claude code plugin `ked-events` (hooks module, `$.mcp.call('ked' 'showMessage' {title})`), no kitty, no screen reading
- `prompt.submit` ➜ `claude works on: <first line>`, `tool.call` ➜ `claude: Edit ked.kode`, the tools of ked itself are skipped
- `session.state` ➜ `claude waits for permission`, `claude waits for your answer`, `claude is done` when a turn ends
- each message replaces the last in the titlemsg and stays, the same title is not sent twice. errors are swallowed,
  a missing ked never slows claude
- it lives in `~/.claude/hooks/ked-events`, versioned with `~/.claude`, not in the ked repo.
  `CLAUDE_CODE_PLUGIN_DIRS` in the env of `~/.claude/settings.json` loads it in every session and reloads it on save

## open

- more tools, to decide
- kode compile errors in `diagnostics`: fishy's parse error has no position
- several keds on the same folder: the newest lock wins
- running a single ked test file alone never exits, at HEAD too: a runner quirk, `kk -t` is fine
