# index

## ansi 319
- ■Ansi :67
  @strip:69 @link:76 @html:82 @colors:99 @bg:123 @fg:128 @bg256:133 @idx256:137 @log256Colors:149 dissect:168 tokenize:175
- funcs toHexString:44 initStyles:49

## clip 117
- ■Clip :6
  @has:12 @detect:22 @write:39 @read:69 @copy:96 @paste:105

## events 25
- ■events :2
  @:4 on:8 emit:13 removeListener:20

## gonzo 63
- funcs gonzo:28

## immutable 522
- funcs isObject:7 isFileObject:8 isBlobObject:9 isPromise:10 isError:11 instantiateEmptyObject:13 addPropertyTo:20 banProperty:28 addImmutabilityTag:35 isImmutable:37 isEqual:46 isMergableObject:48 ImmutableError:55 makeImmutable:64 makeImmutableObject:75 makeImmutableArray:89 Immutable:119 makeMethodReturnImmutable:154 arraySet:160 arraySetIn:177 flatMap:212 without:235 asMutableArray:260 asObject:275 asDeepMutable:294 quickCopy:300 merge:318 addToResult:335 clearDroppedKeys:358 objectReplace:387 objectSetIn:401 objectSet:426 update:440 getInPath:445 updateIn:453 getIn:459 asMutableObject:468 toStatic:479 staticWrapper:481 toStaticObjectOrArray:491 staticWrapper:493

## karg 271
- funcs expand:6 error:16 parse:34 cfg:51 long2key:126 short2key:127 addParam:204 addIgnored:210 addParamOrIgnore:214

## kermit 259
- funcs wrapIndex:5 hasStrongMatch:7 splitWords:9 lineMatch:21 addMatch:99 traverse:162 collect:170 ctx.result:224 pattern:227 parseGonzo:231 kermit:247 lines:250

## keyinfo 116
- ■Keyinfo :2
  @forEvent:4 @forCombo:22 @isModifier:37 @modifiersForEvent:39 @comboForEvent:48 @convertCmdCtrl:60 @keynameForEvent:68 @characterForEvent:100 @short:107

## klor 243
- funcs f:2 F:3 r:5 R:6 g:7 G:8 b:9 B:10 y:11 Y:12 m:13 M:14 c:15 C:16 w:17 W:18 noop:23 wrap:24 init:27 F256:29 B256:30 exports.globalize:70 exports.strip:97

## kpos 178
- ■Pos :11
  @:13 copy:32 clone:33 reset:35 plus:37 minus:44 times:51 clamped:53 rounded:54 to:56 mid:57 interpolate:58 min:60 max:67 normal:74 neg:75 length:76 dot:77 cross:78 square:79 distSquare:80 dist:81 equals:82 deg2rad:83 rad2deg:84 isClose:86 isZero:87 angle:89 perp:91 rotation:93 check:101 _str:107 @isPos:111 fade:115 scale:120 mul:125 div:130 add:135 sub:140 clamp:145 normalize:151 negate:159 rotate:164
- funcs clamp:2

## krzl 79
- ■Krzl :1
  @:7 match:19 sort:45 calcWeight:47 filter:61

## kseg 588
- funcs kseg:11 kseg.lines:25 segls:29 kseg.segl:45 kseg.segls:70 kseg.str:89 kseg.join:104 kseg.detab:115 kseg.chunks:138 kseg.words:151 kseg.infos:169 kseg.startsWith:204 kseg.endsWith:219 kseg.headCount:237 kseg.tailCount:243 kseg.headCountWord:249 kseg.tailCountWord:255 kseg.headCountTurd:261 kseg.tailCountTurd:267 kseg.headCountChunk:273 kseg.tailCountChunk:279 kseg.collectGraphemes:285 kseg.spanForClosestWordAtColumn:297 kseg.numIndent:325 kseg.splitAtIndent:327 kseg.repeat:332 kseg.trim:341 kseg.segiAtWidth:354 kseg.widthAtSegi:367 kseg.width:374 kseg.segWidth:386 kseg.indexAtWidth:393 kseg.hash:401 intable:543 wcwidth:561 dumptable:573

## kstr 565
- funcs str:10 str.stripTags:24 str.lines:30 str.graphemes:32 str.segments:37 str.fillet:54 str.unfillet:81 str.blockFillets:89 str.unfilletBlock:131 str.unfilletBlocks:139 str.indexOfClosestNonWhitespace:146 str.indexOfPreviousWhitespace:169 str.indexOfNextWhitespace:179 str.isAlphaNumeric:189 str.indexOfClosestAlphaNumeric:195 str.indexOfPreviousNonAlphaNumeric:218 str.indexOfNextNonAlphaNumeric:228 str.rangeOfClosestWord:238 str.rangeOfClosestChunk:252 str.splice:268 str.clean:270 str.encode:272 str.escapeRegexp:284 str.escapeRegExp:285 str.hex:289 str.scaleColor:294 str.hexColor:299 str.rgbaToHexColor:324 str.hash:339 str.colorRanges:346 rngs:360 str.rstrip:363 str.lstrip:369 str.strip:375 str.lcnt:381 str.rcnt:390 str.cnt:399 str.lpad:403 str.rpad:408 str.crop:419 str.detab:429 str.time:438 str.now:474 str.stripAnsi:479 str.ansi2html:480 str.levensthein:483 _min:516 str.weight:553

