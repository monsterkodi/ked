# mcp

ked as an ide for claude code: claude sees what you look at, its edits come to ked as diffs you accept or reject

## aim

- claude code finds a running ked with `/ide`, like it finds vscode or neovim
- the selection and the current file of ked are claude's context, without copy and paste
- a key in ked sends the selected lines to claude's prompt as an `@file#L1-9` mention
- claude's file edits open in a `delta` view, accepted or rejected in ked, not only in the terminal
- ked can start claude in a kitty window next to it, already connected

## the protocol

claude code speaks mcp (json-rpc 2.0) over a websocket to the ide, the ide is the server.
it is not documented by anthropic. the source is the reverse engineered write-up of claudecode.nvim
(github.com/coder/claudecode.nvim, PROTOCOL.md, based on the vscode extension, cli 2.1.312 and 2.1.322).
the strings of the installed cli (2.1.340) confirm the names: `ws-ide`, `sse-ide`, `ide_connected`, `openDiff`, `close_tab`,
`closeAllDiffTabs`, `FILE_SAVED`, `DIFF_REJECTED`, `TAB_CLOSED`, `selection_changed`, `at_mentioned`, `mcp__ide__executeCode`

### discovery

- the server listens on `127.0.0.1` only, on a random port in 10000-65535
- it writes `~/.claude/ide/<port>.lock`:
  ```
  {"pid": 1234, "workspaceFolders": ["/home/kodi/s/ked"], "ideName": "ked", "transport": "ws", "authToken": "<32 hex chars>"}
  ```
- the token comes from `crypto.randomBytes 16`, never from Math.random
- a claude started by the ide gets `CLAUDE_CODE_SSE_PORT=<port>` and `ENABLE_IDE_INTEGRATION=true` and connects by itself
- a claude started elsewhere lists ked in `/ide` when its cwd is in `workspaceFolders`, picking it connects.
  claude then offers to connect at startup, or the `--ide` flag does it
- `workspaceFolders` are the indexed projects of ked, `project.indexed` adds one and rewrites the lock file
- the lock file is deleted on quit. closing the kitty window sends SIGHUP, ked shuts down and deletes it too

### connection

- a websocket upgrade with the header `x-claude-code-ide-authorization: <authToken>`, a wrong token is refused with 401
- the upgrade asks for the subprotocol `mcp` and offers `permessage-deflate`. ked echoes `mcp` and declines the deflate
- the user agent is `claude-code/2.1.340 (cli)`
- claude sends `initialize` (protocol version 2025-11-25, capabilities roots, elicitation and the tasks extension), ked echoes the version,
  answers `capabilities: {tools: {listChanged: true}}` and `serverInfo: {name: 'ked' version}`
- then `notifications/initialized`, the notification `ide_connected {pid}` and `tools/list`
- with an empty tool list claude calls nothing else, `/ide` shows `Connected to ked.`
- the cli keeps ide tools to itself: a `revealFile` listed by ked did not reach the model, not even through ToolSearch,
  and `/mcp` doesn't list the ide connection at all
- `tools/call` when needed, `ping` is answered

### notifications ked sends

| name                | params                                                                  |
|---------------------|-------------------------------------------------------------------------|
| `selection_changed` | `{text filePath fileUrl selection:{start:{line character} end:{line character} isEmpty}}` |
| `at_mentioned`      | `{filePath lineStart lineEnd}`                                          |

- lines are 0-based, `end` is exclusive, `lineEnd` of `at_mentioned` is the last line
- a bare cursor is `isEmpty: true`, `start == end`, `text: ''`
- `character` is utf-16 in vscode, bytes in neovim. claude only reads it to count lines (an `end.character` of 0 drops the last line),
  ked sends its own x, no conversion
- `filePath` is always absolute

### tools ked serves

answers are `{content: [{type: 'text' text}]}`, json answers are stringified into `text`

