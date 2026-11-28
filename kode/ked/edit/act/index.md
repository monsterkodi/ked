# index

## del 117
- funcs delete:8 deleteSelection:97 deleteRanges:103

## insert 93
- funcs insert:8 insertAsciiHeaderForSelectionOrWordAtCursor:28 surroundSelection:37 replaceLineRanges:45

## join 56
- funcs joinLines:6 moveSelectionOrCursorLines:15 cloneSelectionAndCursorLines:25 toggleCommentAtSelectionOrCursorLines:35 toggleCommentTypeAtSelectionOrCursorLines:45

## jump 118
- funcs jumpEntry:9 pushJump:22 jumpOlder:30 jumpNewer:45 jumpToEntry:60 jumpChangeOlder:71 jumpChangeNewer:86 jumpTo:103 pruneJumps:112

## macro 150
- funcs macroEvent:5 markMacroControlKey:12 startMacroRecording:16 stopMacroRecording:35 macroError:54 playLastMacro:60 playMacro:66 replayMacroKeys:91 recordMacroKey:114 feedKey:129

## main 103
- funcs setMain:7 mainCursor:12 setMainCursor:14 moveMainCursorInDirection:23 moveMainCursor:32 singleCursorAtEndOfLine:54 singleCursorAtIndentOrStartOfLine:62 singleCursorPage:78 jumpToWordAtCursor:89 wordAtCursor:94 chunkBeforeCursor:95 chunkAfterCursor:96 setMainCursorAndSelect:98

## multi 196
- funcs allCursors:8 scaleAdjustedColumn:10 expandCursors:19 contractCursors:34 addCursor:51 addCursors:58 delCursorsInRange:62 moveCursors:68 moveCursorsToStartOfSelections:144 moveCursorsToEndOfSelections:156 moveCursorsToEndOfLines:168 isAnyCursorInLine:179 chunksBeforeCursors:184 moveCursorsAndSelect:186

## novim 1865
- funcs novimState:9 executeNovim:17 searchPosition:60 jumpByHighlight:74 searchWrapTarget:112 wordSpansForText:118 searchWord:136 matchBracket:187 startVisual:238 stopVisual:252 rememberVisual:262 startLastVisual:280 visualPairs:306 visualRangeForPair:332 visualBlockRanges:349 blockRangesForShape:360 blockRangesForRect:371 updateVisual:390 visualDelete:418 visualYank:447 visualChange:470 visualReplace:485 visualBlockInsert:516 visualRepeatShapes:532 visualSwap:571 visualTextObject:592 indentByMotion:617 indentVisual:635 indentAtIndices:667 applyChange:692 beginNovimInsert:697 endNovimInsert:706 startNovimInsert:715 startNovimReplace:731 replaceNovimChar:746 replaceNovimBackspace:789 recordNovimInsert:834 recordNovimBackspace:843 finishNovimInsert:851 repeatChange:874 repeatIndent:898 repeatCase:906 repeatReplaceMode:914 replaceTextAtCursors:925 repeatPut:959 repeatInsert:965 replayInsert:974 replayChange:989 putOpenLines:1005 replayBlockInsert:1016 insertForRepeat:1032 repeatVisual:1040 replayVisual:1047 rangeForVisualShape:1141 usesClipboard:1162 copyRegisterToClipboard:1171 registerFromClipboard:1175 selectByMotion:1179 setNovimRegister:1200 deleteByMotion:1213 changeByMotion:1229 yankByMotion:1243 flashYank:1265 clearYankFlash:1275 registerForPut:1287 putRegister:1294 putRegLines:1306 putLines:1318 putText:1353 openLine:1370 insertAtIndent:1378 replaceRanges:1382 replaceChars:1424 changeCaseInRanges:1459 caseByMotion:1513 visualCase:1540 toggleCase:1570 joinLinesVim:1608 moveByMotion:1677 moveByCharFind:1699 highlightCharFind:1719 clampCursorsToLines:1733 undoCommand:1750 collectSubstitutions:1759 selectSubstitutions:1776 applySubstitutions:1793 applySubstitutionAt:1816 windowLine:1827 moveCursorsToWindowLine:1839 windowMotionRange:1851 rangeForMotion:1859

