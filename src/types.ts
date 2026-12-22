export type Entry<K, V> = [K, V];

export type SingleNode<T> = { data: T, next?: SingleNode<T>};
export type DoubleNode<T> = { data: T, prev?: DoubleNode<T>, next?: DoubleNode<T>};
export type TreeNode<T> = { data: T, left?: TreeNode<T>, right?: TreeNode<T>};

type Primitives = string | number | boolean | bigint;

export interface Comparable<T>
{
    compareTo(other: T): number;
}

export interface Hashable
{
    hashCode(): number;
}

interface Sized
{
    readonly size: number;
    isEmpty(): boolean;
}


export interface Collection<T> extends Iterable<T>, Sized
{
    add(e: T): boolean;
    addAll(collection: Collection<T>): boolean;
    contains(e: T): boolean;
    containsAll(collection: Collection<T>): boolean;
    remove(e: T): boolean;
    removeAll(c: Collection<T>): boolean;
    removeIf(filter: (a: T)=>boolean): boolean;
    retainAll(e: Collection<T>): boolean;
    toArray(): T[];
}

interface Transformable<INNER_TYPE, RES_TYPE, COLLECTION_TYPE extends Collection<RES_TYPE>>
{
    filter(filterFunction: (e: INNER_TYPE) => boolean): COLLECTION_TYPE;
    map(mapFunction: (e: INNER_TYPE) => RES_TYPE): COLLECTION_TYPE;
    reduce<T>(initial: RES_TYPE, reduceFunction: (a: INNER_TYPE, b: INNER_TYPE) => T): T;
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
    compute(k: K, remappingFunction: (mapKey: K, mapValue: V | undefined) => V | undefined): V | undefined;
    containsKey(k: K): boolean;
    containsValue(v: V | undefined): boolean;

    entrySet(): Entry<K,V | undefined>[];
    
    get(k: K): V | undefined;
    getOrDefault(k: K, defaultValue: V | undefined): V | undefined;

    isEmtpy(): boolean;

    keySet(): K[];
    entrySet(): Entry<K, V | undefined>[];

    put(k: K, v: V | undefined): V | undefined;
    putAll(m: Map<K, V>): void;
    putIfAbsent(k: K, v: V | undefined): V | undefined;

    removeKey(k: K): V | undefined;

    values(): V[];
}

export interface Queue<T> extends Collection<T>, Transformable<T, T, Queue<T>> {}
export interface Set<T> extends Collection<T>, Transformable<T, T, Set<T>> {}

export interface SortedSet<T extends Comparable<T> | Primitives> extends Set<T>
{
    comparator(): (a: T, b: T) => number;
    first(): T | undefined;
    last(): T | undefined;
    
    headSet(toElement: T): SortedSet<T>;
    tailSet(fromElement: T): SortedSet<T>;
    subSet(from: T, to: T): SortedSet<T>;
}

export interface SortedMap<K extends Comparable<K> | Primitives, V> 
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

Deque
HashMap
Set
SortedSet
TreeSet
HashSet
TreeMap
BitSet
LinkedHashMap
IdentityHashMap
LinkedList
Stack
Queue
*/