## linediff 50
- funcs lineDiff:5 lineDiff.isBoring:40

## matchr 248
- funcs config:4 sortRanges:6 ranges:32 dissect:112 d:162 merge:180

## nfs 388
- ■NFS :9
  @listdir:10 @resolveSymlink:67 @read:84 @mode:91 @write:103 @info:123 @mkdir:130 @exists:139 @type:149 @fileExists:154 @isFile:159 @dirExists:161 @isDir:166 @remove:168 @copy:170 @move:177 @duplicate:185 @copyPath:200 @git:244 @pkg:254 @prj:264 @readText:281 @hfsPath:289 @trashImmediate:297 @trash:313 @exec:359 @isWritable:371 @isReadable:379

## noon 490
- funcs parse:8 isArray:18 undense:20 lines:68 makeObject:83 key:99 value:112 insert:122 indent:136 addLine:158 inspect:181 pad:331 stringify:337 def:339 escape:357 pretty:371 toStr:423 parseStr:459 load:467 save:478

## os 28
- ■OS :2

## pepe 151
- funcs pepe:31 starts:40 ends:41 isGreedy:49 contentPush:50 advance:51 pepe.depepe:107 pepe.flatten:133 pepe.pairs:144 pepe.pairsAtCol:146

## post 45
- ■Poster < EventTarget :7
  @:9 onPostEvent:13 dispose:19 post:23 emit:36 on:38 removeListener:44

## pretty 194
- ■pretty :4
  @age:6 @duration:41 @bytes:55 @number:69 @deplural:90 @shortCount:97 @path:105 @ext:106 @file:107 @filePath:108 @ranges:116

## profile 25
- ■profile :2
  @start:6 @end:10

## salter 511
- funcs salter:5 rs:34 salter.hasChar:439 salter.desalt:441 rows:454

## scooter 123
- funcs noTrailingZeros:12 precise:18 descience:28 pow:38 deg:46 build:63 scooter:75 scooter.near:120

## sds 179
- ■find :58
  @key:63 @path:67 @value:71 @keyValue:78 @pathValue:83 @traverse:88 @matchPath:90 @match:92 @reg:98
- funcs regexp:3 collect:29

## slash 310
- ■Slash :4
  @path:10 @normalize:32 @unslash:59 @relative:76 @absolute:107 @split:117 @contains:119 @splitDrive:121 @removeDrive:134 @isRoot:138 @splitFileLine:140 @hasFilePos:152 @sameFilePos:153 @sameFileLine:154 @removeFilePos:155 @splitFilePos:157 @removeLinePos:162 @removeColumn:163 @ext:168 @removeExt:169 @splitExt:170 @swapExt:171 @joinFilePos:173 @joinFileLine:183 @pathlist:190 @dir:215 @file:216 @name:217 @isAbsolute:219 @isRelative:220 @parse:222 @home:247 @user:248 @tmpdir:249 @tmpfile:251 @tmpsib:255 @tilde:260 @untilde:261 @unenv:262 @fileUrl:274 @samePath:276 @escape:278 @encode:280 @sanitize:287 @win:303 @error:305

## stash 85
- ■Stash :4
  @:9 keypath:23 get:25 set:31 del:45 isEmpty:47 clear:49 load:56 save:69

## testdir 39
- funcs testdir:21 testdir.id:31

## util 218
- funcs isEqual:6 zip:25 fold:35 reversed:44 max:46 min:47 pull:49 pullIf:57 keepIf:64 splitWith:66 findIf:82 findIndex:83 pullAll:85 uniq:95 uniqEqual:103 uniqBy:115 sortBy:131 replace:145 insert:150 defaults:152 pickBy:158 deleteBy:166 toPairs:173 fromPairs:184 sleep:191 uuid:193 sessionId:195 rad2deg:205 deg2rad:206 randInt:208 randIntRange:209 randRange:210 absMax:212 absMin:213 fade:215

## walkdir 69
- ■walkdir :3
  @:5 ignore:16 start:18

## watcher 364
- ■watcher :5
  @watch:24 @snapshot:49 @onRaw:56 @close:69 @openWatch:85 @onWatchError:95 @watchDir:101 @watchChildren:124 @readdir:131 @statPath:138 @seedDir:151 @ignoredPath:159 @markPending:167 @scheduleFlush:178 @flush:188 @underAny:313 @closeWatchedUnder:319 @pruneKnownUnder:327 @collectPaths:333 @walkPaths:341 @emitChange:354
