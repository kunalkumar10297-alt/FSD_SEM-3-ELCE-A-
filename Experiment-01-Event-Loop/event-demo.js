import { EventEmitter } from "events";

// 1. Custom EventEmitter for "greet" and "exit" events
const appEmitter = new EventEmitter();

appEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

appEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

appEmitter.emit("greet", "Student");
appEmitter.emit("exit", 0);

// 2. Simulate DOM-like button click event handling with multiple listeners
const buttonEmitter = new EventEmitter();

buttonEmitter.on("click", () => {
  console.log("Listener 1: button clicked");
});

buttonEmitter.on("click", () => {
  console.log("Listener 2: update interface");
});

buttonEmitter.emit("click");

// 3. Visualize the Node.js event loop execution order
console.log("1. Synchronous start");

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");
