import { Stringable } from "../types";
import { isPrimitive } from "./HashUtil";

export function hasToString(o: any): o is Stringable
{
    return typeof o["toString"] === "function";
}

export function stringify(o: any): String
{
    if(!isPrimitive(o) && hasToString(o)) 
        return o.toString();
    
    return JSON.stringify(o);
}

