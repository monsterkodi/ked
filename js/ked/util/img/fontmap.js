var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var fontmap

import fs from "fs"

import child_process from "child_process"
let spawnSync = child_process.spawnSync

import kxk from "../../../kxk.js"
let noon = kxk.noon
let slash = kxk.slash


fontmap = (function ()
{
    function fontmap ()
    {}

    fontmap["extra"] = " !?-+_=/><^[](){}\"'#*$@%&:;.,◆●■◇◯□△▸▴◂➜✔✘"
    fontmap["chars"] = Array.from("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" + fontmap.extra)
    fontmap["font"] = 'JetBrainsMono NFM ExtraBold'
    fontmap["sizes"] = [[8,16],[10,20],[12,24],[14,28]]
    fontmap["out"] = slash.path(_k_.dir(),'../../../../img')
    fontmap["mapFile"] = slash.path(_k_.dir(),'../../../../kode/ked/util/img/fontmap.noon')
    fontmap["tmp"] = function (name)
    {
        return slash.path(slash.tmpdir(),`ked-fontmap-${name}.png`)
    }

    fontmap["exec"] = function (cmd, args)
    {
        var result

        result = child_process.spawnSync(cmd,args,{maxBuffer:0x10000000})
        if (result.status !== 0)
        {
            console.error(`fontmap: ${cmd} failed with ${result.status}`)
            console.error(String(result.stderr))
            return
        }
        return result
    }

    fontmap["render"] = function (text, px, file)
    {
        var h, result, w

        this.exec('pango-view',['-q','--pixels',`--font=${this.font} ${px}`,'--background=black','--foreground=white','--margin=0',`--text=${text}`,'-o',file])
        result = this.exec('magick',['identify','-format','%wx%h',file])
        if (!result)
        {
            return
        }
        ;[w,h] = String(result.stdout).trim().split('x')
        return [parseInt(w),parseInt(h)]
    }

    fontmap["grayscale"] = function (file, w, h)
    {
        var result

        result = this.exec('magick',[file,'-filter','Triangle','-resize',`${w}x${h}!`,'-depth','8','gray:-'])
        if (!result)
        {
            return
        }
        return result.stdout
    }

    fontmap["buildMap"] = function (w, h)
    {
        var ch, cov, data, glyphs, i, result, sequence, total, x, y

        sequence = this.chars.join(' ')
        result = this.render(sequence,h,this.tmp('glyphs'))
        if (!result)
        {
            return
        }
        total = w * (this.chars.length * 2 - 1)
        data = this.grayscale(this.tmp('glyphs'),total,h)
        if (!data)
        {
            return
        }
        glyphs = {}
        var list = _k_.list(this.chars)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            cov = new Uint8Array(new ArrayBuffer(w * h))
            for (y = 0; y < h; y++)
            {
                for (x = 0; x < w; x++)
                {
                    cov[y * w + x] = data[y * total + (i * 2) * w + x]
                }
            }
            glyphs[ch] = cov
        }
        return glyphs
    }

    fontmap["rowsFor"] = function (cov, w, h)
    {
        var row, rows, x, y

        rows = []
        for (y = 0; y < h; y++)
        {
            row = '0x'
            for (x = 0; x < w; x++)
            {
                row += cov[y * w + x].toString(16).padStart(2,'0')
            }
            rows.push(row)
        }
        return rows
    }

    fontmap["noonFor"] = function (maps)
    {
        var ch, data, gl, key, map

        data = {}
        for (key in maps)
        {
            map = maps[key]
            gl = {}
            var list = _k_.list(this.chars)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                ch = list[_a_]
                gl[ch] = this.rowsFor(map.glyphs[ch],map.width,map.height)
            }
            data[key] = {width:map.width,height:map.height,font:map.font,file:map.file,glyphs:gl}
        }
        return noon.stringify(data,{indent:4,maxalign:8}) + '\n'
    }

    fontmap["savePNG"] = function (file, image)
    {
        var result

        result = child_process.spawnSync('magick',['-size',`${image.w}x${image.h}`,'-depth','8','rgba:-','-strip',file],{input:image.rgba,maxBuffer:0x10000000})
        if (result.status !== 0)
        {
            console.error(`fontmap: magick could not write ${file}`)
            console.error(String(result.stderr))
        }
    }

    fontmap["preview"] = function (glyphs, w, h)
    {
        var c, ch, cols, cov, cx, cy, gap, gz, i, ph, pixels, pw, rows, v, x, xx, y, yy

        gz = 4
        cols = 13
        gap = 1
        rows = Math.ceil(this.chars.length / cols)
        pw = cols * w * gz + (cols - 1) * gap
        ph = rows * h * gz + (rows - 1) * gap
        pixels = new Uint32Array(new ArrayBuffer(pw * ph * 4))
        pixels.fill(0xff000000)
        var list = _k_.list(this.chars)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            cx = (i % cols) * (w * gz + gap)
            cy = parseInt(i / cols) * (h * gz + gap)
            cov = glyphs[ch]
            for (y = 0; y < h; y++)
            {
                for (x = 0; x < w; x++)
                {
                    c = cov[y * w + x]
                    v = c | c << 8 | c << 16 | 0xff000000
                    for (yy = 0; yy < gz; yy++)
                    {
                        for (xx = 0; xx < gz; xx++)
                        {
                            pixels[(cy + y * gz + yy) * pw + cx + x * gz + xx] = v
                        }
                    }
                }
            }
        }
        return {w:pw,h:ph,rgba:pixels}
    }

    fontmap["generate"] = function ()
    {
        var glyphs, h, maps, pngFile, size, w

        fs.mkdirSync(this.out,{recursive:true})
        console.log(`${this.font}`)
        maps = {}
        var list = _k_.list(this.sizes)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            w = list[_a_][0]
            h = list[_a_][1]
            glyphs = this.buildMap(w,h)
            if (!glyphs)
            {
                return
            }
            size = `${w}x${h}`
            console.log(size)
            maps[size] = {width:w,height:h,font:this.font,glyphs:glyphs}
            pngFile = slash.path(this.out,`fontmap-${size}.png`)
            this.savePNG(pngFile,this.preview(glyphs,w,h))
        }
        return fs.writeFileSync(this.mapFile,this.noonFor(maps))
    }

    return fontmap
})()

