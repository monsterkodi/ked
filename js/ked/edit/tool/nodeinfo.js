var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nodeinfo


nodeinfo = (function ()
{
    function nodeinfo ()
    {}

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
        var _47_51_

        return ((_47_51_=nodeinfo.typeOfNode(node)) != null ? _47_51_ : ((!_k_.empty((node.children)) ? 'box' : 'rect')))
    }

    nodeinfo["scaleOfNode"] = function (node)
    {
        var _53_29_

        if (!(nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].scales : undefined))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_53_29_=node.scale) != null ? _53_29_ : 1)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm9kZWluZm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvdG9vbC9ub2RlaW5mby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLFlBQUQ7Ozs7O0lBRUksVUFBQyxXQUVHLE9BQVcsS0FBTyxRQUFjLE9BQU8sR0FDdkMsUUFBVyxLQUFPLFNBQWdFLE1BQU0sS0FBTSxPQUFPLFdBQ3JHLFFBQVcsS0FBTyxjQUFjLE9BQU8sRUFBMkMsTUFBTSxLQUFNLE9BQU8sZ0JBQ3JHLE9BQVcsS0FBTyxRQUFjLE9BQU8sRUFBMkMsTUFBTSxLQUFNLE9BQU8sYUFDckcsT0FBVyxLQUFPLFFBQWMsT0FBTyxFQUE0QixTQUFTLEtBQU0sTUFBTSxLQUFNLE9BQU8sY0FBYyxXQUNuSCxNQUFXLE9BQU8sU0FBd0IsTUFBTSxLQUFNLE9BQU8sS0FBTSxTQUFTLEtBQU0sTUFBTSxNQUN4RixTQUFXLE9BQU8sT0FBYyxPQUFPLEVBQUcsTUFBTSxLQUFNLE9BQU8sTUFDN0QsU0FBVyxPQUFPLFFBQXdCLE1BQU0sTUFDaEQsT0FBVyxPQUFPLFFBQXdCLE1BQU0sTUFDaEQsSUFBVyxPQUFPLFVBQ2xCLElBQVcsT0FBTyxVQUNsQixPQUFXLE9BQU87SUFFdEIsVUFBQyxVQUVHLFFBQVksS0FBSyxTQUFVLEtBQUssU0FDaEMsU0FBWSxLQUFLLFNBQVUsS0FBSyxVQUNoQyxTQUFZLEtBQUssVUFBVSxLQUFLLFdBQVcsUUFBUSxNQUFNLE1BQU0sTUFBTSxNQUFNLFFBQVEsVUFBVSxLQUFLLE1BQU0sS0FBSyxRQUFRLEtBQUssTUFBTSxLQUFLLFVBQ3JJLFFBQVksS0FBSyxRQUFVLEtBQUssVUFBVSxLQUFLLE1BQU0sS0FBSyxVQUMxRCxRQUFZLEtBQUssU0FBVSxLQUFLLFNBQVMsS0FBSyxNQUFNLEtBQUssUUFDekQsT0FBWSxLQUFLLFNBQVUsS0FBSyxXQUNoQyxRQUFZLEtBQUssVUFBVSxLQUFLLFdBQVcsUUFBUSxLQUFLLEtBQUssUUFBUSxNQUFNLE9BQzNFLFVBQVksS0FBSyxTQUFVLEtBQUssVUFDaEMsVUFBWSxLQUFLLFVBQVUsS0FBSyxZQUFZLE9BQU8sdUJBQXVCLEtBQUssTUFBTSxLQUFLLFFBQzFGLFFBQVksS0FBSyxPQUFVLEtBQUssU0FDaEMsS0FBWSxLQUFLLFFBQVUsS0FBSyxVQUNoQyxLQUFZLEtBQUssUUFBVSxLQUFLO0lBRXBDLFVBQUMseUJBQVk7Ozs7Y0FFQTs7OzthQUVMLFFBQVEsU0FBUzs7aUJBQ1AsS0FBSzs7dUJBQWI7Ozs7O0lBRVYsVUFBQyx3QkFBVzs7OztRQUVSLE9BQU8sU0FBUyxXQUFXO2FBRVg7O21CQUFkLEtBQUs7Ozs7SUFFWCxVQUFDLHlCQUFZOzs7O3lCQUFRLFNBQVMsV0FBVyx5Q0FBZSxLQUFLLGFBQVksUUFBUTs7O0lBRWpGLFVBQUMsMEJBQWE7Ozs7Y0FFQyxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7O21CQUFwRDs7dUJBRUUscUJBQU0sS0FBSywyQkFBUTs7O0lBRTNCLFVBQUMseUJBQVk7O2VBQVEsU0FBUyxNQUFNLGVBQWU7OztJQUVuRCxVQUFDLHVCQUFVOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7OztJQUU5RCxVQUFDLHlCQUFZOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7OztJQUVoRSxVQUFDLHlCQUFZOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7OztJQUVoRSxVQUFDLHlCQUFZOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVEsd0JBQVU7OztJQUUxRSxVQUFDLHdCQUFXOztZQUVHLEtBQUssVUFBUzs7bUJBQXZCOztnQkFFRixTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVEsdUJBQVM7OztXQW5FM0Q7OztlQXFFTSJ9
