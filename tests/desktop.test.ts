import test from "node:test";
import assert from "node:assert/strict";
import {
  findTheme,
  frontmost,
  makeWindow,
  windowReducer,
} from "@/app/desktop/model";

test("opening an existing window preserves its state and raises it", () => {
  let stack = [makeWindow("home", 1)];
  stack = windowReducer(stack, { page: "terminal", type: "open" });
  stack = windowReducer(stack, { page: "terminal", type: "zoom" });
  stack = windowReducer(stack, { page: 0, type: "open" });
  assert.equal(frontmost(stack), 0);
  stack = windowReducer(stack, { page: "terminal", type: "open" });
  assert.equal(frontmost(stack), "terminal");
  assert.equal(stack.length, 3);
  assert.equal(stack[1].large, true);
  stack = windowReducer(stack, { page: "terminal", type: "minimize" });
  assert.equal(frontmost(stack), 0);
  stack = windowReducer(stack, { page: "terminal", type: "open" });
  assert.equal(stack[1].minimized, false);
  assert.equal(stack[1].large, true);
  stack = windowReducer(stack, { page: "terminal", type: "close" });
  assert.equal(frontmost(stack), 0);
  assert.equal(stack.length, 2);
});

test("minimized windows stay out of the active stack", () => {
  let stack = [makeWindow("home", 1), makeWindow("themes", 2)];
  stack = windowReducer(stack, { page: "home", type: "raise" });
  assert.equal(frontmost(stack), "home");
  stack = windowReducer(stack, { page: "themes", type: "minimize" });
  stack = windowReducer(stack, { page: "home", type: "close" });
  assert.equal(frontmost(stack), undefined);
  stack = windowReducer(stack, { page: "themes", type: "open" });
  assert.equal(frontmost(stack), "themes");
});

test("theme names are case insensitive and unknown selections are rejected", () => {
  assert.equal(findTheme("MIDNIGHT"), "Midnight");
  assert.equal(findTheme("glacier"), "Glacier");
  assert.equal(findTheme("unknown"), undefined);
});
