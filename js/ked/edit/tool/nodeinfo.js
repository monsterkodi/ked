var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nodeinfo


nodeinfo = (function ()
{
    function nodeinfo ()
    {}

    nodeinfo["VIEWS"] = {}
    nodeinfo["TYPES"] = {label:{view:'label',height:1},matrix:{view:'matrix',focus:true,emits:['submit']},slider:{view:'colorslider',height:1,focus:true,emits:['valueChange']},radio:{view:'radio',height:1,focus:true,emits:['selected']},input:{view:'input',height:1,editable:true,focus:true,emits:['valueChange','action']},text:{paints:'editor',flows:true,scales:true,editable:true,focus:true},spinner:{paints:'live',height:1,flows:true,scales:true},pattern:{paints:'chars',flows:true},image:{paints:'image',flows:true},bg:{paints:'colors'},fg:{paints:'colors'},erase:{paints:'none'}}
    nodeinfo["ARGS"] = {label:[{type:'string',name:'text'}],matrix:[{type:'string',name:'chars'}],slider:[{type:'strings',name:'gradient',values:['hue','sat','val','red','green','blue']},{type:'int',name:'max'},{type:'int',name:'value'}],radio:[{type:'items',name:'items'},{type:'int',name:'value'}],input:[{type:'string',name:'text'},{type:'int',name:'max'}],text:[{type:'string',name:'syntax'}],erase:[{type:'strings',name:'channels',values:['bg','fg','char'],multi:true}],pattern:[{type:'string',name:'chars'}],spinner:[{type:'strings',name:'animation',values:'spinner.animations'},{type:'int',name:'fps'}],image:[{type:'file',name:'path'}],bg:[{type:'color',name:'color'}],fg:[{type:'color',name:'color'}]}
    nodeinfo["typeOfNode"] = function (node)
    {
        var type

        if (!(node != null))
        {
            return
        }
        for (type in nodeinfo.TYPES)
        {
            if ((node[type] != null))
            {
                return type
            }
        }
    }

    nodeinfo["argOfNode"] = function (node)
    {
        var type

        type = nodeinfo.typeOfNode(node)
        if ((type != null))
        {
            return node[type]
        }
    }

    nodeinfo["roleOfNode"] = function (node)
    {
        var _49_51_

        return ((_49_51_=nodeinfo.typeOfNode(node)) != null ? _49_51_ : ((!_k_.empty((node.children)) ? 'box' : 'rect')))
    }

    nodeinfo["scaleOfNode"] = function (node)
    {
        var _55_29_

        if (!(nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].scales : undefined))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_55_29_=node.scale) != null ? _55_29_ : 1)))
    }

    nodeinfo["isNodeType"] = function (name)
    {
        return nodeinfo.TYPES.hasOwnProperty(name)
    }

    nodeinfo["nodeView"] = function (node)
    {
        return (nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].view : undefined)
    }

    nodeinfo["nodePaints"] = function (node)
    {
        return (nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].paints : undefined)
    }

    nodeinfo["nodeHeight"] = function (node)
    {
        return (nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].height : undefined)
    }

    nodeinfo["nodeScales"] = function (node)
    {
        return (nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].scales : undefined) === true
    }

    nodeinfo["nodeFlows"] = function (node)
    {
        if (node.flows === false)
        {
            return false
        }
        return (nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].flows : undefined) === true
    }

    return nodeinfo
})()