| tool                  | input                                          | answer                                                     |
|-----------------------|------------------------------------------------|------------------------------------------------------------|
| `openFile`            | `filePath preview startText endText selectToEndOfLine makeFrontmost` | `Opened file: <path>`                |
| `openDiff`            | `old_file_path new_file_path new_file_contents tab_name` | blocks until decided: `FILE_SAVED` or `DIFF_REJECTED` |
| `close_tab`           | `tab_name`                                     | always `TAB_CLOSED`                                        |
| `closeAllDiffTabs`    |                                                | `CLOSED_<n>_DIFF_TABS`                                     |
| `getCurrentSelection` |                                                | `{success text filePath selection}` or `{success:false message}` |
| `getLatestSelection`  |                                                | the last selection sent, same shape                        |
| `getOpenEditors`      |                                                | `{tabs:[{uri isActive label languageId isDirty}]}`         |
| `getWorkspaceFolders` |                                                | `{success folders:[{name uri path}] rootPath}`             |
| `checkDocumentDirty`  | `filePath`                                     | `{success filePath isDirty isUntitled}`                    |
| `saveDocument`        | `filePath`                                     | `{success filePath saved message}`                         |
| `getDiagnostics`      | `uri`, optional                                | `[{uri diagnostics:[{message severity range source}]}]`    |
| `executeCode`         | `code`                                         | jupyter only, ked leaves it out                            |

- the cli calls most tools itself: openDiff for its edit permission prompt, close_tab when the prompt is answered in the terminal.
  only some reach the model, `mcp__ide__getDiagnostics` and `mcp__ide__executeCode`
- a diff belongs to the connection that opened it, a new `openDiff` with the same `tab_name` replaces it
- every `openDiff` has a fresh random `tab_name`

## layers

### kxk/wsock

a websocket server without dependencies, node has a websocket client but no server.

- `http.createServer` with an `upgrade` handler, the accept key is `sha1(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')` in base64
- frames: text, close, ping, pong. client frames are masked, the server's are not. 7, 16 and 64 bit lengths, fragments collected
- the frame codec is pure functions, buffer in, frames and the rest of the buffer out: tested without sockets
- the server emits `connection conn req`, a connection emits `message text` and `close`
- `authorize req` decides the upgrade, a refused one gets 401
- the server and its sockets are unref'd, they never keep a process alive

### ked/mcp/mcp

json-rpc and mcp, nothing about the editor.

- requests with an id get a result or an error, notifications get nothing
- `initialize`, `tools/list`, `tools/call`, `ping`, unknown methods answer -32601
- the tools are a table of `name ➜ {schema handler}`, a handler is async and may block, like openDiff
- `notify name params` to every connected client
- testable with a fake connection, no socket

### ked/mcp/ide

the lock file and the bridge to the editor, the only place that knows both sides.

- ked starts it when `ide.enable` is set in the config and ked is not headless, it writes and removes the lock file
- the workspace folders are the indexed projects (`index/prjcts`), `setFolders` rewrites the lock file
- every message in and out goes into the log for now
- `track state` listens to `cursorsSet` and `selectionsSet` of the main fileeditor and to `file.loaded` ➜ `selection_changed`,
  debounced by 50ms, the same selection is not sent twice
- one selection is sent as it is, without a selection the bare main cursor.
  several selections are joined into `text`, each as a 1-based label `line 3:` or `lines 4-6:` and its raw lines,
  separated by an empty line. the range spans from the first selection to the last.
  `character` is the grapheme index x of ked
- claude shows `⧉ 3 lines selected` or `⧉ In mcp.md` in its prompt
- the tool handlers post `file.open`, `file.save` and read the state, they don't reach into views
- the lock file directory is injected, tests never write into `~/.claude` (see knrd test safety)

### restart

ked restarts with execve and keeps its pid. the port and token go into the environment of the new process
(`KED_IDE_PORT`, `KED_IDE_TOKEN`), so the lock file stays valid and claude reconnects to the same address by itself.
a taken port falls back to a random one, the token stays.

## openDiff in ked

seen in a claude in the default permission mode, editing a file:

- right after connecting the cli calls `closeAllDiffTabs`
- an edit calls `openDiff {old_file_path new_file_path new_file_contents tab_name}`, both paths are the file,
  `new_file_contents` is the whole new text, `tab_name` looks like `✻ [Claude Code] coco-edit.txt (7bdfe7) ⧉`
- the terminal says `Opened changes in ked ⧉` and still shows its own yes/no prompt, both decide
- when openDiff fails the cli calls `close_tab` and the terminal prompt alone decides
- `openFile`, `checkDocumentDirty` and `saveDocument` were not called
- in auto mode and accept edits mode edits are not asked for, so openDiff is never called

- `git.diffNoIndex file text` writes the text to a temp file and runs `git diff --no-index -U3`, exit 1 is a diff.
  `belt.patchForGitDiff` makes the patch, its paths become the file relative to the root `/`
