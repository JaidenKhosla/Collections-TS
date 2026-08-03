import { type Collection, type DequeLike, DoubleNode, Sequence} from "./types.js";

export default class LinkedList<T> implements Collection<T>, DequeLike<T>, Sequence<T>
{


    private head?: DoubleNode<T>;
    private tail?: DoubleNode<T>;
    public size: number = 0;

    public add(element: T): void 
    {
        if(!(this.head && this.tail))
        {
            this.head = { data: element };
            this.tail = this.head;    
        }
        else
        {
            this.tail.next = { data: element, prev: this.tail };
            this.tail = this.tail.next;
        }

        this.size++;
    }

    public remove(item: T): boolean {
        let curr = this.head;

        while(curr)
        {
            if(curr.data === item)
            {
                if(curr === this.head)
                    this.head = this.head.next;
                else
                    curr.prev!.next = curr.next;

                return true;
            }

            curr = curr.next;
        }

        return false;
    }

    public contains(item: T): boolean {
        let curr = this.head;

        for(const data of this)
        {
            if(data === item) return true;
        }

        return false;
    }

   public toArray(): T[] {
        const arr: T[] = [];

        for( const el of this)
            arr.push(el);

        return arr;
    }

    public forEach(fn: (index: number, item: T) => void): void {
        let idx = 0;

        for(const el of this)
            fn(idx++, el);
    }
    
    public map<E>(fn: (index: number, item: T) => E): LinkedList<E> {
        const newLinkedList = new LinkedList<E>();

        let idx = 0;

        for(const el of this)
            newLinkedList.add(fn(idx++, el));
        
        return newLinkedList;
    }

    public reduce<A>(initialValue: A, fn: (a: A, b: T) => A): A {
        let value = initialValue;

        for(const el of this)
        {
            value = fn(value, el);
        }

        return value;
    }
    
    public filter(fn: (index: number, item: T) => boolean): LinkedList<T> {
        const newLinkedList = new LinkedList<T>();

        let idx = 0;

        for(const el of this)
        {
            if(fn(idx++, el))
                newLinkedList.add(el);
        }

        return newLinkedList;
    }
    
    public isEmpty(): boolean {
        return this.size === 0;
    }
    
    public clear(): void {
        this.size = 0;
        
        this.head = undefined;
        this.tail = undefined;
    }
    
    public addFirst(data: T): void {
        const newNode: DoubleNode<T>  = { data, next: this.head };

        this.head = newNode;
        this.size++;
    }
    
    public addLast(data: T): void {
        const newNode: DoubleNode<T> = { data, prev: this.tail };

        if(!this.head && !this.tail)
        {
            this.head = newNode;
            this.tail = this.head;
        }
        else
        {
            this.tail!.next = newNode;
            this.tail = this.tail?.next;
        }

        this.size++;
    }
    
    public removeFirst(): T | undefined {
        if(!this.head) return undefined;

        const data = this.head.data;

        this.head = this.head.next;

        this.size--;

        return data;
    }
    
    public removeLast(): T | undefined {
        if(!this.tail) return undefined;

        const data = this.tail.data;

        this.tail = this.tail.prev;

        this.size--;

        return data;
    }
    
    public peekFirst(): T | undefined {
        return this.head?.data;
    }
    
   public peekLast(): T | undefined {
        return this.tail?.data;
    }

    get(index: number): T | undefined {
        let curr = this.head;
        let idx = 0;

        while(curr)
        {
            if(idx === index)
            {
                return curr.data;
            }
            
            idx++;
            curr = curr.next;
        }

        return undefined;
    }

    set(index: number, value: T): T | undefined {
        let curr = this.head;
        let idx = 0;

        while(curr)
        {
            if(idx === index)
            {
                curr.data = value;
            }
            
            idx++;
            curr = curr.next;
        }

        return undefined;
    }

    indexOf(item: T): number {
        let curr=  this.head;
        let idx = 0;

        while(curr)
        {
            if(curr.data === item)
                return idx;

            idx++;
            curr = curr.next;
        }

        return -1;
    }

    insert(index: number, item: T): void {
        let curr = this.head;
        let idx = 0;

        if(index === 0)
        {
            this.head = { data: item, next: this.head };
            this.size++;
        }

        while(curr)
        {
            if(idx === index)
            {
                const node: DoubleNode<T> = { data: item, prev: curr.prev, next: curr};

                curr.prev!.next = node;
                curr.prev = node;

                this.size++;
                
            }

            idx++;
            curr = curr.next;
        }
        
    }
    
    removeAt(index: number): T | undefined {
        let curr = this.head;
        let idx = 0;

        if(index === 0)
        {
            const headData = this.head?.data;

            this.head = this.head?.next;

            this.size--;

            return headData;
        }


        while(curr)
        {
            if(idx === index)
            {
                const data = curr.data;

                curr.prev!.next = curr.next;

                this.size--;

                return data;
            }
            
            idx++;
            curr = curr.next;
        }

        return undefined;
    }

    public *[Symbol.iterator](): Iterator<T, any, any> {
        let curr = this.head;

        while(curr)
        {
            yield curr.data;

            curr = curr.next;
        }
        
    }
}