export default nodeinfo;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm9kZWluZm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvdG9vbC9ub2RlaW5mby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLFlBQUQ7Ozs7O0lBRUksVUFBQztJQUVELFVBQUMsV0FFRyxPQUFXLEtBQU8sUUFBYyxPQUFPLEdBQ3ZDLFFBQVcsS0FBTyxTQUFnRSxNQUFNLEtBQU0sT0FBTyxXQUNyRyxRQUFXLEtBQU8sY0FBYyxPQUFPLEVBQTJDLE1BQU0sS0FBTSxPQUFPLGdCQUNyRyxPQUFXLEtBQU8sUUFBYyxPQUFPLEVBQTJDLE1BQU0sS0FBTSxPQUFPLGFBQ3JHLE9BQVcsS0FBTyxRQUFjLE9BQU8sRUFBNEIsU0FBUyxLQUFNLE1BQU0sS0FBTSxPQUFPLGNBQWMsV0FDbkgsTUFBVyxPQUFPLFNBQXdCLE1BQU0sS0FBTSxPQUFPLEtBQU0sU0FBUyxLQUFNLE1BQU0sTUFDeEYsU0FBVyxPQUFPLE9BQWMsT0FBTyxFQUFHLE1BQU0sS0FBTSxPQUFPLE1BQzdELFNBQVcsT0FBTyxRQUF3QixNQUFNLE1BQ2hELE9BQVcsT0FBTyxRQUF3QixNQUFNLE1BQ2hELElBQVcsT0FBTyxVQUNsQixJQUFXLE9BQU8sVUFDbEIsT0FBVyxPQUFPO0lBRXRCLFVBQUMsVUFFRyxRQUFZLEtBQUssU0FBVSxLQUFLLFNBQ2hDLFNBQVksS0FBSyxTQUFVLEtBQUssVUFDaEMsU0FBWSxLQUFLLFVBQVUsS0FBSyxXQUFXLFFBQVEsTUFBTSxNQUFNLE1BQU0sTUFBTSxRQUFRLFVBQVUsS0FBSyxNQUFNLEtBQUssUUFBUSxLQUFLLE1BQU0sS0FBSyxVQUNySSxRQUFZLEtBQUssUUFBVSxLQUFLLFVBQVUsS0FBSyxNQUFNLEtBQUssVUFDMUQsUUFBWSxLQUFLLFNBQVUsS0FBSyxTQUFTLEtBQUssTUFBTSxLQUFLLFFBQ3pELE9BQVksS0FBSyxTQUFVLEtBQUssV0FDaEMsUUFBWSxLQUFLLFVBQVUsS0FBSyxXQUFXLFFBQVEsS0FBSyxLQUFLLFFBQVEsTUFBTSxPQUMzRSxVQUFZLEtBQUssU0FBVSxLQUFLLFVBQ2hDLFVBQVksS0FBSyxVQUFVLEtBQUssWUFBWSxPQUFPLHVCQUF1QixLQUFLLE1BQU0sS0FBSyxRQUMxRixRQUFZLEtBQUssT0FBVSxLQUFLLFNBQ2hDLEtBQVksS0FBSyxRQUFVLEtBQUssVUFDaEMsS0FBWSxLQUFLLFFBQVUsS0FBSztJQUVwQyxVQUFDLHlCQUFZOzs7O2NBRUE7Ozs7YUFFTCxRQUFRLFNBQVM7O2lCQUNQLEtBQUs7O3VCQUFiOzs7OztJQUVWLFVBQUMsd0JBQVc7Ozs7UUFFUixPQUFPLFNBQVMsV0FBVzthQUVYOzttQkFBZCxLQUFLOzs7O0lBRVgsVUFBQyx5QkFBWTs7Ozt5QkFBUSxTQUFTLFdBQVcseUNBQWUsS0FBSyxhQUFZLFFBQVE7OztJQUVqRixVQUFDLDBCQUFhOzs7O2NBRUMsU0FBUyxNQUFNLFNBQVMsV0FBVyxpQkFBbkMsU0FBUyxNQUFNLFNBQVMsV0FBVyxPQUFROzttQkFBcEQ7O3VCQUVFLHFCQUFNLEtBQUssMkJBQVE7OztJQUUzQixVQUFDLHlCQUFZOztlQUFRLFNBQVMsTUFBTSxlQUFlOzs7SUFFbkQsVUFBQyx1QkFBVTs7Z0JBQVEsU0FBUyxNQUFNLFNBQVMsV0FBVyxpQkFBbkMsU0FBUyxNQUFNLFNBQVMsV0FBVyxPQUFROzs7SUFFOUQsVUFBQyx5QkFBWTs7Z0JBQVEsU0FBUyxNQUFNLFNBQVMsV0FBVyxpQkFBbkMsU0FBUyxNQUFNLFNBQVMsV0FBVyxPQUFROzs7SUFFaEUsVUFBQyx5QkFBWTs7Z0JBQVEsU0FBUyxNQUFNLFNBQVMsV0FBVyxpQkFBbkMsU0FBUyxNQUFNLFNBQVMsV0FBVyxPQUFROzs7SUFFaEUsVUFBQyx5QkFBWTs7Z0JBQVEsU0FBUyxNQUFNLFNBQVMsV0FBVyxpQkFBbkMsU0FBUyxNQUFNLFNBQVMsV0FBVyxPQUFRLHdCQUFVOzs7SUFFMUUsVUFBQyx3QkFBVzs7WUFFRyxLQUFLLFVBQVM7O21CQUF2Qjs7Z0JBRUYsU0FBUyxNQUFNLFNBQVMsV0FBVyxpQkFBbkMsU0FBUyxNQUFNLFNBQVMsV0FBVyxPQUFRLHVCQUFTOzs7V0FyRTNEOzs7ZUF1RU0ifQ==
