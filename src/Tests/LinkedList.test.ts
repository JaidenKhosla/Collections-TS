import { expect, test } from "vitest";
import LinkedList from "../LinkedList/LinkedList";

let arr: number[] = [];
let linkedList = new LinkedList<number>();

test("Check addFirst and addLast", () => {

    arr.push(50); linkedList.add(50);

    for(let i = 1; i <= 50; i++)
    {
        arr.unshift(50-i); arr.push(50+i);
        linkedList.addFirst(50-i); linkedList.addLast(50+i);
        expect(linkedList.toString(), `Checking content after adds #${i}.`).toBe(JSON.stringify(arr));
    }

    expect(linkedList.size, "Checking size after add.").toBe(arr.length);
});

const REMOVAL_TIMES = 3;

test("Check removal (removeFirst and removeLast)", ()=>{
    
    for(let i = 1; i <= REMOVAL_TIMES; i++)
    {
        expect(linkedList.removeFirst(), `${i}: Compare front removal value`).toBe(arr.shift());
        expect(linkedList.toString(), `${i}: Compare lists after front removal.`).toBe(JSON.stringify(arr));
        expect(linkedList.size, `${i}: Compare size after front removal.`).toBe(arr.length);
    
        expect(arr.pop(), `${i}: Compare back removal value.`).toBe(linkedList.removeLast());
        expect(linkedList.toString(), `${i}: Compare lists after back removal.`).toBe(JSON.stringify(arr));
        expect(linkedList.size, `${i}: Compare size after back removal.`).toBe(arr.length);
    }
});

test("Removing first/last occurences", ()=>{
    arr = arr.filter((e)=>e !== 5 && e !== REMOVAL_TIMES);
    arr.pop();
    
    expect(linkedList.removeFirstOccurrence(5), "Removing the 1st 5 from the list.").toBe(true);
    expect(linkedList.removeFirstOccurrence(REMOVAL_TIMES), "Removing head").toBe(true);
    expect(linkedList.removeLastOccurrence(linkedList.getLast()!), "Removing tail").toBe(true);
    expect(linkedList.removeFirstOccurrence(Number.MIN_VALUE), "Trying to remove a non-existant value from list.").toBe(false);


    expect(linkedList.toString(), "Comparing content after removing occurences").toBe(JSON.stringify(arr));
})