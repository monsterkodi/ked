# screen

## cells 314
- ■cells :5
  @:11 rect:13 size:14 xywh:15 zwh:16 layout:18 wx:20 wy:21 inside:23 outside:24 add:26 add_scaled:27 erase_scaled:28 erase_blocks:29 set:30 set_unsafe:31 set_char:32 set_ch_fg:33 set_bg:34 set_fg:35 set_fg_bg:36 set_attr:37 get_attr:38 isScaled:43 blockAt:48 get_char:56 get_bg:57 get_fg:58 isInsidePos:60 isOutsidePos:61 isInsideScreen:63 isOutsideScreen:64 isInsideEvent:66 isOutsideEvent:67 rectForScreen:69 posForScreen:70 screenForPos:71 posForEvent:72 bg_rect:74 bg_block:91 bg_fill:97 fill_rect:114 fill_row:125 fill_col:137 draw_frame:149 draw_rounded_border:188 draw_vertical_padding:212 draw_horizontal_padding:216 cellRectImageIdsFor:220 draw_cell_rect:246 del_cell_rect:276 hide_cell_rect:281 draw_rounded_cursor:288 draw_rounded_multi_cursor:293 set_mark:298 img:302 adjustContrastForHighlight:308

## screen 406
- ■screen :5
  @:15 init:19 add:30 addRun:43 scaled_char:54 add_scaled:56 markBlock:82 isBlock:90 blockAt:97 erase_scaled:104 erase_blocks:126 set:147 set_char:155 set_ch_fg:161 set_bg:168 set_fg:175 set_fg_bg:180 set_attr:186 get_attr:192 fill_bg:199 get_char:205 get_fg:211 get_bg:217 text:223 dumpChar:239 textMarked:249 textColored:275 set_mark:326 render:331 renderString:335

## ttio 899
- ■TTIO < events :5
  @:11 write:108 written:118 detach:120 clear:143 cols:148 rows:149 liveSize:151 onHeadlessResize:157 onInputData:161 steps:165 play:174 onEnd:178 setTitle:182 placeLineImage:184 placeImageSlice:196 placeImageOverlay:205 placeCellRectOverlay:211 placeOverlay:217 hideImageOverlay:225 hideCellRectOverlay:227 hideOverlay:229 sendImg:235 placeImg:248 hideImg:285 showImg:294 removeImgs:307 hideStaleImgs:321 hideImage:332 hideImagesInRange:336 deleteImage:340 deleteImagesInRange:344 sendImageData:350 setCursor:377 requestCursor:378 hideCursor:379 showCursor:380 syncStart:386 syncEnd:387 store:389 restore:390 onResize:392 parseKitty:402 parseCsi:499 parseEsc:515 parseRaw:545 keyEventForChar:569 keyEventForCombo:580 onPointer:589 setPointerStyle:596 parseMouse:600 emitMouseEvent:651 parseData:688 onData:743

## vterm 238
- ■vterm :4
  @:8 reset:10 blankRow:22 resize:29 feed:37 feedPlacements:105 csi:126 osc:151 apc:174 set:197 put:203 text:210 colored:214 placements:233
