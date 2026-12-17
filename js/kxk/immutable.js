var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var immutabilityTag, immutableEmptyArray, immutableEmptyObject, mutatingArrayMethods, mutatingObjectMethods


function isObject (obj)
{
    return (obj !== null) && (typeof(obj) === 'object') && (!Array.isArray(obj))
}

function isFileObject (obj)
{
    return (typeof(File) !== 'undefined') && (obj instanceof File)
}

function isBlobObject (obj)
{
    return (typeof(Blob) !== 'undefined') && (obj instanceof Blob)
}

function isPromise (obj)
{
    return (typeof(obj) === 'object') && typeof(obj.then) === 'function'
}

function isError (obj)
{
    return obj instanceof Error
}

function instantiateEmptyObject (obj)
{
    var prototype

    if (prototype = Object.getPrototypeOf(obj))
    {
        return Object.create(prototype)
    }
    else
    {
        return {}
    }
}

function addPropertyTo (target, methodName, value)
{
    return Object.defineProperty(target,methodName,{enumerable:false,configurable:false,writable:false,value:value})
}

function banProperty (target, methodName)
{
    return addPropertyTo(target,methodName,function ()
    {
        throw new ImmutableError(`The ${methodName} method cannot be invoked on an Immutable data structure.`)
    })
}
immutabilityTag = "__immutable__"

function addImmutabilityTag (target)
{
    return addPropertyTo(target,immutabilityTag,true)
}

function isImmutable (target)
{
    if (typeof(target) === "object")
    {
        return target === null || Boolean(Object.getOwnPropertyDescriptor(target,immutabilityTag))
    }
    else
    {
        return true
    }
}

function isEqual (a, b)
{
    return a === b || (a !== a && b !== b)
}

function isMergableObject (target)
{
    return (target !== null) && typeof(target) === "object" && (!Array.isArray(target))
}
mutatingObjectMethods = ["setPrototypeOf"]
mutatingArrayMethods = mutatingObjectMethods.concat(['push','pop','sort','splice','shift','unshift','reverse'])

function ImmutableError (message)
{
    this.name = 'ImmutableError'
    this.message = message
    return this.stack = (new Error()).stack
}
ImmutableError.prototype = new Error()
ImmutableError.prototype.constructor = Error

function makeImmutable (obj, bannedMethods)
{
    var banned

    addImmutabilityTag(obj)
    var list = _k_.list(bannedMethods)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        banned = list[_a_]
        banProperty(obj,banned)
    }
    Object.freeze(obj)
    return obj
}

function makeImmutableObject (obj)
{
    addPropertyTo(obj,"merge",merge)
    addPropertyTo(obj,"replace",objectReplace)
    addPropertyTo(obj,"without",without)
    addPropertyTo(obj,"asMutable",asMutableObject)
    addPropertyTo(obj,"set",objectSet)
    addPropertyTo(obj,"setIn",objectSetIn)
    addPropertyTo(obj,"update",update)
    addPropertyTo(obj,"updateIn",updateIn)
    addPropertyTo(obj,"getIn",getIn)
    return makeImmutable(obj,mutatingObjectMethods)
}

function makeImmutableArray (array)
{
    var i

    addPropertyTo(array,"flatMap",flatMap)
    addPropertyTo(array,"asObject",asObject)
    addPropertyTo(array,"asMutable",asMutableArray)
    addPropertyTo(array,"set",arraySet)
    addPropertyTo(array,"setIn",arraySetIn)
    addPropertyTo(array,"update",update)
    addPropertyTo(array,"updateIn",updateIn)
    addPropertyTo(array,"getIn",getIn)
    for (i = 0; i < array.length; i++)
    {
        array[i] = Immutable(array[i])
    }
    return makeImmutable(array,mutatingArrayMethods)
}

function Immutable (obj, options, stackRemaining)
{
    var key, prototype, theClone

    if (isImmutable(obj) || isFileObject(obj) || isBlobObject(obj) || isError(obj))
    {
        return obj
    }
    else if (isPromise(obj))
    {
        return obj.then(Immutable)
    }
    else if (Array.isArray(obj))
    {
        return makeImmutableArray(obj.slice())
    }
    else
    {
        prototype = options && options.prototype
        theClone = {}
        if (prototype && (prototype !== Object.prototype))
        {
            theClone = Object.create(prototype)
        }
        if (stackRemaining === null)
        {
            stackRemaining = 64
        }
        if (stackRemaining <= 0)
        {
            throw new ImmutableError("object either contains recursion or is nested too deep!")
        }
        stackRemaining -= 1
        for (key in obj)
        {
            if (Object.getOwnPropertyDescriptor(obj,key))
            {
                theClone[key] = Immutable(obj[key],undefined,stackRemaining)
            }
        }
        return makeImmutableObject(theClone)
    }
}

