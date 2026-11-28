# index

## belt 380
- ■belt :5
  @sum:7 @pos:17 @samePos:19 @normalizePositions:21 @sortPositions:29 @removeDuplicatePositions:31 @indexOfPosInPositions:40 @lineIndicesForPositions:45 @positionInDirection:52 @movePositionsInDirection:62 @traversePositionsInDirection:66 @neighborPositionInDirection:72 @positionsContain:78 @positionsOutsideRange:84 @deltaOfPosToRect:88 @columnPositionsMap:101 @neighborPositionGroups:109 @positionColumns:119 @isPosInsideRange:128 @isPosOutsideRange:134 @isPosBeforeRange:136 @isPosAfterRange:140 @isPosTouchingRange:144 @rangeContainsPos:151 @rangeContainsRange:152 @rangeTouchesPos:153 @rangeForPos:155 @rangeForSpan:156 @rangeFromStartToEnd:157 @rangesForSpans:158 @isEmptyRange:160 @isRangeEmpty:161 @startOfRange:163 @endOfRange:164 @rangeGrownBy:166 @rangeShrunkenBy:167 @rangesShrunkenBy:168 @rangesGrownBy:169 @isSameSpan:173 @isSameRange:174 @isPosInsideSpan:176 @isPosBeforeSpan:182 @isPosAfterSpan:186 @isPosBeforeOrInsideSpan:190 @startOfSpan:194 @endOfSpan:195 @nextSpanAfterPos:197 @prevSpanBeforePos:210 @normalizeSpans:221 @rangesContainLine:231 @rangesContainSpan:237 @rangesContainRange:238 @normalizeRanges:244 @startPositionsOfRanges:253 @endPositionsOfRanges:254 @removeTrailingEmptyRange:256 @rangesForLinesSplitAtPositions:263 @rangeInRangesContainingPos:273 @rangeInRangesTouchingPos:279 @lineIndicesForRangesOrPositions:287 @lineIndicesForRangesAndPositions:293 @lineIndicesForSpans:299 @frontmostSpans:303 @lineIndicesForRange:311 @lineIndicesForRanges:321 @blockRangesForRangesAndPositions:332 @mergeLineRanges:353

## cell 88
- ■cell :2
  @cells:4 @metas:5 @matrix:7 @cellsForLines:17 @cellSize:26 @stampLines:28 @wrapCellRect:38 @clampCellRect:50 @cellsWithChar:62 @cellsInRect:71 @cellNeighborsAtPos:81

## changelist 74
- ■changelist :1
  @:10 tooClose:17 record:23 retain:44 older:50 newer:58 reset:66

## cmdlinehistory 108
- ■cmdlinehistory :1
  @:8 session:17 list:27 store:40 add:50 reset:70 prev:78 next:95

## colorspans 274
- ■colorspans :3
  @normalize:12 @spansForLine:43 @colorAtPos:53 @segmentsForRange:63 @removeSegment:89 @overlay:103 @clear:121 @lineMap:138 @adjustSegment:191 @adjust:244

## edit 547
- ■edit :5
  @insertTextAtPositions:9 @insertSurroundAtRanges:103 @deleteLineRangesAndAdjustPositions:122 @adjustPositionsForDeletedLineRange:167 @moveCursorsInSameLineBy:189 @addLinesBelowPositionsToRanges:203 @removeLinesAtPositionsFromRanges:227 @rangeForJoiningLine:244 @rangesForJoiningLines:246 @moveLineRangesAndPositionsAtIndicesInDirection:250 @cloneLineBlockRangesAndMoveRangesAndPositionsInDirection:287 @toggleCommentsInLineRangesAtIndices:330 @toggleCommentTypesInLineRangesAtIndices:363 @deindentLineRangesAndPositionsAtIndices:377 @indentLineRangesAndPositionsAtIndices:407 @extendLineRangesFromPositionToPosition:434 @extendLineRangesByMovingPositionsInDirection:452 @clampLineRanges:511 @removeFromLineRangesBetweenPositions:521

