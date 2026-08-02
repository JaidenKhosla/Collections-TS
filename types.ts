type Entry<K, V> = [K, V];

type SingleNode<T> = { data: T, next?: SingleNode<T>};
type DoubleNode<T> = { data: T, prev?: DoubleNode<T>, next?: DoubleNode<T>};
type TreeNode<T> = { data: T, left?: TreeNode<T>, right?: TreeNode<T>};

interface Comparable<T>
{
    compareTo(other: T): number;
}

interface Hashable
{
    hashCode(): number;
}

interface CustomIterator<T> extends Iterator<T>
{
    remove(): void;
}

interface Collection<E> extends Iterable<E>
{
    add(e: E): boolean;
    addAll(c : Collection<E>): boolean;
    clear(): void;
    contains(o: E): boolean;
    containsAll(c: Collection<E>): boolean;
    isEmpty(): boolean;
    remove(o: E): boolean;
    removeAll(c: Collection<E>): boolean;
    removeIf(filter: (e: E) => boolean): boolean;
    retainAll(c: Collection<E>): boolean;
    size(): number;
    toArray(): E[];

    toString(): string;
}

interface CustomMap<K,V> extends Omit<Collection<K>, "remove">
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

interface SortedMap<K,V> extends Map<K,V>
{
    comparator(): (key: K, otherKey: K) => number;
    
    firstKey(): K;
    lastKey(): K;

    headMap(key: K): SortedMap<K,V>;
    tailMap(key: K): SortedMap<K, V>;
    subMap(from: K, to: K): SortedMap<K, V>;
}


interface Queue<T> extends Collection<T>
{
    add(e: T): boolean;
    peek(): T | undefined;
    poll(): T | undefined;
}

interface Set<T> extends Collection<T> {}
interface SortedSet<T> extends Set<T>
{
    first(): T;
    last(): T;

    headSet(to: T): SortedSet<T>;
    tailSet(from: T): SortedSet<T>;
    subSet(from: T, to: T): SortedSet<T>;
}



/*
DATASTRCUTURES TO IMPLEMENT:

Deque
HashMap
Queue
LinkedList
Stack
Set
SortedSet
TreeSet
HashSet
TreeMap
BitSet
LinkedHashMap
IdentityHashMap
Heap
PriorityQueue
*/





