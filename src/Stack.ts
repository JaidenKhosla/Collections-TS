import LinkedList from "./LinkedList";
import { type StackLike } from "./types";

class Stack<T> implements StackLike<T>
{
    public size: number = 0;
    private data: LinkedList<T>;

    public constructor()
    {
        this.data = new LinkedList<T>();
    }


    push(item: T): void {
        this.data.addFirst(item);
    }
    
    pop(): T | undefined {
        return this.data.removeFirst();
    }
    
    peek(): T | undefined {
        return this.data.peekFirst();
    }

    get(index: number): T | undefined {
        throw new Error("Method not implemented.");
    }
   
    set(index: number, value: T): T | undefined {
        throw new Error("Method not implemented.");
    }
    
    indexOf(item: T): number {
        
    }
    
    insert(index: number, item: T): void {
        throw new Error("Method not implemented.");
    }
    
    removeAt(index: number): T | undefined {
        throw new Error("Method not implemented.");
    }
    
    add(element: T): void {
        return this.push(element);
    }

    contains(item: T): boolean {
        return this.data.contains(item);
    }
    
    toArray(): T[] {
        return this.data.toArray();
    }
    
    forEach(fn: (index: number, item: T) => void): void {
        return this.data.forEach(fn);
    }

    map<E>(fn: (index: number, item: T) => E): Stack<E> {
        const res = this.data.map(fn);

        const newStack = new Stack<E>();

        while(!res.isEmpty()) newStack.push(res.removeLast()!);

        return newStack;
    }

    reduce<A>(initialValue: A, fn: (a: A, b: T) => A): A {
        return this.data.reduce(initialValue, fn);
    }

    filter(fn: (index: number, item: T) => boolean): Stack<T> {
        const res = this.data.filter(fn);

        const newStack = new Stack<T>();

        while(!res.isEmpty()) newStack.push(res.removeLast()!);

        return newStack;
    }
    
    *[Symbol.iterator](): Iterator<T, any, any> {
        for(const el of this.data)
            yield el;
    }
    isEmpty(): boolean {
        return this.data.isEmpty();
    }
    clear(): void {
        this.data.clear();
    }

}