## ex 305
- ■ex :3
  @parseEx:5 @exTrimLeft:39 @exRemoveOneSpace:47 @exBound:54 @exScan:60 @parseSubstitute:87 @isSubstituteFlags:140 @exReplacementTokens:149 @parseSubstitutePattern:190 @parseGlobal:203 @substituteLine:225 @lineMatches:233 @patternSpans:262 @joinSubstitution:278 @exExpandReplacement:292

## fill 78
- ■fill :1
  @pattern:3 @intersect:27 @bands:39 @fillBlank:63 @fillBlanks:70

## jumplist 82
- ■jumplist :1
  @:5 sameLine:12 retain:20 removeLine:26 trim:35 record:40 older:55 newer:73

## layout 727
- ■layout :4
  @absolutize:20 @regionize:26 @inBox:36 @linesHeight:59 @parseHeight:69 @heightText:85 @offset:97 @exact:99 @edge:109 @extent:111 @blockersIn:121 @addRegions:133 @flows:146 @intervalsOf:152 @cutBy:164 @pageOf:208 @titlify:217 @titleIn:228 @roleOf:237 @typeOf:239 @argOf:246 @sourceOf:252 @plainNode:258 @dataNode:274 @linesOf:288 @textOf:294 @scaleOf:296 @liveNode:298 @nodeAtPos:312 @moveNode:317 @resizeNode:381 @stepWidth:429 @incrValue:438 @removeNode:447 @pathOf:458 @nodeAtPath:472 @ownProps:481 @isNodeData:487 @appendChild:502 @shiftNode:509 @reframe:547 @parentOf:566 @addTextNode:576 @topmostIn:587 @scaleOf:599 @holds:605 @lineOfRow:613 @areasOfCells:619 @gridOf:641 @paintTree:657 @paintNode:666 @channelMaskOf:700

## misc 196
- ■misc :23
  @cachedWords:25 @prepareWordsForCompletion:41 @isCommentLine:169 @indexOfExtremePositionInDirection:174
- funcs cachedWords:10

## motion 777
- ■motion :5
  @isLinewise:35 @mergeRanges:37 @range:66 @rangeForChars:100 @rangeForCharsBack:105 @rangeForBol:109 @rangeForEol:112 @rangeForLines:116 @rangeForLineFirstDown:121 @rangeForLineFirstUp:124 @rangeForLineFirst:127 @eofPosition:130 @isSpaceSeg:133 @firstNonBlankIndex:135 @isSentenceEnd:143 @uniqueStarts:151 @sentenceStarts:159 @startAfter:198 @startBefore:203 @sentencePositionAfter:210 @sentencePositionBefore:216 @rangeForSentence:222 @rangeForSentenceBack:226 @paragraphEndAfter:230 @paragraphPositionAfter:250 @paragraphStartBefore:258 @paragraphPositionBefore:282 @rangeForParagraph:290 @rangeForParagraphBack:296 @rangeForWord:300 @rangeForWordEnd:311 @rangeForWordBack:320 @charFindMatches:329 @charFindLanding:340 @charFindLandings:355 @charFindPosition:365 @rangeForCharFind:389 @wordCategory:417 @widthAt:425 @wordStartAfter:427 @wordEndAfter:461 @wordStartBefore:493 @objectX:520 @widthAtOrEnd:527 @isEscaped:532 @rangeForTextObject:540 @wordBoundsAt:551 @trailingWsEnd:565 @leadingWsStart:571 @nextWordAfterIndex:577 @rangeForWordObject:596 @rangeForWords:626 @rangeForPairObject:654 @rangeForQuoteObject:677 @flatChars:731 @pairSpansForPosition:743 @rangeForBracketObject:763

## pair 323
- ■pair :9
  @isUnbalancedPosition:11 @isRangeInString:24 @rangeOfStringSurroundingRange:26 @rangeOfInnerStringSurroundingRange:31 @rangesOfStringsInText:40 @positionsAndRangesOutsideStrings:57 @codeunitIndexForColumn:70 @columnForCodeunitIndex:75 @pairsAtPositions:85 @rangesOfNestedPairsAtPositions:101 @spansOfNestedPairsAtPositions:111 @rangesOfPairsSurroundingPositions:137 @stringDelimiterSpansForPositions:146 @bracketIndex:160 @indexOfBracketAtOrAfter:168 @openCloseSpansForPositions:183 @openCloseSpansForPosition:193 @pairSpansAtPosition:301

