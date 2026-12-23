import type { Set } from "../types";
import LinkedList from "../LinkedList/LinkedList";
import hash from "../Util/HashUtil";
import { stringify } from "../Util/TypeUtil";

const INITIAL_CAPACITY = 16;
const LOAD_BALANCING_FACTOR = 0.75;

export default class HashSet<T> implements Set<T>
{
    size: number = 0;
    buckets: LinkedList<T>[] = [];

    constructor(c?: Iterable<T>)
    {
        this.clear();

        for(const el of c || []) this.add(el);
    }

    private getIndex(k : T, length?: number): number
    {
        return (hash(k) % (length||this.buckets.length) + (length||this.buckets.length)) % (length||this.buckets.length);
    }

    private ensureCapacity(): void
    {
        if(this.size >= this.buckets.length * LOAD_BALANCING_FACTOR)
        {
            const newBuckets = new Array(this.buckets.length * 2).map((_)=> new LinkedList<T>());

            for(const el of this)
                newBuckets[this.getIndex(el, newBuckets.length)]?.addLast(el);
            
            this.buckets = newBuckets;
        }
    
    }

    clear()
    {
        this.size = 0;
        this.buckets = [];

        for(let _ = 0; _ < INITIAL_CAPACITY; _++) this.buckets.push(new LinkedList<T>());
    }

    add(e: T): boolean 
    {
        this.ensureCapacity();

        const hashValue = this.getIndex(e);
        const bucket = this.buckets[hashValue]!;

        if(this.contains(e, hashValue)) return false;

        bucket.addLast(e);

        this.size++;

        return true;
    }

    union(c: Iterable<T>): Set<T> 
    {
        const newSet = new HashSet<T>(c);

        for(const el of this) newSet.add(el);

        return newSet;
    }

    intersection(c: Iterable<T>): Set<T> 
    {
        const newSet = new HashSet<T>();

        for(const el of c)
            if(this.contains(el))
                newSet.add(el);
        
        return newSet;
    }

    difference(c: Iterable<T>): Set<T> 
    {
        const newSet = new HashSet<T>(this);

        for(const el of c) newSet.remove(el);

        return newSet;
    }

    addAll(collection: Iterable<T>): boolean 
    {
        let res = false;

        for(const el of collection) 
        {
            res = this.add(el) || res;
        }    

        return res;
    }

    contains(e: T, hashValue?: number): boolean 
    {
        const bucket = this.buckets[hashValue || this.getIndex(e)]!;

        for(let _ = 0; _ < bucket.size; _++)
        {
            const el = bucket.removeFirst()!;

            if(Object.is(el, e))
            {
                bucket.addFirst(el);
                return true;
            }
            else
                bucket.addLast(el);
        }

        return false;
    }

    containsAll(collection: Iterable<T>): boolean 
    {
        for(const el of collection)
            if(!this.contains(el))
                return false;

        return true;
    }

    remove(e: T): boolean 
    {
        const bucket = this.buckets[this.getIndex(e)]!;

        for(let _ = 0; _ < bucket.size; _++)
        {
            const el = bucket.removeFirst()!;

            if(Object.is(el, e))
            {
                this.size--;
                return true;
            }

            bucket.addLast(el);
        }

        return false;
    }

    removeAll(c: Iterable<T>): boolean 
    {
        let res = false;
        for(const el of c) res = this.remove(el) || res;
        return res;
    }

    retainAll(e: Iterable<T>): boolean 
    {
        const arr: T[] = [];
        for(const el of e)
            if(this.contains(el))
                arr.push(el);
        
        const ogSize = this.size;

        this.clear();

        this.addAll(arr);

        return this.size !== ogSize;
    }

    toArray(): T[] 
    {
        const res: T[] = [];
        for(const el of this) res.push(el);
        return res;
    }

    toString(): string 
    {
        let res = "[";
        let delim = "";

        for(const el of this)
        {
            res += delim + stringify(el);
            delim = ",";
        }

        return res + "]";
    }
    
    *[Symbol.iterator](): Iterator<T, any, any> 
    {
        for(const bucket of this.buckets)
            for(const el of bucket)
                yield el;
    }

    isEmpty(): boolean 
    {
        return this.size === 0;
    }

    filter(filterFunction: (e: T) => boolean): Set<T> 
    {
        const set = new HashSet<T>();
        
        for(const entry of this)
            if(filterFunction(entry))
                set.add(entry);
        
        return set;
    }

    removeIf(removalFunction: (e: T) => boolean): T[] 
    {
        const removed: T[] = [];

        for(let i = 0; i < this.buckets.length; i++)
        {
            const bucket = this.buckets[i]!;

            const size = bucket.size;

            for(let _ = 0; _ < size; _++)
            {
                const value = bucket.removeFirst()!;

                if(removalFunction(value))
                {
                    this.size--;
                    removed.push(value);
                }
                else
                    bucket.addLast(value);
            }
        }

        return removed;
    }

    map(mapFunction: (e: T) => T): Set<T> 
    {
        const set = new HashSet<T>();
        
        for(const entry of this)
            set.add(mapFunction(entry));

        return set;
    }
    reduce<I>(initial: I, reduceFunction: (curr_value: I, b: T) => I): I 
    {
        let curr_value = initial;

        for(const entry of this)
            curr_value = reduceFunction(curr_value, entry);
        
        return curr_value;
    }

}