- the sources are the file on disk and `new_file_contents`, so syntax is right on both sides
- a diff tab: `kind:'diff'`, `name` the `tab_name`, `diff` the patch data `{patch root sources}`, `label`, `path`, `decide` the answer.
  it has no `file`, so `tabFor` never finds it and the session never stores it. it is never dirty
- `titletabs.active` is the meta of the buffer in the editor, `park` and `load` move it with the tab
- loading a diff tab starts `delta` and calls `setPatch` with the tab's data, the mode instance only shows it.
  gamma makes the panes readonly
- `ked.openDiffTab {name file text}` closes a diff tab of the same name, opens the new one at once, parks the buffer,
  and resolves to `{decided}`, a promise of `'accept'` or `'reject'`
- the label is the `tab_name` without `✻ [Claude Code] `: the file name, a hash new for every edit, `⧉`.
  `path` is the edited file, `title.setDiff` shows its dir in the crumbs and the label in the titlefile
- `cmd+s` accepts ➜ `FILE_SAVED` and the new text, `shift+cmd+t` or `cmd+r` rejects ➜ `DIFF_REJECTED`.
  the diff tab is dropped, the first tab comes back
- `close_tab` and `closeAllDiffTabs` reject the pending answers and drop the tabs
- ked does not write the file, claude does after `FILE_SAVED`, ked's watcher reloads it
- seen live: accept in ked, reject in ked, and yes in the terminal, after which claude's `close_tab` closes the ked tab.
  claude sends `close_tab` after every decision, twice after an accept in ked
- a new file has no old side, its diff tab shows the new text in solo mode
- several edits in one turn come one at a time: the CLI waits for each decision before the next openDiff
- leaving a diff tab undecided (new tab, another tab, opening a file) parks it as a pending bubble and stops delta

## at_mentioned

- alt+cmd+c (alt+ctrl+c) sends the lines of the selection `selection_changed` would send, or the cursor line
- a selection that ends at the start of a line leaves that line out
- claude inserts `@path#L3-9` into its prompt, the user writes the rest there
- without a connected claude ked shows the message `claude is not connected`
- the kitty window of claude could get focus with `kitty @ focus-window`, when ked started it

## prompts from ked

- `post.emit 'coco.prompt' msg opt` types msg into claude's prompt, `opt.startTurn` also sends the return key
- through kitty's remote control, not mcp: mcp can't start a turn, a channel message arrives as untrusted data, not as a prompt
- `kitty.conf` has `listen_on unix:/tmp/kitty`, every kitty listens on `/tmp/kitty-<pid>`. `mcp/kitty` asks each with `ls`
  and takes the window with claude's pid in the foreground, the pid comes with `ide_connected`.
  without the pid, the only window running `claude`. none found: the message `claude window not found`
- `send-text --stdin --bracketed-paste enable`: the text as is, newlines don't submit. `send-key enter` starts the turn,
  claude queues it when a turn is running
- ide listens while it tracks the editor
- `alt+cmd+c` sends the selection, or the cursor line without one, and starts the turn. trailing newlines are dropped,
  an empty line sends nothing. `shift+alt+cmd+c` is the `at_mentioned` chip now

## events from claude

- a claude code mod `ked-events` (hooks module, `$.mcp.call('ked' 'showMessage' {title})`), no kitty, no screen reading
- `prompt.submit` ➜ `claude works on: <first line>`, `tool.call` ➜ `claude: Edit ked.kode`, the tools of ked itself are skipped
- `session.state` ➜ `claude waits for permission`, `claude waits for your answer`, `claude is done` when a turn ends
- each message replaces the last in the titlemsg and stays, the same title is not sent twice. errors are swallowed,
  a missing ked never slows claude
- it lives in `~/.claude/hooks/ked-events`, versioned with `~/.claude`, not in the ked repo.
  `CLAUDE_CODE_PLUGIN_DIRS` in the env of `~/.claude/settings.json` loads it in every session and reloads it on save

## starting claude

dropped: claude and ked run fullscreen on separate desktops, `/ide` once is fine.
a started claude would get `CLAUDE_CODE_SSE_PORT=<port>` and `ENABLE_IDE_INTEGRATION=true`, they connect it at once.

## diagnostics

- only offered when the config has `fishy.ipc`, read when the server starts: without it the tool isn't listed
- `getDiagnostics {uri}` smells a kode file with fishy, one diagnostic per hit:
  `{message source:'fishy' code:rule severity:'Information' range}`, the range is the first mark, 0-based lines and graphemes