## register 251
- ■register :2
  @:4 @cloneValue:8 @textForValue:22 @recordForText:31 @eventForSpecial:42 @keysForText:53 @textForKeys:80 @target:105 @appendValues:116 textForValue:133 keysForText:134 macroTarget:136 read:145 write:155 set:190 setMacro:201 shiftNumbered:224 readClipboard:235 writeClipboard:241

## salt 51
- ■salt :5
  @isSaltedLine:7 @findPositionsForSaltInsert:13 @insertAsciiHeaderForPositionsAndRanges:34

## sue 743
- ■sue :182
  @addFlags:193 @styleOfValues:195 @styleFlagsAt:204 @rangesWithToggledFlag:226 @runsForLine:270 @cellPositionsForLine:310 @dataOf:335 @sueAscii:338 @sueEncode:347 @sueDecode:351 @adjust:361 @boxForAreaAndLines:394 @boxMinusRange:416 @rangesCutFromAreasInLines:447 @areaWithBoxGeometry:473 @areasWithoutLineScales:478 @areasForColors:488 @areasWithRun:502 @areasWithRunScale:509 @areasWithoutRun:521 @areasWithSteppedRunsInLines:538 @areasWithSteppedLineScales:565 @isWrapLine:581 @areasWithWraps:587 @wrapStarts:605 @wrapIndent:645 @skipBlanks:661 @markerLength:672 @desue:701 @ensue:719
- funcs addFlags:34 isMark:53 isTag:63 tagOf:67 plainOf:69 textOf:71 fromString:77 hex4:83 escape:89 digits:99 payloadTotal:107 splitTags:117 collect:124 insertionIndex:142 wrapLineIndex:164

## text 763
- ■text :5
  @linesForText:7 @joinLines:9 @seglsForText:15 @colorSeglsForText:19 @seglsForLineRange:93 @segsForLineSpan:113 @segsForPositions:121 @textForLineRange:131 @textForLineRanges:150 @replaceTextsInLineRanges:160 @textForSpans:195 @lineSpansForText:199 @textFromBolToPos:214 @textFromPosToEol:215 @isOnlyWhitespace:217 @numIndent:221 @splitLineIndent:223 @reindent:225 @numIndentOfLines:231 @numIndentBelowPos:238 @lineIndentAtPos:242 @indentLines:246 @seglRangeAtPos:252 @lineRangeAtPos:256 @lineRangesForPositions:260 @numFullLinesInRange:268 @numLinesInRange:281 @isEmptyLineAtPos:283 @lineRangesInRange:285 @seglsForRange:292 @indexOfLongestLine:310 @widthOfLines:321 @widthOfLinesIncludingColorBubbles:325 @diffLines:338 @lineIndexMap:408 @beforeAndAfterForPos:530 @joinLineColumns:537 @splitTextAtCols:549 @splitLinesAtCols:558 @splitLineRange:570 @splitLineRanges:587 @isLinesPosInside:594 @isLinesPosOutside:595 @isValidLineIndex:597 @isInvalidLineIndex:598 @isMultiLineRange:600 @isFullLineRange:602 @isSpanLineRange:604 @rangeOfLine:606 @rangeOfClosestChunkToPos:610 @rangeOfClosestChunkLeftToPos:620 @rangeOfClosestChunkRightToPos:630 @wordAtPos:642 @chunkBeforePos:648 @chunkAfterPos:655 @rangeOfClosestWordToPos:662 @rangeOfWhitespaceLeftToPos:671 @rangeOfWordOrWhitespaceLeftToPos:688 @rangeOfWordOrWhitespaceRightToPos:705 @lineChar:719 @categoryForChar:721 @jumpDelta:730 @numCharsFromPosToWordOrPunctInDirection:753
