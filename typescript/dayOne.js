// Typescript is a javascript with added syntax for types.
var _a;
function greet(name) {
    return "Hello, ".concat(name);
}
var message = greet("Ram");
console.log(message);
// Symbols are unique and immutable primitive values.
// Symbols are used to create unique properties on objects.
var uniqueKey = Symbol("description");
var obj = (_a = {},
    _a[uniqueKey] = "This is a unique key",
    _a);
console.log(obj[uniqueKey]);