- the text is the editor buffer when the file is open and dirty, else the file on disk:
  after an edit claude writes the file and ked may not have reloaded it yet
- without a uri the current file. files that aren't kode have no diagnostics
- kode compile errors are not reported yet, fishy's parse error has no position
- seen live: the model sees this tool (as `ide — GetDiagnostics`, with ked's description) and asks permission for it.
  the CLI also calls it by itself around an edit, with the uri before and without one after,
  and tells the model only the new hits: a comma added by an edit came back as a new fishy warning

## the plain mcp server

tools the model calls itself. `/ide` tools never reach the model, a server added with `claude mcp add` does.

- `claude mcp add -s user ked -- node ~/s/ked/js/ked/mcp/mcpio.js`: claude starts the bridge `mcpio`, one per claude, and talks mcp over stdio,
  one json message per line. the bridge logs to stderr only, stdout is the protocol
- the bridge answers `initialize` and `tools/list` itself from `ked/mcp/tools`, a table of names, descriptions and schemas.
  the tools are there even when ked runs later. only `tools/call` goes to ked
- it finds its ked in the lock files of `~/.claude/ide`: `ideName` ked, the pid alive,
  the longest workspace folder that holds claude's cwd, else the newest lock
- it connects to ked's websocket on the path `/ked` with the lock's token, the same server as `/ide`.
  ked attaches a `/ked` connection to a second mcp with the tools of `ked/mcp/tools`, `/ide` connections get the ide tools
- the connection is made at the first call and again after it closed: a restarted ked keeps its port
- without a ked the call answers with an error the model reads: `ked is not running`
- needs `ide.enable`: the server is the one of `/ide`
- tested in process: the lock dir is injected, the bridge's stdio is a pair of streams

- seen live: the model sees `ked — RevealFile` with ked's description and asks permission for it.
  with two keds on the same folder the newer lock wins, a ked that owns claude's cwd wins over one that doesn't.
  the bridge exits with its claude
- running a single ked test file alone never exits, at HEAD too: a runner quirk, `kk -t` is fine

### tools

- `revealFile {filePath line endLine}`: opens the file in ked, the cursor on the 1-based line clamped to the file,
  `endLine` selects the lines, without it the selection is cleared. a missing file is an error, ked stays where it is
- `showDiff {rev paths repo}`: a git diff in a new tab, delta side by side. `rev` is a commit (`git show`), a range `base..head`
  (`git diff`, `HEAD~3..HEAD` the last 3 commits as one diff), or nothing for the working tree against HEAD with the new files.
  `paths` are git pathspecs (files, dirs, `*.kode`), without them `diff.ignore` leaves the js out.
  the bridge fills `repo` with claude's cwd. answers with the files and their status, `no changes`, or an error for an unknown revision
- a `showDiff` tab is a diff tab without `decide`: it parks and restores like a review, `shift+cmd+t` closes it,
  cmd+s and cmd+r do nothing, claude's `close_tab` and `closeAllDiffTabs` leave it alone.
  the same diff again replaces its tab. `dir` is the crumbs: the repo, or the edited file's dir for a review

- `showMessage {title body}`: `title` goes to the titlemsg with the symbol ☻. with a `body` the symbol is U+F075,
  the message stays until clicked and the click (`message.open`) opens a new tab with the title and the body

### steps

1. ✔ spike: the bridge, `tools`, the `/ked` path, `revealFile`
2. ✔ `showDiff`
3. ✔ `showMessage`
4. more tools, to decide: reading the buffer with unsaved changes, the open files of ked

## steps

1. ✔ spike: wsock, lock file, initialize, an empty tools/list, every message into the log. claude's `/ide` lists ked and connects
2. ✔ selection: `selection_changed`, `getCurrentSelection`, `getLatestSelection`, `getOpenEditors`, `getWorkspaceFolders`
3. ✔ files: `openFile`, `checkDocumentDirty`, `saveDocument`. `track state host` gets ked as the host, its `openFile` and `saveFile` are awaited
4. ✔ diffs: `openDiff` in a diff tab with delta, `close_tab`, `closeAllDiffTabs`
5. ✔ `at_mentioned`
6. dropped: starting claude from ked
7. ✔ diagnostics: fishy smells as `getDiagnostics`

## open

- the exact `FILE_SAVED` answer: only the text, or the final contents too, so edits in the diff are taken over?
- several keds: each has its own port and lock file, claude picks one. which one should a new claude in a kitty split take?
- the selection of popo editors and the differ: only the main fileeditor counts for now
