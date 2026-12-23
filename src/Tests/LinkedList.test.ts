
import { describe, expect, test } from "vitest";
import type { Deque } from "../types";

import LinkedList from "../LinkedList/LinkedList";

export default function DequeTests(
    createDeque: () => Deque<number>
) 
{
    describe("Deque", () => {

        // --------------------------------------------------
        // Collection / Sized
        // --------------------------------------------------

        test("size and isEmpty", () => {
            const deque = createDeque();

            expect(deque.size).toBe(0);
            expect(deque.isEmpty()).toBe(true);

            deque.add(1);

            expect(deque.size).toBe(1);
            expect(deque.isEmpty()).toBe(false);

            deque.remove(1);

            expect(deque.size).toBe(0);
            expect(deque.isEmpty()).toBe(true);
        });

        // --------------------------------------------------
        // Collection.add
        // --------------------------------------------------

        test("add", () => {
            const deque = createDeque();

            for (let i = 0; i < 100; i++) {
                expect(deque.add(i)).toBe(true);
                expect(deque.getLast()).toBe(i);
            }

            expect(deque.size).toBe(100);
        });

        // --------------------------------------------------
        // Deque.addFirst / addLast
        // --------------------------------------------------

        test("addFirst and addLast", () => {
            const deque = createDeque();
            const arr: number[] = [];

            arr.push(50);
            deque.add(50);

            for (let i = 1; i <= 50; i++) {
                arr.unshift(50 - i);
                arr.push(50 + i);

                expect(deque.addFirst(50 - i)).toBe(true);
                expect(deque.addLast(50 + i)).toBe(true);

                expect(deque.toString()).toBe(JSON.stringify(arr));
                expect(deque.size).toBe(arr.length);
            }
        });

        test("Repeated addFirst", () => {
            const deque = createDeque();
            const arr: number[] = [];

            for (let i = 0; i < 100; i++) {
                arr.unshift(i);
                deque.addFirst(i);
            }

            expect(deque.toArray()).toEqual(arr);
            expect(deque.size).toBe(arr.length);
        });

        test("Repeated addLast", () => {
            const deque = createDeque();
            const arr: number[] = [];

            for (let i = 0; i < 100; i++) {
                arr.push(i);
                deque.addLast(i);
            }

            expect(deque.toArray()).toEqual(arr);
            expect(deque.size).toBe(arr.length);
        });

        // --------------------------------------------------
        // Deque.getFirst / getLast
        // --------------------------------------------------

        test("getFirst and getLast", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4, 5]);

            expect(deque.getFirst()).toBe(1);
            expect(deque.getLast()).toBe(5);

            expect(deque.size).toBe(5);
        });

        test("getFirst and getLast on empty deque", () => {
            const deque = createDeque();

            expect(deque.getFirst()).toBeUndefined();
            expect(deque.getLast()).toBeUndefined();
        });

        // --------------------------------------------------
        // Deque.removeFirst / removeLast
        // --------------------------------------------------

        test("removeFirst and removeLast", () => {
            const deque = createDeque();
            const arr = Array.from({ length: 100 }, (_, i) => i);

            deque.addAll(arr);

            for (let i = 0; i < 25; i++) {
                expect(deque.removeFirst()).toBe(arr.shift());

                expect(deque.toArray()).toEqual(arr);
                expect(deque.size).toBe(arr.length);

                expect(deque.removeLast()).toBe(arr.pop());

                expect(deque.toArray()).toEqual(arr);
                expect(deque.size).toBe(arr.length);
            }
        });

        test("Remove until empty", () => {
            const deque = createDeque();
            const arr = [1, 2, 3, 4, 5];

            deque.addAll(arr);

            while (arr.length > 0) {
                expect(deque.removeFirst()).toBe(arr.shift());
                expect(deque.size).toBe(arr.length);
            }

            expect(deque.removeFirst()).toBeUndefined();
            expect(deque.removeLast()).toBeUndefined();
            expect(deque.isEmpty()).toBe(true);
        });

        test("Remove from empty deque", () => {
            const deque = createDeque();

            expect(deque.removeFirst()).toBeUndefined();
            expect(deque.removeLast()).toBeUndefined();

            expect(deque.size).toBe(0);
        });

        // --------------------------------------------------
        // Deque.removeFirstOccurrence / removeLastOccurrence
        // --------------------------------------------------

        test("removeFirstOccurrence", () => {
            const deque = createDeque();
            const arr = [1, 2, 3, 2, 4, 2, 5];

            deque.addAll(arr);

            for (let i = 0; i < 3; i++) {
                expect(deque.removeFirstOccurrence(2)).toBe(true);

                arr.splice(arr.indexOf(2), 1);

                expect(deque.toArray()).toEqual(arr);
                expect(deque.size).toBe(arr.length);
            }

            expect(deque.removeFirstOccurrence(2)).toBe(false);
            expect(deque.toArray()).toEqual(arr);
        });

        test("removeLastOccurrence", () => {
            const deque = createDeque();
            const arr = [1, 2, 3, 2, 4, 2, 5];

            deque.addAll(arr);

            for (let i = 0; i < 3; i++) {
                expect(deque.removeLastOccurrence(2)).toBe(true);

                arr.splice(arr.lastIndexOf(2), 1);

                expect(deque.toArray()).toEqual(arr);
                expect(deque.size).toBe(arr.length);
            }

            expect(deque.removeLastOccurrence(2)).toBe(false);
            expect(deque.toArray()).toEqual(arr);
        });

        test("Remove occurrences from empty deque", () => {
            const deque = createDeque();

            expect(deque.removeFirstOccurrence(1)).toBe(false);
            expect(deque.removeLastOccurrence(1)).toBe(false);

            expect(deque.size).toBe(0);
        });

        // --------------------------------------------------
        // Collection.addAll
        // --------------------------------------------------

        test("addAll", () => {
            const deque = createDeque();

            expect(deque.addAll([1, 2, 3, 4, 5])).toBe(true);

            expect(deque.toArray()).toEqual([1, 2, 3, 4, 5]);
            expect(deque.size).toBe(5);
        });

        test("addAll with empty iterable", () => {
            const deque = createDeque();

            expect(deque.addAll([])).toBe(false);
            expect(deque.size).toBe(0);
        });

        // --------------------------------------------------
        // Collection.contains / containsAll
        // --------------------------------------------------

        test("contains", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect(deque.contains(1)).toBe(true);
            expect(deque.contains(2)).toBe(true);
            expect(deque.contains(4)).toBe(false);
        });

        test("containsAll", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4, 5]);

            expect(deque.containsAll([1, 3, 5])).toBe(true);
            expect(deque.containsAll([1, 6])).toBe(false);
            expect(deque.containsAll([])).toBe(true);
        });

        // --------------------------------------------------
        // Collection.remove
        // --------------------------------------------------

        test("remove", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4]);

            expect(deque.remove(2)).toBe(true);
            expect(deque.toArray()).toEqual([1, 3, 4]);

            expect(deque.remove(2)).toBe(false);
            expect(deque.size).toBe(3);
        });

        // --------------------------------------------------
        // Collection.removeAll
        // --------------------------------------------------

        test("removeAll", () => {
            const deque = createDeque();
            const arr = [1, 2, 3, 4, 5, 6];

            deque.addAll(arr);

            expect(deque.removeAll([2, 4, 6])).toBe(true);

            expect(deque.toArray()).toEqual([1, 3, 5]);
            expect(deque.size).toBe(3);
        });

        test("removeAll without matches", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect(deque.removeAll([4, 5])).toBe(false);
            expect(deque.toArray()).toEqual([1, 2, 3]);
        });

        // --------------------------------------------------
        // Collection.retainAll
        // --------------------------------------------------

        test("retainAll", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4, 5, 6]);

            expect(deque.retainAll([2, 4, 6])).toBe(true);

            expect(deque.toArray()).toEqual([2, 4, 6]);
            expect(deque.size).toBe(3);
        });

        test("retainAll without changes", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect(deque.retainAll([1, 2, 3])).toBe(false);
            expect(deque.toArray()).toEqual([1, 2, 3]);
        });

        test("retainAll with empty iterable", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect(deque.retainAll([])).toBe(true);
            expect(deque.size).toBe(0);
        });

        // --------------------------------------------------
        // Collection.toArray / iterator / toString
        // --------------------------------------------------

        test("toArray", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect(deque.toArray()).toEqual([1, 2, 3]);
        });

        test("iterator", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect([...deque]).toEqual([1, 2, 3]);
        });

        test("toString", () => {
            const deque = createDeque();

            expect(deque.toString()).toBe("[]");

            deque.addAll([1, 2, 3]);

            expect(deque.toString()).toBe("[1,2,3]");
        });

        // --------------------------------------------------
        // Transformable.filter
        // --------------------------------------------------

        test("filter", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4, 5, 6]);

            const result = deque.filter(e => e % 2 === 0);

            expect(result.toArray()).toEqual([2, 4, 6]);
            expect(result.size).toBe(3);

            expect(deque.toArray()).toEqual([1, 2, 3, 4, 5, 6]);
        });

        // --------------------------------------------------
        // Transformable.removeIf
        // --------------------------------------------------

        test("removeIf", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4, 5, 6]);

            const removed = deque.removeIf(e => e % 2 === 0);

            expect(removed).toEqual([2, 4, 6]);
            expect(deque.toArray()).toEqual([1, 3, 5]);
            expect(deque.size).toBe(3);
        });

        test("removeIf without matches", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3]);

            expect(deque.removeIf(e => e > 10)).toEqual([]);
            expect(deque.toArray()).toEqual([1, 2, 3]);
        });

        // --------------------------------------------------
        // Transformable.map
        // --------------------------------------------------

        test("map", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4]);

            const result = deque.map(e => e * 10);

            expect(result.toArray()).toEqual([10, 20, 30, 40]);
            expect(result.size).toBe(4);

            expect(deque.toArray()).toEqual([1, 2, 3, 4]);
        });

        // --------------------------------------------------
        // Transformable.reduce
        // --------------------------------------------------

        test("reduce", () => {
            const deque = createDeque();

            deque.addAll([1, 2, 3, 4, 5]);

            expect(
                deque.reduce(0, (sum, e) => sum + e)
            ).toBe(15);

            expect(
                deque.reduce("", (result, e) => result + e)
            ).toBe("12345");
        });

        test("reduce empty deque", () => {
            const deque = createDeque();

            expect(
                deque.reduce(100, (sum, e) => sum + e)
            ).toBe(100);
        });

    });
}

DequeTests(()=> new LinkedList<number>());