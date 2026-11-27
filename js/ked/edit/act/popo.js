import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import state from "../state.js"

export default {
    attachEditors:function (node = this.rectree)
    {
        var child, _11_20_, _12_27_, _17_35_
    
        if (!(node != null))
        {
            return
        }
        if ((node.text != null))
        {
            if ((node.regions != null))
            {
                layout.renderRegions(node)
            }
            else
            {
                this.stateOf(node)
            }
        }
        var list = ((_17_35_=node.children) != null ? _17_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.attachEditors(child)
        }
        return node
    },
    stateOf:function (node)
    {
        var name, st, _24_25_, _26_29_, _29_33_, _36_21_, _42_40_
    
        if (!(node.state != null))
        {
            if ((node.stateName != null))
            {
                name = node.stateName.slice(0, -6)
            }
            else
            {
                this.count = (((_29_33_=this.count) != null ? _29_33_ : 0)) + 1
                name = `popo_node_${this.count}`
            }
            st = new state({cols:0,rows:0},name)
            st.scaling = false
            st.syntax.setExt(this.extOf(node))
            if ((node.s != null))
            {
                st.s = node.s
                st.segls = node.s.lines.slice()
                st.syntax.setSegls(node.s.lines)
                st.clearHistory()
            }
            else
            {
                st.loadLines(((_42_40_=node.lines) != null ? _42_40_ : ['']))
            }
            delete node.s
            delete node.stateName
            delete node.lines
            node.state = st
        }
        st = node.state
        if (st.syntax.ext !== this.extOf(node))
        {
            st.syntax.setExt(this.extOf(node))
            st.syntax.setSegls(st.s.lines)
        }
        return st
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiT0FBYSxVQUFBO0lBQU87O09BQ0EsV0FBYjtPQUFrQixVQUFsQjtPQUFzQixhQUF0Qjs7T0FDYSxZQUFBOzs7SUFJaEIsd0JBQWUsT0FBTyxLQUFDOzs7O2NBRVY7Ozs7YUFFTixLQUFLOztpQkFDRCxLQUFLOztnQkFDSixPQUFPLGNBQWM7Ozs7Z0JBRXJCLEtBQUMsUUFBUTs7OzZCQUVKLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxjQUFjOztlQUVuQjs7SUFFSixrQkFBUzs7OztjQUVFLEtBQUs7O2lCQUVMLEtBQUs7O2dCQUNKLE9BQU8sS0FBSyxnQkFBVTs7OztnQkFFdEIsS0FBQyxtQkFBUyxLQUFDLDJCQUFRLE1BQUs7Z0JBQ3hCLG9CQUFvQixLQUFDOztZQUV6QixTQUFTLE9BQU8sS0FBSyxFQUFFLEtBQUssR0FBRztZQUMvQixHQUFHLFVBQVU7WUFDYixHQUFHLE9BQU8sT0FBTyxLQUFDLE1BQU07aUJBRXJCLEtBQUs7O2dCQUNKLEdBQUcsSUFBSSxLQUFLO2dCQUNaLEdBQUcsUUFBUSxLQUFLLEVBQUUsTUFBTTtnQkFDeEIsR0FBRyxPQUFPLFNBQVMsS0FBSyxFQUFFO2dCQUMxQixHQUFHOzs7O2dCQUVILEdBQUcsb0JBQVUsS0FBSyw0QkFBUzs7bUJBRXhCLEtBQUs7bUJBQ0wsS0FBSzttQkFDTCxLQUFLO1lBRVosS0FBSyxRQUFROztRQUVqQixLQUFLLEtBQUs7WUFFUCxHQUFHLE9BQU8sUUFBTyxLQUFDLE1BQU07O1lBQ3ZCLEdBQUcsT0FBTyxPQUFPLEtBQUMsTUFBTTtZQUN4QixHQUFHLE9BQU8sU0FBUyxHQUFHLEVBQUU7O2VBRTVCIn0=
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
