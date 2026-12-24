import { describe, expect, test } from "vitest";
import type { Queue } from "../types";

import { PriorityQueue } from "../PriorityQueue/PriorityQueue";

export default function PriorityQueueTests(
    createQueue: () => Queue<number>
) {
    describe("PriorityQueue", () => {

        describe("Collection properties", () => {
            test("Initial state", () => {
                const queue = createQueue();

                expect(queue.size).toBe(0);
                expect(queue.isEmpty()).toBe(true);
                expect(queue.toArray()).toEqual([]);
            });

            test("Size and isEmpty after additions", () => {
                const queue = createQueue();

                for (let i = 1; i <= 100; i++) {
                    queue.add(i);

                    expect(queue.size).toBe(i);
                    expect(queue.isEmpty()).toBe(false);
                }
            });

            test("Clear", () => {
                const queue = createQueue();

                queue.addAll([5, 2, 8, 1, 9]);

                queue.clear();

                expect(queue.size).toBe(0);
                expect(queue.isEmpty()).toBe(true);
                expect(queue.toArray()).toEqual([]);
                expect(queue.peek()).toBeUndefined();
                expect(queue.poll()).toBeUndefined();
            });
        });

        describe("add", () => {
            test("Add elements", () => {
                const queue = createQueue();

                for (let i = 0; i < 100; i++) {
                    expect(queue.add(i)).toBe(true);
                }

                expect(queue.size).toBe(100);
            });

            test("Add elements in random order", () => {
                const queue = createQueue();
                const values = [50, 10, 90, 30, 70, 20, 80, 40, 60];

                values.forEach(value => queue.add(value));

                expect(queue.contains(90)).toBe(true);
                expect(queue.size).toBe(values.length);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([...values].sort((a, b) => a - b));
            });

            test("Add duplicate elements", () => {
                const queue = createQueue();

                queue.addAll([5, 2, 5, 2, 5]);

                expect(queue.size).toBe(5);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([2, 2, 5, 5, 5]);
            });
        });

        describe("addAll", () => {
            test("Add multiple elements", () => {
                const queue = createQueue();

                expect(queue.addAll([5, 3, 8, 1, 4])).toBe(true);
                expect(queue.size).toBe(5);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([1, 3, 4, 5, 8]);
            });

            test("Add an empty collection", () => {
                const queue = createQueue();

                expect(queue.addAll([])).toBe(false);
                expect(queue.size).toBe(0);
            });

            test("Add elements to a non-empty queue", () => {
                const queue = createQueue();

                queue.addAll([5, 10, 15]);

                expect(queue.addAll([1, 20, 3])).toBe(true);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([1, 3, 5, 10, 15, 20]);
            });
        });

        describe("peek", () => {
            test("Peek returns the highest-priority element", () => {
                const queue = createQueue();

                queue.addAll([50, 10, 30, 20, 40]);

                expect(queue.peek()).toBe(10);
                expect(queue.peek()).toBe(10);
                expect(queue.size).toBe(5);
            });

            test("Peek on an empty queue", () => {
                const queue = createQueue();

                expect(queue.peek()).toBeUndefined();
            });

            test("Peek after polling", () => {
                const queue = createQueue();

                queue.addAll([5, 1, 3, 2, 4]);

                expect(queue.peek()).toBe(1);

                queue.poll();

                expect(queue.peek()).toBe(2);
                expect(queue.size).toBe(4);
            });
        });

        describe("poll", () => {
            test("Poll elements in priority order", () => {
                const queue = createQueue();
                const values = [50, 10, 90, 30, 70, 20, 80, 40, 60];

                queue.addAll(values);

                const expected = [...values].sort((a, b) => a - b);

                for (let i = 0; i < expected.length; i++) {
                    expect(queue.poll()).toBe(expected[i]);
                    expect(queue.size).toBe(expected.length - i - 1);
                }

                expect(queue.isEmpty()).toBe(true);
            });

            test("Poll on an empty queue", () => {
                const queue = createQueue();

                expect(queue.poll()).toBeUndefined();
                expect(queue.size).toBe(0);
            });

            test("Poll until empty", () => {
                const queue = createQueue();

                queue.addAll([3, 1, 2]);

                expect(queue.poll()).toBe(1);
                expect(queue.poll()).toBe(2);
                expect(queue.poll()).toBe(3);

                expect(queue.poll()).toBeUndefined();
                expect(queue.isEmpty()).toBe(true);
            });

            test("Poll after adding more elements", () => {
                const queue = createQueue();

                queue.addAll([5, 10, 15]);

                expect(queue.poll()).toBe(5);

                queue.addAll([1, 7]);

                expect(queue.poll()).toBe(1);
                expect(queue.poll()).toBe(7);
                expect(queue.poll()).toBe(10);
                expect(queue.poll()).toBe(15);
            });
        });

        describe("contains", () => {
            test("Contains existing elements", () => {
                const queue = createQueue();

                queue.addAll([5, 10, 15, 20]);

                expect(queue.contains(5)).toBe(true);
                expect(queue.contains(10)).toBe(true);
                expect(queue.contains(15)).toBe(true);
                expect(queue.contains(20)).toBe(true);
            });

            test("Does not contain missing elements", () => {
                const queue = createQueue();

                queue.addAll([5, 10, 15]);

                expect(queue.contains(0)).toBe(false);
                expect(queue.contains(7)).toBe(false);
                expect(queue.contains(20)).toBe(false);
            });

            test("Contains after polling", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                queue.poll();

                expect(queue.contains(1)).toBe(false);
                expect(queue.contains(2)).toBe(true);
            });
        });

        describe("containsAll", () => {
            test("Contains all existing elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4, 5]);

                expect(queue.containsAll([1, 3, 5])).toBe(true);
                expect(queue.containsAll([2, 4])).toBe(true);
            });

            test("Does not contain all missing elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.containsAll([1, 2, 4])).toBe(false);
                expect(queue.containsAll([4, 5])).toBe(false);
            });

            test("Contains all of an empty collection", () => {
                const queue = createQueue();

                queue.add(1);

                expect(queue.containsAll([])).toBe(true);
            });
        });

        describe("remove", () => {
            test("Remove existing elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4, 5]);

                expect(queue.remove(3)).toBe(true);
                expect(queue.contains(3)).toBe(false);
                expect(queue.size).toBe(4);
            });

            test("Remove a non-existent element", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.remove(10)).toBe(false);
                expect(queue.size).toBe(3);
            });

            test("Remove elements while maintaining priority order", () => {
                const queue = createQueue();

                queue.addAll([5, 1, 4, 2, 3]);

                queue.remove(3);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([1, 2, 4, 5]);
            });
        });

        describe("removeAll", () => {
            test("Remove multiple elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4, 5]);

                expect(queue.removeAll([2, 4])).toBe(true);
                expect(queue.size).toBe(3);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([1, 3, 5]);
            });

            test("Remove elements that do not exist", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.removeAll([4, 5])).toBe(false);
                expect(queue.size).toBe(3);
            });

            test("Remove all elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.removeAll([1, 2, 3])).toBe(true);
                expect(queue.isEmpty()).toBe(true);
            });
        });

        describe("retainAll", () => {
            test("Retain specified elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4, 5]);

                expect(queue.retainAll([2, 4])).toBe(true);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([2, 4]);
            });

            test("Retain all existing elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.retainAll([1, 2, 3, 4])).toBe(false);
                expect(queue.size).toBe(3);
            });

            test("Retain an empty collection", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.retainAll([])).toBe(true);
                expect(queue.isEmpty()).toBe(true);
            });
        });

        describe("clear and remove interaction", () => {
            test("Queue remains usable after clear", () => {
                const queue = createQueue();

                queue.addAll([5, 3, 1]);
                queue.clear();

                queue.addAll([10, 2, 7]);

                expect(queue.poll()).toBe(2);
                expect(queue.poll()).toBe(7);
                expect(queue.poll()).toBe(10);
            });
        });

        describe("toArray and iteration", () => {
            test("toArray returns all elements", () => {
                const queue = createQueue();

                queue.addAll([5, 1, 3, 2, 4]);

                expect(queue.toArray().sort((a, b) => a - b))
                    .toEqual([1, 2, 3, 4, 5]);
            });

            test("Iterator visits all elements", () => {
                const queue = createQueue();

                queue.addAll([5, 1, 3, 2, 4]);

                const result = [...queue].sort((a, b) => a - b);

                expect(result).toEqual([1, 2, 3, 4, 5]);
            });

            test("toString", () => {
                const queue = createQueue();

                queue.addAll([5, 1, 3]);

                // Assumes toString uses the same representation as toArray.
                expect(queue.toString()).toBe(JSON.stringify(queue.toArray()));
            });
        });

        describe("filter", () => {
            test("Filter elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4, 5, 6]);

                const filtered = queue.filter(e => e % 2 === 0);

                expect(filtered.size).toBe(3);

                const result: number[] = [];

                while (!filtered.isEmpty()) {
                    result.push(filtered.poll()!);
                }

                expect(result).toEqual([2, 4, 6]);
            });

            test("Filter with no matches", () => {
                const queue = createQueue();

                queue.addAll([1, 3, 5]);

                const filtered = queue.filter(e => e % 2 === 0);

                expect(filtered.isEmpty()).toBe(true);
            });

            test("Filter does not modify original queue", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                queue.filter(e => e > 1);

                expect(queue.size).toBe(3);
            });
        });

        describe("removeIf", () => {
            test("Remove matching elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4, 5, 6]);

                const removed = queue.removeIf(e => e % 2 === 0);

                expect(removed.sort((a, b) => a - b)).toEqual([2, 4, 6]);
                expect(queue.size).toBe(3);

                const result: number[] = [];

                while (!queue.isEmpty()) {
                    result.push(queue.poll()!);
                }

                expect(result).toEqual([1, 3, 5]);
            });

            test("Remove nothing when predicate never matches", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.removeIf(e => e > 10)).toEqual([]);
                expect(queue.size).toBe(3);
            });

            test("Remove everything when predicate always matches", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                expect(queue.removeIf(() => true).sort((a, b) => a - b))
                    .toEqual([1, 2, 3]);

                expect(queue.isEmpty()).toBe(true);
            });
        });

        describe("map", () => {
            test("Map elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                const mapped = queue.map(e => e * 2);

                const result: number[] = [];

                while (!mapped.isEmpty()) {
                    result.push(mapped.poll()!);
                }

                expect(result).toEqual([2, 4, 6]);
            });

            test("Map preserves priority ordering of transformed elements", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3, 4]);

                const mapped = queue.map(e => -e);

                const result: number[] = [];

                while (!mapped.isEmpty()) {
                    result.push(mapped.poll()!);
                }

                expect(result).toEqual([-4, -3, -2, -1]);
            });

            test("Map does not modify original queue", () => {
                const queue = createQueue();

                queue.addAll([1, 2, 3]);

                queue.map(e => e * 2);

                expect(queue.size).toBe(3);
            });
        });

        describe("reduce", () => {
            test("Reduce elements to a sum", () => {
                const queue = createQueue();

                queue.addAll([5, 1, 3, 2, 4]);

                const sum = queue.reduce(0, (acc, e) => acc + e);

                expect(sum).toBe(15);
            });

            test("Reduce elements to a string", () => {
                const queue = createQueue();

                queue.addAll([3, 1, 2]);

                const result = queue.reduce(
                    "",
                    (acc, e) => acc + e.toString()
                );

                expect(result).toBe("123");
            });

            test("Reduce an empty queue", () => {
                const queue = createQueue();

                expect(queue.reduce(100, (acc, e) => acc + e)).toBe(100);
            });
        });
    });
}


PriorityQueueTests(()=> new PriorityQueue<number>());