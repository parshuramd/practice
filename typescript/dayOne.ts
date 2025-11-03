// Typescript is a javascript with added syntax for types.

function greet(name: string): string {
    return `Hello, ${name}`;
}

const message: string = greet("Ram");

console.log(message);

// Symbols are unique and immutable primitive values.

// Symbols are used to create unique properties on objects.

const uniqueKey: symbol = Symbol("description");

const obj = {
    [uniqueKey]: "This is a unique key"
}

console.log(obj[uniqueKey]);
