var _k_ = {isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nodeinfo


nodeinfo = (function ()
{
    function nodeinfo ()
    {}

    nodeinfo["VIEWS"] = {}
    nodeinfo["TYPES"] = {label:{view:'label',height:1},matrix:{view:'matrix',focus:true,emits:['submit']},slider:{view:'colorslider',height:1,focus:true,emits:['valueChange']},radio:{view:'radio',height:1,focus:true,emits:['selected']},input:{view:'input',height:1,editable:true,focus:true,emits:['valueChange','action']},text:{paints:'editor',flows:true,scales:true,editable:true,focus:true},spinner:{paints:'live',height:1,flows:true,scales:true},pattern:{paints:'chars',flows:true},image:{paints:'image',flows:true},bg:{paints:'colors',container:true},fg:{paints:'colors',container:true},erase:{paints:'none',container:true}}
    nodeinfo["ARGS"] = {label:[{type:'string',name:'text'}],matrix:[{type:'string',name:'chars'}],slider:[{type:'strings',name:'gradient',values:['hue','sat','val','red','green','blue']},{type:'int',name:'max'},{type:'int',name:'value'}],radio:[{type:'items',name:'items'},{type:'int',name:'value'}],input:[{type:'string',name:'text'},{type:'int',name:'max'}],text:[{type:'lines',name:'text'},{type:'strings',name:'syntax',values:'kulur.exts',first:['md','kode','noon','bash','txt']}],erase:[{type:'strings',name:'channels',values:['bg','fg','char'],multi:true}],pattern:[{type:'string',name:'chars'}],spinner:[{type:'strings',name:'animation',values:'spinner.animations',first:['bolide','radar']},{type:'int',name:'fps'}],image:[{type:'file',name:'path'}],bg:[{type:'color',name:'color'}],fg:[{type:'color',name:'color'}]}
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

    nodeinfo["argTextOfNode"] = function (node)
    {
        var arg

        arg = nodeinfo.argOfNode(node)
        if (_k_.isArr(arg))
        {
            arg = arg[0]
        }
        if (!(_k_.isStr(arg) || _k_.isNum(arg)))
        {
            return ''
        }
        return String(arg).split('\n')[0]
    }

    nodeinfo["roleOfNode"] = function (node)
    {
        var _62_51_

        return ((_62_51_=nodeinfo.typeOfNode(node)) != null ? _62_51_ : ((!_k_.empty((node.children)) ? 'box' : 'rect')))
    }

    nodeinfo["scaleOfNode"] = function (node)
    {
        var _68_29_

        if (!(nodeinfo.TYPES[nodeinfo.typeOfNode(node)] != null ? nodeinfo.TYPES[nodeinfo.typeOfNode(node)].scales : undefined))
        {
            return 1
        }
        return _k_.max(1,parseInt(((_68_29_=node.scale) != null ? _68_29_ : 1)))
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

    nodeinfo["isContainer"] = function (node)
    {
        var type

        type = nodeinfo.typeOfNode(node)
        return !(type != null) || nodeinfo.TYPES[type].container === true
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm9kZWluZm8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvdG9vbC9ub2RlaW5mby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztBQUNDLFlBQUQ7Ozs7O0lBRUksVUFBQztJQUVELFVBQUMsV0FFRyxPQUFXLEtBQU8sUUFBYyxPQUFPLEdBQ3ZDLFFBQVcsS0FBTyxTQUFnRSxNQUFNLEtBQU0sT0FBTyxXQUNyRyxRQUFXLEtBQU8sY0FBYyxPQUFPLEVBQTJDLE1BQU0sS0FBTSxPQUFPLGdCQUNyRyxPQUFXLEtBQU8sUUFBYyxPQUFPLEVBQTJDLE1BQU0sS0FBTSxPQUFPLGFBQ3JHLE9BQVcsS0FBTyxRQUFjLE9BQU8sRUFBNEIsU0FBUyxLQUFNLE1BQU0sS0FBTSxPQUFPLGNBQWMsV0FDbkgsTUFBVyxPQUFPLFNBQXdCLE1BQU0sS0FBTSxPQUFPLEtBQU0sU0FBUyxLQUFNLE1BQU0sTUFDeEYsU0FBVyxPQUFPLE9BQWMsT0FBTyxFQUFHLE1BQU0sS0FBTSxPQUFPLE1BQzdELFNBQVcsT0FBTyxRQUF3QixNQUFNLE1BQ2hELE9BQVcsT0FBTyxRQUF3QixNQUFNLE1BQ2hELElBQVcsT0FBTyxTQUFTLFVBQVUsTUFDckMsSUFBVyxPQUFPLFNBQVMsVUFBVSxNQUNyQyxPQUFXLE9BQU8sT0FBUyxVQUFVO0lBRXpDLFVBQUMsVUFFRyxRQUFZLEtBQUssU0FBVSxLQUFLLFNBQ2hDLFNBQVksS0FBSyxTQUFVLEtBQUssVUFDaEMsU0FBWSxLQUFLLFVBQVUsS0FBSyxXQUFZLFFBQVEsTUFBTSxNQUFNLE1BQU0sTUFBTSxRQUFRLFVBQ3hFLEtBQUssTUFBVSxLQUFLLFFBQ3BCLEtBQUssTUFBVSxLQUFLLFVBQ2hDLFFBQVksS0FBSyxRQUFVLEtBQUssVUFDcEIsS0FBSyxNQUFVLEtBQUssVUFDaEMsUUFBWSxLQUFLLFNBQVUsS0FBSyxTQUNwQixLQUFLLE1BQVUsS0FBSyxRQUNoQyxPQUFZLEtBQUssUUFBVSxLQUFLLFNBQ3BCLEtBQUssVUFBVSxLQUFLLFNBQVksT0FBTyxhQUFhLE9BQU8sS0FBSyxPQUFPLE9BQU8sT0FBTyxTQUNqRyxRQUFZLEtBQUssVUFBVSxLQUFLLFdBQVksUUFBUSxLQUFLLEtBQUssUUFBUSxNQUFNLE9BQzVFLFVBQVksS0FBSyxTQUFVLEtBQUssVUFDaEMsVUFBWSxLQUFLLFVBQVUsS0FBSyxZQUFZLE9BQU8scUJBQXFCLE9BQU8sU0FBUSxXQUMzRSxLQUFLLE1BQVUsS0FBSyxRQUNoQyxRQUFZLEtBQUssT0FBVSxLQUFLLFNBQ2hDLEtBQVksS0FBSyxRQUFVLEtBQUssVUFDaEMsS0FBWSxLQUFLLFFBQVUsS0FBSztJQUVwQyxVQUFDLHlCQUFZOzs7O2NBRUM7Ozs7YUFFTixRQUFRLFNBQVM7O2lCQUNQLEtBQUs7O3VCQUFiOzs7OztJQUVWLFVBQUMsd0JBQVc7Ozs7UUFFUixPQUFPLFNBQVMsV0FBVzthQUVYOzttQkFBZCxLQUFLOzs7O0lBRVgsVUFBQyw0QkFBZTs7OztRQUVaLE1BQU0sU0FBUyxVQUFVO1lBQ0YsVUFBUDs7WUFBaEIsTUFBTSxJQUFJOztjQUNVLFVBQVAsUUFBcUIsVUFBUDs7bUJBQXpCOztlQUNGLE9BQU8sS0FBSyxNQUFNLE1BQU07OztJQUU1QixVQUFDLHlCQUFZOzs7O3lCQUFRLFNBQVMsV0FBVyx5Q0FBZSxLQUFLLGFBQVksUUFBUTs7O0lBRWpGLFVBQUMsMEJBQWE7Ozs7Y0FFQyxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7O21CQUFwRDs7dUJBRUUscUJBQU0sS0FBSywyQkFBUTs7O0lBRTNCLFVBQUMseUJBQVk7O2VBQVEsU0FBUyxNQUFNLGVBQWU7OztJQUNuRCxVQUFDLHVCQUFVOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7OztJQUU5RCxVQUFDLHlCQUFZOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7OztJQUVoRSxVQUFDLHlCQUFZOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVE7OztJQUVoRSxVQUFDLDBCQUFhOzs7O1FBRVYsT0FBTyxTQUFTLFdBQVc7aUJBQ3ZCLGlCQUFTLFNBQVMsTUFBTSxNQUFNLGNBQWE7OztJQUVuRCxVQUFDLHlCQUFZOztnQkFBUSxTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVEsd0JBQVU7OztJQUUxRSxVQUFDLHdCQUFXOztZQUVHLEtBQUssVUFBUzs7bUJBQXZCOztnQkFFRixTQUFTLE1BQU0sU0FBUyxXQUFXLGlCQUFuQyxTQUFTLE1BQU0sU0FBUyxXQUFXLE9BQVEsdUJBQVM7OztXQXRGM0Q7OztlQXdGTSJ9
