import type { Hashable, Primitive } from "../types";
import LinkedList from "../LinkedList/LinkedList";

const NON_PRIMITIVES = ["function", "object", "undefined"];
const MODULUO = 1e9 + 9;

function isIterable<T>(obj: any): obj is Iterable<T>
{
    return typeof obj[Symbol.iterator] === "function";
}

function isHashable(obj: any): obj is Hashable
{
    return typeof obj["hashCode"] === "function" && typeof obj.hashCode() === "number";
}

export function isPrimitive(obj: any): obj is Primitive
{
    return !(typeof obj in NON_PRIMITIVES);
}

function hashString(str: String): number
{
    const prime = 43;
    
    let currP = 1;

    let resHash = 0;

    for(const el of str)
    {
        resHash = (resHash + el.charCodeAt(0) * currP) % MODULUO;
        currP = (currP * prime) % MODULUO;
    }

    return resHash;
}

function hashPrimitive(obj: Primitive): number
{
    let res = -1;
    
    switch (typeof obj)
    {
        case "number": 
            res = hashString(`\\number${obj}`);
            break;
        case "bigint":
            res = hashString(`\\bigInt${obj}`);
            break;
        case "boolean":
            res = hashString(`\\boolean${obj}`);
            break;
        case "string":
            res = hashString(`\\string${obj}`);
            break;
    }

    return res;
}

function hashIterable<T>(o: Iterable<T>): number
{
    const prime = 31;
    
    let currP = 1;

    let resHash = 0;

    for(const el of o)
    {
        resHash = (resHash + hash(el) * currP) % MODULUO;
        currP = (currP * prime) % MODULUO;
    }

    return resHash;
}

export default function hash(obj: any): number
{
    if(isPrimitive(obj)) return hashPrimitive(obj);
    else if(isIterable(obj)) return hashIterable(obj);
    else if(isHashable(obj)) return obj.hashCode();

    throw Error(`${obj} is not a primitive nor an iterable. You must implement hashCode() to hash this!`);
}