function makeMethodReturnImmutable (obj, methodName)
{
    var currentMethod

    currentMethod = obj[methodName]
    return addPropertyTo(obj,methodName,function ()
    {
        return Immutable(currentMethod.apply(obj,arguments))
    })
}

function arraySet (idx, value, config)
{
    var deep, mutable

    deep = config && config.deep
    if (this[idx])
    {
        if (deep && this[idx] !== value && isMergableObject(value) && isMergableObject(this[idx]))
        {
            value = Immutable.merge(this[idx],value,{deep:true,mode:'replace'})
        }
        if (isEqual(this[idx],value))
        {
            return this
        }
    }
    mutable = asMutableArray.call(this)
    mutable[idx] = Immutable(value)
    return makeImmutableArray(mutable)
}
immutableEmptyArray = Immutable([])

function arraySetIn (pth, value, config)
{
    var head, mutable, newValue, nextHead, tail, thisHead

    head = pth[0]
    if (pth.length === 1)
    {
        return arraySet.call(this,head,value,config)
    }
    else
    {
        tail = pth.slice(1)
        thisHead = this[head]
        newValue
        if (typeof(thisHead) === "object" && thisHead !== null)
        {
            newValue = Immutable.setIn(thisHead,tail,value)
        }
        else
        {
            nextHead = tail[0]
            if ((nextHead !== '' && isFinite(nextHead)))
            {
                newValue = arraySetIn.call(immutableEmptyArray,tail,value)
            }
            else
            {
                newValue = objectSetIn.call(immutableEmptyObject,tail,value)
            }
        }
        if (this[head] && thisHead === newValue)
        {
            return this
        }
        mutable = asMutableArray.call(this)
        mutable[head] = newValue
        return makeImmutableArray(mutable)
    }
}

function flatMap (iterator)
{
    var index, iteratorResult, result

    if (arguments.length === 0)
    {
        return this
    }
    result = []
    for (index = 0; index < this.length; index++)
    {
        iteratorResult = iterator(this[index],index,this)
        if (Array.isArray(iteratorResult))
        {
            result.push(...iteratorResult)
        }
        else
        {
            result.push(iteratorResult)
        }
    }
    return makeImmutableArray(result)
}

function without (remove)
{
    var key, keysToRemoveArray, result

    if (typeof(remove) === "undefined" && arguments.length === 0)
    {
        return this
    }
    if (typeof(remove) !== "function")
    {
        keysToRemoveArray = (Array.isArray(remove) ? remove.slice() : Array.prototype.slice.call(arguments))
        keysToRemoveArray.forEach(function (el, idx, arr)
        {
            if (typeof(el) === "number")
            {
                return arr[idx] = el.toString()
            }
        })
        remove = function (val, key)
        {
            return keysToRemoveArray.indexOf(key) !== -1
        }
    }
    result = instantiateEmptyObject(this)
    for (key in this)
    {
        if (this.hasOwnProperty(key) && remove(this[key],key) === false)
        {
            result[key] = this[key]
        }
    }
    return makeImmutableObject(result)
}

function asMutableArray (opts)
{
    var i, result

    result = []
    for (i = 0; i < this.length; i++)
    {
        result.push(asDeepMutable(this[i]))
    }
    return result
}

function asObject (iterator)
{
    var index, key, length, pair, result, value

    if (typeof(iterator) !== "function")
    {
        iterator = function (value)
        {
            return value
        }
    }
    result = {}
    length = this.length
    for (index = 0; index < length; index++)
    {
        pair = iterator(this[index],index,this)
        key = pair[0]
        value = pair[1]
        result[key] = value
    }
    return makeImmutableObject(result)
}

function asDeepMutable (obj)
{
    if (!obj || (typeof(obj) !== 'object') || !Object.getOwnPropertyDescriptor(obj,immutabilityTag))
    {
        return obj
    }
    return Immutable.asMutable(obj)
}

function quickCopy (src, dest)
{
    var key

    for (key in src)
    {
        if (Object.getOwnPropertyDescriptor(src,key))
        {
            dest[key] = src[key]
        }
    }
    return dest
}

