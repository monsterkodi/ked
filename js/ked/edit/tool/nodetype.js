var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nodetype


nodetype = (function ()
{
    function nodetype ()
    {}

    nodetype["TYPES"] = {label:{view:'label',height:1},matrix:{view:'matrix',focus:true,emits:['submit']},slider:{view:'colorslider',height:1,focus:true,emits:['valueChange']},input:{view:'input',height:1,editable:true,focus:true,emits:['valueChange','action']},text:{paints:'editor',flows:true,scales:true,editable:true,focus:true},spinner:{paints:'live',height:1,flows:true,scales:true},pattern:{paints:'chars',flows:true},image:{paints:'image',flows:true},bg:{paints:'colors'},fg:{paints:'colors'},erase:{}}
    nodetype["ARGS"] = {label:[{type:'string',name:'text'}],matrix:[{type:'string',name:'chars'}],slider:[{type:'string',name:'gradient'}],input:[{type:'string',name:'text'}],text:[{type:'string',name:'syntax'}],erase:[{type:'strings',name:'channels',values:['bg','fg','char'],multi:true}],pattern:[{type:'string',name:'chars'}],spinner:[{type:'strings',name:'animation',values:'spinner.animations'},{type:'int',name:'fps'}],image:[{type:'file',name:'path'}],bg:[{type:'color',name:'color'}],fg:[{type:'color',name:'color'}]}
    nodetype["typeOfNode"] = function (node)
    {
        var type

        if (!(node != null))
        {
            return
        }
        for (type in nodetype.TYPES)
        {
            if ((node[type] != null))
            {
                return type
            }
        }
    }

    nodetype["argOfNode"] = function (node)
    {
        var type

        type = nodetype.typeOfNode(node)
        if ((type != null))
        {
            return node[type]
        }
    }

    nodetype["roleOfNode"] = function (node)
    {
        var _45_51_

        return ((_45_51_=nodetype.typeOfNode(node)) != null ? _45_51_ : ((!_k_.empty((node.children)) ? 'box' : 'rect')))
    }

    nodetype["scaleOfNode"] = function (node)
    {
        var _51_29_

        if (!(nodetype.TYPES[nodetype.typeOfNode(node)] != null ? nodetype.TYPES[nodetype.typeOfNode(node)].scales : undefined))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_51_29_=node.scale) != null ? _51_29_ : 1)))
    }

    nodetype["isNodeType"] = function (name)
    {
        return nodetype.TYPES.hasOwnProperty(name)
    }

    nodetype["nodePaints"] = function (node)
    {
        return (nodetype.TYPES[nodetype.typeOfNode(node)] != null ? nodetype.TYPES[nodetype.typeOfNode(node)].paints : undefined)
    }

    nodetype["nodeHeight"] = function (node)
    {
        return (nodetype.TYPES[nodetype.typeOfNode(node)] != null ? nodetype.TYPES[nodetype.typeOfNode(node)].height : undefined)
    }

    nodetype["nodeScales"] = function (node)
    {
        return (nodetype.TYPES[nodetype.typeOfNode(node)] != null ? nodetype.TYPES[nodetype.typeOfNode(node)].scales : undefined) === true
    }

    nodetype["nodeFlows"] = function (node)
    {
        if (node.flows === false)
        {
            return false
        }
        return (nodetype.TYPES[nodetype.typeOfNode(node)] != null ? nodetype.TYPES[nodetype.typeOfNode(node)].flows : undefined) === true
    }

    return nodetype
})()

