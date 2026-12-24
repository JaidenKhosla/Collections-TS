export type Entry<K, V> = readonly [K, V];

export type SingleNode<T> = { data: T, next: SingleNode<T> | null};
export type DoubleNode<T> = { data: T, prev: DoubleNode<T> | null, next: DoubleNode<T> | null};
export type TreeNode<T> = { data: T, left: TreeNode<T> | null , right: TreeNode<T> | null};

export type Comparator<T> = (a: T, b: T) => -1|0|1;

export type Primitive = string | number | boolean | bigint;

export interface Comparable<T>
{
    compareTo(other: T): number;
}

export interface Hashable
{
    hashCode(): number;
}

export interface Sized
{
    readonly size: number;
    isEmpty(): boolean;
}

export interface Stringable
{
    toString(): string;
}
export interface Collection<T> extends Iterable<T>, Sized, Stringable
{
    clear(): void;
    add(e: T): boolean;
    addAll(collection: Iterable<T>): boolean;
    contains(e: T): boolean;
    containsAll(collection: Iterable<T>): boolean;
    remove(e: T): boolean;
    removeAll(c: Iterable<T>): boolean;
    retainAll(e: Iterable<T>): boolean;
    toArray(): T[];

}

export interface Transformable<INNER_TYPE, RES_TYPE, COLLECTION_TYPE extends Collection<RES_TYPE>>
{
    filter(filterFunction: (e: INNER_TYPE) => boolean): COLLECTION_TYPE;
    removeIf(removalFunction: (e: INNER_TYPE)=>boolean): RES_TYPE[];
    map(mapFunction: (e: INNER_TYPE) => RES_TYPE): COLLECTION_TYPE;
    reduce<I>(initial: I, reduceFunction: (curr_value: I, b: INNER_TYPE) => I): I;
}
export interface Deque<T> extends Collection<T>, Transformable<T, T, Deque<T>>
{
    addFirst(e: T): boolean;
    addLast(e: T): boolean;

    getFirst(): T | undefined;
    getLast(): T | undefined;

    removeFirst(): T | undefined;
    removeLast(): T | undefined;
    
    removeFirstOccurrence(e: T): boolean;
    removeLastOccurrence(e: T): boolean;
}

export interface List<T> extends Collection<T>, Transformable<[T, number], T, List<T>>
{
    get(index: number): T;
    indexOf(e: T): number;
    lastIndexOf(e: T): number;
    removeAt(index: number): T;

    set(index: number, e: T): T;
    subList(from: number, to: number): List<T>;
}

export interface Map<K, V> extends Collection<Entry<K, V>>, Transformable<Entry<K, V>, Entry<K, V>, Map<K, V>>
{
    compute(k: K, remappingFunction: (mapKey: K, mapValue: V | undefined) => V): V | undefined;
    containsKey(k: K): boolean;
    containsValue(v: V): boolean;

    entrySet(): Entry<K,V>[];
    
    get(k: K): V | undefined;
    getOrDefault(k: K, defaultValue: V): V;

    keySet(): K[];
    entrySet(): Entry<K, V>[];

    put(k: K, v: V): V | undefined;
    putAll(m: Iterable<Entry<K, V>>): void;
    putIfAbsent(k: K, v: V): V | undefined;

    removeKey(k: K): V | undefined;

    values(): V[];
}

export interface Queue<T> extends Collection<T>, Transformable<T, T, Queue<T>> 
{
    poll(): T | undefined;
    peek(): T | undefined;
}
export interface Set<T> extends Collection<T>, Transformable<T, T, Set<T>> 
{
    union(c: Iterable<T>): Set<T>;
    intersection(c: Iterable<T>): Set<T>;
    difference(c: Iterable<T>): Set<T>;
}

export interface SortedSet<T> extends Set<T>
{
    comparator(): (a: T, b: T) => number;
    first(): T | undefined;
    last(): T | undefined;
    
    headSet(toElement: T): SortedSet<T>;
    tailSet(fromElement: T): SortedSet<T>;
    subSet(from: T, to: T): SortedSet<T>;
}

export interface SortedMap<K, V> 
{
    comparator(): (k1: K, k2: K) => number;
    
    firstKey(): K | undefined;
    lastKey(): K | undefined;

    headMap(toKey: K): SortedMap<K,V>;
    tailMap(fromKey: K): SortedMap<K,V>;
    tailMap(fromKey: K, toKey: K): SortedMap<K,V>;
}

/*
DATASTRCUTURES TO IMPLEMENT:

~~Deque~~
~~HashMap~~
Set
SortedSet
TreeSet
HashSet
TreeMap
BitSet
LinkedHashMap
PriorityQueue
IdentityHashMap
~~LinkedList~~
Stack
~~Queue~~
*/





