import type { Comparable } from "../types";

type CompareRes = -1|0|1;

function isComparable<T>(a: any): a is Comparable<T>
{
    return typeof a["compareTo"] === "function";
}

export function compare<A, B>(a: A, b: B|A, compareFunction?: (a: A|B, b: B|A)=>number): CompareRes
{
    if(compareFunction) return Math.sign(compareFunction(a, b)) as CompareRes;
    
    if(isComparable(a)) return Math.sign(a.compareTo(b)) as CompareRes;
    
    if(typeof a === "number" && typeof b === "number") return a==b ? 0 : (a < b ? -1 : 1); 
    else if(typeof a === "boolean" && typeof b === "boolean") return a==b ? 0 : (a && !b ? 1 : -1);
    else if(typeof a === "bigint" && typeof b === "bigint") return a==b ? 0 : (a < b ? -1 : 1);
    else if(typeof a === "string" && typeof b === "string") return Math.sign(a.localeCompare(b)) as CompareRes;

    throw Error(`${a} and ${b} is not a supported primitive type nor does it implement Comparable.`);
}

// compare(1, 2, (a: number, b: number)=> 2);