function merge (other, config)
{
    var addToResult, clearDroppedKeys, deep, index, key, merger, mode, otherFromArray, receivedArray, result

    if (arguments.length === 0)
    {
        return this
    }
    if ((other === null) || (typeof(other) !== "object"))
    {
        throw new TypeError("Immutable#merge can only be invoked with objects or arrays, not " + JSON.stringify(other))
    }
    receivedArray = Array.isArray(other)
    deep = (config != null ? config.deep : undefined)
    mode = (config != null ? config.mode : undefined) || 'merge'
    merger = (config != null ? config.merger : undefined)
    result = undefined
    addToResult = function (currentObj, otherObj, key)
    {
        var currentValue, immutableValue, mergerResult, newValue

        immutableValue = Immutable(otherObj[key])
        mergerResult = merger && merger(currentObj[key],immutableValue,config)
        currentValue = currentObj[key]
        if ((result !== undefined) || (mergerResult !== undefined) || (!currentObj.hasOwnProperty(key)) || (!isEqual(immutableValue,currentValue)))
        {
            if (mergerResult !== undefined)
            {
                newValue = mergerResult
            }
            else if (deep && isMergableObject(currentValue) && isMergableObject(immutableValue))
            {
                newValue = Immutable.merge(currentValue,immutableValue,config)
            }
            else
            {
                newValue = immutableValue
            }
            if ((!isEqual(currentValue,newValue)) || (!currentObj.hasOwnProperty(key)))
            {
                if (result === undefined)
                {
                    result = quickCopy(currentObj,instantiateEmptyObject(currentObj))
                }
                result[key] = newValue
            }
        }
        return null
    }
    clearDroppedKeys = function (currentObj, otherObj)
    {
        var key

        for (key in currentObj)
        {
            if (!otherObj.hasOwnProperty(key))
            {
                if (result === undefined)
                {
                    result = quickCopy(currentObj,instantiateEmptyObject(currentObj))
                }
                delete result[key]
            }
        }
    }
    if (!receivedArray)
    {
        for (key in other)
        {
            if (Object.getOwnPropertyDescriptor(other,key))
            {
                addToResult(this,other,key)
            }
        }
        if (mode === 'replace')
        {
            clearDroppedKeys(this,other)
        }
    }
    else
    {
        for (index = 0; index < other.length; index++)
        {
            otherFromArray = other[index]
            for (key in otherFromArray)
            {
                if (otherFromArray.hasOwnProperty(key))
                {
                    addToResult(((result !== undefined ? result : this)),otherFromArray,key)
                }
            }
        }
    }
    if (result === undefined)
    {
        return this
    }
    else
    {
        return makeImmutableObject(result)
    }
}

function objectReplace (value, config)
{
    var deep

    deep = config && config.deep
    if (arguments.length === 0)
    {
        return this
    }
    if (value === null || typeof(value) !== "object")
    {
        throw new TypeError("Immutable#replace can only be invoked with objects or arrays, not " + JSON.stringify(value))
    }
    return Immutable.merge(this,value,{deep:deep,mode:'replace'})
}
immutableEmptyObject = Immutable({})

function objectSetIn (path, value, config)
{
    var head, mutable, newValue, tail, thisHead

    if ((!Array.isArray(path)) || (path.length === 0))
    {
        throw new TypeError("The first argument to Immutable#setIn must be an array containing at least one \"key\" string.")
    }
    head = path[0]
    if (path.length === 1)
    {
        return objectSet.call(this,head,value,config)
    }
    tail = path.slice(1)
    newValue = undefined
    thisHead = this[head]
    if (this.hasOwnProperty(head) && (typeof(thisHead) === "object") && (thisHead !== null))
    {
        newValue = Immutable.setIn(thisHead,tail,value)
    }
    else
    {
        newValue = objectSetIn.call(immutableEmptyObject,tail,value)
    }
    if (this.hasOwnProperty(head) && (thisHead === newValue))
    {
        return this
    }
    mutable = quickCopy(this,instantiateEmptyObject(this))
    mutable[head] = newValue
    return makeImmutableObject(mutable)
}

function objectSet (property, value, config)
{
    var deep, mutable

    deep = config && config.deep
    if (this.hasOwnProperty(property))
    {
        if (deep && (this[property] !== value) && isMergableObject(value) && isMergableObject(this[property]))
        {
            value = Immutable.merge(this[property],value,{deep:true,mode:'replace'})
        }
        if (isEqual(this[property],value))
        {
            return this
        }
    }
    mutable = quickCopy(this,instantiateEmptyObject(this))
    mutable[property] = Immutable(value)
    return makeImmutableObject(mutable)
}

function update (property, updater, ...restArgs)
{
    var initialVal

    initialVal = this[property]
    return Immutable.set(this,property,updater.call(initialVal,initialVal,...restArgs))
}

function getInPath (obj, path)
{
    var i

    for (i = 0; i < path.length; i++)
    {
        obj = obj[path[i]]
        if (obj === null)
        {
            break
        }
    }
    return ((i === path.length) ? obj : undefined)
}

