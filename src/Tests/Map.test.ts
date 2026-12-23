
import { describe, expect, test } from "vitest";
import type { Entry, Map } from "../types";
import { HashMap } from "../HashMap/HashMap";

const testMap = new HashMap<number, string>();

test("Checking capacity", () => {
    expect(testMap.buckets.length, "Checking initial capacity").not.toBe(0);
    expect(testMap.buckets[0]!.size).toBe(0);
})

export default function MapTests(
    createMap: () => Map<number, string>
) {
    describe("Map", () => {

        // Collection / Sized


        test("size and isEmpty", () => {
            const map = createMap();

            expect(map.size).toBe(0);
            expect(map.isEmpty()).toBe(true);

            map.put(1, "One");

            expect(map.size).toBe(1);
            expect(map.isEmpty()).toBe(false);

            map.removeKey(1);

            expect(map.size).toBe(0);
            expect(map.isEmpty()).toBe(true);
        });

        // Collection.add

        test("add entries", () => {
            const map = createMap();

            expect(map.add([1, "One"])).toBe(true);
            expect(map.add([2, "Two"])).toBe(true);

            expect(map.size).toBe(2);
            expect(map.get(1)).toBe("One");
        });

        test("add existing key", () => {
            const map = createMap();

            map.add([1, "One"]);

            expect(map.add([1, "Updated"])).toBe(true);
            expect(map.get(1)).toBe("Updated");
            expect(map.size).toBe(1);
        });

        // Collection.addAll

        test("addAll", () => {
            const map = createMap();

            expect(map.addAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"]
            ])).toBe(true);

            expect(map.size, map.toString()).toBe(3);

            expect(map.addAll([
                [1, "Updated"],
                [2, "Updated"]
            ])).toBe(true);

            expect(map.get(1)).toBe("Updated");
            expect(map.size).toBe(3);
        });

        test("addAll with empty iterable", () => {
            const map = createMap();

            expect(map.addAll([])).toBe(false);
            expect(map.size).toBe(0);
        });

        // Collection.contains

        test("contains entries", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.contains([1, "One"])).toBe(true);
            expect(map.contains([1, "Two"])).toBe(false);
            expect(map.contains([2, "Two"])).toBe(false);
        });

        // Collection.containsAll

        test("containsAll", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"]
            ]);

            expect(map.containsAll([
                [1, "One"],
                [2, "Two"]
            ])).toBe(true);

            expect(map.containsAll([
                [1, "One"],
                [4, "Four"]
            ])).toBe(false);

            expect(map.containsAll([])).toBe(true);
        });

        // Collection.remove

        test("remove entry", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.remove([1, "One"])).toBe(true);
            expect(map.remove([1, "One"])).toBe(false);

            expect(map.size).toBe(0);
        });

        test("remove entry with incorrect value", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.remove([1, "Two"])).toBe(false);
            expect(map.size).toBe(1);
        });

        // Collection.removeAll

        test("removeAll", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"],
                [4, "Four"]
            ]);

            expect(map.removeAll([
                [1, "One"],
                [3, "Three"]
            ])).toBe(true);

            expect(map.size).toBe(2);
            expect(map.contains([2, "Two"])).toBe(true);
            expect(map.contains([4, "Four"])).toBe(true);
        });

        test("removeAll with no matching entries", () => {
            const map = createMap();

            map.add([1, "One"]);

            expect(map.removeAll([
                [2, "Two"]
            ])).toBe(false);

            expect(map.size).toBe(1);
        });

        // Collection.retainAll

        test("retainAll", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"],
                [4, "Four"]
            ]);

            expect(map.retainAll([
                [2, "Two"],
                [4, "Four"]
            ])).toBe(true);

            expect(map.size).toBe(2);
            expect(map.contains([2, "Two"])).toBe(true);
            expect(map.contains([4, "Four"])).toBe(true);
        });

        test("retainAll with empty iterable", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.retainAll([])).toBe(true);
            expect(map.size).toBe(0);
        });

        test("retainAll without changes", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.retainAll([
                [1, "One"],
                [2, "Two"]
            ])).toBe(false);

            expect(map.size).toBe(2);
        });

        // Collection.toArray

        test("toArray", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.toArray()).toHaveLength(2);
            expect(map.toArray()).toEqual(
                expect.arrayContaining([
                    [1, "One"],
                    [2, "Two"]
                ])
            );
        });

        // Collection iterator

        test("iterator", () => {
            const map = createMap();

            const entries: Entry<number, string>[] = [
                [1, "One"],
                [2, "Two"],
                [3, "Three"]
            ];

            map.addAll(entries);

            expect([...map]).toEqual(
                expect.arrayContaining(entries)
            );

            expect([...map]).toHaveLength(3);
        });

        // Stringable

        test("toString", () => {
            const map = createMap();

            expect(map.toString()).toBe("[]");

            map.put(1, "One");
            map.put(2, "Two");

            expect(map.toString()).toBe(JSON.stringify([
                [1, "One"],
                [2, "Two"]
            ]));
        });

        // Transformable.filter

        test("filter", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"],
                [4, "Four"]
            ]);

            const result = map.filter(([key]) => key % 2 === 0);

            expect(result.size).toBe(2);
            expect(result.containsAll([
                [2, "Two"],
                [4, "Four"]
            ])).toBe(true);

            expect(map.size).toBe(4);
        });

        // Transformable.removeIf

        test("removeIf", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"],
                [4, "Four"]
            ]);

            const removed = map.removeIf(([key]) => key % 2 === 0);

            expect(removed).toHaveLength(2);
            expect(removed).toEqual(
                expect.arrayContaining([
                    [2, "Two"],
                    [4, "Four"]
                ])
            );

            expect(map.size).toBe(2);
            expect(map.containsKey(1)).toBe(true);
            expect(map.containsKey(3)).toBe(true);
        });

        // Transformable.map

        test("map transformation", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            const result = map.map(
                ([key, value]): Entry<number, string> => [
                    key * 10,
                    value.toUpperCase()
                ]
            );

            expect(result.size).toBe(2);
            expect(result.get(10)).toBe("ONE");
            expect(result.get(20)).toBe("TWO");

            expect(map.size).toBe(2);
        });

        test("map transformation producing duplicate keys", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            const result = map.map(
                ([, value]): Entry<number, string> => [0, value]
            );

            // Both transformed entries have the same key.
            expect(result.size).toBe(1);
        });

        // Transformable.reduce

        test("reduce", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"],
                [3, "Three"]
            ]);

            expect(
                map.reduce(0, (sum, [key]) => sum + key)
            ).toBe(6);

            expect(
                map.reduce("", (result, [, value]) => result + value)
            ).toBe("OneTwoThree");
        });

        test("reduce empty map", () => {
            const map = createMap();

            expect(
                map.reduce(100, (sum, [key]) => sum + key)
            ).toBe(100);
        });

        // Map.containsKey

        test("containsKey", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.containsKey(1)).toBe(true);
            expect(map.containsKey(2)).toBe(false);
        });

        // Map.containsValue

        test("containsValue", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.containsValue("One")).toBe(true);
            expect(map.containsValue("Two")).toBe(true);
            expect(map.containsValue("Three")).toBe(false);
        });

        // Map.get

        test("get", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.get(1)).toBe("One");
            expect(map.get(2)).toBeUndefined();
        });

        // Map.getOrDefault

        test("getOrDefault", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.getOrDefault(1, "Default")).toBe("One");
            expect(map.getOrDefault(2, "Default")).toBe("Default");
        });

        // Map.put

        test("put", () => {
            const map = createMap();

            expect(map.put(1, "One")).toBeUndefined();
            expect(map.put(1, "Updated")).toBe("One");

            expect(map.get(1)).toBe("Updated");
            expect(map.size).toBe(1);
        });

        // Map.putAll

        test("putAll", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.size).toBe(2);

            map.putAll([
                [2, "Updated"],
                [3, "Three"]
            ]);

            expect(map.size).toBe(3);
            expect(map.get(2)).toBe("Updated");
        });

        // Map.putIfAbsent

        test("putIfAbsent", () => {
            const map = createMap();

            expect(map.putIfAbsent(1, "One")).toBeUndefined();
            expect(map.putIfAbsent(1, "Two")).toBe("One");

            expect(map.get(1)).toBe("One");
            expect(map.size).toBe(1);
        });

        // Map.compute

        test("compute existing key", () => {
            const map = createMap();

            map.put(1, "One");

            expect(
                map.compute(1, (_, value) => value + " Updated")
            ).toBe("One Updated");

            expect(map.get(1)).toBe("One Updated");
        });

        test("compute nonexistent key", () => {
            const map = createMap();

            expect(
                map.compute(1, (_, value) => value ?? "One")
            ).toBe("One");

            expect(map.get(1)).toBe("One");
            expect(map.size).toBe(1);
        });

        test("compute with key argument", () => {
            const map = createMap();

            expect(
                map.compute(5, (key, value) => `${key}:${value ?? "New"}`)
            ).toBe("5:New");
        });

        // Map.removeKey

        test("removeKey", () => {
            const map = createMap();

            map.put(1, "One");

            expect(map.removeKey(1)).toBe("One");
            expect(map.removeKey(1)).toBeUndefined();

            expect(map.size).toBe(0);
        });

        // Map.entrySet

        test("entrySet", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.entrySet()).toHaveLength(2);
            expect(map.entrySet()).toEqual(
                expect.arrayContaining([
                    [1, "One"],
                    [2, "Two"]
                ])
            );
        });

        // Map.keySet

        test("keySet", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.keySet()).toHaveLength(2);
            expect(map.keySet()).toEqual(
                expect.arrayContaining([1, 2])
            );
        });

        // Map.values

        test("values", () => {
            const map = createMap();

            map.putAll([
                [1, "One"],
                [2, "Two"]
            ]);

            expect(map.values()).toHaveLength(2);
            expect(map.values()).toEqual(
                expect.arrayContaining(["One", "Two"])
            );
        });
    });
}


MapTests(()=> new HashMap<number, string>());