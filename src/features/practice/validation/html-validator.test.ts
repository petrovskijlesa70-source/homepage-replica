import { describe, expect, it } from "vitest";
import { createHtmlStructureChecks, validateHtmlAnswer } from "./html-validator";

describe("HTML exercise validator", () => {
  it("validates doctype, structure, charset, viewport and title", () => {
    const result = validateHtmlAnswer(
      `<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>Моя первая страница</title></head><body><h1>Привет</h1><p>Текст абзаца</p></body></html>`,
      [
        { type: "doctype", error: "doctype" },
        { type: "rootLang", lang: "ru", error: "lang" },
        { type: "headBody", error: "structure" },
        { type: "metaCharset", error: "charset" },
        { type: "metaViewport", error: "viewport" },
        { type: "title", text: "Моя первая страница", error: "title" },
        { type: "heading", heading: "h1", error: "heading" },
        { type: "paragraphs", count: 1, minLength: 5, error: "paragraph" },
        { type: "noCssJs", error: "no css" },
      ],
    );
    expect(result.valid).toBe(true);
  });

  it("rejects empty and invalid input", () => {
    expect(validateHtmlAnswer("", [])).toEqual({
      valid: false,
      error: "Сначала введи решение в редактор.",
    });
    expect(validateHtmlAnswer(null, [])).toEqual({
      valid: false,
      error: "Ответ должен быть строкой.",
    });
  });

  it("reports the first failed existing rule", () => {
    const result = validateHtmlAnswer("<html></html>", [
      { type: "doctype", error: "Добавь doctype" },
    ]);
    expect(result).toEqual({ valid: false, error: "Добавь doctype" });
  });

  it("checks required elements and attribute values", () => {
    const result = validateHtmlAnswer(
      '<p title="Короткая подсказка"><strong>Важно</strong> и <em>акцент</em></p>',
      [
        {
          type: "attribute",
          selector: "p",
          name: "title",
          value: "Короткая подсказка",
          error: "title",
        },
        { type: "element", selector: "strong", error: "strong" },
        { type: "element", selector: "em", error: "em" },
      ],
    );
    expect(result).toEqual({ valid: true });
  });

  it("checks CSS selectors, properties and optional values in style elements", () => {
    const checks = [
      {
        type: "styleRule",
        selector: "h1",
        property: "color",
        value: "royalblue",
        error: "heading color",
      },
      {
        type: "styleRule",
        selector: "p",
        property: "font-size",
        value: "18px",
        error: "paragraph size",
      },
    ] as const;

    expect(
      validateHtmlAnswer(
        `<style>
h1 { color: royalblue; }
p { font-size: 18px; }
</style>
<h1>Title</h1>
<p>Text</p>`,
        checks,
      ),
    ).toEqual({ valid: true });
    expect(validateHtmlAnswer("<style>h1 { color: red; }</style>", [checks[0]])).toEqual({
      valid: false,
      error: "heading color",
    });
    expect(
      validateHtmlAnswer("<style>h1 { color: red; }</style><h1>Title</h1>", [
        { type: "styleRule", selector: "h1", property: "color", error: "color rule" },
      ]),
    ).toEqual({ valid: true });
  });

  it("requires a CSS rule to be inside its specified media query", () => {
    const check = {
      type: "styleRule",
      selector: ".layout",
      property: "max-width",
      value: "100%",
      mediaQuery: "(max-width: 600px)",
      error: "media rule",
    } as const;

    expect(
      validateHtmlAnswer(
        `<style>
@media (max-width: 600px) {
  .layout { max-width: 100%; }
}
</style>
<main class="layout">Content</main>`,
        [check],
      ),
    ).toEqual({ valid: true });
    expect(
      validateHtmlAnswer(
        `<style>.layout { max-width: 100%; }</style>
<main class="layout">Content</main>`,
        [check],
      ),
    ).toEqual({ valid: false, error: "media rule" });
    expect(
      validateHtmlAnswer(
        `<style>
@media (min-width: 600px) {
  .layout { max-width: 100%; }
}
</style>
<main class="layout">Content</main>`,
        [check],
      ),
    ).toEqual({ valid: false, error: "media rule" });
  });

  it("requires non-empty link destinations and readable link text", () => {
    const checks = [
      { type: "attribute", selector: "a", name: "href", nonEmpty: true, error: "href" },
      { type: "elementText", selector: "a", minLength: 2, error: "text" },
    ] as const;

    expect(validateHtmlAnswer('<a href="">Go</a>', checks)).toEqual({
      valid: false,
      error: "href",
    });
    expect(validateHtmlAnswer('<a href="https://example.com"></a>', checks)).toEqual({
      valid: false,
      error: "text",
    });
    expect(validateHtmlAnswer('<a href="https://example.com">Go</a>', checks)).toEqual({
      valid: true,
    });
  });

  it("derives structural checks for exercises without explicit checks", () => {
    const checks = createHtmlStructureChecks(
      '<h1>My page</h1><p>First paragraph</p><p>Second paragraph</p><img src="photo.jpg" alt="A photo">',
    );

    expect(
      validateHtmlAnswer(
        '<h1>Another page</h1><p>Text one</p><p>Text two</p><img src="other.jpg" alt="A view">',
        checks,
      ),
    ).toEqual({ valid: true });
    expect(validateHtmlAnswer("<h1>Only a heading</h1>", checks)).toEqual({
      valid: false,
      error: "Добавь в решение <p> (минимум 2).",
    });
    expect(
      validateHtmlAnswer(
        '<h1>Page</h1><p>Text one</p><p>Text two</p><img src="photo.jpg">',
        checks,
      ),
    ).toEqual({
      valid: false,
      error: "Проверь атрибуты элементов: img[alt].",
    });
  });
});
