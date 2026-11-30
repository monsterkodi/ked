var roots, testdir, testfile

import fs from "fs"
import os from "os"

import slash from "./slash.js"

roots = {}

testdir = function (name, base)
{
    base = (base != null ? base : os.tmpdir())
    if (!roots[base])
    {
        fs.mkdirSync(base,{recursive:true})
        roots[base] = fs.mkdtempSync(slash.path(base,'ked-test-'))
    }
    if (name)
    {
        return slash.path(roots[base],name)
    }
    else
    {
        return roots[base]
    }
}

testfile = function (path)
{
    return slash.path(testdir(slash.dir(path)),slash.file(path))
}

testdir.id = function ()
{
    return slash.file(testdir())
}
process.on('exit',function ()
{
    var base, root

    for (base in roots)
    {
        root = roots[base]
        fs.rmSync(root,{recursive:true,force:true})
    }
})
export default testdir;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVzdGRpci5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvdGVzdGRpci5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUNJLFNBQUE7T0FBRyxTQUFBOztPQUNELFlBQUE7O0FBRU47O0FBRUEsb0JBQVcsTUFBTTs7SUFFYixRQUFBLGVBQUEsT0FBUSxHQUFHO1NBRUosTUFBTTs7UUFDVCxHQUFHLFVBQVUsTUFBTSxVQUFVO1FBQzdCLE1BQU0sUUFBUSxHQUFHLFlBQVksTUFBTSxLQUFLLEtBQU07O1FBRS9DOztlQUFVLE1BQU0sS0FBSyxNQUFNLE1BQU87Ozs7ZUFBVyxNQUFNOzs7O0FBRTFELHFCQUFXOztXQUVQLE1BQU0sS0FBSyxRQUFRLE1BQU0sSUFBSSxPQUFPLE1BQU0sS0FBSzs7O0FBRW5ELFFBQVE7O1dBQVEsTUFBTSxLQUFLOztBQUUzQixRQUFRLEdBQUc7Ozs7U0FFSCxRQUFhOztRQUFSLE9BQVE7UUFDYixHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTs7O2VBRXJDIn0=
//# sourceURL=../../kode/kxk/testdir.kode
