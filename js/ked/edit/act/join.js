import belt from "../tool/belt.js"

export default function ()
{
    return {joinLines:(function ()
    {
        var idxs, rngs

        this.moveCursorsToEndOfLines()
        idxs = belt.lineIndicesForPositions(this.s.cursors)
        rngs = belt.rangesForJoiningLines(this.s.lines,idxs)
        return this.deleteRanges(rngs,this.allCursors())
    }).bind(this),moveSelectionOrCursorLines:(function (dir)
    {
        var blocks, cursors, indices, lines, selections

        if (this.hasWrap())
        {
            if (blocks = this.rowBlocks())
            {
                return this.rebuildRows(blocks,true,dir)
            }
        }
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        ;[lines,selections,cursors] = belt.moveLineRangesAndPositionsAtIndicesInDirection(this.s.lines,this.s.selections,this.s.cursors,indices,dir)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }).bind(this),cloneSelectionAndCursorLines:(function (dir)
    {
        var blocks, cursors, lines, selections

        if (this.hasWrap())
        {
            if (blocks = this.rowBlocks())
            {
                return this.rebuildRows(blocks,false,dir)
            }
        }
        blocks = belt.blockRangesForRangesAndPositions(this.s.lines,this.s.selections,this.s.cursors)
        ;[lines,selections,cursors] = belt.cloneLineBlockRangesAndMoveRangesAndPositionsInDirection(this.s.lines,blocks,this.s.selections,this.s.cursors,dir)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }).bind(this),toggleCommentAtSelectionOrCursorLines:(function ()
    {
        var cursors, indices, lines, selections

        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        ;[lines,selections,cursors] = belt.toggleCommentsInLineRangesAtIndices(this.s.lines,this.s.selections,this.s.cursors,indices)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }).bind(this),toggleCommentTypeAtSelectionOrCursorLines:(function ()
    {
        var cursors, indices, lines, selections

        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        ;[lines,selections,cursors] = belt.toggleCommentTypesInLineRangesAtIndices(this.s.lines,this.s.selections,this.s.cursors,indices)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9pbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvam9pbi5rb2RlIl0sIm1hcHBpbmdzIjoiT0FDYyxXQUFQOzs7O1lBSUg7Ozs7UUFFSSxLQUFDO1FBRUQsT0FBTyxLQUFLLHdCQUF3QixLQUFDLEVBQUU7UUFDdkMsT0FBTyxLQUFLLHNCQUFzQixLQUFDLEVBQUUsTUFBTTtlQUUzQyxLQUFDLGFBQWEsS0FBSyxLQUFDO2tCQUV4QixzQ0FBNEI7Ozs7WUFFckIsS0FBQzs7Z0JBQ0csU0FBUyxLQUFDOzt1QkFDUCxLQUFDLFlBQVksT0FBTyxLQUFLOzs7UUFFbkMsVUFBVSxLQUFLLGdDQUFnQyxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUU7VUFFL0QsTUFBTSxXQUFXLFdBQVcsS0FBSywrQ0FBK0MsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFLFFBQVEsUUFBUTtRQUUzSCxLQUFDLFNBQVM7UUFDVixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVc7a0JBRWhCLHdDQUE4Qjs7OztZQUV2QixLQUFDOztnQkFDRyxTQUFTLEtBQUM7O3VCQUNQLEtBQUMsWUFBWSxPQUFPLE1BQU07OztRQUVwQyxTQUFTLEtBQUssaUNBQWlDLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtVQUV4RSxNQUFNLFdBQVcsV0FBVyxLQUFLLHlEQUF5RCxLQUFDLEVBQUUsTUFBTSxPQUFPLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRSxRQUFRO1FBRXBJLEtBQUMsU0FBUztRQUNWLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVztrQkFFaEI7Ozs7UUFFSSxVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtVQUUvRCxNQUFNLFdBQVcsV0FBVyxLQUFLLG9DQUFvQyxLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUUsUUFBUTtRQUV4RyxLQUFDLFNBQVM7UUFDVixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVc7a0JBRWhCOzs7O1FBRUksVUFBVSxLQUFLLGdDQUFnQyxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUU7VUFFL0QsTUFBTSxXQUFXLFdBQVcsS0FBSyx3Q0FBd0MsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFLFFBQVE7UUFFNUcsS0FBQyxTQUFTO1FBQ1YsS0FBQyxjQUFjO2VBQ2YsS0FBQyxXQUFXIn0=
//# sourceURL=../../../../kode/ked/edit/act/join.kode