if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    fontmap.generate()
}
export default fontmap;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZm9udG1hcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcvZm9udG1hcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ0ksU0FBQTs7T0FDQSxvQkFBQTtJQUFnQjs7T0FDUCxVQUFBO0lBQU87SUFBSzs7O0FBRXhCLFdBQUQ7Ozs7O0lBTUksU0FBQyxVQUFTO0lBQ1YsU0FBQyxVQUFTLE1BQU0sS0FBSyxtRUFBbUUsUUFBUTtJQUVoRyxTQUFDLFNBQVM7SUFFVixTQUFDLFlBQVcsRUFBRSxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRztJQUV0QyxTQUFDLFFBQVMsTUFBTSxLQUFNLFVBQUk7SUFDMUIsU0FBQyxZQUFTLE1BQU0sS0FBTSxVQUFJO0lBRTFCLFNBQUMsa0JBQUs7O2VBQVEsTUFBTSxLQUFLLE1BQU0sd0JBQXlCOzs7SUFFeEQsU0FBQyxtQkFBTSxLQUFJOzs7O1FBRVAsU0FBUyxjQUFjLFVBQVUsSUFBSSxNQUFLLFVBQVU7WUFFakQsT0FBTyxXQUFVOztZQUNoQiwwQkFBa0IsbUJBQW1CLE9BQU87WUFDNUMsY0FBTSxPQUFPLE9BQU87OztlQUd4Qjs7O0lBRUosU0FBQyxxQkFBUSxNQUFLLElBQUc7Ozs7UUFFYixLQUFDLEtBQUssY0FBYyxLQUFLLHFCQUFxQixLQUFDLFFBQVEsS0FBSyxxQkFBcUIscUJBQXFCLHVCQUF1QixPQUFPLEtBQUs7UUFFekksU0FBUyxLQUFDLEtBQUssVUFBVSxXQUFXLFVBQVUsUUFBUTthQUM3Qzs7OztVQUVSLEVBQUUsS0FBSyxPQUFPLE9BQU8sUUFBUSxPQUFPLE1BQU07eUJBQ3RDLFlBQU87OztJQUVoQixTQUFDLHdCQUFXLE1BQUssR0FBRTs7OztRQUVmLFNBQVMsS0FBQyxLQUFLLFVBQVUsS0FBSyxVQUFVLFdBQVcsYUFBYSxLQUFLLEtBQUssU0FBUyxJQUFJO2FBQzlFOzs7O2VBRVQsT0FBTzs7O0lBRVgsU0FBQyx1QkFBVSxHQUFFOzs7O1FBRVQsV0FBVyxLQUFDLE1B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
