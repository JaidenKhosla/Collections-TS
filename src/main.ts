import LinkedList from "./LinkedList/LinkedList";

let x = new LinkedList<number>();

for(let i = 1; i <= 100; i++) x.addLast(i);

console.log(x.toString());
