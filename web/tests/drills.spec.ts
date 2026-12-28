import { expect, test } from "@playwright/test";
import { modules, parse, presses } from "../src/lessons";
import type { Page } from "@playwright/test";

const names: Record<string, string> = { "<CR>": "Enter", "<Esc>": "Escape", " ": "Space", "<C-^>": "Control+Shift+Digit6" };

async function type(page: Page, keys: string[]) {
  for (const k of presses(keys)) {
    const ctrl = /^<C-(\w)>$/.exec(k);
    await page.keyboard.press(names[k] ?? (ctrl ? `Control+${ctrl[1]}` : k));
  }
}

// Every reference answer must solve its drill, in exactly the key count shown.
for (const m of modules)
  m.drills.forEach((drill, i) => {
    test(`${m.id}/${i + 1}: ${drill.keys.join(" ")}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      await page.goto(`/#${m.id}/${i + 1}`);
      await expect(page.locator("#editor .cm-editor")).toHaveClass(/cm-focused/);
      expect(drill.end).not.toBe(parse(drill.start).text);
      // All but the last key must not be enough.
      await type(page, presses(drill.keys).slice(0, -1));
      await page.waitForTimeout(50);
      await expect(page.locator("body")).not.toHaveClass(/done/);
      await type(page, presses(drill.keys).slice(-1));
      await expect(page.locator("#result")).toContainText("as short as our answer", { timeout: 2000 });
      expect(errors).toEqual([]);
    });
  });

test("Enter moves on, and progress survives a reload", async ({ page }) => {
  await page.goto("/#motions/6");
  await page.keyboard.type("f(");
  await expect(page.locator("body")).toHaveClass(/done/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#motions\/7$/);
  await page.reload();
  await expect(page.locator("#drills a").nth(5)).toHaveClass("clean");
});

test("a longer answer still counts, and says so", async ({ page }) => {
  await page.goto("/#motions/4");
  await page.keyboard.type("WW");
  await expect(page.locator("#result")).toContainText("as short");
  await page.goto("/#motions/12");
  await page.keyboard.type("jjjjjj");
  await expect(page.locator("#result")).toContainText("Solved in 6 keys. It can be done in 2.");
});

test("clicking does not move the cursor", async ({ page }) => {
  await page.goto("/#motions/6");
  await page.locator(".target").click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#pos")).toHaveText("1:1");
  await expect(page.locator("body")).not.toHaveClass(/done/);
});

test("Alt-w stands in for Ctrl-w", async ({ page }) => {
  await page.goto("/#insert/1");
  await page.keyboard.press("A");
  await page.keyboard.press("Alt+w");
  await page.keyboard.type("discount");
  await page.keyboard.press("Escape");
  await expect(page.locator("#result")).toContainText("as short");
});

test("Tab completes a buffer name", async ({ page }) => {
  await page.goto("/#buffers/3");
  await page.keyboard.type(":b perm");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("#file")).toHaveText("permissions.ts");
});

test("mixed practice deals ten drills", async ({ page }) => {
  await page.goto("/#mix");
  await expect(page.locator("#drills a")).toHaveCount(10);
  await page.locator("#next").click();
  await expect(page.locator("#drills a").nth(1)).toHaveAttribute("aria-current", "step");
});

test("every module shows its cheat sheet and fits a phone", async ({ page }) => {
  await page.setViewportSize({ width: 380, height: 800 });
  for (const m of modules) {
    await page.goto(`/#${m.id}/1`);
    await expect(page.locator("#sheet-title")).toContainText(m.name);
    expect(await page.locator("#commands div").count()).toBeGreaterThan(5);
    expect(await page.locator("#tips li").count()).toBe(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(380);
  }
});
