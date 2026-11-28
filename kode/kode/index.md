# index

## kode 236
- ■Kode :6
  @:8 onError:26 caret:60 eval:77 @compile:90 compile:92 ast:120 astr:133 @commonDir:137 @outPath:162 @run:171

## lexer 443
- ■Lexer :106
  @:108 onError:127 jsOnlyError:131 tokenize:154 tripdent:264 unslash:313 mergeop:330 uncomment:352 blockify:384
- funcs func:17

## operator 169
- ■Operator :37
  @:42 collect:47 exp:53 op:72 fixPrec:92 logChain:149 verb:166
- funcs precedence:6

## parse 801
- ■Parse < parseutils :68
  @:70 onError:75 nameIsReserved:77 parse:84 collectSeps:107 separated:115 juxtaposed:125 srcText:131 groupText:137 callable:139 plainGroup:141 checkGlued:147 exps:167 exp:346 rhs:529 firstLastOperand:629 firstLastError:636 lhs:649
- funcs plusString:53

## parser 1241
- ■Parser < parse :4
  scope:19 if:30 ifBlock:85 ifTail:118 for:131 forStep:166 each:179 forTail:190 while:225 whileTail:244 switch:257 when:311 try:333 import:374 destructAhead:394 destruct:407 use:445 export:569 dirFile:595 main:607 class:617 function:646 func:652 return:668 await:683 call:690 operation:738 incond:802 array:820 spread:848 slice:863 index:884 parens:907 argsWithoutParens:936 lcomp:952 curly:961 arrowAhead:985 unusableKey:1015 object:1027 keyval:1077 this:1129 prop:1138 assert:1155 qmrkop:1163 qmrkcolon:1182 section:1204 compare:1225 error:1235

## parseutils 300
- ■ParseUtils :4
  prepareCallAssign:6 shiftClose:44 shiftNewline:62 shiftNewlineTok:67 nameMethods:77 then:94 block:139 subBlocks:171 isSuitableForImplicitCall:202 ifSuitableForInline:215 stackAllowsBlockArg:231 noThenAhead:238 funcAhead:249 checkPostfix:264 sheapPush:271 sheapPop:276 push:282 pop:288 verb:297

## print 165
- ■Print :4
  @tokens:6 @token:15 @stack:32 @sheap:36 @block:54 @ast:76 @astr:118 @noon:156

## renderer 1642
- ■Renderer :9
  @:11 onError:19 render:21 mark:87 plain:91 header:97 nodes:172 node:194 atom:212 qmrkop:216 qmrkcolon:225 assert:229 fixAsserts:236 use:303 import:363 export:370 dirFile:392 main:404 class:415 super:456 mthd:466 function:488 funcs:542 prepareMethods:572 func:601 args:682 return:735 await:740 call:745 prof:806 if:818 ifInline:854 each:879 for:953 for_in:962 for_in_range:1011 for_of:1083 lcomp:1111 while:1123 switch:1140 when:1164 try:1180 token:1206 comment:1224 operation:1236 destruct:1366 incond:1375 parens:1380 spread:1386 object:1390 keyval:1399 prop:1404 index:1408 array:1445 slice:1452 stripol:1475 section:1491 subsect:1504 compare:1514 stmt:1526 arrayPattern:1533 arrayTarget:1537 negativeIndex:1547 assignee:1550 plainChain:1558 containsAssert:1566 pruneAssert:1575 clearAsserts:1583 sortVars:1601 freshVar:1610 lineVar:1620 makeVar:1622 verb:1631 ind:1633 ded:1639

## returner 128
- ■Returner :4
  @:9 collect:14 scope:16 func:22 if:43 try:52 switch:61 insert:68 profilend:93 exp:106 verb:125

## scoper 123
- ■Scoper :1
  @:6 collect:12 scope:20 func:31 exp:53 verb:120

## srcmap 258
- ■SourceMap :10
  @:12 verb:19 mark:23 plain:33 strip:38 done:101 add:119 generate:126 jscode:168 decodejs:176 sourcePosition:180 encodeVlq:212 base64decode:230 base64encode:232 encodeBase64:236
- ■LineMap :240
  @:243 verb:247 add:249

## stripol 166
- ■Stripol :4
  @:7 onError:13 collect:15 scope:20 exp:24 string:43 place:59 dissect:75 verb:163

## tester 261
- ■Tester :15
  @:17 setFilter:24 skips:28 location:35 section:45 sameObjects:66 compare:104 test:128 showSpace:170 timesText:176 oneLine:185 summarize:194 short:227

## utils 67
- funcs walkLast:3 lastLineCol:22 walkFirst:33 firstLineCol:52
