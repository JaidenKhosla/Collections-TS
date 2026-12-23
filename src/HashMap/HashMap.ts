import { Entry, Map } from "../types";
import LinkedList from "../LinkedList/LinkedList";
import hash from "../Util/HashUtil";
import { stringify } from "../Util/TypeUtil";

const INITIAL_CAPACITY = 16;
const LOAD_BALANCING_FACTOR = 0.75;

export class HashMap<K, V> implements Map<K, V>
{
    size: number;
    
    buckets: LinkedList<Entry<K, V>>[];
    
    
    constructor(c?: Iterable<Entry<K, V>>)
    {    
        this.size = 0;
        this.buckets = [];
        for(let _ = 0; _ < INITIAL_CAPACITY; _++) this.buckets.push(new LinkedList<Entry<K,V>>());

        for(const el of c || []) this.put(el[0], el[1]);
    }

    private getIndex(k : K, length?: number): number
    {
        return (hash(k) % (length||this.buckets.length) + (length||this.buckets.length)) % (length||this.buckets.length);
    }

    private ensureCapacity(): void
    {
        if(this.size >= this.buckets.length * LOAD_BALANCING_FACTOR)
        {
            const newBuckets = new Array(this.buckets.length * 2).map((_)=> new LinkedList<Entry<K, V>>());

            for(const entry of this)
                newBuckets[this.getIndex(entry[0], newBuckets.length)]?.addLast(entry);
            
            this.buckets = newBuckets;
        }

    }

    clear()
    {
        this.size = 0;
        this.buckets = [];
        for(let _ = 0; _ < INITIAL_CAPACITY; _++) this.buckets.push(new LinkedList<Entry<K,V>>());
    }

    compute(k: K, remappingFunction: (mapKey: K, mapValue: V | undefined) => V): V | undefined 
    {   
        const value = remappingFunction(k, this.get(k));
        this.put(k, value);
        return value;
    }
    
    containsKey(k: K): boolean 
    {
        const bucket = this.buckets[this.getIndex(k)]!;

        for(const entry of bucket)
            if(Object.is(entry[0], k)) 
                return true;

        return false;
    }

    containsValue(v: V): boolean 
    {
        for(const [, value] of this)
            if(Object.is(v, value))
                return true;

        return false;
    }
    
    entrySet(): Entry<K, V>[]
    {
        const res: Entry<K, V>[] = [];

        for(const entry of this)
            res.push(entry);

        return res;
    }

    get(k: K): V | undefined 
    {

        const bucket = this.buckets[this.getIndex(k)]!;


        for(const entry of bucket)
            if(Object.is(entry[0], k)) return entry[1];

        return undefined;
    }

    getOrDefault(k: K, defaultValue: V): V | undefined 
    {
        return this.get(k) || defaultValue;
    }

    isEmtpy(): boolean 
    {
        return this.size === 0;
    }

    keySet(): K[] 
    {
        const keys: K[] = [];

        for(const bucket of this.buckets)
            for(const entry of bucket)
                keys.push(entry[0]);
        return keys;
    }

    put(k: K, v: V): V | undefined 
    {
        // throw new Error("Method not implemented.");
        this.ensureCapacity();

        const bucket = this.buckets[this.getIndex(k)]!;

        for(let _ = 0; _ < bucket.size; _++)
        {
            const entry = bucket.removeFirst()!;
            
            if(Object.is(entry[0], k))
            {
                bucket.addFirst([k, v]);

                return entry[1];
            }
            else
            {
                bucket.addLast(entry);
            }
        }

        bucket.addLast([k ,v]);
        this.size++;

        return undefined;
    }

    putAll(m: Iterable<Entry<K, V>>): void 
    {
        for(const el of m) 
            this.put(el[0], el[1]);
    }

    putIfAbsent(k: K, v: V): V | undefined 
    {
        const prevValue = this.put(k ,v);
        if(prevValue !== undefined) this.put(k, prevValue);
        
        return prevValue;
    }