function updateIn (path, updater, ...restArgs)
{
    var initialVal

    initialVal = getInPath(this,path)
    return Immutable.setIn(this,path,updater.call(initialVal,initialVal,...restArgs))
}

function getIn (path, defaultValue)
{
    var value

    value = getInPath(this,path)
    if (value === undefined)
    {
        return defaultValue
    }
    else
    {
        return value
    }
}

function asMutableObject (opts)
{
    var key, result

    result = instantiateEmptyObject(this)
    for (key in this)
    {
        if (this.hasOwnProperty(key))
        {
            result[key] = asDeepMutable(this[key])
        }
    }
    return result
}

function toStatic (fn)
{
    var staticWrapper

    staticWrapper = function ()
    {
        var args, self

        args = [].slice.call(arguments)
        self = args.shift()
        return fn.apply(self,args)
    }
    return staticWrapper
}

function toStaticObjectOrArray (fnObject, fnArray)
{
    var staticWrapper

    staticWrapper = function ()
    {
        var args, self

        args = [].slice.call(arguments)
        self = args.shift()
        if (Array.isArray(self))
        {
            return fnArray.apply(self,args)
        }
        else
        {
            return fnObject.apply(self,args)
        }
    }
    return staticWrapper
}
Immutable.from = Immutable
Immutable.isImmutable = isImmutable
Immutable.ImmutableError = ImmutableError
Immutable.merge = toStatic(merge)
Immutable.replace = toStatic(objectReplace)
Immutable.without = toStatic(without)
Immutable.asMutable = toStaticObjectOrArray(asMutableObject,asMutableArray)
Immutable.set = toStaticObjectOrArray(objectSet,arraySet)
Immutable.setIn = toStaticObjectOrArray(objectSetIn,arraySetIn)
Immutable.update = toStatic(update)
Immutable.updateIn = toStatic(updateIn)
Immutable.getIn = toStatic(getIn)
Immutable.flatMap = toStatic(flatMap)
Immutable.asObject = toStatic(asObject)
Object.freeze(Immutable)
export default Immutable;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW1tdXRhYmxlLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2t4ay9pbW11dGFibGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7U0FNQSxVQUFlOztZQUFRLFFBQU8sVUFBVyxPQUFPLFNBQVEsZUFBbUIsTUFBTSxRQUFROzs7U0FDekYsY0FBZTs7WUFBUSxPQUFPLFVBQVMsaUJBQWtCLGVBQWU7OztTQUN4RSxjQUFlOztZQUFRLE9BQU8sVUFBUyxpQkFBa0IsZUFBZTs7O1NBQ3hFLFdBQWU7O1lBQVEsT0FBTyxTQUFRLGFBQWMsT0FBTyxJQUFJLFVBQVM7OztTQUN4RSxTQUFlOztXQUFPLGVBQWU7OztTQUVyQyx3QkFBeUI7Ozs7UUFFbEIsWUFBWSxPQUFPLGVBQWU7O2VBQ2pDLE9BQU8sT0FBTzs7Ozs7Ozs7U0FJdEIsZUFBZ0IsUUFBTyxZQUFXOztXQUU5QixPQUFPLGVBQWUsT0FBUSxZQUMxQixXQUFZLE1BQ1osYUFBYyxNQUNkLFNBQVUsTUFDVixNQUFPOzs7U0FFZixhQUFjLFFBQU87O1dBRWpCLGNBQWMsT0FBUTs7UUFDbEIsVUFBVSxzQkFBc0I7OztBQUV4QyxrQkFBa0I7O1NBRWxCLG9CQUFxQjs7V0FBVSxjQUFjLE9BQU8sZ0JBQWdCOzs7U0FFcEUsYUFBYzs7UUFFUCxPQUFPLFlBQVc7O2VBQ2pCLFdBQVUsUUFBUSxRQUFRLE9BQU8seUJBQXlCLE9BQVE7Ozs7ZUFJbEU7Ozs7U0FFUixTQUFXLEdBQUc7O1dBQU0sTUFBSyxNQUFNLE1BQUssS0FBTSxNQUFLOzs7U0FFL0Msa0JBQW1COztZQUFXLFdBQVUsU0FBVSxPQUFPLFlBQVcsY0FBa0IsTUFBTSxRQUFROztBQUVwRyx5QkFBNkI7QUFDN0IsdUJBQTJCLHNCQUFzQixRQUN6QyxPQUFPLE1BQU0sT0FBTyxTQUFTLFFBQVEsVUFBVTs7U0FHdkQsZ0JBQWlCOztJQUViLEtBQUMsT0FBTztJQUNSLEtBQUMsVUFBVTtXQUNYLEtBQUMsYUFBYSxTQUFTOztBQUUzQixlQUFlLGdCQUFnQjtBQUMvQixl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