## popo 168
- funcs popoLayout:8 popoDraw:24 cellRectShowable:42 setCellRect:47 syncCellRect:54 popoEditors:64 popoEditorForEvent:72 popoEditorNodeForEvent:74 popoEditorNodeAtPos:79 popoEditorNodeWithFocus:84 popoEditorWithFocus:89 popoEditorPosForPos:94 posForPopoEditorPos:102 focusPopoEditorAtCursor:109 mainCursorFromPopoEditor:117 extOfNode:122 attachEditors:124 attachEditorToNode:135

## select 475
- funcs select:7 allSelections:26 allHighlights:27 selectWordAtCursor_highlightSelection_selectAllHighlights:29 highlightWordAtCursor_deselectCursorHighlight_moveCursorToNextHighlight:42 selectWordAtCursor_highlightSelection_addNextHighlightToSelection:52 selectWordAtCursor_highlightSelection_selectNextHighlight:64 highlightWordAtCursor_deselectCursorHighlight_moveCursorToPrevHighlight:72 selectWordAtCursor_highlightSelection_addPrevHighlightToSelection:82 selectWordAtCursor_highlightSelection_selectPrevHighlight:88 selectWordAtCursor_highlightSelection:96 highlightSelection:102 highlightText:114 deselectCursorHighlight:120 selectAllHighlights:128 selectNextHighlight:141 selectPrevHighlight:149 addCurrentOrNextHighlightToSelection:163 addCurrentOrPrevHighlightToSelection:173 addNextHighlightToSelection:183 addPrevHighlightToSelection:191 moveCursorToNextHighlight:205 moveCursorToPrevHighlight:214 selectSpan:226 deselectSpan:230 addRangeToSelectionWithMainCursorAtEnd:242 addRangeToSelection:247 addSpanToSelection:255 selectChunk:257 selectWord:263 selectLine:269 selectPrevLine:276 selectNextLine:281 selectCursorLines:286 selectAllLines:294 selectMoreLines:303 selectLessLines:310 textOfSelection:317 selectedText:318 selectionsOrCursorLineRanges:320 selectionsOrCursorWordRanges:326 cursorWordRanges:331 textOfSelectionOrCursorLines:339 isSingleLineSelected:343 isSelectedLine:347 isFullySelectedLine:356 isPartiallySelectedLine:363 isSpanSelectedLine:370 isHighlightedLine:379 deselect:386 clearHighlights:391 clearCursors:396 hasCursorsHighlightsOrSelections:401 clearCursorsHighlightsAndSelections:405 countSelectionsOrCursorLines:412 sortSelectionsOrCursorLines:429 indentSelectedLines:454 deindentSelectedOrCursorLines:466

## sheet 387
- funcs mcNode:9 sheetNodeAt:11 sheetMouse:23 sheetClear:41 sheetResetViews:52 sheetCursorsSet:65 sheetTextNodes:72 insertIntoSheet:82 sheetCellsForLine:95 sheetPosInDirection:97 sheetPosForCell:109 sheetPosOnLine:117 scaleSheetNode:128 sheetCellsValue:166 deleteSheetNode:174 shiftSheetNode:188 insertSheetNode:202 setSheetTree:213 sheetText:221 clearSheet:227 restoreSheet:235 fitSheet:245 commitSheet:256 renderSheet:260 sheetData:304 moveSheetNode:326 resizeSheetNode:356

## sue 180
- funcs sueAt:6 setSue:18 changeSue:23 loadSue:31 applySueAreas:38 clearSueForRanges:45 toggleSueFlag:60 stepScales:75 clearScales:100 lineCell:119 rowCol:125 posInRow:134 viewX:149 rowDelta:151 scaleRunsForLine:153 clearSueAtCursorOrSelection:160 sueColorAtSelection:165
