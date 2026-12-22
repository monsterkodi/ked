var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var searcherfile

import theme from "../../theme/theme.js"

import crumps from "../base/crumps.js"


searcherfile = (function ()
{
    _k_.extend(searcherfile, crumps)
    function searcherfile (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["draw"] = this["draw"].bind(this)
        searcherfile.__super__.constructor.call(this,this.screen,this.name)
        this.marker = '●'
        this.excluded = false
        this.selected = false
        this.setColor('bg',theme.finder.bg)
        this.setColor('frame',theme.finder.frame)
        this.setColor('selection',theme.selection.span)
        this.setColor('empty',this.color.bg)
    }

    searcherfile.prototype["draw"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        this.setColor('rule',((this.selected ? this.color.selection : this.color.frame)))
        return searcherfile.__super__.draw.call(this)
    }

    return searcherfile
})()

export default searcherfile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoZXJmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvc2VhcmNoZXJmaWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBbUIsWUFBVDs7T0FDUyxhQUFaOzs7QUFFTixnQkFBRDs7NkJBQWM7YUFHVixjQUFJLFFBQVE7O1FBQVQ7UUFBUTs7O3FEQUVELEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxTQUFXO1FBQ1osS0FBQyxXQUFXO1FBQ1osS0FBQyxXQUFXO1FBRVosS0FBQyxTQUFTLEtBQVksTUFBTSxPQUFPO1FBQ25DLEtBQUMsU0FBUyxRQUFZLE1BQU0sT0FBTztRQUNuQyxLQUFDLFNBQVMsWUFBWSxNQUFNLFVBQVU7UUFDdEMsS0FBQyxTQUFTLFFBQVksS0FBQyxNQUFNOzs7NEJBRWpDOztZQUVVLEtBQUM7Ozs7UUFFUCxLQUFDLFNBQVMsU0FBUSxLQUFDLFdBQVcsS0FBQyxNQUFNLFlBQVksS0FBQyxNQUFNOzs7O1dBcEIvRDs7O2VBd0JNIn0=
