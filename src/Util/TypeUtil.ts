import { Stringable } from "../types";

export function hasToString(o: any): o is Stringable
{
    return typeof o["toString"] === "function";
}

export function stringify(o: any): String
{
    if(hasToString(o)) 
        return o.toString();
    
    return JSON.stringify(o);
}