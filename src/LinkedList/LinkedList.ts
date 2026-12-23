import type { Collection, Deque, DoubleNode, SingleNode } from "../types";
import type { Primitive } from "../types";
import { stringify } from "../Util/TypeUtil";

export default class LinkedList<T> implements Deque<T>
{
    size: number;
    private head: DoubleNode<T> | null;
    private tail: DoubleNode<T> | null;

    constructor(initial_collection?: Iterable<T>)
    {
        this.size = 0;
        this.head = null;
        this.tail = null;

        for(const e of initial_collection || []) this.addLast(e);
    }
    
    clear()
    {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    addFirst(e: T): boolean 
    {
        this.head = { data: e, next: this.head, prev: null };
        if(this.head.next) this.head.next.prev = this.head;

        if(this.tail === null) this.tail = this.head;

        this.size++;

        return true;
    }

    addLast(e: T): boolean 
    {
        
        this.tail = { data: e, prev: this.tail, next: null };
        if(this.tail.prev) this.tail.prev.next = this.tail;
        
        if(this.head === null) this.head = this.tail;

        this.size++

        return true;
    }

    getFirst(): T | undefined 
    {
        return this.head?.data;
    }

    getLast(): T | undefined 
    {
        return this.tail?.data;
    }

    removeFirst(): T | undefined 
    {
        if(this.isEmpty()) return undefined;

        const data = this.head?.data;

        if(this.tail === this.head) this.tail = null;
        this.head = this.head?.next || null;
        if(this.head !== null) this.head.prev = null;

        this.size--;

        return data;
    }
    
    removeLast(): T | undefined 
    {
        if(this.isEmpty()) return undefined;

        const data = this.tail?.data;

        if(this.head === this.tail) this.head = null;
        this.tail = this.tail?.prev || null;
        if(this.tail !== null) this.tail.next = null;

        this.size--;

        return data;
    }

    private removeNode(node: DoubleNode<T>)
    {
        if(node.prev !== null) node.prev.next = node.next;
        if(node.next !== null) node.next.prev = node.prev;
        
        if(this.head === node) this.head = node.next;
        if(this.tail === node) this.tail = node.prev;

        this.size--;
    }

    removeFirstOccurrence(e: T): boolean 
    {
        let curr = this.head;

        while(curr !== null)
        {
            if(Object.is(curr.data, e))
            {
                this.removeNode(curr);
                return true;
            }

            curr = curr.next;
        }

        return false;
    }

    removeLastOccurrence(e: T): boolean 
    {
        let curr = this.tail;

        while(curr !== null)
        {
            if(Object.is(curr.data, e))
            {
                this.removeNode(curr);
                return true;
            }

            curr = curr.prev;
        }

        return false;
    }

    add(e: T): boolean 
    {
        return this.addLast(e);
    }

    addAll(collection: Iterable<T>): boolean 
    {
        let res = false;
        for(const el of collection) res = this.addLast(el) || res; 
        return res;
    }

    contains(e: T): boolean 
    {
        let head = this.head;
        let tail = this.tail;

        while(head !== tail)
        {
            if(Object.is(head?.data, e) || Object.is(tail?.data,e)) return true;

            head = head?.next || null; tail = tail?.prev || null;
        }

        return Object.is(head?.data, e);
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
        let res = false;
        let curr = this.head;

        while(curr !== null)
        {
            if(Object.is(curr.data, e))
            {
                this.removeNode(curr);
                res = true;
            }

            curr = curr.next;
        }
        
        return res;
    }

    removeAll(c: Iterable<T>): boolean 
    {
        let res = true;

        for(const el of c) res = res && this.remove(el);

        return res;
    }

    removeIf(removalFunction: (a: T) => boolean): T[] 
    {
        const res = [];
        let curr = this.head;

        while(curr !== null)
        {
            if(removalFunction(curr.data))
            {
                res.push(curr.data);
                this.removeNode(curr);
            }

            curr = curr.next;
        }

        return res;
    }

    retainAll(e: Iterable<T>): boolean 
    {
        const arr: T[] = [];
        for(const el of e) arr.push(el);
        return this.removeIf((el)=> arr.indexOf(el) === -1).length > 0;
    }

    toArray(): T[] 
    {
        let arr: T[] = [];
        for(const el of this) arr.push(el);

        return arr;
    }
    
    isEmpty(): boolean 
    {
        return this.size === 0;
    }

    filter(filterFunction: (e: T) => boolean): Deque<T> 
    {
        let newList = new LinkedList<T>();
        
        for(const el of this)
            if(filterFunction(el)) newList.addLast(el);

        return newList;
    }

    map(mapFunction: (e: T) => T): Deque<T> 
    {
        let newList = new LinkedList<T>();

        for(const el of this) newList.addLast(mapFunction(el));

        return newList;
    }

    reduce<I>(initial: I, reduceFunction: (curr_value: I, b: T) => I): I {
        
        for(const el of this)
            initial = reduceFunction(initial, el);

        return initial;
    }
 
    toString(): string 
    {
        let str = "[";
        let delim = "";

        let curr = this.head;

        while(curr !== null)
        {
            str += delim + stringify(curr.data);
            delim = ",";

            curr = curr.next;
        }

        str += "]";

        return str;
    }

    *[Symbol.iterator](): Iterator<T, any, any> 
    {
        let curr = this.head;

        while(curr !== null)
        {
            yield curr.data;

            curr = curr.next;
        }
    }
}