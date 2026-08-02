class LinkedList<T> implements Collection<T>
{
    
    head?: SingleNode<T>;
    tail?: SingleNode<T>;
    _size: number = 0;

    add(e: T): boolean
    {
        if(!(this.head && this.tail))
        {
            this.head = { data: e };
            this.tail = this.head;    
        }
        else
        {
            this.tail.next = { data: e };
            this.tail = this.tail.next;
        }

        this._size++;

        return true;
    }

    addFirst(e: T): void
    {
        let node: SingleNode<T> = { data: e, next: this.head };

        this.head = node;

        this._size++;
    }

    addLast(e: T): void
    {
        this.add(e);
    }

    addAll(c: Collection<T>): boolean {
        for( const e of c)
        {
            this.add(e);
        }

        return true;
    }



    clear(): void
    {
        this.head = undefined;
        this._size = 0;
    }

    contains(e: T): boolean
    {
        let curr = this.head;

        for(const data of this)
        {
            if(data) return true;
        }

        return false;
    }
    
    containsAll(c: Collection<T>): boolean {
        for(const e of c)
        {
            if(!this.contains(e))
                return false;
        }

        return true;
    }
    
    size(): number
    {
        return this._size;
    }

    isEmpty(): boolean
    {
        return this._size === 0;
    }

    remove(o: T): boolean {
       
        if(this.head?.data === o)
        {
            this.head = this.head.next;
            this._size--;
            return true;
        }

        let prev: SingleNode<T> | undefined = this.head;
        let curr: SingleNode<T> | undefined = this.head?.next;

        while(curr)
        {
            if(curr.data === o)
            {
                if(prev) prev!.next = curr.next;
                this._size--;
                return true;

            }

            prev = curr;
            curr = curr.next;
        }

        return false;
    }

    removeAll(c: Collection<T>): boolean {
        let res = false;

        for(const el of c)
        {
            res = res || this.remove(el);
        }

        return res;
    }

    removeIf(filter: (e: T) => boolean): boolean {

        let res = false;

        if(this.head && filter(this.head?.data))
        {
            res = true;
            this.head = this.head.next;
            this._size--;
        }

        let prev: SingleNode<T> | undefined = this.head;
        let curr: SingleNode<T> | undefined = this.head?.next;

        while(curr)
        {
            if(filter(curr.data))
            {
                res = true;
                if(prev) prev!.next = curr.next;
                this._size--;
            }

            prev = curr;
            curr = curr.next;
        }

        return res;
    }

    retainAll(c: Collection<T>): boolean {
        throw new Error("Method not implemented.");
    }

    toArray(): T[] {
        const arr: T[] = [];

        for(const data of this) arr.push(data);

        return arr;
    }
    
    toString(): string
    {
        let s = "";
        let delim = "";

        for(const data of this)
        {
            s = delim + data;
            delim = "->";
        }

        return s;
    }
    
    *[Symbol.iterator](): Iterator<T, any, any> {
       let curr = this.head;

        while(curr)
        {
            yield curr.data;
            curr = curr.next;
        }
    }
}