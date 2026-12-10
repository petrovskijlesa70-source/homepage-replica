import type { ExerciseCheck } from "../model/exercise";

export type ValidationResult = { valid: true } | { valid: false; error: string };

type ParsedStyleRule = {
  selectors: string[];
  declarations: Map<string, string>;
  mediaQuery?: string;
};

function parseStyleRules(css: string, mediaQuery?: string): ParsedStyleRule[] {
  const parsedRules: ParsedStyleRule[] = [];
  let cursor = 0;

  while (cursor < css.length) {
    const openingBrace = css.indexOf("{", cursor);
    if (openingBrace === -1) break;

    const header = css.slice(cursor, openingBrace).trim();
    let depth = 1;
    let closingBrace = openingBrace + 1;
    while (closingBrace < css.length && depth > 0) {
      if (css[closingBrace] === "{") depth += 1;
      if (css[closingBrace] === "}") depth -= 1;
      closingBrace += 1;
    }
    if (depth !== 0) break;

    const body = css.slice(openingBrace + 1, closingBrace - 1);
    if (/^@media\b/i.test(header)) {
      const nestedMediaQuery = header.replace(/^@media\s*/i, "").trim();
      parsedRules.push(...parseStyleRules(body, nestedMediaQuery));
    } else if (!header.startsWith("@")) {
      const declarations = new Map<string, string>();
      for (const declaration of body.split(";")) {
        const separator = declaration.indexOf(":");
        if (separator === -1) continue;
        declarations.set(
          declaration.slice(0, separator).trim().toLowerCase(),
          declaration
            .slice(separator + 1)
            .trim()
            .toLowerCase(),
        );
      }

      parsedRules.push({
        selectors: header.split(",").map((selector) => selector.trim().toLowerCase()),
        declarations,
        ...(mediaQuery === undefined ? {} : { mediaQuery }),
      });
    }

    cursor = closingBrace;
  }

  return parsedRules;
}

export function createHtmlStructureChecks(solution: string): ExerciseCheck[] {
  const document = new DOMParser().parseFromString(solution, "text/html");
  const elementCounts = new Map<string, number>();
  const attributeCounts = new Map<string, number>();

  for (const element of Array.from(document.body.querySelectorAll("*"))) {
    const tagName = element.tagName.toLowerCase();
    elementCounts.set(tagName, (elementCounts.get(tagName) ?? 0) + 1);
    for (const attribute of Array.from(element.attributes)) {
      const key = `${tagName}[${attribute.name}]`;
      attributeCounts.set(key, (attributeCounts.get(key) ?? 0) + 1);
    }
  }

  const checks: ExerciseCheck[] = [];
  for (const [tagName, count] of elementCounts) {
    checks.push({
      type: "element",
      selector: tagName,
      count,
      error: `Добавь в решение <${tagName}> (минимум ${count}).`,
    });
  }
  for (const [selector, count] of attributeCounts) {
    checks.push({
      type: "element",
      selector,
      count,
      error: `Проверь атрибуты элементов: ${selector}.`,
    });
  }

  return checks;
}

export function validateHtmlAnswer(
  code: unknown,
  checks: readonly ExerciseCheck[],
): ValidationResult {
  if (typeof code !== "string") {
    return { valid: false, error: "Ответ должен быть строкой." };
  }
  if (code.trim().length === 0) {
    return { valid: false, error: "Сначала введи решение в редактор." };
  }

  const document = new DOMParser().parseFromString(code, "text/html");

  for (const check of checks) {
    let valid = true;

    if (check.type === "heading") {
      const headings = Array.from(
        document.querySelectorAll(check.heading ? check.heading : "h1,h2,h3"),
      );
      const heading = headings.find((item) => item.textContent?.trim());
      const text = heading?.textContent?.trim() ?? "";
      valid = Boolean(text) && text.length >= 3;
      if (valid && check.notContains) {
        valid = check.notContains.every(
          (fragment) => !text.toLowerCase().includes(fragment.toLowerCase()),
        );
      }
    } else if (check.type === "paragraphs") {
      const paragraphs = Array.from(document.querySelectorAll("p"));
      valid =
        paragraphs.length >= check.count &&
        paragraphs
          .slice(0, check.count)
          .every((item) => (item.textContent?.trim().length ?? 0) >= (check.minLength ?? 1));
    } else if (check.type === "doctype") {
      valid = code.trim().toLowerCase().startsWith("<!doctype html>");
    } else if (check.type === "rootLang") {
      valid =
        document.documentElement.getAttribute("lang")?.toLowerCase() === check.lang.toLowerCase();
    } else if (check.type === "headBody") {
      valid =
        Boolean(document.head) &&
        Boolean(document.body) &&
        Boolean(document.documentElement.querySelector("html > head")) &&
        Boolean(document.documentElement.querySelector("html > body"));
    } else if (check.type === "metaCharset") {
      valid = Boolean(document.querySelector("meta[charset]"));
    } else if (check.type === "metaViewport") {
      valid = Boolean(document.querySelector('meta[name="viewport"]'));
    } else if (check.type === "title") {
      valid =
        (document.querySelector("title")?.textContent?.trim().toLowerCase() ?? "") ===
        check.text.toLowerCase();
    } else if (check.type === "noCssJs") {
      valid = !document.querySelector("style,script");
    } else if (check.type === "element") {
      valid = document.querySelectorAll(check.selector).length >= (check.count ?? 1);
    } else if (check.type === "containsText") {
      valid = code.toLowerCase().includes(check.value.toLowerCase());
    } else if (check.type === "elementText") {
      const elements = Array.from(document.querySelectorAll(check.selector));
      valid =
        elements.length > 0 &&
        elements.every(
          (element) => (element.textContent?.trim().length ?? 0) >= (check.minLength ?? 1),
        );
    } else if (check.type === "attribute") {
      const element = document.querySelector(check.selector);
      const value = element?.getAttribute(check.name);
      valid =
        value !== null &&
        value !== undefined &&
        (!check.nonEmpty || value.trim().length > 0) &&
        (check.value === undefined || value.toLowerCase() === check.value.toLowerCase());
    } else if (check.type === "styleRule") {
      valid =
        Boolean(document.querySelector(check.selector)) &&
        Array.from(document.querySelectorAll("style")).some((style) => {
          return parseStyleRules(style.textContent ?? "").some((rule) => {
            if (!rule.selectors.includes(check.selector.toLowerCase())) return false;

            const expectedMediaQuery = check.mediaQuery?.replace(/\s+/g, " ").trim().toLowerCase();
            const actualMediaQuery = rule.mediaQuery?.replace(/\s+/g, " ").trim().toLowerCase();
            if (expectedMediaQuery !== actualMediaQuery) return false;

            const value = rule.declarations.get(check.property.toLowerCase());
            return (
              value !== undefined &&
              (check.value === undefined || value === check.value.toLowerCase())
            );
          });
        });
    }

    if (!valid) return { valid: false, error: check.error };
  }

  return { valid: true };
}