export default nodetype;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm9kZXR5cGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvdG9vbC9ub2RldHlwZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLFlBQUQ7Ozs7O0lBRUksVUFBQyxXQUVHLE9BQVcsS0FBTyxRQUFjLE9BQU8sR0FDdkMsUUFBVyxLQUFPLFNBQWdFLE1BQU0sS0FBTSxPQUFPLFdBQ3JHLFFBQVcsS0FBTyxjQUFjLE9BQU8sRUFBMkMsTUFBTSxLQUFNLE9BQU8sZ0JBQ3JHLE9BQVcsS0FBTyxRQUFjLE9BQU8sRUFBNEIsU0FBUyxLQUFNLE1BQU0sS0FBTSxPQUFPLGNBQWMsV0FDbkgsTUFBVyxPQUFPLFNBQXdCLE1BQU0sS0FBTSxPQUFPLEtBQU0sU0FBUyxLQUFNLE1BQU0sTUFDeEYsU0FBVyxPQUFPLE9BQWMsT0FBTyxFQUFHLE1BQU0sS0FBTSxPQUFPLE1BQzdELFNBQVcsT0FBTyxRQUF3QixNQUFNLE1BQ2hELE9BQVcsT0FBTyxRQUF3QixNQUFNLE1BQ2hELElBQVcsT0FBTyxVQUNsQixJQUFXLE9BQU8sVUFDbEI7SUFFSixVQUFDLFVBRUcsUUFBWSxLQUFLLFNBQVUsS0FBSyxTQUNoQyxTQUFZLEtBQUssU0FBVSxLQUFLLFVBQ2hDLFNBQVksS0FBSyxTQUFVLEtBQUssYUFDaEMsUUFBWSxLQUFLLFNBQVUsS0FBSyxTQUNoQyxPQUFZLEtBQUssU0FBVSxLQUFLLFdBQ2hDLFFBQVksS0FBSyxVQUFVLEtBQUssV0FBVyxRQUFRLEtBQUssS0FBSyxRQUFRLE1BQU0sT0FDM0UsVUFBWSxLQUFLLFNBQVUsS0FBSyxVQUNoQyxVQUFZLEtBQUssVUFBVSxLQUFLLFlBQVksT0FBTyx1QkFBdUIsS0FBSyxNQUFNLEtBQUssUUFDMUYsUUFBWSxLQUFLLE9BQVUsS0FBSyxTQUNoQyxLQUFZLEtBQUssUUFBVSxLQUFLLFVBQ2hDLEtBQVksS0FBSyxRQUFVLEtBQUs7SUFFcEMsVUFBQyx5QkFBWTs7OztjQUVBOzs7O2FBRUwsUUFBUSxTQUFTOztpQkFDUCxLQUFLOzt1QkFBYjs7Ozs7SUFFVixVQUFDLHdCQUFXOzs7O1FBRVIsT0FBTyxTQUFTLFdBQVc7YUFFWDs7bUJBQWQsS0FBSzs7OztJQUVYLFVBQUMseUJBQVk7Ozs7eUJBQVEsU0FBUyxXQUFXLHlDQUFlLEtBQUssYUFBWSxRQUFROzs7SUFFakYsVUFBQywwQkFBYTs7OztjQUVDLFNBQVMsTUFBTSxTQUFTLFdBQVcsaUJBQW5DLFNBQVMsTUFBTSxTQUFTLFdBQVcsT0FBUTs7bUJBQXBEOzt1QkFFRSxxQkFBTSxLQUFLLDJCQUFROzs7SUFFM0IsVUFBQyx5QkFBWTs7ZUFBUSxTQUFTLE1BQU0sZUFBZTs7O0lBRW5ELFVBQUMseUJBQVk7O2dCQUFRLFNBQVMsTUFBTSxTQUFTLFdBQVcsaUJBQW5DLFNBQVMsTUFBTSxTQUFTLFdBQVcsT0FBUTs7O0lBRWhFLFVBQUMseUJBQVk7O2dCQUFRLFNBQVMsTUFBTSxTQUFTLFdBQVcsaUJBQW5DLFNBQVMsTUFBTSxTQUFTLFdBQVcsT0FBUTs7O0lBRWhFLFVBQUMseUJBQVk7O2dCQUFRLFNBQVMsTUFBTSxTQUFTLFdBQVcsaUJBQW5DLFNBQVMsTUFBTSxTQUFTLFdBQVcsT0FBUSx3QkFBVTs7O0lBRTFFLFVBQUMsd0JBQVc7O1lBRUcsS0FBSyxVQUFTOzttQkFBdkI7O2dCQUVGLFNBQVMsTUFBTSxTQUFTLFdBQVcsaUJBQW5DLFNBQVMsTUFBTSxTQUFTLFdBQVcsT0FBUSx1QkFBUzs7O1dBL0QzRDs7O2VBaUVNIn0=
