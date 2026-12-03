var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var replacerfile

import searcherfile from "./searcherfile.js"


replacerfile = (function ()
{
    _k_.extend(replacerfile, searcherfile)
    function replacerfile (screen, name, replacer)
    {
        this.screen = screen
        this.name = name
        this.replacer = replacer
    
        this["toggle"] = this["toggle"].bind(this)
        this["set"] = this["set"].bind(this)
        replacerfile.__super__.constructor.call(this,this.screen,this.name)
        this.excluded = false
        this.marker = '✔'
        this.lineCount = 0
    }

    replacerfile.prototype["set"] = function (file)
    {
        replacerfile.__super__.set.call(this,file)
    
        this.excluded = false
        if ((this.replacer != null))
        {
            this.excluded = this.replacer.isExcluded(this.path)
        }
        return this.marker = (this.excluded ? '✘' : '✔')
    }

    replacerfile.prototype["toggle"] = function ()
    {
        this.excluded = !this.excluded
        this.marker = (this.excluded ? '✘' : '✔')
        return (this.replacer != null ? this.replacer.onFileToggled(this.path) : undefined)
    }

    return replacerfile
})()

export default replacerfile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVwbGFjZXJmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvcmVwbGFjZXJmaWxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxtQkFBQTs7O0FBQ0wsZ0JBQUQ7OzZCQUFjO2FBR1YsY0FBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7O3FEQUVQLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxXQUFZO1FBQ2IsS0FBQyxTQUFZO1FBQ2IsS0FBQyxZQUFZOzs7NEJBRWpCLGtCQUFLOzs2Q0FFSzs7UUFFTixLQUFDLFdBQVc7YUFDVCxLQUFDOztZQUNBLEtBQUMsV0FBVyxLQUFDLFNBQVMsV0FBVyxLQUFDOztlQUV0QyxLQUFDLFVBQVMsS0FBQyxXQUFXLE1BQU07Ozs0QkFFaEM7O1FBRUksS0FBQyxZQUFlLEtBQUM7UUFDakIsS0FBQyxVQUFXLEtBQUMsV0FBVyxNQUFNO2dCQUU1QixLQUFDLG1CQUFELEtBQUMsU0FBVSxjQUFjLEtBQUM7OztXQTFCbkM7OztlQTRCTSJ9
//# sourceURL=../../../../kode/ked/view/menu/replacerfile.kode
