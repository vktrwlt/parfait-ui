// What a button shows by itself, read from its HTML, so no browser is needed.
import assert from "node:assert/strict";
import { test } from "vitest";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button, Dialog, Menu, Popover } from "../dist/esm/index.js";
import { buttonArrow } from "../../styles/dist/index.js";

const icon = h("svg", { key: "icon" });
/** How many arrows it draws. */
const arrows = (element) => renderToStaticMarkup(element).split(buttonArrow).length - 1;
const inMenu = (props, ...content) => arrows(h(Menu, { trigger: h(Button, props, ...content), items: [{ label: "Rename" }] }));

test("a button that opens a menu ends in one arrow", () => {
  assert.equal(inMenu({}, "Actions"), 1);
  assert.equal(inMenu({ "aria-label": "Actions for Harbor" }, "Actions"), 1);
  assert.equal(inMenu({}, icon, "New"), 1);
  assert.equal(
    inMenu({}, () => "Actions"),
    1,
  );
  assert.equal(
    inMenu(
      {},
      h(function Translated() {
        return "Aktionen";
      }),
    ),
    1,
  );
  assert.equal(inMenu({}, "操作"), 1);
  assert.equal(inMenu({ "aria-label": "More ways to save" }), 1, "with nothing in it, the arrow is all it shows");
});

test("an icon alone and three dots have no arrow", () => {
  assert.equal(inMenu({ "aria-label": "Actions" }, icon), 0);
  assert.equal(
    inMenu({ "aria-label": "Actions" }, () => icon),
    0,
  );
  assert.equal(inMenu({ "aria-label": "Actions" }, "…"), 0);
});

test("a button that opens something else, or nothing, has no arrow", () => {
  assert.equal(arrows(h(Button, null, "Save")), 0);
  assert.equal(arrows(h(Dialog, { trigger: h(Button, null, "Rename"), title: "Rename" })), 0);
  assert.equal(arrows(h(Popover, { trigger: h(Button, null, "Filter"), "aria-label": "Filter" })), 0);
});
