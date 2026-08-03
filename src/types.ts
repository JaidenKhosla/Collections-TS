export type Entry<K, V> = [K, V];

export type SingleNode<T> = { data: T, next?: SingleNode<T>};
export type DoubleNode<T> = { data: T, prev?: DoubleNode<T>, next?: DoubleNode<T>};
export type TreeNode<T> = { data: T, left?: TreeNode<T>, right?: TreeNode<T>};

export interface Comparable<T>
{
    compareTo(other: T): number;
}

export interface Hashable
{
    hashCode(): number;
}

// interface CustomIterator<T> extends Iterator<T>
// {
//     remove(): void;
// }

export interface Sized {
    readonly size: number;
    isEmpty(): boolean;
    clear(): void;
}

export interface Iterable_<T> {
    [Symbol.iterator](): Iterator<T>;
    forEach(fn: (index: number, item: T) => void): void;
    map<E>(fn: (index: number, item: T) => E): Iterable<E>;
    reduce<A>(initialValue: A, fn: (a: A, b: T) => A): A;
    filter(fn: (index: number, item: T) => boolean): Iterable<T>;
}

export interface Collection<T> extends Iterable_<T>, Sized
{
    add(element: T): void;
    remove(item: T): boolean;
    contains(item: T): boolean;
    toArray(): T[];
}

export interface Sequence<T> extends Collection<T>
{
    remove(): boolean;
    get(index: number): T | undefined;
    set(index: number, value: T): T | undefined;
    indexOf(item: T): number;
    insert(index: number, item: T): void;
    removeAt(index: number): T | undefined;
}

export interface QueueLike<T> extends Sequence<T>
{
    push(item: T): void;
    poll(): T | undefined;
    peek(): T | undefined;
}

export interface StackLike<T> extends Sequence<T>
{
    push(item: T): void;
    pop(): T | undefined;
    peek(): T | undefined;
}

export interface DequeLike<T> extends Collection<T>
{
    addFirst(item: T): void;
    addLast(item: T): void;

    removeFirst(): T | undefined;
    removeLast(): T | undefined;

    peekFirst(): T | undefined;
    peekLast(): T | undefined;
}

export interface SetLike<T> extends Collection<T>
{
    union(other: Set<T>): Set<T>;
    intersect(other: Set<T>): Set<T>;
    difference(other: Set<T>): Set<T>;
}

export interface SortedNavigable<T> {
  first(): T | undefined;
  last(): T | undefined;
  floor(item: T): T | undefined; 
  ceiling(item: T): T | undefined; 
  lower(item: T): T | undefined;   
  higher(item: T): T | undefined;   
  subSet(from: T, to: T): T[];
}

export interface MapLike<K,V> extends Sized, Iterable_<Entry<K,V>>
{
    get(key: K): V|undefined;
    getOrDefautl(key: K, def: V): V;

    put(key: K, value: V): V;
    putAll(entries: Entry<K,V>[]): void;
    putIfAbsent(key: K, value: V): V;

    remove(key: K): V;
    remove(key: K, value: V): boolean;

    containsKey(key: K): boolean;
    containsValue(value: V): boolean;
    containsEntry(key: K, value: V): boolean;

    entries(): Entry<K,V>[];
    keys(): K[];
    values(): V[];
}

export interface SortedMap<K,V> extends MapLike<K,V>
{
    firstKey(): K | undefined;
    lastKey(): K | undefined;

    floorKey(key: K): K | undefined;
    ceilingKey(key: K): K | undefined;
    
    lowerKey(key: K): K | undefined;
    higherKey(key: K): K | undefined;
}

export interface HeapLike<T> extends Sized, Iterable_<T>
{
    offer(item: T): void;
    poll(): T | undefined;
    peek(): T | undefined;
    
    heapify(): void;
    comparator(): (a: T, b: T) => number;
}

/*
DATASTRCUTURES TO IMPLEMENT:

Deque
HashMap
Queue
Stack
Set
SortedSet
TreeSet
HashSet
TreeMap
BitSet
LinkedList
LinkedHashMap
IdentityHashMap
Heap
PriorityQueue
*/





