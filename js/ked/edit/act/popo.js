import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import state from "../state.js"

export default {
    attachEditors:function (node = this.rectree)
    {
        var child, _13_35_
    
        if (!(node != null))
        {
            return
        }
        if (node.text)
        {
            this.attachStateToNode(node)
        }
        var list = ((_13_35_=node.children) != null ? _13_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.attachEditors(child)
        }
        return node
    },
    extOfNode:function (node)
    {
        var _18_33_
    
        return ((_18_33_=node.text) != null ? _18_33_ : 'md')
    },
    attachStateToNode:function (node)
    {
        var name, st, _22_25_, _30_21_, _36_40_
    
        if (!(node.state != null))
        {
            this.nodeCount++
            name = `node_${this.nodeCount}`
            st = new state({cols:0,rows:0},name)
            console.log(`popo.attachStateToNode ${st.name} [new]`)
            st.scaling = false
            st.syntax.setExt(this.extOfNode(node))
            if ((node.s != null))
            {
                st.s = node.s
                st.segls = node.s.lines.slice()
                st.syntax.setSegls(node.s.lines)
                st.clearHistory()
            }
            else
            {
                st.loadLines(((_36_40_=node.lines) != null ? _36_40_ : ['']))
            }
            delete node.s
            delete node.lines
            node.state = st
        }
        else
        {
            console.log(`popo.attachStateToNode ${node.state.name}`)
        }
        if (node.state.syntax.ext !== this.extOfNode(node))
        {
            node.state.syntax.setExt(this.extOfNode(node))
            node.state.syntax.setSegls(node.state.s.lines)
        }
        return node.state
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiT0FBYSxVQUFBO0lBQU87O09BQ0EsV0FBYjtPQUFrQixVQUFsQjtPQUFzQixhQUF0Qjs7T0FDYSxZQUFBOzs7SUFJaEIsd0JBQWUsT0FBSyxLQUFDOzs7O2NBRVI7Ozs7WUFDTixLQUFLOztZQUNKLEtBQUMsa0JBQWtCOzs2QkFFVixLQUFLOzs7WUFBZDtZQUNBLEtBQUMsY0FBYzs7ZUFFbkI7O0lBRUosb0JBQVc7Ozs7eUJBQVEsS0FBSywwQkFBTzs7SUFFL0IsNEJBQW1COzs7O2NBRVIsS0FBSzs7WUFDUixLQUFDO1lBQ0QsZUFBZSxLQUFDO1lBQ2hCLFNBQVMsT0FBTyxLQUFLLEVBQUUsS0FBSyxHQUFHO1lBQy9CLHNDQUE4QixHQUFHO1lBQ2pDLEdBQUcsVUFBVTtZQUNiLEdBQUcsT0FBTyxPQUFPLEtBQUMsVUFBVTtpQkFFekIsS0FBSzs7Z0JBQ0osR0FBRyxJQUFJLEtBQUs7Z0JBQ1osR0FBRyxRQUFRLEtBQUssRUFBRSxNQUFNO2dCQUN4QixHQUFHLE9BQU8sU0FBUyxLQUFLLEVBQUU7Z0JBQzFCLEdBQUc7Ozs7Z0JBRUgsR0FBRyxvQkFBVSxLQUFLLDRCQUFTOzttQkFFeEIsS0FBSzttQkFDTCxLQUFLO1lBRVosS0FBSyxRQUFROzs7O1lBRWIsc0NBQThCLEtBQUssTUFBTTs7WUFFMUMsS0FBSyxNQUFNLE9BQU8sUUFBTyxLQUFDLFVBQVU7O1lBQ25DLEtBQUssTUFBTSxPQUFPLE9BQU8sS0FBQyxVQUFVO1lBQ3BDLEtBQUssTUFBTSxPQUFPLFNBQVMsS0FBSyxNQUFNLEVBQUU7O2VBRTVDLEtBQUsifQ==
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
