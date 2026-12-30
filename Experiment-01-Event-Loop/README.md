# Experiment 1: Node.js Event-Driven Programming and Event Loop

- **Course Outcome:** CO1 | **Knowledge Level:** K2

## Aim

Create a custom `EventEmitter` that triggers `"greet"` and `"exit"`, simulate DOM-like event handling using the Node.js `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run

```bash
cd Experiment-01-Event-Loop
node event-demo.js
```

## Result

The program emits `"greet"` and `"exit"` custom events, executes two `"click"` listeners on a button-like `EventEmitter`, and demonstrates the event loop order: synchronous logs run first, followed by `process.nextTick()`, and then `setTimeout(0)` and `setImmediate()` (whose relative order from the main module may vary).

## Output Screenshot

![Experiment 01 Output](../output/Experiment-01.png)
