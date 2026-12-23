
import { describe, expect, test } from "vitest";
import type { Set } from "../types";

import HashSet from "../HashSet/HashSet";

export default function SetTests(
    createSet: () => Set<number>
) {
    describe("Set", () => {

        // Collection / Sized

        test("size and isEmpty", () => {
            const set = createSet();

            expect(set.size).toBe(0);
            expect(set.isEmpty()).toBe(true);

            set.add(1);

            expect(set.size).toBe(1);
            expect(set.isEmpty()).toBe(false);

            set.remove(1);

            expect(set.size).toBe(0);
            expect(set.isEmpty()).toBe(true);
        });

        // Collection.add

        test("add", () => {
            const set = createSet();

            expect(set.add(1)).toBe(true);
            expect(set.add(2)).toBe(true);

            expect(set.size).toBe(2);
        });

        test("add duplicate", () => {
            const set = createSet();

            expect(set.add(1)).toBe(true);
            expect(set.add(1)).toBe(false);

            expect(set.size).toBe(1);
        });

        // Collection.addAll

        test("addAll", () => {
            const set = createSet();

            expect(set.addAll([1, 2, 3])).toBe(true);
            expect(set.size, set.toString() as string).toBe(3);

            expect(set.addAll([1, 2, 3])).toBe(false);
            expect(set.size).toBe(3);

            expect(set.addAll([3, 4, 5])).toBe(true);
            expect(set.size).toBe(5);
        });

        test("addAll empty iterable", () => {
            const set = createSet();

            expect(set.addAll([])).toBe(false);
            expect(set.size).toBe(0);
        });

        // Collection.contains

        test("contains", () => {
            const set = createSet();

            set.add(1);

            expect(set.contains(1)).toBe(true);
            expect(set.contains(2)).toBe(false);
        });

        // Collection.containsAll

        test("containsAll", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.containsAll([1, 2])).toBe(true);
            expect(set.containsAll([1, 4])).toBe(false);
            expect(set.containsAll([])).toBe(true);
        });

        // Collection.remove

        test("remove", () => {
            const set = createSet();

            set.add(1);

            expect(set.remove(1)).toBe(true);
            expect(set.remove(1)).toBe(false);

            expect(set.size).toBe(0);
        });

        // Collection.removeAll

        test("removeAll", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4, 5]);

            expect(set.removeAll([2, 4, 6])).toBe(true);

            expect(set.size).toBe(3);
            expect(set.containsAll([1, 3, 5])).toBe(true);
        });

        test("removeAll without matches", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.removeAll([4, 5])).toBe(false);
            expect(set.size).toBe(3);
        });

        // Collection.retainAll

        test("retainAll", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4, 5]);

            expect(set.retainAll([2, 4, 6])).toBe(true);

            expect(set.size).toBe(2);
            expect(set.containsAll([2, 4])).toBe(true);
        });

        test("retainAll without changes", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.retainAll([1, 2, 3])).toBe(false);
            expect(set.size).toBe(3);
        });

        test("retainAll empty iterable", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.retainAll([])).toBe(true);
            expect(set.size).toBe(0);
        });

        // Collection.toArray

        test("toArray", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.toArray()).toHaveLength(3);
            expect(set.toArray()).toEqual(
                expect.arrayContaining([1, 2, 3])
            );
        });

        // Collection iterator

        test("iterator", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect([...set]).toHaveLength(3);
            expect([...set]).toEqual(
                expect.arrayContaining([1, 2, 3])
            );
        });

        // Stringable

        test("toString", () => {
            const set = createSet();

            expect(set.toString()).toBe("[]");

            set.addAll([1, 2, 3]);

            expect(set.toString()).toBe("[1,2,3]");
        });

        // Transformable.filter

        test("filter", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4, 5, 6]);

            const result = set.filter(e => e % 2 === 0);

            expect(result.size).toBe(3);
            expect(result.containsAll([2, 4, 6])).toBe(true);

            expect(set.size).toBe(6);
        });

        // Transformable.removeIf

        test("removeIf", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4, 5, 6]);

            const removed = set.removeIf(e => e % 2 === 0);

            expect(removed).toHaveLength(3);
            expect(removed).toEqual(
                expect.arrayContaining([2, 4, 6])
            );

            expect(set.size).toBe(3);
            expect(set.containsAll([1, 3, 5])).toBe(true);
        });

        test("removeIf without matches", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.removeIf(e => e > 10)).toEqual([]);
            expect(set.size).toBe(3);
        });

        // Transformable.map

        test("map", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            const result = set.map(e => e * 10);

            expect(result.size).toBe(3);
            expect(result.containsAll([10, 20, 30])).toBe(true);

            expect(set.size).toBe(3);
        });

        test("map producing duplicate elements", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            const result = set.map(() => 0);

            expect(result.size).toBe(1);
            expect(result.contains(0)).toBe(true);
        });

        // Transformable.reduce

        test("reduce", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4, 5]);

            expect(
                set.reduce(0, (sum, e) => sum + e)
            ).toBe(15);
        });

        test("reduce empty set", () => {
            const set = createSet();

            expect(
                set.reduce(100, (sum, e) => sum + e)
            ).toBe(100);
        });

        // Set.union

        test("union", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            const result = set.union([3, 4, 5]);

            expect(result.size).toBe(5);
            expect(result.containsAll([1, 2, 3, 4, 5])).toBe(true);

            expect(set.size).toBe(3);
        });

        test("union with empty set", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            const result = set.union([]);

            expect(result.size).toBe(3);
            expect(result.containsAll([1, 2, 3])).toBe(true);
        });

        // Set.intersection

        test("intersection", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4]);

            const result = set.intersection([3, 4, 5, 6]);

            expect(result.size).toBe(2);
            expect(result.containsAll([3, 4])).toBe(true);
        });

        test("intersection with no matches", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.intersection([4, 5]).size).toBe(0);
        });

        // Set.difference

        test("difference", () => {
            const set = createSet();

            set.addAll([1, 2, 3, 4]);

            const result = set.difference([2, 4, 5]);

            expect(result.size).toBe(2);
            expect(result.containsAll([1, 3])).toBe(true);
        });

        test("difference with empty set", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            const result = set.difference([]);

            expect(result.size).toBe(3);
            expect(result.containsAll([1, 2, 3])).toBe(true);
        });

        test("difference with identical set", () => {
            const set = createSet();

            set.addAll([1, 2, 3]);

            expect(set.difference([1, 2, 3]).size).toBe(0);
        });
    });
}

SetTests(()=> new HashSet<number>());