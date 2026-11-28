# colmns

## brocol 71
- ■brocol < choices :9
  @:11 isCursorVisible:18 show:20 onMouse:25 listDir:38

## browse 220
- ■browse < quicky :10
  @:12 arrange:33 draw:62 gotoDir:93 gotoDirOrOpenFile:111 preview:122 onWheel:153 applyChoice:159 choicesFiltered:178 onBrocolAction:182 onChoicesAction:188

## colorpicker 521
- ■colorpicker < view :7
  @:11 selectedIndex:67 onRadioSelected:69 backgroundChanged:71 colorVoided:73 voidSelectedColor:75 paletteFocused:83 pickerHeight:85 syncPalette:87 addCurrentColor:97 removePaletteColor:111 applyPaletteColor:126 rgb:139 hex:140 hsv:141 h:142 s:143 v:144 colorHex:146 foregroundHex:147 backgroundHex:148 swapColors:150 syncAll:155 syncRadio:161 syncSliders:173 syncInputs:179 setHex:184 setSelectedColor:197 sliderChanged:201 rgbChanged:209 emitChanged:217 updateSheet:227 show:240 setSheetColors:284 colorAtSelection:296 hexAtCursor:306 hide:343 submit:355 submitSue:383 replaceColor:414 cancel:434 onEsc:439 onKey:448 onReturn:468 onDelete:474 layout:480 draw:504

## dircol 243
- ■dircol < view :10
  @:12 @isParentItem:56 @isRootItem:58 @isInSystemRoot:60 @isAllowedPath:62 @contextItems:73 @contextActionAllowed:88 onCrumbsAction:99 onSessionMerge:104 setRoot:125 layout:136 draw:144 onContext:157 onContextChoice:171 onReveal:194 rename:198 focusTree:211 onResize:213 onToggle:214 onShow:224 onKey:229

## diritem 37
- ■diritem :4
  @symbol:5 @symbolName:11

## dirlist 39
- ■dirlist :6
  @items:8 @weight:27

## dirtree 482
- ■dirtree < filterchoice :11
  @:13 onGitStatus:27 applyGitStatusCache:82 onFileChange:87 onMouseLeave:96 selectEditorFile:98 revealEditorFile:105 onReveal:110 queuedReveal:117 reveal:127 openRelPath:147 setRoot:156 dirItems:189 openDir:198 openDirItems:215 restoreSessionState:260 onSessionMerge:274 refresh:276 setState:281 emitAction:290 closeDir:363 set:387 selectPrevKeepOffset:395 selectNextKeepOffset:401 selectOpenSiblingAboveOrParent:411 selectParent:420 drawSelections:429 indexOfOpenFile:442 itemForPath:451 itemIndexForPath:456 itemAtEvent:461 tilde:470 weight:472

## droop 85
- ■droop < quicky :8
  @:9 onHide:21 onShow:23 preview:41 drawFrame:43 onChoicesAction:59 arrange:63

## funcol 166
- ■funcol < view :7
  @:8 onFileLoaded:46 onSessionMerge:56 showColorpicker:66 showUniko:79 colorpickerVisible:89 layout:91 draw:107 onContext:122 focusTree:128 onFuncolResize:135 onFuncolToggle:136 onFuncolShow:146 onKey:151

## funtree 348
- ■funSyntax :16
  @:18 clear:37 setLines:39 setSegls:40 getClass:42 getClasses:43 getColor:44 getChar:73
- ■funtree < filterchoice :75
  @:77 onSessionMerge:93 onCursorsSet:101 localItems:105 selectItemForLineIndex:107 nameOfCurrentFunc:117 lineIndexOfCurrentFunc:118 lineIndexOfNextFunc:119 lineIndexOfPrevFunc:125 lineIndexForFunc:131 onFileIndexed:146 itemsForBaseClass:203 baseDividerName:251 toggleBases:259 jumpTo:277 emitAction:284

## quicky 280
- ■quicky < inputchoice :13
  @:15 arrange:34 draw:58 onMouse:68 showFiles:75 showRecentFiles:83 gotoDirOrOpenFile:87 showProjectFiles:89 calcWidthAndShowPathItems:132 showPathItems:140 openFileInEditor:166 moveSelection:173 choicesFiltered:183 preview:187 browseDir:204 hideMap:210 applyChoice:214 onCrumbsAction:231 onInputAction:237 onChoicesAction:241

## saveas 92
- ■saveas < browse :4
  @:5 inputIsActive:11 autoHide:13 onInputAction:15 onInputChange:21 moveFocus:23 showDialog:30 setFile:35 doSaveAs:44 closeDialog:51 onChoicesAction:56 onKey:69

## sheeditor 106
- ■sheeditor < view :6
  @:8 onFileLoaded:25 hide:33 show:39 layout:45 draw:57 hasFocus:66 grabFocus:67 moveFocus:72 onKey:82

## sheenode 145
- ■sheenode < view :7
  @:10 onInputChange:37 onHeightChange:54 onTypeAction:72 onArgAction:88 onMouseEnter:100 onNode:107 layout:127 draw:133

## sheetree 305
- ■sheetree < filterchoice :9
  @:11 hide:24 select:28 onSheetFocus:33 hideRect:46 showRect:47 grabFocus:53 onNode:58 onEditorResize:67 reloadTree:76 itemsForTree:84 addItemsForTree:92 onSheetEdited:103 onCursorsSet:117 highlightCursorNode:123 jumpTo:133 deleteCurrent:147 keepSelection:157 rowForRestore:168 sharedPrefix:195 copyCurrent:201 cutCurrent:208 pasteNode:213 moveCurrent:229 jumpToRow:239 selectNext:244 selectPrev:245 emitAction:253

## uniko 290
- ■uniko < view :8
  @:11 @parse:61 filter:118 focusInput:136 focusMatrix:141 incScale:147 show:153 hide:165 submit:176 copy:188 onKey:198 onInputAction:233 layout:238 draw:248 infoBubbles:260 drawInfo:276
