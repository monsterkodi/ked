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
            if (blocks = this.rowBlocks(dir === 'down'))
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
            if (blocks = this.rowBlocks(false))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9pbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvam9pbi5rb2RlIl0sIm1hcHBpbmdzIjoiT0FDYyxXQUFQOzs7O1lBSUg7Ozs7UUFFSSxLQUFDO1FBRUQsT0FBTyxLQUFLLHdCQUF3QixLQUFDLEVBQUU7UUFDdkMsT0FBTyxLQUFLLHNCQUFzQixLQUFDLEVBQUUsTUFBTTtlQUUzQyxLQUFDLGFBQWEsS0FBSyxLQUFDO2tCQUV4QixzQ0FBNEI7Ozs7WUFFckIsS0FBQzs7Z0JBQ0csU0FBUyxLQUFDLFVBQVUsUUFBTzs7dUJBQ3hCLEtBQUMsWUFBWSxPQUFPLEtBQUs7OztRQUVuQyxVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtVQUUvRCxNQUFNLFdBQVcsV0FBVyxLQUFLLCtDQUErQyxLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUUsUUFBUSxRQUFRO1FBRTNILEtBQUMsU0FBUztRQUNWLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVztrQkFFaEIsd0NBQThCOzs7O1lBRXZCLEtBQUM7O2dCQUNHLFNBQVMsS0FBQyxVQUFVOzt1QkFDakIsS0FBQyxZQUFZLE9BQU8sTUFBTTs7O1FBRXBDLFNBQVMsS0FBSyxpQ0FBaUMsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFO1VBRXhFLE1BQU0sV0FBVyxXQUFXLEtBQUsseURBQXlELEtBQUMsRUFBRSxNQUFNLE9BQU8sS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFLFFBQVE7UUFFcEksS0FBQyxTQUFTO1FBQ1YsS0FBQyxjQUFjO2VBQ2YsS0FBQyxXQUFXO2tCQUVoQjs7OztRQUVJLFVBQVUsS0FBSyxnQ0FBZ0MsS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFO1VBRS9ELE1BQU0sV0FBVyxXQUFXLEtBQUssb0NBQW9DLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRSxRQUFRO1FBRXhHLEtBQUMsU0FBUztRQUNWLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVztrQkFFaEI7Ozs7UUFFSSxVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtVQUUvRCxNQUFNLFdBQVcsV0FBVyxLQUFLLHdDQUF3QyxLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUUsUUFBUTtRQUU1RyxLQUFDLFNBQVM7UUFDVixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVcifQ==
//# sourceURL=../../../../kode/ked/edit/act/join.kode
