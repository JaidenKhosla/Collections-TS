import { Comparator, Queue } from "../types";
import { compare } from "../Util/ComparatorUtil";
import { stringify } from "../Util/TypeUtil";

export class PriorityQueue<T> implements Queue<T>
{
    comparator: Comparator<T>
    size: number;
    data: T[];

    constructor(comparator?: Comparator<T>, c?: Iterable<T>)
    {
        this.size = 0;
        this.data = [];
        this.comparator = (a: T, b:T ) => compare(a, b, comparator);
    }

    private swap(a: number, b: number)
    {
        const currData = this.data[a]!;
        this.data[a] = this.data[b]!;
        this.data[b] = currData;
    }

    private heapify(idx: number)
    {
        if(idx === 0) return;

        const parentIdx = Math.floor(idx/2);

        if(this.comparator(this.data[idx]!, this.data[parentIdx]!) < 0)
        {
            this.swap(idx, parentIdx);

            this.heapify(parentIdx);
        }
    }

    private bubbleDown(idx: number)
    {
        const leftChildIdx = 2*idx + 1;
        const rightChildIdx = leftChildIdx + 1;

        if(leftChildIdx >= this.data.length && rightChildIdx >= this.data.length) return;

        // if(leftChildIdx >= this.data.length || rightChildIdx )
        if(leftChildIdx >= this.data.length && compare(this.data[rightChildIdx]!, this.data[idx]!) < 0)
        {
            this.swap(rightChildIdx, idx); this.bubbleDown(rightChildIdx); 
        }
        else if(rightChildIdx >= this.data.length && compare(this.data[leftChildIdx]!, this.data[idx]!) < 0)
        {
            this.swap(leftChildIdx, idx); this.bubbleDown(leftChildIdx);
        }
        else if(leftChildIdx < this.data.length && rightChildIdx < this.data.length)
        {
            const smallerIdx = compare(this.data[leftChildIdx], this.data[rightChildIdx]) < 0 ? leftChildIdx : rightChildIdx;
            this.swap(idx, smallerIdx); 
            this.bubbleDown(smallerIdx);
        }
    }

    clear(): void 
    {
        this.size = 0;
        this.data = [];
    }

    add(e: T): boolean 
    {
        this.data.push(e);
        this.heapify(this.size);
        this.size++;
        return true;
    }

    addAll(collection: Iterable<T>): boolean 
    {
        let res = false;
        for(const el of collection) 
            res =this.add(el);
        return res;
    }

    contains(e: T): boolean 
    {
        for(const el of this)
            if(Object.is(el, e))
                return true;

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
        for(let i = 0; i < this.data.length; i++)
        {
            const value = this.data[i]!;

            if(Object.is(value, e))
            {
                this.data[i] = this.data.pop()!;
                this.size--;
                this.bubbleDown(i);

                return true;
            }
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
        const arr = [];

        for(const el of e)
            if(this.contains(el))
                arr.push(el);

        const ogSize = this.size;
        this.clear();

        this.addAll(arr);

        this.size = this.data.length;

        return ogSize !== this.size;
    }

    toArray(): T[] 
    {
        return [...this.data];
    }

    isEmpty(): boolean 
    {
        return this.size === 0;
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

    filter(filterFunction: (e: T) => boolean): Queue<T> 
    {
        const newPrior = new PriorityQueue<T>();    

        for(const el of this)
            if(filterFunction(el))
                newPrior.add(el);

        return newPrior;
    }

    removeIf(removalFunction: (e: T) => boolean): T[] 
    {
        const removed: T[] = [];

        for(let i = 0; i < this.size; i++)
        {
            const value = this.data[i]!;

            if(removalFunction(value))
            {
                removed.push(value);
                this.data[i] = this.data.pop()!;
                this.bubbleDown(i);
                this.size--;
                i--;
            }
        }

        return removed;
    }

    map(mapFunction: (e: T) => T): Queue<T> 
    {
        const newPrior = new PriorityQueue<T>();

        for(const el of this)
            newPrior.add(mapFunction(el));

        return newPrior;
    }

    reduce<I>(initial: I, reduceFunction: (curr_value: I, b: T) => I): I 
    {
        
        for(const el of this)
            initial = reduceFunction(initial, el);

        return initial;
    }

    poll(): T | undefined 
    {
        const data = this.data[0];

        if(this.data.length === 1) this.data.pop();
        if((this.size = Math.max(0, this.size - 1)) == 0) return data;
        
        this.data[0] = this.data.pop()!;

        this.bubbleDown(0);

        return data;
    }

    peek(): T | undefined 
    {
        return this.data[0];
    }

        
    *[Symbol.iterator](): Iterator<T, any, any> 
    {
        for(const el of this.data)
            yield el;
    }
}