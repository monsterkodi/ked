# index

## complete 272
- ■complete :7
  @:9 hasScaledTextAfterCursor:31 complete:40 posForCursor:64 word:70 chunksForLines:112 hide:134 hidden:139 onEditorLayout:141 handleKey:146 onMouse:163 onWheel:175 moveSelection:181 apply:187 onChoicesAction:200 currentWord:205 preDrawLines:212 drawCompletion:223 drawPopup:242

## draw 552
- ■draw < view :9
  @:11 draw:23 runsForLine:77 selectionBackgroundFor:87 cellsForLine:106 drawLine:113 drawColorBackgrounds:223 drawRowBackground:239 rowFits:246 lineFits:248 drawTrailingRows:254 drawHighlights:260 drawSelections:308 drawYank:327 drawRange:337 clipToView:385 cursorRunScale:398 cursorRowAndScale:408 posCell:419 mainCursorColor:425 drawCursors:431 showCursorsOutsideRects:481 isCursorInAnyRect:490 drawColorPills:498 drawAsciiHeader:509

## editor 302
- ■editor < draw :10
  @:17 setRectree:41 delRectree:48 onModesLoaded:54 layout:59 onWheel:94 isCursorInEmpty:120 isCursorVisible:126 isCursorInRect:132 syntaxColorAtMainCursor:139 syntaxClassAtMainCursor:156 toggleStyle:172 scaleLine:178 unscaleLine:184 deleteSheetNode:190 scaleSheetNode:198 clearDecoration:206 grabFocus:210 hasAnyFocus:217 hasFocus:218 onFocus:220 onKey:224

## keys 122
- funcs handleKey:9

## mode 158
- ■mode :5
  @names:22 @loadModules:24 @autoStartForEditor:48 @start:57 @stop:66 @toggle:78 @isActive:85 @get:87 @insert:92 @postInsert:99 @deleteSelection:105 @handleKey:112 @cursorsSet:119 @themeColor:128 @preDrawLines:136 @postDraw:143 @fileLoaded:149

## specs 46
- ■specs :1

## state 688
- ■state < events :10
  @:17 toggleMode:46 startMode:51 stopMode:56 owner:60 clearHistory:67 set:74 setSelections:80 setHighlights:81 colorAtPos:83 setCursors:92 textOfSelectionOrWordAtCursor:136 setText:145 setLines:149 setSegls:155 loadLines:168 loadSegls:174 clearSingle:179 clearEmpty:180 clearSegls:181 addLine:218 appendLines:227 changeLinesSegls:238 linesInView:275 applyScales:277 lineScale:283 lineHeight:295 rowPrefix:297 totalRows:330 rowsBeforeLine:334 lineAtAbsoluteRow:341 viewTopRow:361 rowOfLine:363 lineAtRow:365 startForRow:369 maxViewLine:382 maxTopRow:393 marginValue:397 viewMargin:409 cursorCol:416 posForCell:421 clearLines:430 isValidLineIndex:435 isInvalidLineIndex:436 currentFile:438 undo:448 redo:459 begin:470 end:475 pushState:489 swapState:490 isDirty:492 hasRedo:493 gutterCols:495 cut:501 copy:511 paste:519 scrollView:525 adjustViewForMainCursor:558 initView:652 setView:662 setScrollTop:674 rangeForVisibleLines:683

## susan 103
- funcs draw:19 styleCell:78