    removeKey(k: K): V | undefined 
    {
        const bucket = this.buckets[this.getIndex(k)]!;

        for(let _ = 0; _ < bucket.size; _++)
        {
            const entry = bucket.removeFirst()!;

            if(Object.is(entry[0], k))
            {
                this.size--;
                return entry[1];
            }
            else
                bucket.addLast(entry);
        }
    }

    values(): V[] 
    {
        const values: V[] = [];

        for(const bucket of this.buckets)
            for(const [_, value] of bucket)
                values.push(value);

        return values;
    }

    add(e: Entry<K, V>): boolean 
    {
        const ogSize = this.size;
        this.put(e[0], e[1]);
        return this.size > ogSize;
    }

    addAll(collection: Iterable<Entry<K, V>>): boolean 
    {
        let res = true;
        let iterated = false;

        for(const entry of collection)
            res = res && ( iterated = true) && this.add(entry);
        
        return res && iterated;
    }

    contains(e: Entry<K, V>): boolean 
    {
        return Object.is(this.get(e[0]), e[1]);
    }

    containsAll(collection: Iterable<Entry<K, V>>): boolean 
    {   
        for(const el of collection)
            if(!this.contains(el))
                return false;

        return true;
    }

    remove(e: Entry<K, V>): boolean 
    {
        if(Object.is(this.get(e[0]), e[1]))
        {
            this.removeKey(e[0]);
            return true;
        }

        return false;
    }

    removeAll(c: Iterable<Entry<K, V>>): boolean 
    {
        let res = true;

        for(const el of c) 
            res = res && this.remove(el);
        
        return res;
    }

    retainAll(e: Iterable<Entry<K, V>>): boolean 
    {
        const arr: Entry<K,V>[] = [];
     
        for(const el of e)
            if(this.contains(el))
                arr.push(el);
        
        const ogSize = this.size;
        
        this.clear();

        this.putAll(arr);

        return this.size !== ogSize;
    }

    toArray(): Entry<K, V>[] 
    {
        return this.entrySet();
    }

    toString(): String 
    {
        let strRes = "[";
        let delim = "";

        for(const [key, value] of this)
        {
            strRes += delim + `[${stringify(key)},${stringify(value)}]`;
            delim = ",";
        } 

        return strRes + "]";
    }
    
    isEmpty(): boolean 
    {
        return this.size === 0;
    }

    filter(filterFunction: (e: Entry<K, V>) => boolean): Map<K, V> 
    {
        const map = new HashMap<K,V>();
        
        for(const entry of this)
            if(filterFunction(entry))
                map.add(entry);
        
        return map;
    }

    removeIf(removalFunction: (e: Entry<K, V>) => boolean): Entry<K, V>[] 
    {
        const removed: Entry<K, V>[] = [];

        for(let i = 0; i < this.buckets.length; i++)
        {
            const bucket = this.buckets[i]!;

            for(let _ = 0; _ < bucket.size; _++)
            {
                const entry = bucket.removeFirst()!;

                if(removalFunction(entry))
                {
                    removed.push(entry);
                    this.size--;
                }
                else
                    bucket.addLast(entry);
            }
        }

        return removed;
    }

    map(mapFunction: (e: Entry<K, V>) => Entry<K, V>): Map<K, V> 
    {
        const map = new HashMap<K,V>();
        
        for(const entry of this)
            map.add(mapFunction(entry));

        return map;
    }

    reduce<I>(initial: I, reduceFunction: (curr_value: I, b: Entry<K, V>) => I): I {
        let curr_value = initial;

        for(const entry of this)
            curr_value = reduceFunction(curr_value, entry);
        
        return curr_value;
    }

    *[Symbol.iterator](): Iterator<Entry<K, V>, any, any> {
        for(const bucket of this.buckets)
            for(const entry of bucket)
                yield entry;
    }
}