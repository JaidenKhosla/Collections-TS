import type { HeapLike} from "./types";

type Comparator<T> = (a: T, b: T ) => number;

class PriorityQueue<T> implements HeapLike<T>
{
    size: number;
    comparator: Comparator<T>;
    private data: T[];

    constructor(comparator: Comparator<T>)
    {
        this.size = 0;
        this.comparator = comparator;
        this.data = [];
    }
  

    private static getParent(child: number): number
    {
        return Math.floor((child-1) / 2);
    }

    private static getLeftChild(parent: number) : number
    {
        return 2*parent + 1;
    }

    private static getRightChild(parent: number) : number
    {
        return 2 * (parent + 1);
    }

    offer(item: T): void {
        this.data.push(item);
        this.heapify(this.size++);
    }
    poll(): T | undefined {
        
        if(this.data.length == 0) return undefined;

        [ this.data[0], this.data[this.data.length-1] ] = [ this.data[this.data.length - 1], this.data[0] ];
        const val = this.data.pop();

        this.bubbleDown(0);

        this.size--;

        return val;
    }

    peek(): T | undefined {
        return this.data[0];
    }
    private heapify(idx: number): void {
       let parentIdx = PriorityQueue.getParent(idx);

       if(this.comparator(this.data[idx], this.data[parentIdx]) < 0)
       {
         [ this.data[idx], this.data[parentIdx] ] = [ this.data[parentIdx], this.data[idx] ];
         this.heapify(parentIdx);
       }
    }

    private bubbleDown(idx: number): void 
    {
        const leftChild = PriorityQueue.getLeftChild(idx);
        const rightChild = PriorityQueue.getRightChild(idx);

        let chosenChildIdx = -1;

        if(leftChild < this.data.length && rightChild < this.data.length)
        {
            chosenChildIdx = this.comparator(this.data[leftChild], this.data[rightChild]) <= 0 ? leftChild : rightChild;
        }
        else if (leftChild < this.data.length)
        {
            chosenChildIdx = leftChild;
        }
        else if (rightChild < this.data.length)
        {
            chosenChildIdx = rightChild;
        }
        else
        {
            return;
        }

        if (this.comparator(this.data[chosenChildIdx], this.data[idx]) < 0)
        {
            [this.data[idx], this.data[chosenChildIdx]] = [this.data[chosenChildIdx], this.data[idx]];
            this.bubbleDown(chosenChildIdx);
        }
    }

    isEmpty(): boolean {
        return this.size == 0 && this.data.length == 0;
    }
    clear(): void {
        this.size = 0;
        this.data = [];
    }
    forEach(fn: (index: number, item: T) => void): void {
        return this.data.forEach((item, index) => fn(index, item));
    }
    map<E>(fn: (index: number, item: T) => E): Iterable<E> {
        return this.data.map((item, index)=>fn(index, item));
    }
    reduce<A>(initialValue: A, fn: (a: A, b: T) => A): A {
        return this.data.reduce((a, b)=>fn(a,b), initialValue);
    }
    filter(fn: (index: number, item: T) => boolean): Iterable<T> {
        return this.data.filter((item, index)=>fn(index, item));
    }

    toString(): string
    {
        return this.data.toString();
    }

    [Symbol.iterator](): Iterator<T, any, any> {
        throw new Error("Method not implemented.");
    }
    
}

const queue = new PriorityQueue<number>((a,b)=>a-b);

for(let i = 10; i >= 0; i--)
{
    queue.offer(i);
}

console.log(queue.toString());


while(!queue.isEmpty())
{
    console.log(`[POPPED]: ${queue.poll()}`);
    console.log(queue.toString());
}