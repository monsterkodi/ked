# index

## choices 344
- ■choices < editor :6
  @:18 setColor:35 extract:44 clear:46 clearEmpty:48 set:54 add:64 append:69 drawCursors:75 drawSelections:77 numChoices:106 numFiltered:107 currentIndex:109 current:110 choiceAtRow:120 rowForChoice:121 hasNext:123 hasPrev:124 nextRow:126 prevRow:133 pageUpRow:140 pageDownRow:152 select:164 highlight:174 selectFirst:180 moveSelection:182 selectPageUp:191 selectPageDown:192 selectNext:193 selectPrev:194 weight:201 filter:218 hoverChoiceAtIndex:240 unhover:251 dragChoiceAtIndex:258 clickChoiceAtIndex:264 doubleClickChoiceAtIndex:270 onMouse:276 emitAction:316 onKey:320

## clippo 406
- ■clippo < inputchoice :6
  @:12 startWatch:46 stopWatch:64 pollClipboard:74 onWatchData:78 remember:99 refreshHistory:112 show:116 rebuild:137 arrangeRect:169 arrange:183 draw:194 moveFocus:219 entryAtCurrent:228 selectRow:232 selectEntry:237 selectEntryDelta:251 selectMatch:260 scrollToRow:274 collectMatchEntries:287 onInputChange:300 applyCurrent:316 applyChoice:334 onKey:336 onInputAction:389 onChoicesAction:397

## context 80
- ■context < inputchoice :7
  @:12 arrange:20 @show:35 show:37 applyChoice:53 onWheel:58 draw:60 drawFrame:69

## differ 314
- ■differ < searcher :8
  @:11 onFileLoaded:40 show:42 diff:51 file:93 pageDownRow:102 pageUpRow:111 status:119 commit:197 history:216 patch:252 emitFileOpen:281 apply:287 onInputAction:298

## filterchoice 175
- ■filterchoice < choices :8
  @:13 toggleFilter:27 showFilter:32 hideFilter:39 onInputAction:48 selectLineAndAdjust:66 hasFocus:72 layout:74 draw:89 onKey:113 onMouse:159

## finder 163
- ■finder < inputchoice :6
  @:9 lineno:31 arrangeRect:46 arrange:55 show:65 searchText:102 apply:123 applyChoice:134 onChoicesAction:136 onInputAction:149

## greet 59
- ■greet < view :8
  @:11 hide:23 show:28 layout:33 draw:39

## inputchoice 231
- ■inputchoice < view :6
  @:11 setColor:41 inputIsActive:50 arrange:52 show:65 hide:76 onInputChange:81 onInputAction:92 autoHide:100 onChoicesAction:102 choicesFiltered:118 currentChoice:120 draw:125 drawChoices:134 drawFrame:139 moveFocus:159 onEscape:168 onKey:173 onMouse:206 onWheel:220

## macro 114
- ■macro < inputchoice :6
  @:9 arrange:13 show:33 hide:66 applyChoice:71

## menu 139
- ■menu < inputchoice :9
  @:12 arrange:18 show:56 showRecent:88 hide:96 onEscape:101 onNewFile:109 applyChoice:114 onWheel:126 draw:128

## replacer 319
- ■replacer < searcher :7
  @:10 show:36 createFileHandler:48 isExcluded:52 onFileToggled:54 setColor:93 arrange:100 drawChoices:111 drawFrame:117 drawInputFrame:132 moveFocus:144 onKey:156 onMouse:176 onChoicesAction:185 toggleFile:196 toggleLine:202 onReplaceInputAction:221 applyReplacement:228 runReplacement:239 onFileLoaded:311

## replacerfile 32
- ■replacerfile < searcherfile :3
  @:6 set:14 toggle:24

## searcher 313
- ■searcher < finder :9
  @:13 show:24 search:28 createFileHandler:155 arrange:159 arrangeRect:168 draw:177 onMouse:190 onFileLoaded:199 maxResultRows:214 updateGutterWidth:216 fileHeaderIndex:229 selectFileHeader:243 selectNextFileHeader:253 selectPrevFileHeader:254 emitFileOpen:256 highlightTextAndEmitRedraw:265 sortFiles:270 filterFiles:291 apply:296 onInputAction:302

## searcherfile 83
- ■searcherfile < view :5
  @:8 set:29 layout:37 draw:51 onMouse:69 onCrumbsAction:78
