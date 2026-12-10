import { r as __toESM } from "../_runtime.mjs";
import { Ut as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as ChevronRight, C as FileCodeCorner, D as CircleQuestionMark, E as ClipboardList, F as Bell, I as ArrowUpRight, L as ArrowRight, M as Check, N as ChartColumn, O as CircleCheck, P as BookOpen, R as ArrowLeft, S as FileInput, T as CodeXml, _ as Lightbulb, a as Sun, b as Image, c as RotateCcw, d as Moon, f as LogOut, g as Link2, h as ListOrdered, i as Table2, j as ChevronDown, k as ChevronUp, l as Play, m as List, n as Target, o as Sparkles, p as LockKeyhole, r as Tags, s as Search, t as TextAlignStart, u as Palette, v as LayoutTemplate, w as Eye, x as Heading, y as Layers } from "../_libs/lucide-react.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
// node_modules/.nitro/vite/services/ssr/assets/css-lessons-CS0Lu7lb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lessonCss01Exercises = {
	practice: [
		{
			id: "lesson-css-01-practice-first-rule",
			title: "Оформи главный заголовок",
			description: "Добавь CSS-правило, которое изменит цвет заголовка страницы.",
			requirements: [
				"Добавь на страницу заголовок <h1> с текстом.",
				"Создай элемент <style> и помести его внутрь документа.",
				"Задай для h1 свойство color со значением navy."
			],
			placeholder: "<!-- Добавь заголовок и правило CSS для него -->",
			solution: `<style>
h1 {
  color: navy;
}
</style>
<h1>Моя страница</h1>`,
			hint: "Правило CSS записывается так: селектор, фигурные скобки и пары свойство: значение.",
			checks: [
				{
					type: "element",
					selector: "style",
					error: "Добавь элемент <style> с CSS-правилом."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "navy",
					error: "Задай для h1 свойство color со значением navy."
				}
			]
		},
		{
			id: "lesson-css-01-practice-page-rules",
			title: "Добавь оформление текста",
			description: "Оформи заголовок и абзац с помощью двух CSS-правил.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p>.",
				"Внутри <style> создай отдельное правило для h1 и для p.",
				"Задай заголовку цвет teal, а абзацу размер шрифта 18px."
			],
			placeholder: "<!-- Добавь заголовок, абзац и два правила CSS -->",
			solution: `<style>
h1 {
  color: teal;
}

p {
  font-size: 18px;
}
</style>
<h1>Моё увлечение</h1>
<p>Я люблю читать и узнавать новое.</p>`,
			hint: "У каждого селектора должны быть собственные фигурные скобки и CSS-свойства.",
			checks: [
				{
					type: "element",
					selector: "style",
					error: "Добавь элемент <style>."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь описывающий абзац <p>."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "teal",
					error: "Добавь правило h1 с цветом teal."
				},
				{
					type: "styleRule",
					selector: "p",
					property: "font-size",
					value: "18px",
					error: "Задай для абзаца размер шрифта 18px."
				}
			]
		},
		{
			id: "lesson-css-01-practice-full-page",
			title: "Собери страницу с CSS",
			description: "Создай полный HTML-документ и добавь к нему несколько CSS-правил.",
			requirements: [
				"Начни документ с <!doctype html> и добавь <html lang=\"ru\">.",
				"Внутри <head> размести title и элемент <style>.",
				"Внутри <body> добавь заголовок и абзац.",
				"Задай для body светлый фон, а для h1 цвет darkgreen."
			],
			placeholder: "<!-- Собери HTML-страницу с CSS-оформлением -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Страница с оформлением</title>
    <style>
body {
  background-color: #f0f8f0;
}

h1 {
  color: darkgreen;
}
    </style>
  </head>
  <body>
    <h1>Мой сад</h1>
    <p>Я выращиваю цветы и зелень.</p>
  </body>
</html>`,
			hint: "Настройки CSS помести в <style> внутри <head>, а видимые элементы — в <body>.",
			checks: [
				{
					type: "doctype",
					error: "Добавь <!doctype html> в начало документа."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи lang=\"ru\" у элемента <html>."
				},
				{
					type: "headBody",
					error: "Добавь в документ разделы <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь элемент <style> внутрь <head>."
				},
				{
					type: "title",
					text: "Страница с оформлением",
					error: "Добавь подходящий title."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок страницы в <body>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь описание в абзаце <p>."
				},
				{
					type: "styleRule",
					selector: "body",
					property: "background-color",
					value: "#f0f8f0",
					error: "Задай для body светлый фон #f0f8f0."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "darkgreen",
					error: "Задай для h1 цвет darkgreen."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-css-01-homework-profile",
			title: "Оформи страницу профиля",
			description: "Создай HTML-документ профиля и добавь к его элементам CSS-оформление.",
			requirements: [
				"Добавь полный документ с <!doctype html> и <html lang=\"ru\">.",
				"Внутри <head> укажи кодировку, title и элемент <style>.",
				"Внутри <body> создай заголовок и два абзаца о себе.",
				"Задай заголовку цвет purple, а абзацам размер шрифта 17px."
			],
			placeholder: "<!-- Создай страницу профиля и оформи её через CSS -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мой профиль</title>
    <style>
h1 {
  color: purple;
}

p {
  font-size: 17px;
}
    </style>
  </head>
  <body>
    <h1>Обо мне</h1>
    <p>Меня зовут Аня, я учусь создавать сайты.</p>
    <p>В свободное время я люблю рисовать.</p>
  </body>
</html>`,
			checks: [
				{
					type: "doctype",
					error: "Добавь объявление <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи язык документа: lang=\"ru\"."
				},
				{
					type: "headBody",
					error: "Добавь разделы <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь правила CSS в элемент <style>."
				},
				{
					type: "title",
					text: "Мой профиль",
					error: "Задай название вкладки «Мой профиль»."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок профиля <h1>."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь два абзаца о себе."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "purple",
					error: "Оформи заголовок цветом purple."
				},
				{
					type: "styleRule",
					selector: "p",
					property: "font-size",
					value: "17px",
					error: "Задай абзацам размер шрифта 17px."
				}
			]
		},
		{
			id: "lesson-css-01-homework-recipe",
			title: "Сделай карточку рецепта",
			description: "Подготовь страницу с рецептом и выдели CSS-правилом её название и описание.",
			requirements: [
				"Добавь полный HTML-документ на русском языке.",
				"Добавь в <head> заголовок вкладки и блок <style>.",
				"В <body> размести название рецепта и описание.",
				"Окрась h1 в firebrick, а для body задай цвет фона #fff8f0."
			],
			placeholder: "<!-- Собери страницу рецепта и добавь CSS-оформление -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Любимый рецепт</title>
    <style>
body {
  background-color: #fff8f0;
}

h1 {
  color: firebrick;
}
    </style>
  </head>
  <body>
    <h1>Яблочный пирог</h1>
    <p>Для пирога нужны яблоки, мука и немного корицы.</p>
  </body>
</html>`,
			checks: [
				{
					type: "doctype",
					error: "Добавь <!doctype html> в начале."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи lang=\"ru\" у <html>."
				},
				{
					type: "headBody",
					error: "Структура должна содержать <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь <style> с правилами оформления."
				},
				{
					type: "title",
					text: "Любимый рецепт",
					error: "Задай title «Любимый рецепт»."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок с названием рецепта."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь описание рецепта в <p>."
				},
				{
					type: "styleRule",
					selector: "body",
					property: "background-color",
					value: "#fff8f0",
					error: "Задай фону страницы цвет #fff8f0."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "firebrick",
					error: "Окрась заголовок в firebrick."
				}
			]
		},
		{
			id: "lesson-css-01-homework-hobby",
			title: "Страница о любимом занятии",
			description: "Сверстай небольшую страницу о хобби и самостоятельно подбери для неё стиль.",
			requirements: [
				"Создай полный HTML-документ с языком ru.",
				"Добавь title и CSS-блок <style> в раздел <head>.",
				"В разделе <body> расскажи о хобби с помощью заголовка и двух абзацев.",
				"Используй правило для h1 с color и правило для p с font-size."
			],
			placeholder: "<!-- Сделай страницу о хобби и оформи её собственными цветами -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Моё хобби</title>
    <style>
h1 {
  color: royalblue;
}

p {
  font-size: 18px;
}
    </style>
  </head>
  <body>
    <h1>Я люблю фотографировать</h1>
    <p>На прогулках я снимаю природу и городские улицы.</p>
    <p>Потом выбираю лучшие снимки и делюсь ими с друзьями.</p>
  </body>
</html>`,
			checks: [
				{
					type: "doctype",
					error: "Начни документ с <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Добавь к <html> атрибут lang=\"ru\"."
				},
				{
					type: "headBody",
					error: "Добавь отдельные разделы <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь блок CSS <style>."
				},
				{
					type: "title",
					text: "Моё хобби",
					error: "Задай title «Моё хобби»."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок о выбранном хобби."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь два абзаца о хобби."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					error: "Добавь CSS-правило с селектором h1 и свойством color."
				},
				{
					type: "styleRule",
					selector: "p",
					property: "font-size",
					error: "Добавь CSS-правило с селектором p и свойством font-size."
				}
			]
		}
	]
};
function LessonCss01Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "БЛОК 2 · HTML + CSS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Зачем странице CSS" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "HTML задаёт структуру страницы и смысл её элементов, а CSS управляет внешним видом: цветами, размерами текста, отступами и расположением. Чтобы браузер применил оформление, CSS нужно подключить к HTML-документу." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML и стиль в одном документе" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML + CSS" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<head>
  <style>
    h1 {
      color: royalblue;
    }
  </style>
</head>
<body>
  <h1>Моя страница</h1>
</body>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Элемент ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<style>" }),
							" содержит CSS-код. Когда браузер встречает его в документе, правила применяются к подходящим HTML-элементам. Для небольших примеров удобно хранить стиль прямо в HTML."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "HTML и CSS решают разные задачи: не добавляй в HTML элементы только ради их цвета или размера — опиши оформление правилом CSS." })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПРАВИЛО CSS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Селектор, свойство и значение" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"CSS-правило начинается с селектора — он выбирает элементы HTML. В фигурных скобках записывают свойства и их значения. Например, селектор ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h1" }),
							" выбирает заголовки первого уровня, а ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "color" }),
							" задаёт цвет текста."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Части правила" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CSS" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `h1 {
  color: royalblue;
  font-size: 32px;
}` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Селектор: выбирает заголовки первого уровня." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "color" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Свойство, которое отвечает за цвет текста." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "royalblue" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Значение свойства — выбранный цвет." })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "После каждого свойства ставят двоеточие, а в конце объявления — точку с запятой. Фигурные скобки объединяют объявления одного правила. Несколько свойств можно записать для одного селектора." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПОДКЛЮЧЕНИЕ ФАЙЛА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Внешняя таблица стилей" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"В проектах обычно хранят стили в отдельном файле с расширением ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: ".css" }),
							". Чтобы подключить его, в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<head>" }),
							" добавляют одиночный элемент",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<link>" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Подключение файла styles.css" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<head>
  <link rel="stylesheet" href="styles.css">
</head>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "rel=\"stylesheet\"" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сообщает браузеру, что подключённый файл содержит таблицу стилей." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href=\"styles.css\"" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Задаёт путь к CSS-файлу относительно HTML-документа." })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Для небольшого примера можно использовать ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<style>" }),
								", а для сайта с несколькими страницами удобнее подключить общий CSS-файл через",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<link>" }),
								"."
							] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПРОВЕРКА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Убедись, что стиль подключён" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Если оформление не появилось, проверь несколько вещей:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "style внутри документа" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Проверь, что CSS находится в элементе style или подключённом файле." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "селектор совпадает" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Селектор должен выбирать существующий элемент, например h1 или p." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "свойства записаны верно" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Проверь двоеточие, точку с запятой и фигурные скобки." })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Попробуй сам" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Добавь правило для заголовка и измени значение ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "color" }),
								". Затем создай отдельное правило для абзаца и задай ему другое свойство."
							] })]
						})
					]
				})]
			})
		]
	});
}
var lessonCss02Exercises = {
	practice: [
		{
			id: "lesson-css-02-practice-element-selector",
			title: "Оформи заголовки",
			description: "Используй селектор по названию HTML-тега, чтобы оформить все заголовки h2.",
			requirements: [
				"Добавь в документ блок <style> и элемент <h2> с текстом.",
				"Создай CSS-правило с селектором h2.",
				"Задай заголовкам цвет crimson."
			],
			placeholder: "<!-- Добавь h2 и CSS-правило для его оформления -->",
			solution: `<style>
h2 {
  color: crimson;
}
</style>
<h2>Мои заметки</h2>`,
			hint: "Для выбора элементов по названию тега достаточно написать его имя перед фигурными скобками.",
			checks: [
				{
					type: "element",
					selector: "style",
					error: "Добавь блок <style>."
				},
				{
					type: "element",
					selector: "h2",
					error: "Добавь заголовок <h2>."
				},
				{
					type: "styleRule",
					selector: "h2",
					property: "color",
					value: "crimson",
					error: "Создай правило h2 и задай color: crimson."
				}
			]
		},
		{
			id: "lesson-css-02-practice-class-selector",
			title: "Выдели важную мысль",
			description: "Примени класс, чтобы одинаково оформить выбранные абзацы.",
			requirements: [
				"Добавь два абзаца и назначь одному из них class=\"highlight\".",
				"В блоке <style> создай правило для селектора .highlight.",
				"Задай выделенному элементу фон #fff2cc."
			],
			placeholder: "<!-- Добавь абзацы и выдели один классом highlight -->",
			solution: `<style>
.highlight {
  background-color: #fff2cc;
}
</style>
<p>Обычный абзац.</p>
<p class="highlight">Это важная мысль.</p>`,
			hint: "В HTML класс записывают в атрибуте class, а в CSS перед его именем ставят точку.",
			checks: [
				{
					type: "element",
					selector: "style",
					error: "Добавь блок <style>."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 5,
					error: "Добавь два абзаца."
				},
				{
					type: "attribute",
					selector: "p.highlight",
					name: "class",
					value: "highlight",
					error: "Назначь одному абзацу class=\"highlight\"."
				},
				{
					type: "styleRule",
					selector: ".highlight",
					property: "background-color",
					value: "#fff2cc",
					error: "Создай правило .highlight с фоном #fff2cc."
				}
			]
		},
		{
			id: "lesson-css-02-practice-id-and-group",
			title: "Собери страницу с разными селекторами",
			description: "Оформи уникальный заголовок по id, а заголовки и абзацы — общим правилом.",
			requirements: [
				"Добавь полный HTML-документ с заголовком id=\"page-title\", заголовком h2 и абзацем.",
				"Создай правило #page-title со свойством color: navy.",
				"Создай общее правило h2, p со свойством font-family: Arial."
			],
			placeholder: "<!-- Создай страницу и добавь правила для id и группы селекторов -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мои заметки</title>
    <style>
#page-title {
  color: navy;
}

h2, p {
  font-family: Arial;
}
    </style>
  </head>
  <body>
    <h1 id="page-title">Мои заметки</h1>
    <h2>Планы</h2>
    <p>Сегодня я изучаю CSS-селекторы.</p>
  </body>
</html>`,
			hint: "Для id поставь перед именем решётку. Несколько селекторов можно перечислить через запятую.",
			checks: [
				{
					type: "doctype",
					error: "Добавь <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи lang=\"ru\" у <html>."
				},
				{
					type: "headBody",
					error: "Добавь разделы <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь блок <style>."
				},
				{
					type: "title",
					text: "Мои заметки",
					error: "Добавь title «Мои заметки»."
				},
				{
					type: "attribute",
					selector: "h1",
					name: "id",
					value: "page-title",
					error: "Добавь к h1 атрибут id=\"page-title\"."
				},
				{
					type: "element",
					selector: "h2",
					error: "Добавь подзаголовок <h2>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь абзац с текстом."
				},
				{
					type: "styleRule",
					selector: "#page-title",
					property: "color",
					value: "navy",
					error: "Создай правило #page-title с цветом navy."
				},
				{
					type: "styleRule",
					selector: "h2",
					property: "font-family",
					value: "Arial",
					error: "Добавь общее правило h2, p со шрифтом Arial."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-css-02-homework-profile",
			title: "Оформи карточку профиля",
			description: "Используй классы, чтобы выделить имя и описание в карточке профиля.",
			requirements: [
				"Создай полный HTML-документ с заголовком и двумя абзацами.",
				"Назначь заголовку класс profile-name, а одному абзацу — profile-bio.",
				"Задай для .profile-name цвет darkslateblue, а для .profile-bio размер шрифта 18px."
			],
			placeholder: "<!-- Создай страницу профиля с двумя CSS-классами -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мой профиль</title>
    <style>
.profile-name {
  color: darkslateblue;
}

.profile-bio {
  font-size: 18px;
}
    </style>
  </head>
  <body>
    <h1 class="profile-name">Аня</h1>
    <p class="profile-bio">Я учусь создавать сайты и люблю рисовать.</p>
    <p>Это моя страница профиля.</p>
  </body>
</html>`,
			checks: [
				{
					type: "doctype",
					error: "Добавь объявление <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи lang=\"ru\"."
				},
				{
					type: "headBody",
					error: "Добавь разделы <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь CSS-блок <style>."
				},
				{
					type: "title",
					text: "Мой профиль",
					error: "Задай title «Мой профиль»."
				},
				{
					type: "attribute",
					selector: "h1",
					name: "class",
					value: "profile-name",
					error: "Назначь заголовку class=\"profile-name\"."
				},
				{
					type: "attribute",
					selector: "p.profile-bio",
					name: "class",
					value: "profile-bio",
					error: "Назначь абзацу class=\"profile-bio\"."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь два абзаца."
				},
				{
					type: "styleRule",
					selector: ".profile-name",
					property: "color",
					value: "darkslateblue",
					error: "Окрась .profile-name в darkslateblue."
				},
				{
					type: "styleRule",
					selector: ".profile-bio",
					property: "font-size",
					value: "18px",
					error: "Задай для .profile-bio размер шрифта 18px."
				}
			]
		},
		{
			id: "lesson-css-02-homework-menu",
			title: "Стилизуй меню кафе",
			description: "Примени групповой селектор, чтобы одинаково оформить пункты меню.",
			requirements: [
				"Создай полный HTML-документ с заголовком и двумя абзацами меню.",
				"Добавь правило h1, p и задай ему цвет saddlebrown.",
				"Добавь правило для id=\"special\" с фоном #fff0d9."
			],
			placeholder: "<!-- Создай меню и используй групповой селектор и id -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Меню кафе</title>
    <style>
h1, p {
  color: saddlebrown;
}

#special {
  background-color: #fff0d9;
}
    </style>
  </head>
  <body>
    <h1>Меню кафе</h1>
    <p>Какао с молоком — 180 рублей.</p>
    <p id="special">Фирменный пирог — 220 рублей.</p>
  </body>
</html>`,
			checks: [
				{
					type: "doctype",
					error: "Начни с <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи lang=\"ru\"."
				},
				{
					type: "headBody",
					error: "Добавь структуру <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь блок <style>."
				},
				{
					type: "title",
					text: "Меню кафе",
					error: "Задай title «Меню кафе»."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок меню."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь два пункта меню."
				},
				{
					type: "attribute",
					selector: "p#special",
					name: "id",
					value: "special",
					error: "Назначь фирменному блюду id=\"special\"."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "saddlebrown",
					error: "Создай групповое правило h1, p с цветом saddlebrown."
				},
				{
					type: "styleRule",
					selector: "#special",
					property: "background-color",
					value: "#fff0d9",
					error: "Задай для #special фон #fff0d9."
				}
			]
		},
		{
			id: "lesson-css-02-homework-reading",
			title: "Собери страницу для чтения",
			description: "Оформи заметки о книге с помощью селекторов по тегу, классу и id.",
			requirements: [
				"Добавь полный документ с заголовком, подзаголовком, абзацем и выделенной заметкой.",
				"Задай цвет #2f4f4f для h1 и h2 общим правилом.",
				"Задай для .book-note курсивный стиль, а для #page-title нижнее подчёркивание."
			],
			placeholder: "<!-- Создай заметку о книге и примени три вида селекторов -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Книжная заметка</title>
    <style>
h1, h2 {
  color: #2f4f4f;
}

.book-note {
  font-style: italic;
}

#page-title {
  text-decoration: underline;
}
    </style>
  </head>
  <body>
    <h1 id="page-title">Книжная заметка</h1>
    <h2>Маленький принц</h2>
    <p>Это история о дружбе и заботе.</p>
    <p class="book-note">«Зорко одно лишь сердце».</p>
  </body>
</html>`,
			checks: [
				{
					type: "doctype",
					error: "Добавь <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Укажи lang=\"ru\"."
				},
				{
					type: "headBody",
					error: "Добавь разделы <head> и <body>."
				},
				{
					type: "element",
					selector: "style",
					error: "Добавь блок CSS <style>."
				},
				{
					type: "title",
					text: "Книжная заметка",
					error: "Добавь title «Книжная заметка»."
				},
				{
					type: "attribute",
					selector: "h1",
					name: "id",
					value: "page-title",
					error: "Назначь заголовку id=\"page-title\"."
				},
				{
					type: "element",
					selector: "h2",
					error: "Добавь подзаголовок <h2>."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь описание и заметку."
				},
				{
					type: "attribute",
					selector: "p.book-note",
					name: "class",
					value: "book-note",
					error: "Назначь цитате class=\"book-note\"."
				},
				{
					type: "styleRule",
					selector: "h1",
					property: "color",
					value: "#2f4f4f",
					error: "Создай групповое правило h1, h2 с цветом #2f4f4f."
				},
				{
					type: "styleRule",
					selector: ".book-note",
					property: "font-style",
					value: "italic",
					error: "Задай для .book-note курсивное начертание."
				},
				{
					type: "styleRule",
					selector: "#page-title",
					property: "text-decoration",
					value: "underline",
					error: "Подчеркни заголовок правилом #page-title."
				}
			]
		}
	]
};
function LessonCss02Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "БЛОК 2 · HTML + CSS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Как CSS находит элементы" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Селектор — это часть CSS-правила, которая указывает, к каким HTML-элементам применить оформление. Можно выбрать все элементы определённого типа, отдельную группу с классом или один уникальный элемент по идентификатору." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Три способа выбрать элементы" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CSS" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `p {
  color: #333;
}

.important {
  color: crimson;
}

#page-title {
  color: navy;
}` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"В первом примере селектор ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "p" }),
							" выбирает все абзацы. Точка перед",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: ".important" }),
							" обозначает класс, а решётка перед ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "#page-title" }),
							" — идентификатор."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"В HTML атрибуты пишутся без точки и решётки: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "class=\"important\"" }),
								" и",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id=\"page-title\"" }),
								". Эти символы нужны перед именами только в CSS-селекторах."
							] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "КЛАСС И ИДЕНТИФИКАТОР"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Класс для группы, id для одного элемента" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Класс удобно назначать нескольким элементам с общим оформлением. Имя класса в HTML-атрибуте ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "class" }),
							" может повторяться, а CSS-селектор класса начинается с точки."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Один класс у нескольких элементов" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML + CSS" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<p class="note">Первая заметка</p>
<p class="note">Вторая заметка</p>

<style>
  .note {
    background-color: #fff2cc;
  }
</style>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Идентификатор ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id" }),
							" предназначен для уникального элемента на странице. В HTML указывают, например, ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id=\"main-title\"" }),
							", а соответствующее CSS-правило записывают с решёткой: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "#main-title" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Как выбрать?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Если одинаковое оформление нужно нескольким элементам — используй класс. Для одного особого элемента подойдёт уникальный id. Имена классов и id чувствительны к регистру: написание в HTML и CSS должно совпадать." })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "КОМБИНАЦИИ СЕЛЕКТОРОВ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Общие правила для нескольких элементов" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Если нескольким типам элементов нужны одинаковые свойства, перечисли селекторы через запятую. Одно правило применится ко всем перечисленным группам." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Заголовки одного цвета" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CSS" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `h1, h2 {
  color: #2f4f4f;
}` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Пробел между селекторами задаёт вложенный выбор. Например, ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: ".card p" }),
							" выбирает абзацы, расположенные внутри элемента с классом ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "card" }),
							". В отличие от списка через запятую, здесь выбираются не все абзацы, а только подходящие потомки."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Проверь перед запуском" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сверь имена классов и id в HTML и CSS, не забудь точку у класса и решётку у id. Для общего правила используй запятую между селекторами." })]
						})
					]
				})]
			})
		]
	});
}
// node_modules/.nitro/vite/services/ssr/assets/standalone-course-exercises-C3RsDrVu.js
function createExercises(specs) {
	return specs.map(({ requiredCode, ...exercise }) => ({
		...exercise,
		checks: requiredCode.map((value) => ({
			type: "containsText",
			value,
			error: `Добавь в решение ${value}.`
		}))
	}));
}
var courseFirstLessonExercises = {
	"python-intro": {
		practice: createExercises([
			{
				id: "python-intro-practice-print",
				title: "Выведи приветствие",
				description: "Напиши команду Python, которая выводит короткое приветствие.",
				requirements: ["Используй print().", "Передай функции текст в кавычках."],
				placeholder: "# Напиши команду print()",
				solution: "print(\"Привет, мир!\")",
				requiredCode: ["print(", "\""]
			},
			{
				id: "python-intro-practice-variable",
				title: "Сохрани имя в переменную",
				description: "Создай переменную с именем и выведи её значение.",
				requirements: ["Создай переменную name и присвой ей текст.", "Выведи переменную командой print(name)."],
				placeholder: "# Создай переменную name и выведи её",
				solution: "name = \"Аня\"\nprint(name)",
				requiredCode: ["name =", "print(name)"]
			},
			{
				id: "python-intro-practice-profile",
				title: "Покажи имя и возраст",
				description: "Сохрани имя и возраст в переменные и выведи оба значения.",
				requirements: ["Создай переменные name и age.", "Выведи каждую переменную отдельной командой print()."],
				placeholder: "# Создай переменные name и age, затем выведи их",
				solution: "name = \"Аня\"\nage = 12\nprint(name)\nprint(age)",
				requiredCode: [
					"name =",
					"age =",
					"print(name)",
					"print(age)"
				]
			}
		]),
		homework: createExercises([
			{
				id: "python-intro-homework-greeting",
				title: "Персональное приветствие",
				description: "Собери короткую программу, которая хранит имя и приветствует пользователя.",
				requirements: ["Сохрани имя в переменную name.", "Выведи приветствие с помощью print()."],
				placeholder: "# Напиши программу-приветствие",
				solution: "name = \"Аня\"\nprint(\"Привет,\", name)",
				requiredCode: [
					"name =",
					"print(",
					"Привет"
				]
			},
			{
				id: "python-intro-homework-age",
				title: "Имя и возраст",
				description: "Сохрани своё имя и возраст, затем выведи их.",
				requirements: ["Используй переменные name и age.", "Выведи обе переменные через print()."],
				placeholder: "# Создай и выведи переменные name и age",
				solution: "name = \"Аня\"\nage = 12\nprint(name)\nprint(age)",
				requiredCode: [
					"name =",
					"age =",
					"print(name)",
					"print(age)"
				]
			},
			{
				id: "python-intro-homework-profile",
				title: "Карточка ученика",
				description: "Составь программу с двумя данными ученика и выведи их отдельными строками.",
				requirements: ["Сохрани имя в name и возраст в age.", "Выведи оба значения."],
				placeholder: "# Напиши программу-карточку",
				solution: "name = \"Аня\"\nage = 12\nprint(name)\nprint(age)",
				requiredCode: [
					"name =",
					"age =",
					"print(name)",
					"print(age)"
				]
			}
		])
	},
	"csharp-intro": {
		practice: createExercises([
			{
				id: "csharp-intro-practice-print",
				title: "Выведи сообщение",
				description: "Напиши C#-инструкцию для вывода приветствия в консоль.",
				requirements: [
					"Используй Console.WriteLine().",
					"Передай текст в двойных кавычках.",
					"Заверши инструкцию точкой с запятой."
				],
				placeholder: "// Напиши команду вывода",
				solution: "Console.WriteLine(\"Привет, мир!\");",
				requiredCode: [
					"Console.WriteLine(",
					"\"",
					";"
				]
			},
			{
				id: "csharp-intro-practice-variable",
				title: "Сохрани имя",
				description: "Объяви строковую переменную name и выведи её.",
				requirements: ["Объяви переменную типа string.", "Выведи name через Console.WriteLine()."],
				placeholder: "// Объяви и выведи переменную name",
				solution: "string name = \"Аня\";\nConsole.WriteLine(name);",
				requiredCode: ["string name =", "Console.WriteLine(name)"]
			},
			{
				id: "csharp-intro-practice-profile",
				title: "Имя и возраст",
				description: "Создай переменные для имени и возраста и выведи обе.",
				requirements: ["Используй string для имени и int для возраста.", "Выведи обе переменные."],
				placeholder: "// Объяви name и age, затем выведи значения",
				solution: "string name = \"Аня\";\nint age = 12;\nConsole.WriteLine(name);\nConsole.WriteLine(age);",
				requiredCode: [
					"string name =",
					"int age =",
					"Console.WriteLine(name)",
					"Console.WriteLine(age)"
				]
			}
		]),
		homework: createExercises([
			{
				id: "csharp-intro-homework-greeting",
				title: "Приветствие в консоли",
				description: "Сохрани имя в переменную и выведи персональное приветствие.",
				requirements: ["Создай переменную string name.", "Выведи приветствие через Console.WriteLine()."],
				placeholder: "// Напиши программу-приветствие",
				solution: "string name = \"Аня\";\nConsole.WriteLine(\"Привет, \" + name);",
				requiredCode: [
					"string name =",
					"Console.WriteLine(",
					"Привет"
				]
			},
			{
				id: "csharp-intro-homework-age",
				title: "Карточка с возрастом",
				description: "Создай переменные имени и возраста и выведи их отдельными командами.",
				requirements: ["Используй string name и int age.", "Выведи name и age."],
				placeholder: "// Создай карточку и выведи значения",
				solution: "string name = \"Аня\";\nint age = 12;\nConsole.WriteLine(name);\nConsole.WriteLine(age);",
				requiredCode: [
					"string name =",
					"int age =",
					"Console.WriteLine(name)",
					"Console.WriteLine(age)"
				]
			},
			{
				id: "csharp-intro-homework-profile",
				title: "Краткий профиль",
				description: "Собери фрагмент программы, который выводит имя и возраст ученика.",
				requirements: ["Объяви строковую переменную и целочисленную переменную.", "Выведи обе с помощью Console.WriteLine()."],
				placeholder: "// Напиши код профиля ученика",
				solution: "string studentName = \"Аня\";\nint studentAge = 12;\nConsole.WriteLine(studentName);\nConsole.WriteLine(studentAge);",
				requiredCode: [
					"string studentName =",
					"int studentAge =",
					"Console.WriteLine(studentName)",
					"Console.WriteLine(studentAge)"
				]
			}
		])
	},
	"gamedev-intro": {
		practice: createExercises([
			{
				id: "gamedev-intro-practice-loop",
				title: "Опиши игровой цикл",
				description: "Запиши псевдокод повторяющихся шагов игры.",
				requirements: ["Укажи условие, что игра запущена.", "Добавь получение ввода, обновление мира и отрисовку кадра."],
				placeholder: "# Опиши шаги игрового цикла",
				solution: "пока игра запущена:\n  получить ввод\n  обновить мир\n  нарисовать кадр",
				requiredCode: [
					"пока игра запущена",
					"получить ввод",
					"обновить мир",
					"нарисовать кадр"
				]
			},
			{
				id: "gamedev-intro-practice-input",
				title: "Добавь обработку ввода",
				description: "Опиши, что делает игра, если игрок нажал клавишу вправо.",
				requirements: ["Укажи проверку нажатия вправо.", "Обнови положение персонажа."],
				placeholder: "# Запиши обработку клавиши вправо",
				solution: "если нажата клавиша вправо:\n  увеличить позицию персонажа по x",
				requiredCode: ["если нажата клавиша вправо", "позицию персонажа"]
			},
			{
				id: "gamedev-intro-practice-state",
				title: "Обнови состояние игры",
				description: "Запиши примеры данных игрового мира, которые меняются при обновлении.",
				requirements: ["Укажи позицию персонажа.", "Добавь изменение счёта или состояния объекта."],
				placeholder: "# Опиши обновление состояния мира",
				solution: "позиция персонажа = новая позиция\nсчёт = счёт + 1",
				requiredCode: ["позиция персонажа", "счёт ="]
			}
		]),
		homework: createExercises([
			{
				id: "gamedev-intro-homework-loop",
				title: "Схема игрового цикла",
				description: "Составь полный план одного прохода игрового цикла.",
				requirements: ["Пока игра запущена, получай ввод игрока.", "Обновляй мир, затем отрисовывай кадр."],
				placeholder: "# Составь схему игрового цикла",
				solution: "пока игра запущена:\n  получить ввод игрока\n  обновить состояние мира\n  отрисовать кадр",
				requiredCode: [
					"пока игра запущена",
					"получить ввод",
					"обновить состояние мира",
					"отрисовать кадр"
				]
			},
			{
				id: "gamedev-intro-homework-movement",
				title: "Движение персонажа",
				description: "Опиши, как игра обработает нажатие клавиши и переместит персонажа.",
				requirements: ["Проверь нажатие клавиши вправо.", "Измени координату x персонажа."],
				placeholder: "# Опиши движение персонажа",
				solution: "если нажата клавиша вправо:\n  x персонажа = x персонажа + скорость",
				requiredCode: [
					"если нажата клавиша вправо",
					"x персонажа",
					"скорость"
				]
			},
			{
				id: "gamedev-intro-homework-frame",
				title: "Три этапа кадра",
				description: "Расположи обработку ввода, обновление состояния и отрисовку в игровом цикле.",
				requirements: ["Включи ввод игрока и обновление состояния.", "Последним шагом укажи отрисовку кадра."],
				placeholder: "# Запиши три этапа игрового кадра",
				solution: "получить ввод игрока\nобновить состояние игры\nотрисовать кадр",
				requiredCode: [
					"получить ввод",
					"обновить состояние",
					"отрисовать кадр"
				]
			}
		])
	}
};
// node_modules/.nitro/vite/services/ssr/assets/routes-B4OnJXBY.js
var lesson01Exercises = {
	practice: [
		{
			id: "lesson-01-practice-intro",
			title: "Содержимое страницы-знакомства",
			description: "Собери небольшой HTML-фрагмент для страницы, на которой ты представляешься посетителю.",
			requirements: [
				"Добавь заголовок «Привет, я …» и замени многоточие своим именем.",
				"Ниже напиши короткое приветствие одним абзацем.",
				"Пока создай только содержимое страницы — без оформления и полного каркаса документа."
			],
			placeholder: "<!-- Добавь заголовок и текст для своей страницы-знакомства -->",
			solution: `<h1>Привет, я Анна</h1>
<p>Рада видеть тебя на моей странице!</p>`,
			hint: "Используй тег заголовка, например <h1>, а для текста — тег абзаца <p>. Замени многоточие в заголовке своим именем.",
			checks: [{
				type: "heading",
				heading: "h1",
				notContains: ["...", "привет, я …"],
				error: "Замени многоточие в заголовке своим именем."
			}, {
				type: "paragraphs",
				count: 1,
				minLength: 5,
				error: "Не найден тег абзаца <p> с приветственным текстом."
			}]
		},
		{
			id: "lesson-01-practice-content",
			title: "Добавь рассказ о себе",
			description: "Продолжи страницу-знакомство: оставь один заголовок и добавь к нему два коротких абзаца.",
			requirements: [
				"Добавь один заголовок <h1> о себе.",
				"Добавь первый абзац <p> с коротким рассказом о себе.",
				"Добавь второй абзац <p> о том, чему хочешь научиться."
			],
			placeholder: "<!-- Добавь заголовок и два абзаца с рассказом о себе -->",
			solution: `<h1>Обо мне</h1>
<p>Меня зовут Анна. Я начинаю изучать создание сайтов.</p>
<p>Я хочу научиться делать собственные веб-страницы.</p>`,
			hint: "Используй <h1> для заголовка и два отдельных тега <p> для текста.",
			checks: [{
				type: "heading",
				heading: "h1",
				error: "Добавь заголовок <h1> о себе."
			}, {
				type: "paragraphs",
				count: 2,
				minLength: 8,
				error: "Добавь два отдельных абзаца <p> с рассказом о себе."
			}]
		},
		{
			id: "lesson-01-practice-html-role",
			title: "Собери свою мини-страницу",
			description: "Самостоятельно составь короткую страницу о своём увлечении из заголовка и обычного текста.",
			requirements: [
				"Придумай заголовок <h1> о своём увлечении.",
				"Добавь один абзац <p>, который рассказывает об этом увлечении.",
				"Используй только два изученных элемента: <h1> и <p>."
			],
			placeholder: "<!-- Напиши заголовок и абзац о своём увлечении -->",
			solution: `<h1>Мне нравится рисовать</h1>
<p>В свободное время я рисую персонажей и придумываю для них истории.</p>`,
			hint: "Сначала напиши название в <h1>, затем добавь обычный текст в <p>.",
			checks: [{
				type: "heading",
				heading: "h1",
				error: "Добавь заголовок <h1> о своём увлечении."
			}, {
				type: "paragraphs",
				count: 1,
				minLength: 8,
				error: "Добавь абзац <p> о своём увлечении."
			}]
		}
	],
	homework: [
		{
			id: "lesson-01-homework-profile",
			title: "Моя страница-знакомство",
			description: "Сделай фрагмент главной страницы, который поможет новому посетителю узнать о тебе.",
			requirements: [
				"Добавь главный заголовок <h1> «Обо мне».",
				"Напиши два отдельных абзаца <p>: о себе и своём увлечении.",
				"Используй только изученные элементы <h1> и <p>, без полного каркаса документа."
			],
			placeholder: "<!-- Напиши HTML-содержимое своей страницы-знакомства -->",
			solution: `<h1>Обо мне</h1>
<p>Меня зовут Анна, я учусь создавать веб-страницы.</p>
<p>В свободное время я люблю читать и гулять.</p>`
		},
		{
			id: "lesson-01-homework-hobby",
			title: "Страница о любимом занятии",
			description: "Подготовь содержимое страницы о занятии, которым тебе нравится заниматься.",
			requirements: [
				"Придумай главный заголовок <h1> о любимом занятии.",
				"Напиши два абзаца <p>: расскажи о занятии и почему оно тебе нравится.",
				"Используй только изученные элементы <h1> и <p>."
			],
			placeholder: "<!-- Расскажи в HTML о любимом занятии -->",
			solution: `<h1>Моё любимое занятие — музыка</h1>
<p>Я часто слушаю музыку и иногда играю на гитаре.</p>
<p>Музыка помогает мне отдохнуть и поднимает настроение.</p>`
		},
		{
			id: "lesson-01-homework-mini-page",
			title: "Мини-страница о цели",
			description: "Самостоятельно составь HTML-содержимое страницы о том, чему ты хочешь научиться.",
			requirements: [
				"Добавь главный заголовок <h1>, который отражает твою цель.",
				"Напиши два абзаца <p>: почему выбрал эту цель и что планируешь сделать.",
				"Используй только изученные элементы <h1> и <p>."
			],
			placeholder: "<!-- Создай HTML-содержимое страницы о своей цели -->",
			solution: `<h1>Моя цель — научиться программировать</h1>
<p>Я выбрал эту цель, потому что хочу создавать полезные сайты.</p>
<p>Сначала я изучу HTML, а затем перейду к CSS и JavaScript.</p>`
		}
	]
};
function Lesson01Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПЕРВОЕ ЗНАКОМСТВО"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Что такое HTML?" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "HTML" }), " — язык разметки, с помощью которого описывают содержимое веб- страницы. Можно представить его как план: в нём указано, где находится название и где обычный текст."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Браузер читает HTML-код и показывает его человеку как веб-страницу. В этом уроке мы познакомимся только с заголовком и абзацем — остальные элементы разберём позже." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "HTML отвечает за структуру и смысл содержимого: он помогает различать заголовки, абзацы и другие части документа. Браузер читает эту разметку и на её основе понимает, какую роль выполняет каждый фрагмент страницы." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Пока достаточно понять главное: HTML сообщает браузеру, какое содержимое должно быть на странице." })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПЕРВЫЕ ЭЛЕМЕНТЫ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Заголовок и абзац" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Элементы HTML записываются с помощью тегов. Сейчас достаточно познакомиться с двумя тегами: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }),
							" обозначает главный заголовок страницы, а",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }),
							" — абзац обычного текста."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Заголовок и текст" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<h1>Моя первая страница</h1>
<p>Я начинаю изучать веб-разработку.</p>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Браузер покажет название как заголовок, а следующую строку — как текстовый абзац. Закрывающий тег записывается со слешем, например ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "</p>" }),
							". Подробно разбирать устройство тегов и другие элементы будем в следующих уроках."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Теги дают браузеру больше информации, чем просто внешний вид текста: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h1" }),
							" ",
							"сообщает, что это главная тема страницы, а ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "p" }),
							" отмечает самостоятельный абзац. Поэтому выбирай тег по назначению содержимого, а не только по тому, как он выглядит."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Обозначает главный заголовок страницы." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Содержит обычный текстовый абзац." })] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПРАКТИКА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Попробуй сам" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Сначала потренируйся написать главный заголовок ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }),
						" и абзац",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }),
						". Затем добавь ещё один абзац и составь свою короткую страницу из этих же двух элементов. Новые теги и оформление появятся в следующих уроках."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Что ты изучил" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"HTML описывает содержимое страницы; ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }),
							" задаёт главный заголовок, а ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }),
							" — текстовый абзац."
						] })]
					})]
				})]
			})
		]
	});
}
var lesson02Exercises = {
	practice: [
		{
			id: "lesson-02-practice-skeleton",
			title: "Собери каркас документа",
			description: "Создай пустой, но правильно организованный HTML-документ для русскоязычной страницы.",
			requirements: [
				"Начни файл с <!doctype html>.",
				"Добавь корневой элемент html с языком ru.",
				"Внутри html размести head и body, закрывая их в правильном порядке."
			],
			placeholder: "<!-- Напиши каркас: doctype, html, head и body -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
  </head>
  <body>
  </body>
</html>`,
			hint: "Добавь <!doctype html> в начале, затем элементы <html lang=\"ru\">, <head> и <body>.",
			checks: [
				{
					type: "doctype",
					error: "В начале документа отсутствует <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Для корневого тега <html> установи атрибут lang=\"ru\"."
				},
				{
					type: "headBody",
					error: "Внутри <html> должны быть элементы <head> и <body>, закрытые в правильном порядке."
				}
			]
		},
		{
			id: "lesson-02-practice-head",
			title: "Добавь настройки в head",
			description: "Заполни раздел head документа, чтобы настроить кодировку, отображение на устройствах и название вкладки.",
			requirements: [
				"Добавь meta charset со значением UTF-8.",
				"Добавь meta viewport с настройкой ширины устройства.",
				"Добавь title со словами «Моя первая страница»."
			],
			placeholder: "<!-- Внутри head добавь meta charset, viewport и title -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Моя первая страница</title>
  </head>
  <body>
  </body>
</html>`,
			hint: "Настройки страницы помещаются только внутрь <head>: meta charset, meta viewport и title.",
			checks: [
				{
					type: "doctype",
					error: "В начале документа отсутствует <!doctype html>."
				},
				{
					type: "metaCharset",
					error: "Добавь внутри <head> тег <meta charset=\"UTF-8\">."
				},
				{
					type: "metaViewport",
					error: "Добавь meta-тег viewport с настройкой width=device-width."
				},
				{
					type: "title",
					text: "Моя первая страница",
					error: "Внутри <head> добавь title «Моя первая страница»."
				}
			]
		},
		{
			id: "lesson-02-practice-full-page",
			title: "Полная страница о хобби",
			description: "Объедини каркас, настройки документа и видимое содержимое в одном самостоятельном HTML-файле.",
			requirements: [
				"Добавь doctype и html с lang=\"ru\".",
				"В head добавь кодировку, viewport и title «Моё хобби».",
				"В body добавь заголовок о хобби и один описывающий его абзац."
			],
			placeholder: "<!-- Собери полный HTML-документ страницы о хобби -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Моё хобби</title>
  </head>
  <body>
    <h1>Моё хобби — рисование</h1>
    <p>Я люблю рисовать пейзажи и придумывать персонажей.</p>
  </body>
</html>`,
			hint: "Сначала собери каркас и настройки в <head>, а заголовок и абзац размести внутри <body>.",
			checks: [
				{
					type: "doctype",
					error: "В начале документа отсутствует <!doctype html>."
				},
				{
					type: "rootLang",
					lang: "ru",
					error: "Для корневого тега <html> установи lang=\"ru\"."
				},
				{
					type: "metaCharset",
					error: "В <head> добавь meta-тег charset со значением UTF-8."
				},
				{
					type: "metaViewport",
					error: "В <head> добавь meta-тег viewport."
				},
				{
					type: "title",
					text: "Моё хобби",
					error: "Заголовок вкладки должен быть «Моё хобби»."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Внутри <body> добавь заголовок <h1> о хобби."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Внутри <body> добавь абзац <p> с описанием хобби."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-02-homework-profile",
			title: "Документ для страницы профиля",
			description: "Создай полный HTML-документ профиля. Раздели настройки браузера и содержимое для посетителя.",
			requirements: [
				"В начале укажи doctype, затем html с языком ru.",
				"В head размести charset UTF-8, viewport и title «Мой профиль».",
				"В body добавь заголовок «Обо мне» и два абзаца: представление и увлечение."
			],
			placeholder: "<!-- Создай полный HTML-документ страницы профиля -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Мой профиль</title>
  </head>
  <body>
    <h1>Обо мне</h1>
    <p>Меня зовут Анна, я изучаю веб-разработку.</p>
    <p>В свободное время я люблю читать книги.</p>
  </body>
</html>`
		},
		{
			id: "lesson-02-homework-recipe",
			title: "Страница любимого рецепта",
			description: "Подготовь HTML-документ для рецепта, соблюдая структуру и расположение содержимого.",
			requirements: [
				"Добавь doctype и html с русским языком.",
				"В head укажи кодировку, viewport и title «Любимый рецепт».",
				"В body помести заголовок рецепта и абзац с кратким описанием."
			],
			placeholder: "<!-- Собери HTML-документ рецепта -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Любимый рецепт</title>
  </head>
  <body>
    <h1>Овсяное печенье</h1>
    <p>Это простой рецепт вкусного домашнего печенья.</p>
  </body>
</html>`
		},
		{
			id: "lesson-02-homework-repair",
			title: "Исправь расположение частей документа",
			description: "Представь, что заголовок страницы случайно поместили в head. Перепиши документ правильно: настройки оставь в head, а видимое содержимое перенеси в body.",
			requirements: [
				"Собери полный документ с doctype и html lang=\"ru\".",
				"Оставь title «Мой отзыв» внутри head вместе с настройками charset и viewport.",
				"Размести видимый заголовок «Мой отзыв» и абзац с текстом отзыва внутри body."
			],
			placeholder: "<!-- Напиши исправленную версию полного HTML-документа -->",
			solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Мой отзыв</title>
  </head>
  <body>
    <h1>Мой отзыв</h1>
    <p>Мне понравилась эта книга: у неё интересный сюжет.</p>
  </body>
</html>`
		}
	]
};
function Lesson02Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ШАБЛОН КАЖДОЙ СТРАНИЦЫ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Полная структура HTML-документа" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "В первом уроке мы узнали, что HTML описывает содержимое веб-страницы. Теперь соберём это содержимое в полноценный документ. У большинства HTML-страниц есть общий каркас: в нём отдельно находятся настройки документа и содержимое, которое увидит посетитель." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Базовый шаблон страницы" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Моя страница</title>
  </head>
  <body>
    <h1>Привет!</h1>
    <p>Это содержимое страницы.</p>
  </body>
</html>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Читай шаблон сверху вниз: сначала браузер узнаёт тип документа, затем начинается общая оболочка, внутри неё идут настройки и только потом — содержимое страницы." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Такой каркас помогает браузеру одинаково понимать документ и на компьютере, и на телефоне. Когда добавляешь новый элемент, сначала проверь, относится ли он к настройкам страницы или к тому, что увидит посетитель: это подскажет, поместить его в",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							" или в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							"."
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tags, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "НАЧАЛО ДОКУМЕНТА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "DOCTYPE и язык страницы" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Самая первая строка ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<!doctype html>" }),
							" сообщает браузеру, что используется современный HTML. Это объявление документа, а не содержимое страницы; его ставят один раз в самом начале файла."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"После объявления открывается корневой элемент ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "html" }),
							". Он оборачивает весь документ и содержит две главные части — ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							". Атрибут",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "lang=\"ru\"" }),
							" задаёт основной язык страницы. Он нужен не для перевода текста, а чтобы браузеры и вспомогательные программы правильно понимали язык содержимого."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Начало и оболочка документа" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<!doctype html>
<html lang="ru">
  <!-- head и body находятся внутри html -->
</html>` }) })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "НАСТРОЙКИ И ОПИСАНИЕ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Раздел head" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Внутри ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							" хранятся сведения и настройки страницы для браузера. Обычно они не отображаются как основной текст в окне сайта. Для начала важно добавить три вещи:"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "charset=\"UTF-8\"" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Указывает кодировку текста, чтобы символы, включая русские буквы, отображались корректно." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "name=\"viewport\"" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Помогает странице учитывать ширину экрана телефона или другого устройства." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Задаёт название вкладки браузера. Оно может отличаться от видимого заголовка внутри страницы." })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Две настройки записываются с помощью элементов ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "meta" }),
							", а название вкладки — с помощью элемента ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }),
							". Не переживай, если эти строки пока выглядят непривычно: сейчас важно понимать, что они находятся в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							" и выполняют настройки документа."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note lesson-theory-note-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }), " — это название вкладки, а не главный заголовок, который посетитель читает в теле страницы."] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Атрибуты элементов ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "meta" }),
							" описывают конкретную настройку: например, сочетание",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "name=\"viewport\"" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "content" }),
							" сообщает браузеру, как соотнести ширину страницы с экраном устройства. Сам элемент ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "meta" }),
							" не содержит текст между тегами."
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ВИДИМАЯ ЧАСТЬ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Раздел body" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Внутри ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							" размещают то, что должно появиться на самой странице: заголовки, текст, изображения, списки и другие элементы. Когда создаёшь видимое содержимое, добавляй его в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							", а настройки документа оставляй в",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Настройки отдельно, содержимое отдельно" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<head>
  <title>Моё хобби</title>
</head>
<body>
  <h1>Моё хобби</h1>
  <p>Я люблю рисовать и читать.</p>
</body>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Здесь название вкладки находится в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							", а заголовок и абзац для посетителя — в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							". Такое разделение помогает не путать настройки страницы с её содержимым."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"При проверке документа убедись, что ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							" расположены внутри ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "html" }),
							", а видимые заголовки не оказались среди настроек. Отступы помогают заметить вложенность, но сами по себе не меняют смысл HTML-разметки."
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ВЛОЖЕННОСТЬ И ПОРЯДОК"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Как проверить структуру" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Разделы ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
							" находятся внутри ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "html" }),
							". Поэтому их открывают после ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<html>" }),
							" и закрывают до",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "</html>" }),
							". Вложенные элементы закрывают в обратном порядке: сначала тот, который открыли последним. Отступы не обязательны для браузера, но помогают человеку увидеть эту структуру и быстрее найти пропущенный тег."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Документ начинается правильно" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Перед элементом ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "html" }),
									" стоит ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<!doctype html>" }),
									"."
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Настройки на своём месте" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }), " содержит кодировку, viewport и название вкладки."] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Содержимое на своём месте" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Заголовки и основной текст страницы находятся в ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
									"."
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Элементы закрыты" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Каждый открытый парный элемент имеет закрывающий тег, а порядок вложенности сохранён." })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни схему" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"DOCTYPE → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "html" }),
								" → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "head" }),
								" с настройками → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "body" }),
								" с видимым содержимым → закрытие документа. Это основа, на которую будут опираться следующие уроки."
							] })]
						})
					]
				})]
			})
		]
	});
}
var lesson03Exercises = {
	practice: [
		{
			id: "lesson-03-practice-attribute",
			title: "Добавь атрибут к абзацу",
			description: "У элемента может быть атрибут — дополнительная настройка внутри открывающего тега. Добавь подсказку к абзацу с помощью атрибута title.",
			requirements: [
				"Напиши один абзац с помощью тега <p>.",
				"В открывающий тег <p> добавь атрибут title с короткой подсказкой.",
				"Оставь текст подсказки в кавычках."
			],
			placeholder: "<p title=\"Подсказка\">Текст абзаца</p>",
			solution: "<p title=\"Я изучаю HTML\">Сегодня я узнал, что такое атрибуты.</p>",
			hint: "Атрибут записывается внутри открывающего тега: <p title=\"текст\">.",
			checks: [{
				type: "paragraphs",
				count: 1,
				minLength: 8,
				error: "Добавь абзац <p> с текстом."
			}, {
				type: "attribute",
				selector: "p",
				name: "title",
				error: "Добавь атрибут title внутрь открывающего тега <p>."
			}]
		},
		{
			id: "lesson-03-practice-emphasis",
			title: "Выдели важные слова",
			description: "Теги <strong> и <em> помогают отметить смысловые акценты прямо внутри текста абзаца.",
			requirements: [
				"Создай один абзац <p> с обычным текстом.",
				"Обозначь важное слово тегами <strong> и </strong>.",
				"Обозначь слово с интонационным акцентом тегами <em> и </em>."
			],
			placeholder: "<p>Мне <strong>важно</strong> учиться и <em>практиковаться</em>.</p>",
			solution: "<p>Мне <strong>интересно</strong> изучать HTML и <em>создавать</em> страницы.</p>",
			hint: "Вложи выделяемые слова внутрь парных тегов <strong>...</strong> и <em>...</em>.",
			checks: [
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь абзац <p> с предложением."
				},
				{
					type: "element",
					selector: "strong",
					error: "Выдели важное слово тегом <strong>."
				},
				{
					type: "element",
					selector: "em",
					error: "Добавь смысловой акцент с помощью <em>."
				}
			]
		},
		{
			id: "lesson-03-practice-mini-page",
			title: "Собери страницу с акцентами",
			description: "Используй знакомые элементы и новые теги вместе, чтобы оформить короткий рассказ об обучении.",
			requirements: [
				"Добавь заголовок <h1> и один абзац <p>.",
				"Внутри абзаца выдели важное слово тегом <strong>.",
				"Добавь к абзацу атрибут title с короткой подсказкой."
			],
			placeholder: "<h1>Мой путь в HTML</h1>\n<p title=\"Продолжай учиться\">Я делаю <strong>первые шаги</strong>.</p>",
			solution: "<h1>Мой путь в HTML</h1>\n<p title=\"Продолжай учиться\">Я делаю <strong>первые шаги</strong> в создании сайтов.</p>",
			hint: "Атрибут title пишется в открывающем <p>, а <strong>...</strong> оборачивает важные слова.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь абзац с рассказом."
				},
				{
					type: "attribute",
					selector: "p",
					name: "title",
					error: "Добавь атрибут title к <p>."
				},
				{
					type: "element",
					selector: "strong",
					error: "Выдели важные слова тегом <strong>."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-03-homework-profile",
			title: "Профиль с подсказкой",
			description: "Создай короткий фрагмент профиля, используя изученные теги и атрибут title.",
			requirements: [
				"Добавь заголовок <h1> о себе.",
				"Добавь абзац <p> с атрибутом title.",
				"Выдели своё увлечение тегом <strong>."
			],
			placeholder: "<h1>Обо мне</h1>\n<p title=\"Моё увлечение\">Я люблю <strong>читать</strong>.</p>",
			solution: "<h1>Обо мне</h1>\n<p title=\"Моё увлечение\">Я люблю <strong>читать</strong>.</p>"
		},
		{
			id: "lesson-03-homework-day",
			title: "Мой учебный день",
			description: "Расскажи о том, как проходит твоё обучение, и добавь смысловой акцент.",
			requirements: [
				"Добавь заголовок <h1> «Мой учебный день».",
				"Напиши абзац <p> с атрибутом title.",
				"Используй <strong> для важного слова и <em> для интонационного акцента."
			],
			placeholder: "<h1>Мой учебный день</h1>\n<p title=\"Мой план\">Я <strong>учу</strong> HTML и <em>практикуюсь</em>.</p>",
			solution: "<h1>Мой учебный день</h1>\n<p title=\"Мой план\">Я <strong>учу</strong> HTML и <em>практикуюсь</em> каждый день.</p>"
		},
		{
			id: "lesson-03-homework-page",
			title: "Мини-страница о цели",
			description: "Самостоятельно собери фрагмент страницы о своей цели в обучении.",
			requirements: [
				"Добавь заголовок <h1> о своей цели.",
				"Напиши два отдельных абзаца <p>, и хотя бы к одному добавь title.",
				"Используй <strong> или <em>, чтобы выделить часть текста."
			],
			placeholder: "<h1>Моя цель</h1>\n<p title=\"Почему это важно\">Я хочу <strong>создавать сайты</strong>.</p>\n<p>Я буду <em>учиться постепенно</em>.</p>",
			solution: "<h1>Моя цель</h1>\n<p title=\"Почему это важно\">Я хочу <strong>создавать сайты</strong>.</p>\n<p>Я буду <em>учиться постепенно</em>.</p>"
		}
	]
};
function Lesson03Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tags, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "УСТРОЙСТВО HTML-ЭЛЕМЕНТА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Открывающий и закрывающий теги" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Во втором уроке мы собрали основу документа. Теперь рассмотрим, как устроены элементы внутри него. У многих элементов есть открывающий тег, содержимое и закрывающий тег." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Части элемента" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<p>Текст абзаца</p>
 ↑                 ↑
открывающий     закрывающий` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Закрывающий тег похож на открывающий, но перед именем стоит косая черта. Содержимое элемента находится между ними. Заголовок ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }),
							" и абзац",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }),
							" из первого урока устроены так же."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Не у каждого элемента есть закрывающий тег. Такие специальные случаи рассмотрим отдельно, а пока потренируемся на парных тегах." })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ДОПОЛНИТЕЛЬНЫЕ НАСТРОЙКИ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Что такое атрибут" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Атрибут добавляет элементу дополнительную информацию или настройку. Его записывают внутри открывающего тега: указывают имя, знак равенства и значение в кавычках." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Абзац с подсказкой" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<p title="Короткая подсказка">Текст абзаца</p>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Здесь ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }),
							" — имя атрибута, а текст в кавычках — его значение. Атрибут не заменяет содержимое между тегами и не меняет структуру документа."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "У одного элемента может быть несколько атрибутов: каждый записывают в открывающем теге через пробел. Значения обычно заключают в кавычки, чтобы браузер точно определил, где они начинаются и заканчиваются. Порядок атрибутов не влияет на результат." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Имя атрибута, которое сообщает, какую настройку задаём." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "\"Короткая подсказка\"" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Значение атрибута, записанное в кавычках." })] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ТЕКСТОВЫЙ АКЦЕНТ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Теги strong и em" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Иногда внутри абзаца нужно выделить часть текста. Тег ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<strong>" }),
							" ",
							"обозначает важное содержание, а ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<em>" }),
							" — смысловой или интонационный акцент."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Акцент внутри абзаца" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<p>Это <strong>важное</strong> слово и <em>акцент</em>.</p>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Эти элементы располагаются внутри текста абзаца и тоже обрамляют содержимое открывающим и закрывающим тегами. В практике используем только то, что разобрали здесь: парные теги, атрибут ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "title" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "strong" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "em" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Элементы выделения можно вкладывать в абзац, потому что они относятся к его тексту. Закрывай вложенные теги в обратном порядке: сначала тот, который открыл последним. Так структура остаётся понятной браузеру и другим инструментам." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "strong" }),
								" отмечает важное содержание, а ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "em" }),
								" — смысловой или интонационный акцент. Оба элемента содержат текст между парными тегами."
							] })]
						})
					]
				})]
			})
		]
	});
}
var lesson04Exercises = {
	practice: [
		{
			id: "lesson-04-practice-heading-levels",
			title: "Выбери уровень заголовка",
			description: "Заголовок страницы обозначает её главную тему, а заголовок второго уровня — отдельную тему внутри страницы.",
			requirements: [
				"Добавь главный заголовок <h1> о своём увлечении.",
				"Добавь подзаголовок <h2> с названием одного раздела.",
				"Напиши под подзаголовком абзац <p> с описанием."
			],
			placeholder: "<!-- Добавь h1, затем h2 и абзац -->",
			solution: `<h1>Моё увлечение — музыка</h1>
<h2>Что я слушаю</h2>
<p>Мне нравится открывать новые группы и исполнителей.</p>`,
			hint: "Для главной темы используй <h1>, для раздела внутри неё — <h2>.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь главный заголовок <h1>."
				},
				{
					type: "element",
					selector: "h2",
					error: "Добавь заголовок раздела <h2>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь абзац с описанием."
				}
			]
		},
		{
			id: "lesson-04-practice-subsections",
			title: "Раздели тему на части",
			description: "Если внутри раздела есть несколько подтем, отметь их заголовками третьего уровня <h3>.",
			requirements: [
				"Добавь заголовок страницы <h1>.",
				"Добавь заголовок раздела <h2>.",
				"Добавь два заголовка <h3> и по абзацу под каждым."
			],
			placeholder: "<!-- Собери иерархию h1, h2, два h3 и два абзаца -->",
			solution: `<h1>Мой сад</h1>
<h2>Растения</h2>
<h3>Цветы</h3>
<p>Весной в саду расцветают тюльпаны.</p>
<h3>Деревья</h3>
<p>Летом в тени яблони приятно отдыхать.</p>`,
			hint: "Заголовки <h3> обозначают подтемы внутри раздела с <h2>.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь главный заголовок <h1>."
				},
				{
					type: "element",
					selector: "h2",
					error: "Добавь заголовок раздела <h2>."
				},
				{
					type: "element",
					selector: "h3",
					count: 2,
					error: "Добавь два подзаголовка <h3>."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь два абзаца описания."
				}
			]
		},
		{
			id: "lesson-04-practice-article",
			title: "Собери небольшую статью",
			description: "Объедини уровни заголовков и абзацы в короткую страницу с главной темой и двумя разделами.",
			requirements: [
				"Добавь один главный заголовок <h1>.",
				"Добавь два заголовка разделов <h2>.",
				"Под каждым разделом напиши отдельный абзац <p>."
			],
			placeholder: "<!-- Напиши h1, два h2 и два абзаца -->",
			solution: `<h1>Прогулка по городу</h1>
<h2>Утренние улицы</h2>
<p>Утром город только начинает просыпаться.</p>
<h2>Вечерние огни</h2>
<p>Вечером витрины и фонари освещают улицы.</p>`,
			hint: "Заголовок <h1> — тема всей страницы, каждый <h2> начинает отдельный раздел.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь название статьи в <h1>."
				},
				{
					type: "element",
					selector: "h2",
					count: 2,
					error: "Добавь два заголовка разделов <h2>."
				},
				{
					type: "paragraphs",
					count: 2,
					minLength: 8,
					error: "Добавь по абзацу к каждому разделу."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-04-homework-profile",
			title: "Страница о себе",
			description: "Разбей рассказ о себе на главную тему и несколько понятных разделов.",
			requirements: [
				"Добавь один заголовок <h1>.",
				"Добавь два заголовка <h2> для разделов.",
				"Под каждым заголовком раздела напиши абзац <p>."
			],
			placeholder: "<!-- Напиши страницу о себе с двумя разделами -->",
			solution: `<h1>Обо мне</h1>
<h2>Мои интересы</h2>
<p>Я люблю читать и гулять на природе.</p>
<h2>Чему я учусь</h2>
<p>Сейчас я изучаю основы HTML.</p>`
		},
		{
			id: "lesson-04-homework-hobby",
			title: "Моя любимая тема",
			description: "Составь небольшую страницу о хобби с разделом и двумя подтемами.",
			requirements: [
				"Добавь один заголовок <h1> и один заголовок <h2>.",
				"Добавь два подзаголовка <h3>.",
				"Напиши отдельный абзац <p> для каждой подтемы."
			],
			placeholder: "<!-- Расскажи о хобби и его двух сторонах -->",
			solution: `<h1>Моё хобби — фотография</h1>
<h2>Что я снимаю</h2>
<h3>Природа</h3>
<p>Мне нравится фотографировать лес и море.</p>
<h3>Город</h3>
<p>В городе я ищу интересные детали и здания.</p>`
		},
		{
			id: "lesson-04-homework-article",
			title: "Мини-статья с разделами",
			description: "Самостоятельно придумай тему статьи и оформи её заголовками и абзацами.",
			requirements: [
				"Добавь главный заголовок <h1>.",
				"Добавь два заголовка разделов <h2>.",
				"Под каждым разделом напиши абзац с пояснением."
			],
			placeholder: "<!-- Создай мини-статью с двумя разделами -->",
			solution: `<h1>Как я учусь новому</h1>
<h2>Сначала изучаю</h2>
<p>Я читаю объяснения и разбираю примеры.</p>
<h2>Затем практикуюсь</h2>
<p>Я выполняю задания и пробую свои идеи.</p>`
		}
	]
};
function Lesson04Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ЗАГОЛОВКИ СТРАНИЦЫ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Уровни заголовков" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Заголовок помогает понять, о чём страница или её часть. Для главной темы используют",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }),
							", для раздела внутри страницы — ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h2>" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Страница и раздел" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<h1>Мой город</h1>
<h2>Любимые места</h2>
<p>Я часто гуляю в парке.</p>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Заголовок ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }),
							" задаёт тему всей страницы, а ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h2>" }),
							" ",
							"начинает раздел внутри неё. Выбирай уровень по смыслу, а не для изменения размера текста."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"На странице может быть несколько разделов второго уровня, если у них одинаковая важность. Обычно у страницы есть один основной ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h1" }),
							", который кратко обозначает её тему; заголовки разделов помогают читателю быстро найти нужную часть."
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAlignStart, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "СТРУКТУРА РАЗДЕЛОВ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Подзаголовки и абзацы" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Если у раздела есть отдельные подтемы, для них подойдут заголовки",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h3>" }),
							". После заголовка размещают абзац ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }),
							" с поясняющим текстом."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Раздел с подтемами" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<h2>Мои питомцы</h2>
<h3>Кот</h3>
<p>Кот любит спать на подоконнике.</p>
<h3>Собака</h3>
<p>Собака обожает прогулки.</p>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Сохраняй порядок: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h1" }),
								" — тема страницы, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h2" }),
								" — раздел,",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h3" }),
								" — подтема. В практике используем только заголовки ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h1" }),
								",",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h2" }),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h3" }),
								" и абзацы ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "p" }),
								"."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Иерархию полезно представлять как план: сначала тема, затем крупные разделы, затем подпункты. Не переходи от ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h2" }),
							" сразу к ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h4" }),
							", если между ними нет отдельного подраздела ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h3" }),
							": важна логика структуры, а не размер букв."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-concept-list",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h1>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Главная тема всей страницы." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h2>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Самостоятельный раздел внутри страницы." })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<h3>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Подтема внутри раздела." })] })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ГЛАВНОЕ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Заголовок — это смысл" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lesson-theory-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Уровень заголовка выбирают по смыслу и вложенности, а не по размеру текста. Начинай с",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: " h1" }),
							", затем используй ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h2" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "h3" }),
							" по порядку."
						] })]
					})
				})]
			})
		]
	});
}
var lesson05Exercises = {
	practice: [
		{
			id: "lesson-05-practice-first-link",
			title: "Создай первую ссылку",
			description: "Ссылка создаётся тегом <a>. Адрес, по которому она ведёт, указывается в атрибуте href.",
			requirements: [
				"Добавь ссылку с помощью парного тега <a>.",
				"Укажи непустой адрес в атрибуте href.",
				"Добавь понятный текст ссылки между тегами."
			],
			placeholder: "<a href=\"https://example.com\">Открыть сайт</a>",
			solution: "<a href=\"https://example.com\">Открыть учебный сайт</a>",
			hint: "Адрес напиши в открывающем теге: <a href=\"адрес\">Текст ссылки</a>.",
			checks: [
				{
					type: "element",
					selector: "a",
					error: "Добавь ссылку с помощью тега <a>."
				},
				{
					type: "attribute",
					selector: "a",
					name: "href",
					nonEmpty: true,
					error: "Укажи адрес в непустом атрибуте href."
				},
				{
					type: "elementText",
					selector: "a",
					minLength: 2,
					error: "Добавь понятный текст между тегами <a> и </a>."
				}
			]
		},
		{
			id: "lesson-05-practice-links-in-paragraph",
			title: "Добавь ссылку в абзац",
			description: "Ссылку можно разместить внутри предложения в абзаце, чтобы она стала его частью.",
			requirements: [
				"Создай один абзац <p> с предложением.",
				"Внутри абзаца добавь ссылку <a> с атрибутом href.",
				"Добавь к ссылке текст, объясняющий, куда она ведёт."
			],
			placeholder: "<p>Я изучаю <a href=\"https://example.com\">основы HTML</a> каждый день.</p>",
			solution: "<p>Я изучаю <a href=\"https://example.com\">основы HTML</a> и создаю первые страницы.</p>",
			hint: "Помести открывающий и закрывающий теги ссылки внутрь абзаца <p>.",
			checks: [
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь абзац <p> с предложением."
				},
				{
					type: "element",
					selector: "p a",
					error: "Добавь ссылку внутрь абзаца."
				},
				{
					type: "attribute",
					selector: "p a",
					name: "href",
					nonEmpty: true,
					error: "Укажи адрес ссылки в атрибуте href."
				},
				{
					type: "elementText",
					selector: "p a",
					minLength: 2,
					error: "Добавь текст, объясняющий назначение ссылки."
				}
			]
		},
		{
			id: "lesson-05-practice-navigation",
			title: "Собери блок навигации",
			description: "Собери небольшую навигацию из заголовка и двух ссылок с разными адресами и подписями.",
			requirements: [
				"Добавь заголовок <h1> для блока ссылок.",
				"Добавь две ссылки <a> с непустыми атрибутами href.",
				"Укажи для ссылок понятные текстовые подписи."
			],
			placeholder: "<h1>Полезные сайты</h1>\n<a href=\"https://example.com\">Первый сайт</a>\n<a href=\"https://example.org\">Второй сайт</a>",
			solution: "<h1>Полезные сайты</h1>\n<a href=\"https://example.com\">Учебные материалы</a>\n<a href=\"https://example.org\">Справочник HTML</a>",
			hint: "Каждая ссылка должна иметь свой открывающий тег <a href=\"адрес\"> и свой текст.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "element",
					selector: "a",
					count: 2,
					error: "Добавь две ссылки <a>."
				},
				{
					type: "attribute",
					selector: "a",
					name: "href",
					nonEmpty: true,
					error: "Добавь непустой href к первой ссылке."
				},
				{
					type: "attribute",
					selector: "a:nth-of-type(2)",
					name: "href",
					nonEmpty: true,
					error: "Добавь непустой href ко второй ссылке."
				},
				{
					type: "elementText",
					selector: "a",
					minLength: 2,
					error: "Добавь понятные подписи ссылок."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-05-homework-resources",
			title: "Полезные ресурсы",
			description: "Создай страницу со списком полезных для учёбы ссылок.",
			requirements: [
				"Добавь заголовок <h1> о полезных ресурсах.",
				"Добавь два абзаца <p>.",
				"В каждый абзац помести ссылку <a> с непустым href и понятным текстом."
			],
			placeholder: "<h1>Мои ресурсы</h1>\n<p><a href=\"https://example.com\">Учебный сайт</a></p>\n<p><a href=\"https://example.org\">Справочник</a></p>",
			solution: "<h1>Мои ресурсы</h1>\n<p><a href=\"https://example.com\">Материалы для изучения HTML</a></p>\n<p><a href=\"https://example.org\">Справочник по тегам</a></p>"
		},
		{
			id: "lesson-05-homework-travel",
			title: "Места, которые я хочу посетить",
			description: "Расскажи о двух интересных местах и добавь ссылки на их сайты.",
			requirements: [
				"Добавь заголовок <h1> о путешествиях.",
				"Создай два абзаца с описанием мест.",
				"В каждый абзац добавь ссылку с адресом и текстовой подписью."
			],
			placeholder: "<h1>Мои путешествия</h1>\n<p>Я хочу узнать о <a href=\"https://example.com\">горах</a>.</p>\n<p>Мне интересно посетить <a href=\"https://example.org\">старый город</a>.</p>",
			solution: "<h1>Мои путешествия</h1>\n<p>Я хочу узнать о <a href=\"https://example.com\">горных маршрутах</a>.</p>\n<p>Мне интересно посетить <a href=\"https://example.org\">исторический центр</a>.</p>"
		},
		{
			id: "lesson-05-homework-page",
			title: "Мини-страница с навигацией",
			description: "Собери страницу по выбранной теме и добавь ссылки, которые помогут узнать больше.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p> о выбранной теме.",
				"Добавь две ссылки <a> с непустыми адресами href.",
				"Используй понятный текст для каждой ссылки."
			],
			placeholder: "<h1>Учусь создавать сайты</h1>\n<p>Полезные материалы:</p>\n<a href=\"https://example.com\">Введение в HTML</a>\n<a href=\"https://example.org\">Примеры страниц</a>",
			solution: "<h1>Учусь создавать сайты</h1>\n<p>Полезные материалы:</p>\n<a href=\"https://example.com\">Введение в HTML</a>\n<a href=\"https://example.org\">Примеры страниц</a>"
		}
	]
};
function Lesson05Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ССЫЛКИ В HTML"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Элемент a и адрес href" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Ссылка помогает перейти на другую страницу или сайт. Для неё используют парный тег",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<a>" }),
							". Адрес перехода указывают в атрибуте ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ссылка на страницу" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<a href="https://example.com">Открыть сайт</a>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Текст между открывающим ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<a>" }),
							" и закрывающим ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "</a>" }),
							" ",
							"тегами — это подпись, на которую посетитель может нажать. Атрибут ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href" }),
							" ",
							"записывается внутри открывающего тега."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"В ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href" }),
							" можно указать полный адрес внешнего сайта или путь к другой странице проекта. Внешний адрес обычно начинается с ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "https://" }),
							", а путь внутри сайта ведёт к материалу, который находится в том же проекте."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Делай подпись ссылки понятной: посетителю должно быть ясно, куда она ведёт. В упражнениях используем только ссылку ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "a" }),
								" и её атрибут ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href" }),
								"."
							] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ССЫЛКА В ТЕКСТЕ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Ссылки внутри абзаца" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ссылку можно поставить прямо внутрь абзаца. Тогда она становится частью предложения, а окружающий текст объясняет, почему этот переход полезен." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ссылка в предложении" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<p>Я изучаю <a href="https://example.com">HTML</a>.</p>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Здесь ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<a>" }),
							" находится между открывающим и закрывающим тегами",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<p>" }),
							". Порядок элементов важен: ссылка должна быть внутри абзаца, если она относится к его предложению."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Подпись ссылки должна иметь смысл даже без окружающего предложения. Например, «Открыть справочник HTML» понятнее, чем «Нажми сюда»: так посетитель заранее понимает назначение перехода." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ЗАПОМНИ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "У ссылки две важные части" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<a>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Создаёт ссылку и содержит её текстовую подпись." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Задаёт адрес, на который ведёт ссылка." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Текст ссылки" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Объясняет посетителю, куда он перейдёт." })] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Тег ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<a>" }),
							" создаёт ссылку, атрибут ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "href" }),
							" задаёт её адрес, а текст внутри тега объясняет назначение. В практике соберём отдельные ссылки и ссылки внутри абзацев."
						] })]
					})]
				})]
			})
		]
	});
}
var lesson06Exercises = {
	practice: [
		{
			id: "lesson-06-practice-first-image",
			title: "Добавь изображение",
			description: "Изображение добавляют тегом <img>, а адрес файла записывают в атрибуте src.",
			requirements: [
				"Добавь изображение с помощью тега <img>.",
				"Укажи непустой адрес файла в атрибуте src.",
				"Добавь непустое описание изображения в атрибуте alt."
			],
			placeholder: "<img src=\"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Зелёные горы\">",
			solution: "<img src=\"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Зелёные горы\">",
			hint: "Укажи адрес в src, а короткое текстовое описание — в alt.",
			checks: [
				{
					type: "element",
					selector: "img",
					error: "Добавь изображение тегом <img>."
				},
				{
					type: "attribute",
					selector: "img",
					name: "src",
					nonEmpty: true,
					error: "Добавь адрес изображения в атрибут src."
				},
				{
					type: "attribute",
					selector: "img",
					name: "alt",
					nonEmpty: true,
					error: "Добавь описание изображения в атрибут alt."
				}
			]
		},
		{
			id: "lesson-06-practice-image-in-article",
			title: "Вставь изображение в статью",
			description: "Размести изображение в статье и добавь к нему заголовок и поясняющий абзац.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p>.",
				"Размести изображение <img> между заголовком и абзацем.",
				"Укажи для изображения непустые src и alt."
			],
			placeholder: "<h1>Прогулка в горах</h1>\n<img src=\"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&amp;fit=crop&amp;w=640&amp;q=80\" alt=\"Горная тропа\">\n<p>По тропе можно подняться к вершине.</p>",
			solution: "<h1>Прогулка в горах</h1>\n<img src=\"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&amp;fit=crop&amp;w=640&amp;q=80\" alt=\"Горная тропа среди деревьев\">\n<p>По тропе можно подняться к вершине и увидеть долину.</p>",
			hint: "Сначала заголовок, затем тег изображения, потом абзац с описанием.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "element",
					selector: "img",
					error: "Добавь изображение <img>."
				},
				{
					type: "attribute",
					selector: "img",
					name: "src",
					nonEmpty: true,
					error: "Укажи адрес изображения в src."
				},
				{
					type: "attribute",
					selector: "img",
					name: "alt",
					nonEmpty: true,
					error: "Добавь описание изображения в alt."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь поясняющий абзац."
				}
			]
		},
		{
			id: "lesson-06-practice-gallery",
			title: "Собери мини-галерею",
			description: "Добавь на страницу два изображения. У каждого должны быть свой адрес и текстовое описание.",
			requirements: [
				"Добавь заголовок <h1> для галереи.",
				"Добавь два изображения <img>.",
				"Для каждого изображения укажи непустые src и alt."
			],
			placeholder: "<h1>Галерея природы</h1>\n<img src=\"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Лес\">\n<img src=\"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Озеро\">",
			solution: "<h1>Галерея природы</h1>\n<img src=\"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Солнечный лес\">\n<img src=\"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Горное озеро\">",
			hint: "Не забудь добавить alt отдельно каждому тегу <img>.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок галереи <h1>."
				},
				{
					type: "element",
					selector: "img",
					count: 2,
					error: "Добавь два изображения <img>."
				},
				{
					type: "attribute",
					selector: "img",
					name: "src",
					nonEmpty: true,
					error: "Укажи адрес первому изображению в src."
				},
				{
					type: "attribute",
					selector: "img:nth-of-type(2)",
					name: "src",
					nonEmpty: true,
					error: "Укажи адрес второму изображению в src."
				},
				{
					type: "attribute",
					selector: "img",
					name: "alt",
					nonEmpty: true,
					error: "Добавь описание первому изображению в alt."
				},
				{
					type: "attribute",
					selector: "img:nth-of-type(2)",
					name: "alt",
					nonEmpty: true,
					error: "Добавь описание второму изображению в alt."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-06-homework-hobby",
			title: "Изображение моего увлечения",
			description: "Создай небольшую страницу о хобби и дополни её подходящим изображением.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p> о своём увлечении.",
				"Добавь изображение <img> с адресом в src.",
				"Опиши содержимое изображения в атрибуте alt."
			],
			placeholder: "<h1>Моё увлечение</h1>\n<img src=\"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Краски и кисти\">\n<p>В свободное время я рисую.</p>",
			solution: "<h1>Моё увлечение — рисование</h1>\n<img src=\"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Краски и кисти на столе\">\n<p>Мне нравится рисовать пейзажи и придумывать персонажей.</p>"
		},
		{
			id: "lesson-06-homework-pets",
			title: "Страница о животных",
			description: "Расскажи о любимом животном и добавь два изображения с описаниями.",
			requirements: [
				"Добавь заголовок <h1> и абзац с рассказом о животном.",
				"Добавь два тега <img> с адресами в src.",
				"У каждого изображения укажи подходящее описание alt."
			],
			placeholder: "<h1>Мои любимые животные</h1>\n<img src=\"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Кот\">\n<img src=\"https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Собака\">\n<p>Я люблю домашних животных.</p>",
			solution: "<h1>Мои любимые животные</h1>\n<img src=\"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Рыжий кот отдыхает\">\n<img src=\"https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Собака гуляет в парке\">\n<p>Мне нравятся добрые и любознательные животные.</p>"
		},
		{
			id: "lesson-06-homework-gallery",
			title: "Галерея мест",
			description: "Собери страницу-галерею с коротким вступлением и двумя изображениями.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p> о выбранных местах.",
				"Добавь два изображения с непустыми атрибутами src и alt.",
				"Сделай описание alt понятным для каждого изображения."
			],
			placeholder: "<h1>Места для прогулок</h1>\n<p>Я люблю бывать на природе.</p>\n<img src=\"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Лесная тропа\">\n<img src=\"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Берег озера\">",
			solution: "<h1>Места для прогулок</h1>\n<p>Здесь собраны места, где я люблю отдыхать.</p>\n<img src=\"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Тропа проходит через сосновый лес\">\n<img src=\"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80\" alt=\"Тихое озеро у гор\">"
		}
	]
};
function Lesson06Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ИЗОБРАЖЕНИЯ В HTML"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Тег img и адрес src" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Изображение добавляют тегом ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<img>" }),
						". Путь или адрес файла указывают в атрибуте ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src" }),
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Изображение на странице" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<img src="images/forest.jpg" alt="Лесная тропа">` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"В отличие от ссылок и большинства знакомых элементов, ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<img>" }),
						" не обрамляет текст и не имеет закрывающего тега. Информация об изображении передаётся его атрибутами."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Значение ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src" }),
						" может быть адресом файла в проекте, например",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "images/forest.jpg" }),
						". Проверь, что путь и имя файла написаны точно: если браузер не найдёт изображение по этому адресу, оно не появится на странице."
					] })
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ОПИСАНИЕ ИЗОБРАЖЕНИЯ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Зачем нужен alt" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Атрибут ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "alt" }),
						" содержит короткое описание того, что изображено. Он помогает понять содержание, если файл не загрузился, и используется программами чтения с экрана."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Описывай изображение по его смыслу в контексте страницы: не нужно начинать текст с «на картинке изображено». Если фотография украшает страницу и не добавляет важной информации, для неё используют пустой ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "alt" }),
						", чтобы вспомогательные технологии могли пропустить её."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code lesson-code-compact",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Адрес и описание" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<img src="images/cat.jpg" alt="Рыжий кот спит на кресле">` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"У каждого изображения указывай и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src" }),
							", и осмысленный ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "alt" }),
							". В практике используем только знакомые заголовки и абзацы, а также новый тег",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "img" }),
							" и его атрибуты."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Указывает путь или адрес файла изображения." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "alt" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Кратко описывает изображение для посетителя и программ чтения с экрана." })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Для изображения указывай источник ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src" }),
							" и осмысленное описание в",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "alt" }),
							"."
						] })]
					})
				]
			})]
		})]
	});
}
var lesson07Exercises = {
	practice: [
		{
			id: "lesson-07-practice-unordered-list",
			title: "Собери маркированный список",
			description: "Когда порядок пунктов не важен, используй список <ul>. Каждый его пункт записывается внутри <li>.",
			requirements: [
				"Создай список <ul>.",
				"Добавь внутрь списка три пункта <li>.",
				"Заполни каждый пункт текстом."
			],
			placeholder: "<ul>\n  <li>Первый пункт</li>\n  <li>Второй пункт</li>\n  <li>Третий пункт</li>\n</ul>",
			solution: "<ul>\n  <li>Книга</li>\n  <li>Тетрадь</li>\n  <li>Ручка</li>\n</ul>",
			hint: "Сначала открой <ul>, затем добавь в него отдельные элементы <li> и закрой список.",
			checks: [
				{
					type: "element",
					selector: "ul",
					error: "Добавь маркированный список <ul>."
				},
				{
					type: "element",
					selector: "ul > li",
					count: 3,
					error: "Добавь три пункта <li>."
				},
				{
					type: "elementText",
					selector: "ul > li",
					minLength: 1,
					error: "Заполни каждый пункт списка текстом."
				}
			]
		},
		{
			id: "lesson-07-practice-ordered-list",
			title: "Расставь шаги по порядку",
			description: "Для шагов, у которых важна последовательность, подойдёт нумерованный список <ol>.",
			requirements: [
				"Создай нумерованный список <ol>.",
				"Добавь три пункта <li> с шагами.",
				"Каждый пункт должен содержать текст."
			],
			placeholder: "<ol>\n  <li>Первый шаг</li>\n  <li>Второй шаг</li>\n  <li>Третий шаг</li>\n</ol>",
			solution: "<ol>\n  <li>Открой редактор</li>\n  <li>Напиши HTML</li>\n  <li>Проверь страницу</li>\n</ol>",
			hint: "Используй <ol> для всего списка, а каждый шаг помести в отдельный <li>.",
			checks: [
				{
					type: "element",
					selector: "ol",
					error: "Создай нумерованный список <ol>."
				},
				{
					type: "element",
					selector: "ol > li",
					count: 3,
					error: "Добавь три шага в элементах <li>."
				},
				{
					type: "elementText",
					selector: "ol > li",
					minLength: 1,
					error: "Напиши текст для каждого шага."
				}
			]
		},
		{
			id: "lesson-07-practice-page-lists",
			title: "Добавь списки на страницу",
			description: "Используй заголовок, абзац и два вида списков: один для набора вещей, второй для последовательных действий.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p>.",
				"Составь маркированный список <ul> с двумя пунктами.",
				"Составь нумерованный список <ol> с двумя пунктами."
			],
			placeholder: "<h1>Готовлюсь к уроку</h1>\n<p>Сначала соберу нужные вещи.</p>\n<ul>\n  <li>Тетрадь</li>\n  <li>Ручка</li>\n</ul>\n<ol>\n  <li>Открою урок</li>\n  <li>Выполню задания</li>\n</ol>",
			solution: "<h1>Готовлюсь к уроку</h1>\n<p>Сначала соберу нужные вещи.</p>\n<ul>\n  <li>Тетрадь</li>\n  <li>Ручка</li>\n</ul>\n<ol>\n  <li>Открою урок</li>\n  <li>Выполню задания</li>\n</ol>",
			hint: "У каждого вида списка свой контейнер: <ul> для пунктов без порядка, <ol> — для шагов.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок страницы <h1>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь поясняющий абзац <p>."
				},
				{
					type: "element",
					selector: "ul > li",
					count: 2,
					error: "Добавь два пункта в <ul>."
				},
				{
					type: "element",
					selector: "ol > li",
					count: 2,
					error: "Добавь два пункта в <ol>."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-07-homework-shopping",
			title: "Список покупок",
			description: "Создай список нужных покупок и добавь к нему заголовок с пояснением.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p>.",
				"Создай маркированный список <ul> минимум с тремя пунктами <li>.",
				"Заполни пункты названиями покупок."
			],
			placeholder: "<h1>Список покупок</h1>\n<p>Что нужно купить:</p>\n<ul>\n  <li>Хлеб</li>\n  <li>Молоко</li>\n  <li>Яблоки</li>\n</ul>",
			solution: "<h1>Список покупок</h1>\n<p>Что нужно купить:</p>\n<ul>\n  <li>Хлеб</li>\n  <li>Молоко</li>\n  <li>Яблоки</li>\n</ul>"
		},
		{
			id: "lesson-07-homework-recipe",
			title: "Рецепт по шагам",
			description: "Опиши простой рецепт, перечислив продукты и порядок приготовления.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p> о блюде.",
				"В <ul> перечисли не менее двух ингредиентов.",
				"В <ol> опиши не менее двух шагов приготовления."
			],
			placeholder: "<h1>Фруктовый салат</h1>\n<p>Простой десерт из свежих фруктов.</p>\n<ul>\n  <li>Яблоко</li>\n  <li>Банан</li>\n</ul>\n<ol>\n  <li>Нарежь фрукты</li>\n  <li>Перемешай их в миске</li>\n</ol>",
			solution: "<h1>Фруктовый салат</h1>\n<p>Простой десерт из свежих фруктов.</p>\n<ul>\n  <li>Яблоко</li>\n  <li>Банан</li>\n</ul>\n<ol>\n  <li>Нарежь фрукты</li>\n  <li>Перемешай их в миске</li>\n</ol>"
		},
		{
			id: "lesson-07-homework-plans",
			title: "План на выходной",
			description: "Составь страницу с делами на выходной и подготовь всё необходимое.",
			requirements: [
				"Добавь заголовок <h1> и абзац <p>.",
				"Сделай нумерованный список <ol> из трёх дел по порядку.",
				"Добавь маркированный список <ul> из двух нужных вещей."
			],
			placeholder: "<h1>Мой выходной</h1>\n<p>План на субботу:</p>\n<ol>\n  <li>Позавтракать</li>\n  <li>Погулять в парке</li>\n  <li>Прочитать книгу</li>\n</ol>\n<ul>\n  <li>Книга</li>\n  <li>Зонт</li>\n</ul>",
			solution: "<h1>Мой выходной</h1>\n<p>План на субботу:</p>\n<ol>\n  <li>Позавтракать</li>\n  <li>Погулять в парке</li>\n  <li>Прочитать книгу</li>\n</ol>\n<ul>\n  <li>Книга</li>\n  <li>Зонт</li>\n</ul>"
		}
	]
};
function Lesson07Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПЕРЕЧИСЛЕНИЕ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Маркированный список ul" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Если порядок перечисления не важен, используй контейнер ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ul>" }),
							". Каждый пункт списка помещается в отдельный элемент ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<li>" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Список вещей" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<ul>
  <li>Книга</li>
  <li>Тетрадь</li>
  <li>Ручка</li>
</ul>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Открывающий и закрывающий ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ul>" }),
							" задают границы списка. Внутри них находятся элементы ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<li>" }),
							" с текстом каждого пункта."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Маркированный список подходит для набора равнозначных элементов: например, списка покупок или необходимых материалов. Поменяв пункты местами, ты не изменишь их смысл, поэтому нумерация здесь не нужна." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ПОСЛЕДОВАТЕЛЬНОСТЬ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Нумерованный список ol" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Для шагов или пунктов, порядок которых важен, используй контейнер",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ol>" }),
							". Пункты в нём оформляются тем же тегом ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<li>" }),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Шаги по порядку" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<ol>
  <li>Открой редактор</li>
  <li>Напиши код</li>
  <li>Проверь страницу</li>
</ol>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Запомни: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "ul" }),
								" — список без заданного порядка, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "ol" }),
								" — список с порядком, а ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "li" }),
								" — отдельный пункт. В практике используем только эти теги, заголовки и абзацы."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Нумерованный список удобен для инструкции, рецепта или любого перечня шагов: порядок пунктов показывает последовательность действий. Браузер формирует номера сам, поэтому не нужно вручную вписывать цифры в текст каждого пункта." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "СТРУКТУРА СПИСКА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Каждый пункт — отдельный li" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ul>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Создаёт список, в котором порядок пунктов не важен." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ol>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Создаёт список с важной последовательностью." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<li>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Оборачивает каждый отдельный пункт списка." })] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Не размещай текст пункта прямо внутри ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ul>" }),
							" или",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<ol>" }),
							". Каждый пункт оборачивай в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<li>" }),
							"."
						] })]
					})]
				})]
			})
		]
	});
}
var lesson08Exercises = {
	practice: [
		{
			id: "lesson-08-practice-simple-table",
			title: "Создай простую таблицу",
			description: "Таблица состоит из строк <tr> и ячеек. Для ячеек-заголовков используй <th>, для обычных данных — <td>.",
			requirements: [
				"Создай таблицу внутри <table>.",
				"Добавь строку заголовков <tr> с двумя ячейками <th>.",
				"Добавь строку данных с двумя ячейками <td>."
			],
			placeholder: "<table>\n  <tr>\n    <th>Имя</th>\n    <th>Город</th>\n  </tr>\n  <tr>\n    <td>Анна</td>\n    <td>Казань</td>\n  </tr>\n</table>",
			solution: "<table>\n  <tr>\n    <th>Имя</th>\n    <th>Город</th>\n  </tr>\n  <tr>\n    <td>Анна</td>\n    <td>Казань</td>\n  </tr>\n</table>",
			hint: "Каждую строку оберни в <tr>, а значения в строке — в <th> или <td>.",
			checks: [
				{
					type: "element",
					selector: "table",
					error: "Добавь таблицу <table>."
				},
				{
					type: "element",
					selector: "table tr",
					count: 2,
					error: "Добавь строку заголовков и строку данных."
				},
				{
					type: "element",
					selector: "table th",
					count: 2,
					error: "Добавь две ячейки заголовков <th>."
				},
				{
					type: "element",
					selector: "table td",
					count: 2,
					error: "Добавь две ячейки данных <td>."
				},
				{
					type: "elementText",
					selector: "table th, table td",
					minLength: 1,
					error: "Заполни каждую ячейку текстом."
				}
			]
		},
		{
			id: "lesson-08-practice-books-table",
			title: "Таблица любимых книг",
			description: "Сделай таблицу с заголовками и двумя строками информации о книгах.",
			requirements: [
				"Добавь таблицу <table> и строку заголовков с двумя ячейками <th>.",
				"Добавь две строки <tr> с данными в ячейках <td>.",
				"Заполни все ячейки текстом."
			],
			placeholder: "<table>\n  <tr>\n    <th>Книга</th>\n    <th>Автор</th>\n  </tr>\n  <tr>\n    <td>Маленький принц</td>\n    <td>Антуан де Сент-Экзюпери</td>\n  </tr>\n  <tr>\n    <td>Хоббит</td>\n    <td>Джон Толкин</td>\n  </tr>\n</table>",
			solution: "<table>\n  <tr>\n    <th>Книга</th>\n    <th>Автор</th>\n  </tr>\n  <tr>\n    <td>Маленький принц</td>\n    <td>Антуан де Сент-Экзюпери</td>\n  </tr>\n  <tr>\n    <td>Хоббит</td>\n    <td>Джон Толкин</td>\n  </tr>\n</table>",
			hint: "В первой строке размести названия столбцов в <th>, а данные — в следующих строках с <td>.",
			checks: [
				{
					type: "element",
					selector: "table",
					error: "Создай таблицу <table>."
				},
				{
					type: "element",
					selector: "table tr",
					count: 3,
					error: "Добавь строку заголовков и две строки книг."
				},
				{
					type: "element",
					selector: "table th",
					count: 2,
					error: "Добавь два заголовка столбцов <th>."
				},
				{
					type: "element",
					selector: "table td",
					count: 4,
					error: "Добавь четыре ячейки данных <td>."
				},
				{
					type: "elementText",
					selector: "table th, table td",
					minLength: 1,
					error: "Заполни заголовки и ячейки таблицы."
				}
			]
		},
		{
			id: "lesson-08-practice-schedule",
			title: "Собери таблицу расписания",
			description: "Объедини заголовок страницы и таблицу расписания с тремя занятиями и двумя столбцами.",
			requirements: [
				"Добавь заголовок страницы <h1>.",
				"Создай таблицу с заголовками столбцов «Время» и «Занятие».",
				"Добавь три строки с данными, используя <tr> и <td>."
			],
			placeholder: "<h1>Моё расписание</h1>\n<table>\n  <tr>\n    <th>Время</th>\n    <th>Занятие</th>\n  </tr>\n  <tr>\n    <td>09:00</td>\n    <td>Чтение</td>\n  </tr>\n  <tr>\n    <td>11:00</td>\n    <td>Прогулка</td>\n  </tr>\n  <tr>\n    <td>14:00</td>\n    <td>Учёба</td>\n  </tr>\n</table>",
			solution: "<h1>Моё расписание</h1>\n<table>\n  <tr>\n    <th>Время</th>\n    <th>Занятие</th>\n  </tr>\n  <tr>\n    <td>09:00</td>\n    <td>Чтение</td>\n  </tr>\n  <tr>\n    <td>11:00</td>\n    <td>Прогулка</td>\n  </tr>\n  <tr>\n    <td>14:00</td>\n    <td>Учёба</td>\n  </tr>\n</table>",
			hint: "В таблице должно быть четыре строки: одна с заголовками и три с расписанием.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "element",
					selector: "table",
					error: "Добавь таблицу <table>."
				},
				{
					type: "element",
					selector: "table tr",
					count: 4,
					error: "Добавь одну строку заголовков и три строки расписания."
				},
				{
					type: "element",
					selector: "table th",
					count: 2,
					error: "Добавь заголовки «Время» и «Занятие» в <th>."
				},
				{
					type: "element",
					selector: "table td",
					count: 6,
					error: "Заполни три строки расписания двумя ячейками <td>."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-08-homework-courses",
			title: "Мои учебные предметы",
			description: "Составь таблицу предметов и дней, когда ты их изучаешь.",
			requirements: [
				"Создай таблицу с заголовками «Предмет» и «День».",
				"Добавь минимум две строки с данными.",
				"Каждую строку и ячейку оберни в соответствующие теги."
			],
			placeholder: "<table>\n  <tr>\n    <th>Предмет</th>\n    <th>День</th>\n  </tr>\n  <tr>\n    <td>HTML</td>\n    <td>Понедельник</td>\n  </tr>\n  <tr>\n    <td>Математика</td>\n    <td>Среда</td>\n  </tr>\n</table>",
			solution: "<table>\n  <tr>\n    <th>Предмет</th>\n    <th>День</th>\n  </tr>\n  <tr>\n    <td>HTML</td>\n    <td>Понедельник</td>\n  </tr>\n  <tr>\n    <td>Математика</td>\n    <td>Среда</td>\n  </tr>\n</table>"
		},
		{
			id: "lesson-08-homework-weather",
			title: "Погода на неделю",
			description: "Представь прогноз погоды в виде таблицы с днями и температурой.",
			requirements: [
				"Добавь заголовок <h1> и таблицу <table>.",
				"Создай два столбца с заголовками в ячейках <th>.",
				"Добавь не менее трёх строк данных в ячейках <td>."
			],
			placeholder: "<h1>Погода на неделю</h1>\n<table>\n  <tr>\n    <th>День</th>\n    <th>Температура</th>\n  </tr>\n  <tr>\n    <td>Понедельник</td>\n    <td>+18 °C</td>\n  </tr>\n  <tr>\n    <td>Вторник</td>\n    <td>+20 °C</td>\n  </tr>\n  <tr>\n    <td>Среда</td>\n    <td>+17 °C</td>\n  </tr>\n</table>",
			solution: "<h1>Погода на неделю</h1>\n<table>\n  <tr>\n    <th>День</th>\n    <th>Температура</th>\n  </tr>\n  <tr>\n    <td>Понедельник</td>\n    <td>+18 °C</td>\n  </tr>\n  <tr>\n    <td>Вторник</td>\n    <td>+20 °C</td>\n  </tr>\n  <tr>\n    <td>Среда</td>\n    <td>+17 °C</td>\n  </tr>\n</table>"
		},
		{
			id: "lesson-08-homework-catalog",
			title: "Небольшой каталог",
			description: "Придумай каталог своих любимых вещей и представь его в виде HTML-таблицы.",
			requirements: [
				"Добавь заголовок <h1> над таблицей.",
				"Добавь два заголовка столбцов в элементах <th>.",
				"Добавь минимум три строки с данными в элементах <td>."
			],
			placeholder: "<h1>Любимые фильмы</h1>\n<table>\n  <tr>\n    <th>Название</th>\n    <th>Жанр</th>\n  </tr>\n  <tr>\n    <td>Планета Земля</td>\n    <td>Документальный</td>\n  </tr>\n  <tr>\n    <td>Путешествие</td>\n    <td>Приключения</td>\n  </tr>\n  <tr>\n    <td>Космос</td>\n    <td>Научный</td>\n  </tr>\n</table>",
			solution: "<h1>Любимые фильмы</h1>\n<table>\n  <tr>\n    <th>Название</th>\n    <th>Жанр</th>\n  </tr>\n  <tr>\n    <td>Планета Земля</td>\n    <td>Документальный</td>\n  </tr>\n  <tr>\n    <td>Путешествие</td>\n    <td>Приключения</td>\n  </tr>\n  <tr>\n    <td>Космос</td>\n    <td>Научный</td>\n  </tr>\n</table>"
		}
	]
};
function Lesson08Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "ДАННЫЕ В СТРОКАХ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Строки и ячейки таблицы" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Таблица начинается с тега ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<table>" }),
							". Каждую её строку создают тегом",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<tr>" }),
							", а внутри строки размещают ячейки."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Строка таблицы" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<table>
  <tr>
    <td>Анна</td>
    <td>Казань</td>
  </tr>
</table>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Тег ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<td>" }),
							" обозначает обычную ячейку с данными. Каждая ячейка должна находиться внутри строки ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<tr>" }),
							", а строки — внутри таблицы."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Таблица полезна, когда нужно сравнить связанные значения по строкам и столбцам: например, имя и город для каждого человека. Старайся располагать одинаковые виды данных в одном и том же столбце, чтобы таблицу было легко читать." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "НАЗВАНИЯ СТОЛБЦОВ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Заголовочные ячейки th" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Для ячеек, которые обозначают заголовки столбцов или строк, используют тег",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<th>" }),
							". Он помогает понять, к какому заголовку относятся данные."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Таблица с заголовками" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<table>
  <tr>
    <th>Имя</th>
    <th>Город</th>
  </tr>
  <tr>
    <td>Анна</td>
    <td>Казань</td>
  </tr>
</table>` }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Запомни структуру: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "table" }),
								" содержит строки ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "tr" }),
								", строки — заголовки ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "th" }),
								" или ячейки данных ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "td" }),
								". В практике собираем только такие таблицы с уже знакомыми заголовками."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Заголовочная ячейка ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "th" }),
							" не просто выглядит как название: она помогает связать данные с их заголовками, в том числе при чтении таблицы вспомогательными технологиями. Используй таблицы для данных, а не для расположения блоков страницы."
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: "АККУРАТНАЯ СТРУКТУРА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Не пропускай строки" })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<table>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Оборачивает всю таблицу." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<tr>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Создаёт отдельную строку." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<th> и <td>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Обозначают заголовочную ячейку и ячейку с данными." })] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Таблица содержит строки ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "tr" }),
							", а каждая строка — заголовочные ячейки",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "th" }),
							" или ячейки данных ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "td" }),
							"."
						] })]
					})]
				})]
			})
		]
	});
}
var lesson09Exercises = {
	practice: [
		{
			id: "lesson-09-practice-text-field",
			title: "Создай поле для имени",
			description: "Форма <form> объединяет элементы ввода. Поле <input> с типом text принимает короткий текст.",
			requirements: [
				"Добавь контейнер формы <form>.",
				"Добавь подпись <label> с текстом «Имя».",
				"Добавь текстовое поле <input type=\"text\">."
			],
			placeholder: "<form>\n  <label for=\"name\">Имя</label>\n  <input id=\"name\" type=\"text\">\n</form>",
			solution: "<form>\n  <label for=\"name\">Имя</label>\n  <input id=\"name\" type=\"text\">\n</form>",
			hint: "Помести label и input внутрь form, укажи полю атрибут type=\"text\".",
			checks: [
				{
					type: "element",
					selector: "form",
					error: "Добавь форму <form>."
				},
				{
					type: "elementText",
					selector: "form label",
					minLength: 2,
					error: "Добавь подпись поля <label>."
				},
				{
					type: "attribute",
					selector: "form input",
					name: "type",
					value: "text",
					error: "Добавь текстовое поле <input type=\"text\">."
				}
			]
		},
		{
			id: "lesson-09-practice-email",
			title: "Добавь поле электронной почты",
			description: "Для ввода электронной почты укажи type=\"email\". Свяжи подпись с полем через одинаковые for и id.",
			requirements: [
				"Добавь форму <form>.",
				"Добавь подпись «Электронная почта» с атрибутом for.",
				"Добавь поле <input type=\"email\"> и свяжи его id с for подписи."
			],
			placeholder: "<form>\n  <label for=\"email\">Электронная почта</label>\n  <input id=\"email\" type=\"email\">\n</form>",
			solution: "<form>\n  <label for=\"email\">Электронная почта</label>\n  <input id=\"email\" type=\"email\">\n</form>",
			hint: "Значение for у label и значение id у input должны совпадать.",
			checks: [
				{
					type: "element",
					selector: "form",
					error: "Добавь форму <form>."
				},
				{
					type: "elementText",
					selector: "form label",
					minLength: 5,
					error: "Добавь понятную подпись поля."
				},
				{
					type: "attribute",
					selector: "form label",
					name: "for",
					nonEmpty: true,
					error: "Укажи атрибут for у подписи."
				},
				{
					type: "attribute",
					selector: "form input",
					name: "type",
					value: "email",
					error: "Укажи полю тип email."
				},
				{
					type: "attribute",
					selector: "form input[type=\"email\"]",
					name: "id",
					nonEmpty: true,
					error: "Добавь полю id, совпадающий с for подписи."
				}
			]
		},
		{
			id: "lesson-09-practice-feedback-form",
			title: "Собери форму обратной связи",
			description: "Собери форму из двух подписанных полей: для имени и электронной почты.",
			requirements: [
				"Добавь форму <form> и заголовок <h1>.",
				"Добавь два элемента <label> с подписями полей.",
				"Добавь поле text и поле email, связав каждое с подписью через for и id."
			],
			placeholder: "<h1>Связаться со мной</h1>\n<form>\n  <label for=\"name\">Имя</label>\n  <input id=\"name\" type=\"text\">\n  <label for=\"email\">Электронная почта</label>\n  <input id=\"email\" type=\"email\">\n</form>",
			solution: "<h1>Связаться со мной</h1>\n<form>\n  <label for=\"name\">Имя</label>\n  <input id=\"name\" type=\"text\">\n  <label for=\"email\">Электронная почта</label>\n  <input id=\"email\" type=\"email\">\n</form>",
			hint: "Для двух полей используй разные id и соответствующие значения for.",
			checks: [
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок формы <h1>."
				},
				{
					type: "element",
					selector: "form",
					error: "Добавь форму <form>."
				},
				{
					type: "elementText",
					selector: "form label",
					minLength: 2,
					error: "Добавь подписи для полей."
				},
				{
					type: "element",
					selector: "form input[type=\"text\"]",
					error: "Добавь текстовое поле для имени."
				},
				{
					type: "element",
					selector: "form input[type=\"email\"]",
					error: "Добавь поле для электронной почты."
				},
				{
					type: "attribute",
					selector: "form input[type=\"text\"]",
					name: "id",
					nonEmpty: true,
					error: "Свяжи текстовое поле с подписью через id и for."
				},
				{
					type: "attribute",
					selector: "form input[type=\"email\"]",
					name: "id",
					nonEmpty: true,
					error: "Свяжи поле электронной почты с подписью через id и for."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-09-homework-profile",
			title: "Форма профиля",
			description: "Создай форму, в которой посетитель сможет указать имя и электронную почту.",
			requirements: [
				"Добавь заголовок <h1> и форму <form>.",
				"Добавь подписанные поля text и email.",
				"Свяжи подписи с полями с помощью for и id."
			],
			placeholder: "<h1>Мой профиль</h1>\n<form>\n  <label for=\"name\">Имя</label>\n  <input id=\"name\" type=\"text\">\n  <label for=\"email\">Электронная почта</label>\n  <input id=\"email\" type=\"email\">\n</form>",
			solution: "<h1>Мой профиль</h1>\n<form>\n  <label for=\"name\">Имя</label>\n  <input id=\"name\" type=\"text\">\n  <label for=\"email\">Электронная почта</label>\n  <input id=\"email\" type=\"email\">\n</form>"
		},
		{
			id: "lesson-09-homework-contact",
			title: "Контактная форма",
			description: "Собери простую контактную форму с полями для имени и адреса электронной почты.",
			requirements: [
				"Добавь форму <form> и заголовок <h1>.",
				"Добавь два поля с type=\"text\" и type=\"email\".",
				"Добавь к каждому полю понятную подпись <label>."
			],
			placeholder: "<h1>Контакты</h1>\n<form>\n  <label for=\"visitor-name\">Ваше имя</label>\n  <input id=\"visitor-name\" type=\"text\">\n  <label for=\"visitor-email\">Ваша почта</label>\n  <input id=\"visitor-email\" type=\"email\">\n</form>",
			solution: "<h1>Контакты</h1>\n<form>\n  <label for=\"visitor-name\">Ваше имя</label>\n  <input id=\"visitor-name\" type=\"text\">\n  <label for=\"visitor-email\">Ваша почта</label>\n  <input id=\"visitor-email\" type=\"email\">\n</form>"
		},
		{
			id: "lesson-09-homework-registration",
			title: "Форма участника клуба",
			description: "Сделай форму для нового участника клуба: имя и электронная почта.",
			requirements: [
				"Добавь заголовок и форму.",
				"Добавь подписанные поля для имени и электронной почты.",
				"Используй type=\"text\" и type=\"email\", связав label с полями."
			],
			placeholder: "<h1>Клуб читателей</h1>\n<form>\n  <label for=\"member\">Имя участника</label>\n  <input id=\"member\" type=\"text\">\n  <label for=\"member-email\">Электронная почта</label>\n  <input id=\"member-email\" type=\"email\">\n</form>",
			solution: "<h1>Клуб читателей</h1>\n<form>\n  <label for=\"member\">Имя участника</label>\n  <input id=\"member\" type=\"text\">\n  <label for=\"member-email\">Электронная почта</label>\n  <input id=\"member-email\" type=\"email\">\n</form>"
		}
	]
};
function Lesson09Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileInput, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ВВОД ДАННЫХ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Форма и текстовое поле" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Форма объединяет элементы для ввода данных. Для неё используют контейнер",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<form>" }),
						", а для короткого текста — элемент ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<input>" }),
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Поле для имени" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<form>
  <label for="name">Имя</label>
  <input id="name" type="text">
</form>` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Атрибут ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "type" }),
						" задаёт вид поля. Значение ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "text" }),
						" подходит для обычного текста. Поле ввода — одиночный тег, ему не нужны закрывающие теги."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Форма объединяет связанные поля в одну область, чтобы посетителю было понятно, какие данные относятся к одной задаче. Для адреса электронной почты подходит",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "type=\"email\"" }),
						": браузер распознаёт назначение поля и может предложить подходящую клавиатуру на мобильном устройстве."
					] })
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ПОДПИСИ ПОЛЕЙ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Свяжи label и input" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Элемент ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<label>" }),
						" объясняет, что вводить в поле. Чтобы связать подпись с полем, укажи в ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "for" }),
						" подписи то же значение, что и в ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id" }),
						" поля."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code lesson-code-compact",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Подписанное поле электронной почты" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<label for="email">Электронная почта</label>
<input id="email" type="email">` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Значение ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "email" }),
						" подсказывает браузеру, что в поле вводят адрес электронной почты. Связанная подпись делает форму понятнее и удобнее."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Значение ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id" }),
						" должно быть уникальным на странице, а значение ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "for" }),
						" ",
						"— точно ему соответствовать. Благодаря этой связи нажатие на подпись переводит фокус к нужному полю, что особенно удобно на небольших экранах."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "label" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Объясняет, что нужно ввести в поле." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "for и id" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Связывают подпись с конкретным полем ввода." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Задаёт вид поля, например обычный текст или электронную почту." })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"В практике используем ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "form" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "label" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "input" }),
							" и атрибуты ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "type" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "for" }),
							" — только то, что разобрали в теории."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Свяжи ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "label" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "input" }),
							" одинаковым значением в ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "for" }),
							" ",
							"и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "id" }),
							", а нужный тип поля задай через ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "type" }),
							"."
						] })]
					})
				]
			})]
		})]
	});
}
var lesson10Exercises = {
	practice: [
		{
			id: "lesson-10-practice-page-regions",
			title: "Разметь части страницы",
			description: "Семантические теги описывают назначение частей страницы. Используй header для верхней части, main для основного содержимого и footer для нижней.",
			requirements: [
				"Добавь контейнер <header> с заголовком <h1>.",
				"Добавь основной раздел <main> с абзацем <p>.",
				"Добавь нижнюю часть страницы <footer> с коротким текстом."
			],
			placeholder: "<header>\n  <h1>Моя страница</h1>\n</header>\n<main>\n  <p>Основное содержимое страницы.</p>\n</main>\n<footer>\n  Контактная информация\n</footer>",
			solution: "<header>\n  <h1>Моя страница</h1>\n</header>\n<main>\n  <p>Основное содержимое страницы.</p>\n</main>\n<footer>\n  Контактная информация\n</footer>",
			hint: "Помести заголовок в header, основное содержимое в main, а заключительный текст в footer.",
			checks: [
				{
					type: "element",
					selector: "header",
					error: "Добавь верхнюю часть страницы <header>."
				},
				{
					type: "heading",
					heading: "h1",
					error: "Добавь заголовок <h1>."
				},
				{
					type: "element",
					selector: "main",
					error: "Добавь основную часть <main>."
				},
				{
					type: "paragraphs",
					count: 1,
					minLength: 8,
					error: "Добавь абзац в основной раздел."
				},
				{
					type: "element",
					selector: "footer",
					error: "Добавь нижнюю часть страницы <footer>."
				},
				{
					type: "elementText",
					selector: "footer",
					minLength: 3,
					error: "Добавь текст в footer."
				}
			]
		},
		{
			id: "lesson-10-practice-sections",
			title: "Раздели статью на секции",
			description: "Внутри основного содержимого тег section обозначает самостоятельный тематический раздел.",
			requirements: [
				"Добавь заголовок страницы <h1> внутри <header>.",
				"Размести основной материал внутри <main>.",
				"Добавь в main две секции <section>, каждая с заголовком <h2> и абзацем <p>."
			],
			placeholder: "<header><h1>Мой город</h1></header>\n<main>\n  <section>\n    <h2>Парки</h2>\n    <p>В городе много зелёных парков.</p>\n  </section>\n  <section>\n    <h2>Музеи</h2>\n    <p>В музеях можно узнать историю города.</p>\n  </section>\n</main>",
			solution: "<header><h1>Мой город</h1></header>\n<main>\n  <section>\n    <h2>Парки</h2>\n    <p>В городе много зелёных парков.</p>\n  </section>\n  <section>\n    <h2>Музеи</h2>\n    <p>В музеях можно узнать историю города.</p>\n  </section>\n</main>",
			hint: "Каждую тему оберни в отдельный section и помести обе секции внутрь main.",
			checks: [
				{
					type: "element",
					selector: "header h1",
					error: "Добавь заголовок страницы в <header>."
				},
				{
					type: "element",
					selector: "main",
					error: "Добавь основное содержимое <main>."
				},
				{
					type: "element",
					selector: "main > section",
					count: 2,
					error: "Добавь две секции внутрь main."
				},
				{
					type: "element",
					selector: "main > section h2",
					count: 2,
					error: "Добавь заголовок <h2> в каждую секцию."
				},
				{
					type: "element",
					selector: "main > section p",
					count: 2,
					error: "Добавь абзац <p> в каждую секцию."
				}
			]
		},
		{
			id: "lesson-10-practice-semantic-page",
			title: "Собери семантическую страницу",
			description: "Собери простую страницу о хобби: шапка, основная часть с двумя тематическими секциями и подвал.",
			requirements: [
				"Добавь <header> с главным заголовком <h1>.",
				"Внутри <main> создай две секции <section> с заголовками <h2> и абзацами.",
				"Добавь <footer> с завершающей информацией."
			],
			placeholder: "<header><h1>Моё хобби — чтение</h1></header>\n<main>\n  <section><h2>Любимые книги</h2><p>Мне нравятся приключенческие истории.</p></section>\n  <section><h2>Когда я читаю</h2><p>Обычно я читаю по вечерам.</p></section>\n</main>\n<footer>Спасибо за визит!</footer>",
			solution: "<header><h1>Моё хобби — чтение</h1></header>\n<main>\n  <section><h2>Любимые книги</h2><p>Мне нравятся приключенческие истории.</p></section>\n  <section><h2>Когда я читаю</h2><p>Обычно я читаю по вечерам.</p></section>\n</main>\n<footer>Спасибо за визит!</footer>",
			hint: "Проверь вложенность: section должны быть внутри main, а footer находится после main.",
			checks: [
				{
					type: "element",
					selector: "header h1",
					error: "Добавь главный заголовок в header."
				},
				{
					type: "element",
					selector: "main",
					error: "Добавь основной контейнер main."
				},
				{
					type: "element",
					selector: "main > section",
					count: 2,
					error: "Добавь две секции внутрь main."
				},
				{
					type: "element",
					selector: "main > section h2",
					count: 2,
					error: "Добавь заголовки для обеих секций."
				},
				{
					type: "element",
					selector: "main > section p",
					count: 2,
					error: "Добавь поясняющие абзацы в обе секции."
				},
				{
					type: "element",
					selector: "footer",
					error: "Добавь footer после основного содержимого."
				},
				{
					type: "elementText",
					selector: "footer",
					minLength: 3,
					error: "Добавь завершающий текст в footer."
				}
			]
		}
	],
	homework: [
		{
			id: "lesson-10-homework-profile",
			title: "Семантический профиль",
			description: "Оформи страницу профиля смысловыми частями.",
			requirements: [
				"Добавь <header> с главным заголовком <h1>.",
				"Внутри <main> размести секцию <section> с подзаголовком <h2> и абзацем.",
				"Добавь <footer> с завершающей информацией."
			],
			placeholder: "<header><h1>Обо мне</h1></header>\n<main>\n  <section>\n    <h2>Мои интересы</h2>\n    <p>Я люблю изучать веб-разработку.</p>\n  </section>\n</main>\n<footer>Моя страница</footer>",
			solution: "<header><h1>Обо мне</h1></header>\n<main>\n  <section>\n    <h2>Мои интересы</h2>\n    <p>Я люблю изучать веб-разработку.</p>\n  </section>\n</main>\n<footer>Моя страница</footer>"
		},
		{
			id: "lesson-10-homework-travel",
			title: "Страница о путешествии",
			description: "Расскажи о поездке, разделив материал на смысловые части.",
			requirements: [
				"Создай <header> с заголовком страницы.",
				"В <main> помести две секции <section>, у каждой должны быть <h2> и <p>.",
				"Заверши страницу элементом <footer>."
			],
			placeholder: "<header><h1>Поездка к морю</h1></header>\n<main>\n  <section><h2>Дорога</h2><p>Мы отправились в путь рано утром.</p></section>\n  <section><h2>Побережье</h2><p>На берегу мы гуляли и отдыхали.</p></section>\n</main>\n<footer>Путешествие, которое запомнилось</footer>",
			solution: "<header><h1>Поездка к морю</h1></header>\n<main>\n  <section><h2>Дорога</h2><p>Мы отправились в путь рано утром.</p></section>\n  <section><h2>Побережье</h2><p>На берегу мы гуляли и отдыхали.</p></section>\n</main>\n<footer>Путешествие, которое запомнилось</footer>"
		},
		{
			id: "lesson-10-homework-hobby",
			title: "Моя тематическая страница",
			description: "Придумай тему страницы и собери её из шапки, тематических секций и подвала.",
			requirements: [
				"Добавь <header> с <h1>.",
				"Внутри <main> создай две тематические секции с заголовками и абзацами.",
				"Добавь <footer> с коротким заключением."
			],
			placeholder: "<header><h1>Мир растений</h1></header>\n<main>\n  <section><h2>Комнатные цветы</h2><p>Растения украшают комнату.</p></section>\n  <section><h2>Уход</h2><p>Цветам нужны свет и вода.</p></section>\n</main>\n<footer>Берегите природу</footer>",
			solution: "<header><h1>Мир растений</h1></header>\n<main>\n  <section><h2>Комнатные цветы</h2><p>Растения украшают комнату.</p></section>\n  <section><h2>Уход</h2><p>Цветам нужны свет и вода.</p></section>\n</main>\n<footer>Берегите природу</footer>"
		}
	]
};
function Lesson10Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutTemplate, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "СМЫСЛОВЫЕ ОБЛАСТИ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Шапка, основная часть и подвал" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Семантические элементы описывают назначение содержимого. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<header>" }),
						" ",
						"обычно содержит заголовок страницы, ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<main>" }),
						" — её главное содержимое, а",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<footer>" }),
						" — заключительную информацию."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Основные части страницы" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<header><h1>Мой сайт</h1></header>
<main><p>Главное содержимое</p></main>
<footer>Контакты</footer>` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Эти теги помогают организовать документ так, чтобы роль каждой области была понятна браузеру, разработчику и вспомогательным технологиям." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Элемент ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "header" }),
						" может относиться не только ко всей странице, но и к отдельному разделу. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "main" }),
						" обозначает главное содержимое документа; обычно на странице используют одну такую основную область, чтобы её было легко найти."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<header>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Обозначает верхнюю часть страницы или раздела." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<main>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Содержит основное содержимое страницы." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<footer>" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Содержит заключительную информацию." })] })
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ТЕМАТИЧЕСКИЕ ЧАСТИ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Разделы section" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Если в основной части несколько отдельных тем, каждую можно оформить элементом",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "<section>" }),
						". Обычно у такого раздела есть собственный заголовок."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code lesson-code-compact",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Раздел внутри main" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `<main>
  <section>
    <h2>Моё увлечение</h2>
    <p>Я люблю читать.</p>
  </section>
</main>` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Используй ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "section" }),
							" для самостоятельной темы, а не просто как замену любому контейнеру. В практике повторим только ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "header" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "main" }),
							",",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "section" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "footer" }),
							" и знакомые заголовки с абзацами."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Элемент ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "section" }),
						" объединяет содержимое, которое раскрывает одну тему. Если группу нельзя кратко назвать заголовком и она не образует отдельную тему, возможно, ей не нужен отдельный ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "section" }),
						". Сначала продумай структуру и смысл частей, а уже затем выбирай теги."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Запомни" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Используй семантический элемент по назначению: основные области задают",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "header" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "main" }),
							" и ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "footer" }),
							", а самостоятельные темы —",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "section" }),
							"."
						] })]
					})
				]
			})]
		})]
	});
}
var responsiveMediaQuery = "(max-width: 600px)";
var fullPageChecks = (pageTitle, rules) => [
	{
		type: "doctype",
		error: "Добавь <!doctype html>."
	},
	{
		type: "rootLang",
		lang: "ru",
		error: "Укажи lang=\"ru\" у <html>."
	},
	{
		type: "headBody",
		error: "Добавь разделы <head> и <body>."
	},
	{
		type: "metaCharset",
		error: "Добавь meta charset в <head>."
	},
	{
		type: "metaViewport",
		error: "Добавь meta viewport для настройки области просмотра."
	},
	{
		type: "element",
		selector: "style",
		error: "Добавь блок <style>."
	},
	{
		type: "title",
		text: pageTitle,
		error: `Добавь title «${pageTitle}».`
	},
	{
		type: "heading",
		heading: "h1",
		error: "Добавь главный заголовок <h1>."
	},
	{
		type: "element",
		selector: "h2",
		error: "Добавь подзаголовок <h2>."
	},
	{
		type: "paragraphs",
		count: 2,
		minLength: 8,
		error: "Добавь два текстовых абзаца."
	},
	...rules.map((rule) => ({
		type: "styleRule",
		...rule,
		error: `Добавь правило ${rule.selector} с ${rule.property}: ${rule.value}.`
	}))
];
function createExercise(spec, id) {
	const css = spec.rules.map((rule) => `${rule.selector} {\n  ${rule.property}: ${rule.value};\n}`).join("\n\n");
	const mediaCss = spec.mediaRule ? `\n\n@media ${responsiveMediaQuery} {\n  ${spec.mediaRule.selector} {\n    ${spec.mediaRule.property}: ${spec.mediaRule.value};\n  }\n}` : "";
	const html = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${spec.pageTitle}</title>
    <style>
${css}${mediaCss}
    </style>
  </head>
  <body>
    <main class="layout">
      <h1 id="page-title">${spec.pageTitle}</h1>
      <section class="card">
        <h2>${spec.heading}</h2>
        <p>${spec.paragraph}</p>
        <p class="note">${spec.note}</p>
        <div class="items">
          <article class="item">Первый элемент</article>
          <article class="item">Второй элемент</article>
        </div>
      </section>
    </main>
  </body>
</html>`;
	return {
		id,
		title: spec.title,
		description: spec.description,
		requirements: [
			`Создай полный HTML-документ для страницы «${spec.pageTitle}».`,
			"Добавь в <head> title, meta charset, meta viewport и элемент <style>.",
			`Добавь заголовки, описание и заметку: «${spec.note}».`,
			...spec.rules.map((rule) => `Создай CSS-правило ${rule.selector} и задай ${rule.property}: ${rule.value}.`),
			...spec.mediaRule ? [`Добавь внутри @media ${responsiveMediaQuery} правило ${spec.mediaRule.selector} и задай ${spec.mediaRule.property}: ${spec.mediaRule.value}.`] : []
		],
		placeholder: "<!-- Собери HTML-страницу и добавь CSS-оформление по заданию -->",
		solution: html,
		hint: "Сначала найди нужный элемент в HTML, затем выбери его селектором и добавь свойство со значением.",
		checks: [...fullPageChecks(spec.pageTitle, spec.rules), ...spec.mediaRule ? [{
			type: "styleRule",
			...spec.mediaRule,
			mediaQuery: responsiveMediaQuery,
			error: `Добавь внутри @media ${responsiveMediaQuery} правило ${spec.mediaRule.selector} с ${spec.mediaRule.property}: ${spec.mediaRule.value}.`
		}] : []]
	};
}
function createLessonExercises(lesson) {
	return {
		practice: lesson.practice.map((spec, index) => createExercise(spec, `${lesson.id}-practice-${index + 1}`)),
		homework: lesson.homework.map((spec, index) => createExercise(spec, `${lesson.id}-homework-${index + 1}`))
	};
}
var cssLessons = {
	"css-cascade": {
		id: "css-cascade",
		title: "Каскад и наследование",
		theory: [
			{
				title: "Как браузер выбирает стиль",
				text: "Каскад — порядок, по которому браузер определяет итоговое значение свойства, если подходят несколько правил. На результат влияют источник и важность объявления, специфичность селектора и порядок правил в таблице стилей.",
				code: `p { color: teal; }
.notice { color: darkorange; }
#featured { color: crimson; }`,
				takeaway: "При одинаковой важности более специфичный селектор обычно выигрывает. Если специфичность равна, применяется правило, которое записано позже."
			},
			{
				title: "Специфичность селектора",
				text: "Селектор по тегу имеет небольшую специфичность, класс — более высокую, а id — ещё более высокую. Поэтому одно и то же свойство может быть задано несколькими правилами, а итоговый цвет определяется их приоритетом.",
				code: `p { color: teal; }
.notice { color: darkorange; }
#featured { color: crimson; }`,
				takeaway: "Не повышай приоритет без необходимости: классы обычно проще переиспользовать, чем id."
			},
			{
				title: "Наследование свойств",
				text: "Некоторые свойства, например color и font-family, могут наследоваться от родителя к потомкам. Свойства вроде margin и border обычно не наследуются: их задают непосредственно нужному элементу.",
				code: `body {
  color: #333;
  font-family: Arial, sans-serif;
}

.notice {
  color: darkorange;
}`,
				takeaway: "Начинай с общих свойств на родительском элементе и добавляй отдельное правило только там, где нужен другой вид."
			}
		],
		practice: [
			{
				title: "Проследи наследование цвета",
				description: "Задай цвет всему документу и отдельный цвет заметке.",
				pageTitle: "Цвет текста",
				heading: "Наследование",
				paragraph: "Этот абзац получает цвет от элемента body.",
				note: "У этой заметки свой цвет.",
				rules: [{
					selector: "body",
					property: "color",
					value: "#34495e"
				}, {
					selector: ".note",
					property: "color",
					value: "crimson"
				}]
			},
			{
				title: "Сравни селекторы",
				description: "Добавь правила для тега и класса, чтобы класс задавал особое оформление.",
				pageTitle: "Специфичность",
				heading: "Обычный текст",
				paragraph: "Обычный абзац страницы.",
				note: "Выделенная заметка получает отдельный цвет.",
				rules: [{
					selector: "p",
					property: "color",
					value: "teal"
				}, {
					selector: ".note",
					property: "color",
					value: "darkorange"
				}]
			},
			{
				title: "Переопредели стиль по id",
				description: "Задай общие цвета, затем отдельный цвет заголовку страницы через id.",
				pageTitle: "Итог каскада",
				heading: "Общие стили",
				paragraph: "Абзац наследует цвет от body.",
				note: "Эта заметка оформляется своим классом.",
				rules: [
					{
						selector: "body",
						property: "color",
						value: "#444"
					},
					{
						selector: ".note",
						property: "color",
						value: "seagreen"
					},
					{
						selector: "#page-title",
						property: "color",
						value: "navy"
					}
				]
			}
		],
		homework: [
			{
				title: "Оформи страницу заметок",
				description: "Используй наследуемое семейство шрифта и свой цвет для заметки.",
				pageTitle: "Заметки",
				heading: "Моя тема",
				paragraph: "Основной текст наследует выбранный шрифт.",
				note: "Важная мысль выделена отдельно.",
				rules: [{
					selector: "body",
					property: "font-family",
					value: "Arial"
				}, {
					selector: ".note",
					property: "color",
					value: "purple"
				}]
			},
			{
				title: "Настрой приоритет заголовка",
				description: "Задай цвет тексту страницы и отдельный цвет главному заголовку.",
				pageTitle: "Книжный клуб",
				heading: "Новая встреча",
				paragraph: "Объявление о следующей встрече клуба.",
				note: "Прочитай выбранную главу заранее.",
				rules: [{
					selector: "body",
					property: "color",
					value: "#555"
				}, {
					selector: "#page-title",
					property: "color",
					value: "darkgreen"
				}]
			},
			{
				title: "Собери каскад правил",
				description: "Сочетай общий стиль, класс и уникальный id в одной странице.",
				pageTitle: "Мой план",
				heading: "На этой неделе",
				paragraph: "План состоит из нескольких полезных дел.",
				note: "Не забудь оставить время для отдыха.",
				rules: [
					{
						selector: "p",
						property: "color",
						value: "slategray"
					},
					{
						selector: ".note",
						property: "background-color",
						value: "#fff2cc"
					},
					{
						selector: "#page-title",
						property: "color",
						value: "royalblue"
					}
				]
			}
		]
	},
	"css-colors": {
		id: "css-colors",
		title: "Цвета и фон",
		theory: [
			{
				title: "Цвет текста",
				text: "Свойство color задаёт цвет текста. Цвет можно записать именем, шестнадцатеричным кодом или функцией rgb(). HEX-код начинается с решётки и обычно содержит по две цифры для красного, зелёного и синего каналов.",
				code: `h1 { color: royalblue; }
.note { color: #2f4f4f; }
p { color: rgb(70, 80, 90); }`,
				takeaway: "Выбирай запись, которую легко читать и поддерживать; HEX удобен для точных цветов палитры."
			},
			{
				title: "Фон элемента",
				text: "Свойство background-color задаёт сплошной фон элемента. Фон может быть у всей страницы, карточки или небольшой заметки. Для текста и фона важно подбирать контраст, чтобы содержание оставалось читаемым.",
				code: `body {
  background-color: #f4f7fb;
}

.card {
  background-color: white;
}`,
				takeaway: "Проверяй, что текст хорошо различим на выбранном фоне."
			},
			{
				title: "Цвет и прозрачность",
				text: "Функция rgb(red, green, blue) принимает значения каналов от 0 до 255. Запись rgba() дополнительно задаёт прозрачность от 0 до 1. Полупрозрачные фоны позволяют видеть содержимое под ними.",
				code: `.overlay {
  background-color: rgba(20, 40, 80, 0.5);
}`,
				takeaway: "Для начала используй понятные именованные цвета или HEX, а rgba() применяй, когда нужна прозрачность."
			}
		],
		practice: [
			{
				title: "Выбери цвет заголовка",
				description: "Задай главный заголовок именованным CSS-цветом.",
				pageTitle: "Цветовая палитра",
				heading: "Морские оттенки",
				paragraph: "Для заголовка используется имя цвета.",
				note: "Выбери цвет с хорошим контрастом.",
				rules: [{
					selector: "h1",
					property: "color",
					value: "royalblue"
				}]
			},
			{
				title: "Добавь цветной фон",
				description: "Оформи фон карточки с помощью HEX-кода.",
				pageTitle: "Цвет карточки",
				heading: "Тёплый фон",
				paragraph: "Карточка выделена светлым фоном.",
				note: "HEX-код начинается с символа #.",
				rules: [{
					selector: ".card",
					property: "background-color",
					value: "#fff2cc"
				}]
			},
			{
				title: "Сочетай текст и фон",
				description: "Задай цвет основному тексту и отдельный фон заметке.",
				pageTitle: "Контраст",
				heading: "Читаемый текст",
				paragraph: "Тёмный текст хорошо заметен на светлом фоне.",
				note: "Цвета должны помогать читать страницу.",
				rules: [{
					selector: "body",
					property: "color",
					value: "#243447"
				}, {
					selector: ".note",
					property: "background-color",
					value: "lightyellow"
				}]
			}
		],
		homework: [
			{
				title: "Оформи страницу о природе",
				description: "Подбери именованный цвет для заголовка и цвет фона страницы.",
				pageTitle: "Природа рядом",
				heading: "Лесная прогулка",
				paragraph: "На прогулке можно заметить много интересного.",
				note: "Береги природу и не оставляй мусор.",
				rules: [{
					selector: "h1",
					property: "color",
					value: "forestgreen"
				}, {
					selector: "body",
					property: "background-color",
					value: "#f0f8f0"
				}]
			},
			{
				title: "Создай контрастную заметку",
				description: "Используй HEX для текста и rgb для фона заметки.",
				pageTitle: "Важная заметка",
				heading: "Не забудь",
				paragraph: "Цвета можно задавать разными способами.",
				note: "Подготовь материалы к занятию.",
				rules: [{
					selector: ".note",
					property: "color",
					value: "#4b2e83"
				}, {
					selector: ".card",
					property: "background-color",
					value: "rgb(240, 248, 255)"
				}]
			},
			{
				title: "Собери цветовую тему",
				description: "Задай цвет текста страницы, фон карточки и акцентный цвет заголовка.",
				pageTitle: "Цветовая тема",
				heading: "Новая коллекция",
				paragraph: "Три согласованных оттенка создают цельный вид.",
				note: "Сохрани достаточную контрастность.",
				rules: [
					{
						selector: "body",
						property: "color",
						value: "#333333"
					},
					{
						selector: ".card",
						property: "background-color",
						value: "#f5f0ff"
					},
					{
						selector: "#page-title",
						property: "color",
						value: "indigo"
					}
				]
			}
		]
	},
	"css-typography": {
		id: "css-typography",
		title: "Текст и шрифты",
		theory: [
			{
				title: "Семейство и размер шрифта",
				text: "Свойство font-family выбирает гарнитуру. Обычно указывают запасное семейство: если первый шрифт недоступен, браузер использует следующий. Размер текста задаёт font-size, например в пикселях или относительных единицах.",
				code: `body {
  font-family: Arial, sans-serif;
}

h1 {
  font-size: 32px;
}`,
				takeaway: "Добавляй запасное семейство шрифта, чтобы оформление оставалось предсказуемым на разных устройствах."
			},
			{
				title: "Интервалы и выравнивание",
				text: "Свойство line-height задаёт высоту строки и влияет на удобство чтения длинного текста. Свойство text-align выравнивает текст по левому или правому краю, по центру либо по ширине.",
				code: `p {
  line-height: 1.6;
  text-align: left;
}`,
				takeaway: "Для основного текста часто удобно использовать line-height около 1.5–1.7."
			},
			{
				title: "Начертание и оформление",
				text: "Свойство font-weight управляет насыщенностью шрифта, а font-style позволяет выбрать обычное или курсивное начертание. Для декоративных изменений текста есть text-decoration, например подчёркивание.",
				code: `.note {
  font-weight: bold;
  font-style: italic;
}`,
				takeaway: "Не полагайся только на цвет: размер, насыщенность и интервалы помогают выстроить иерархию текста."
			}
		],
		practice: [
			{
				title: "Выбери семейство шрифта",
				description: "Укажи для всей страницы шрифт с запасным sans-serif.",
				pageTitle: "Шрифты страницы",
				heading: "Чёткий текст",
				paragraph: "Семейство шрифта задаётся свойством font-family.",
				note: "Arial — распространённый системный шрифт.",
				rules: [{
					selector: "body",
					property: "font-family",
					value: "Arial, sans-serif"
				}]
			},
			{
				title: "Настрой размер и высоту строки",
				description: "Сделай текст заметки крупнее и удобнее для чтения.",
				pageTitle: "Размер текста",
				heading: "Удобное чтение",
				paragraph: "Размер и высота строки помогают читать длинный текст.",
				note: "Не делай строки слишком плотными.",
				rules: [{
					selector: ".note",
					property: "font-size",
					value: "18px"
				}, {
					selector: ".note",
					property: "line-height",
					value: "1.6"
				}]
			},
			{
				title: "Выровняй заголовок",
				description: "Выбери выравнивание заголовка и насыщенность текста.",
				pageTitle: "Текстовая композиция",
				heading: "Акцент",
				paragraph: "Выравнивание помогает организовать страницу.",
				note: "Сочетай свойства типографики осмысленно.",
				rules: [{
					selector: "h1",
					property: "text-align",
					value: "center"
				}, {
					selector: "h2",
					property: "font-weight",
					value: "700"
				}]
			}
		],
		homework: [
			{
				title: "Оформи статью",
				description: "Настрой для статьи комфортный шрифт и высоту строки.",
				pageTitle: "Короткая статья",
				heading: "Почему важны паузы",
				paragraph: "Отдых помогает сохранять внимание и силы.",
				note: "Запланируй короткий перерыв.",
				rules: [{
					selector: "body",
					property: "font-family",
					value: "Georgia, serif"
				}, {
					selector: "p",
					property: "line-height",
					value: "1.7"
				}]
			},
			{
				title: "Создай афишу",
				description: "Сделай заголовок крупным и выровняй его по центру.",
				pageTitle: "Афиша встречи",
				heading: "Встречаемся в субботу",
				paragraph: "Начало мероприятия в полдень.",
				note: "Вход свободный.",
				rules: [{
					selector: "h1",
					property: "font-size",
					value: "36px"
				}, {
					selector: "h1",
					property: "text-align",
					value: "center"
				}]
			},
			{
				title: "Собери систему текста",
				description: "Задай общий шрифт, размер заголовка и стиль заметки.",
				pageTitle: "Путеводитель",
				heading: "Полезные советы",
				paragraph: "Выразительная типографика делает страницу понятнее.",
				note: "Сохрани единый стиль текста.",
				rules: [
					{
						selector: "body",
						property: "font-family",
						value: "Arial, sans-serif"
					},
					{
						selector: "h2",
						property: "font-size",
						value: "24px"
					},
					{
						selector: ".note",
						property: "font-style",
						value: "italic"
					}
				]
			}
		]
	},
	"css-box-model": {
		id: "css-box-model",
		title: "Блочная модель",
		theory: [
			{
				title: "Из чего состоит CSS-блок",
				text: "У блочного элемента есть содержимое, внутренний отступ padding, рамка border и внешний отступ margin. Эти части влияют на размер элемента и расстояние до соседей.",
				code: `.card {
  padding: 20px;
  border: 2px solid #ccc;
  margin: 16px;
}`,
				takeaway: "Padding находится внутри рамки, а margin — снаружи."
			},
			{
				title: "Ширина и высота",
				text: "Свойства width и height задают размеры области содержимого. При стандартном content-box внутренние отступы и рамка добавляются к указанной ширине. Часто используют box-sizing: border-box, чтобы включить их в заданный размер.",
				code: `* {
  box-sizing: border-box;
}

.card {
  width: 320px;
}`,
				takeaway: "box-sizing: border-box упрощает расчёт фактических размеров карточки."
			},
			{
				title: "Рамка и отступы",
				text: "Рамку можно описать одним свойством border или настроить её ширину, стиль и цвет отдельно. У padding и margin можно задать одно значение для всех сторон или разные значения для вертикали и горизонтали.",
				code: `.card {
  padding: 16px 24px;
  border: 1px solid #ddd;
  margin: 0 auto;
}`,
				takeaway: "Начинай с понятных небольших отступов и проверяй, хватает ли пространства содержимому."
			}
		],
		practice: [
			{
				title: "Добавь внутренний отступ",
				description: "Отодвинь содержимое карточки от её краёв с помощью padding.",
				pageTitle: "Карточка книги",
				heading: "Название книги",
				paragraph: "Краткое описание книги располагается внутри карточки.",
				note: "Внутренний отступ создаёт пространство вокруг текста.",
				rules: [{
					selector: ".card",
					property: "padding",
					value: "20px"
				}]
			},
			{
				title: "Раздели карточки",
				description: "Добавь рамку и внешний отступ для карточки.",
				pageTitle: "Каталог карточек",
				heading: "Новая карточка",
				paragraph: "Рамка отделяет блок от соседних элементов.",
				note: "Внешний отступ задаёт расстояние снаружи.",
				rules: [{
					selector: ".card",
					property: "border",
					value: "1px solid #cccccc"
				}, {
					selector: ".card",
					property: "margin",
					value: "16px"
				}]
			},
			{
				title: "Настрой размеры блока",
				description: "Задай ширину содержимого и используй border-box для расчёта размеров.",
				pageTitle: "Размеры блока",
				heading: "Компактная карточка",
				paragraph: "Размеры блока можно задавать в пикселях.",
				note: "Проверь, что карточка не стала слишком узкой.",
				rules: [{
					selector: ".card",
					property: "width",
					value: "320px"
				}, {
					selector: ".card",
					property: "box-sizing",
					value: "border-box"
				}]
			}
		],
		homework: [
			{
				title: "Оформи карточку события",
				description: "Задай карточке внутреннее пространство и заметную рамку.",
				pageTitle: "Событие недели",
				heading: "Мастер-класс",
				paragraph: "Встречаемся в городском центре в субботу.",
				note: "Запись открыта до пятницы.",
				rules: [{
					selector: ".card",
					property: "padding",
					value: "24px"
				}, {
					selector: ".card",
					property: "border",
					value: "2px solid teal"
				}]
			},
			{
				title: "Собери блок фиксированной ширины",
				description: "Ограничь ширину карточки и отцентруй её внешними отступами.",
				pageTitle: "Карточка рецепта",
				heading: "Яблочный пирог",
				paragraph: "Для рецепта понадобятся яблоки, мука и корица.",
				note: "Подготовь ингредиенты заранее.",
				rules: [{
					selector: ".card",
					property: "width",
					value: "360px"
				}, {
					selector: ".card",
					property: "margin",
					value: "0 auto"
				}]
			},
			{
				title: "Заверши оформление блока",
				description: "Примени border-box, внутренний и внешний отступы для карточки.",
				pageTitle: "Профиль автора",
				heading: "Обо мне",
				paragraph: "Я изучаю HTML и CSS.",
				note: "Каждый день узнаю что-то новое.",
				rules: [
					{
						selector: ".card",
						property: "box-sizing",
						value: "border-box"
					},
					{
						selector: ".card",
						property: "padding",
						value: "18px"
					},
					{
						selector: ".card",
						property: "margin",
						value: "12px"
					}
				]
			}
		]
	},
	"css-flexbox": {
		id: "css-flexbox",
		title: "Расположение элементов с Flexbox",
		theory: [
			{
				title: "Включи flex-контейнер",
				text: "Чтобы расположить дочерние элементы в линию, родителю задают display: flex. Этот родитель становится flex-контейнером, а его непосредственные дети — flex-элементами.",
				code: `.items {
  display: flex;
}`,
				takeaway: "Свойство display: flex задавай родительскому элементу, а не каждому элементу списка."
			},
			{
				title: "Главная и поперечная оси",
				text: "Свойство flex-direction определяет направление главной оси. По умолчанию элементы идут в строку. Свойство justify-content распределяет их вдоль главной оси, а align-items выравнивает по поперечной.",
				code: `.items {
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
				takeaway: "Сначала определи направление flex-контейнера, затем выбирай ось выравнивания."
			},
			{
				title: "Промежутки и перенос",
				text: "Свойство gap задаёт расстояние между элементами без дополнительных отступов у их краёв. Если элементам нужно переноситься на следующую строку, включи flex-wrap: wrap.",
				code: `.items {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}`,
				takeaway: "Gap помогает поддерживать одинаковые интервалы между элементами."
			}
		],
		practice: [
			{
				title: "Размести элементы в ряд",
				description: "Преврати список карточек в flex-контейнер.",
				pageTitle: "Горизонтальный список",
				heading: "Мои занятия",
				paragraph: "Карточки внутри списка располагаются рядом.",
				note: "Flexbox управляет дочерними элементами контейнера.",
				rules: [{
					selector: ".items",
					property: "display",
					value: "flex"
				}]
			},
			{
				title: "Распредели элементы",
				description: "Раздвинь карточки по главной оси и выровняй их по центру поперечной оси.",
				pageTitle: "Панель действий",
				heading: "Быстрые ссылки",
				paragraph: "Элементы управления удобно распределить в ряд.",
				note: "Выравнивание задаётся свойствами контейнера.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "flex"
					},
					{
						selector: ".items",
						property: "justify-content",
						value: "space-between"
					},
					{
						selector: ".items",
						property: "align-items",
						value: "center"
					}
				]
			},
			{
				title: "Добавь промежуток",
				description: "Создай flex-контейнер с переносом элементов и промежутком между ними.",
				pageTitle: "Список карточек",
				heading: "Мои проекты",
				paragraph: "На узком пространстве элементы могут переноситься.",
				note: "Промежуток должен быть одинаковым.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "flex"
					},
					{
						selector: ".items",
						property: "flex-wrap",
						value: "wrap"
					},
					{
						selector: ".items",
						property: "gap",
						value: "16px"
					}
				]
			}
		],
		homework: [
			{
				title: "Собери панель навигации",
				description: "Расположи элементы интерфейса в строку с промежутком.",
				pageTitle: "Навигация",
				heading: "Разделы сайта",
				paragraph: "Горизонтальная навигация помогает переходить между разделами.",
				note: "Элементы должны оставаться в одном ряду.",
				rules: [{
					selector: ".items",
					property: "display",
					value: "flex"
				}, {
					selector: ".items",
					property: "gap",
					value: "20px"
				}]
			},
			{
				title: "Отцентруй карточки",
				description: "Выровняй карточки по центру контейнера и по поперечной оси.",
				pageTitle: "Коллекция",
				heading: "Карточки коллекции",
				paragraph: "Карточки собраны в аккуратный ряд.",
				note: "Попробуй свойства justify-content и align-items.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "flex"
					},
					{
						selector: ".items",
						property: "justify-content",
						value: "center"
					},
					{
						selector: ".items",
						property: "align-items",
						value: "center"
					}
				]
			},
			{
				title: "Создай гибкий ряд",
				description: "Настрой направление, перенос и расстояние между элементами.",
				pageTitle: "План занятий",
				heading: "Мои направления",
				paragraph: "Список должен адаптироваться к ширине контейнера.",
				note: "Используй перенос, чтобы карточки не сжимались слишком сильно.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "flex"
					},
					{
						selector: ".items",
						property: "flex-wrap",
						value: "wrap"
					},
					{
						selector: ".items",
						property: "gap",
						value: "12px"
					}
				]
			}
		]
	},
	"css-grid": {
		id: "css-grid",
		title: "Сетки с CSS Grid",
		theory: [
			{
				title: "Создай сеточный контейнер",
				text: "CSS Grid помогает размещать дочерние элементы в строках и столбцах. Родитель становится grid-контейнером после объявления display: grid.",
				code: `.items {
  display: grid;
}`,
				takeaway: "Сетку и её колонки настраивают у общего родительского контейнера."
			},
			{
				title: "Задай колонки",
				text: "Свойство grid-template-columns задаёт число и ширину колонок. Единица fr делит доступное пространство на доли. Например, повторяющиеся равные колонки удобно записать через repeat().",
				code: `.items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}`,
				takeaway: "Для двух равных колонок используй repeat(2, 1fr)."
			},
			{
				title: "Интервалы и строки",
				text: "Свойство gap создаёт одинаковые промежутки между строками и колонками. При необходимости можно отдельно задать column-gap или row-gap, а строки управляются свойством grid-template-rows.",
				code: `.items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}`,
				takeaway: "Сначала создай колонки, затем настрой расстояния и размещение элементов."
			}
		],
		practice: [
			{
				title: "Включи CSS Grid",
				description: "Сделай список элементов сеточным контейнером.",
				pageTitle: "Сетка карточек",
				heading: "Каталог",
				paragraph: "CSS Grid размещает элементы в строках и колонках.",
				note: "Сначала включи режим сетки у родителя.",
				rules: [{
					selector: ".items",
					property: "display",
					value: "grid"
				}]
			},
			{
				title: "Создай две колонки",
				description: "Размести карточки в двух равных колонках.",
				pageTitle: "Две колонки",
				heading: "Разделы каталога",
				paragraph: "Одинаковые колонки делят доступное пространство поровну.",
				note: "Единица fr задаёт долю свободного пространства.",
				rules: [{
					selector: ".items",
					property: "display",
					value: "grid"
				}, {
					selector: ".items",
					property: "grid-template-columns",
					value: "repeat(2, 1fr)"
				}]
			},
			{
				title: "Настрой промежутки сетки",
				description: "Задай три колонки и расстояние между элементами.",
				pageTitle: "Галерея",
				heading: "Избранные работы",
				paragraph: "Ровные интервалы помогают разделить карточки.",
				note: "Промежуток создаётся свойством gap.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "grid"
					},
					{
						selector: ".items",
						property: "grid-template-columns",
						value: "repeat(3, 1fr)"
					},
					{
						selector: ".items",
						property: "gap",
						value: "16px"
					}
				]
			}
		],
		homework: [
			{
				title: "Собери сетку каталога",
				description: "Размести элементы в две колонки с удобным промежутком.",
				pageTitle: "Каталог книг",
				heading: "Популярные книги",
				paragraph: "Карточки каталога расположены в сетке.",
				note: "Оставь одинаковое расстояние между карточками.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "grid"
					},
					{
						selector: ".items",
						property: "grid-template-columns",
						value: "repeat(2, 1fr)"
					},
					{
						selector: ".items",
						property: "gap",
						value: "20px"
					}
				]
			},
			{
				title: "Настрой ширину колонок",
				description: "Создай сетку с колонками разной ширины.",
				pageTitle: "Сетка разделов",
				heading: "Материалы курса",
				paragraph: "Колонки могут занимать разные доли пространства.",
				note: "Задай первой колонке одну долю, второй — две.",
				rules: [{
					selector: ".items",
					property: "display",
					value: "grid"
				}, {
					selector: ".items",
					property: "grid-template-columns",
					value: "1fr 2fr"
				}]
			},
			{
				title: "Собери галерею",
				description: "Задай три колонки, промежуток и выравнивание элементов сетки.",
				pageTitle: "Галерея проектов",
				heading: "Работы учеников",
				paragraph: "Галерея использует повторяющуюся сетку.",
				note: "Сетка должна выглядеть аккуратно и равномерно.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "grid"
					},
					{
						selector: ".items",
						property: "grid-template-columns",
						value: "repeat(3, 1fr)"
					},
					{
						selector: ".items",
						property: "gap",
						value: "12px"
					}
				]
			}
		]
	},
	"css-responsive": {
		id: "css-responsive",
		title: "Адаптивная верстка",
		theory: [
			{
				title: "Что такое адаптивная страница",
				text: "Адаптивная верстка подстраивает интерфейс под ширину экрана и условия просмотра. Для неё используют гибкие размеры, сетки и медиазапросы, чтобы содержимое не выходило за границы устройства.",
				code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
				takeaway: "Meta viewport сообщает мобильному браузеру использовать ширину устройства."
			},
			{
				title: "Гибкие размеры",
				text: "Относительные размеры и ограничение max-width позволяют блоку сжиматься на узком экране, сохраняя комфортную ширину на широком. Изображения часто ограничивают шириной родителя, чтобы они не переполняли страницу.",
				code: `.layout {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
}`,
				takeaway: "Сочетай width: 100% и max-width, чтобы контент был гибким, но не растягивался бесконечно."
			},
			{
				title: "Медиазапросы",
				text: "Правило @media позволяет применять CSS только при определённых условиях, например когда ширина окна меньше выбранного значения. На телефоне можно перестроить колонки в одну и уменьшить отступы.",
				code: `@media (max-width: 600px) {
  .layout {
    width: 100%;
  }
}`,
				takeaway: "Добавляй медиазапрос там, где макет действительно нуждается в изменении на узком экране."
			}
		],
		practice: [
			{
				title: "Добавь viewport",
				description: "Укажи настройку viewport и гибкую ширину основного контейнера.",
				pageTitle: "Гибкая страница",
				heading: "Удобно на любом экране",
				paragraph: "Контейнер занимает доступную ширину устройства.",
				note: "Meta viewport нужен для корректного отображения на телефоне.",
				rules: [{
					selector: ".layout",
					property: "width",
					value: "100%"
				}, {
					selector: ".layout",
					property: "max-width",
					value: "960px"
				}]
			},
			{
				title: "Ограничь ширину контента",
				description: "Сделай карточку гибкой и задай максимальную ширину.",
				pageTitle: "Адаптивная карточка",
				heading: "Контент без переполнения",
				paragraph: "Блок должен сжиматься на узком экране.",
				note: "Максимальная ширина ограничивает растяжение на широком экране.",
				rules: [{
					selector: ".card",
					property: "width",
					value: "100%"
				}, {
					selector: ".card",
					property: "max-width",
					value: "720px"
				}]
			},
			{
				title: "Добавь правило для телефона",
				description: "Ограничь ширину контейнера на большом экране и освободи её на узком.",
				pageTitle: "Мобильный макет",
				heading: "Подстройка под экран",
				paragraph: "Медиазапрос изменяет правило при ширине окна до 600 пикселей.",
				note: "Проверь медиазапрос на небольшом экране.",
				rules: [{
					selector: ".layout",
					property: "max-width",
					value: "960px"
				}],
				mediaRule: {
					selector: ".layout",
					property: "max-width",
					value: "100%"
				}
			}
		],
		homework: [
			{
				title: "Сделай гибкую страницу статьи",
				description: "Ограничь ширину статьи и центрируй её на широком экране.",
				pageTitle: "Статья о природе",
				heading: "Лес после дождя",
				paragraph: "Влажный воздух и свежие листья создают особую атмосферу.",
				note: "Страница должна оставаться удобной на телефоне.",
				rules: [
					{
						selector: ".layout",
						property: "width",
						value: "100%"
					},
					{
						selector: ".layout",
						property: "max-width",
						value: "800px"
					},
					{
						selector: ".layout",
						property: "margin",
						value: "0 auto"
					}
				]
			},
			{
				title: "Адаптируй карточку",
				description: "Задай ширину карточки и уменьшай внутренний отступ на узком экране.",
				pageTitle: "Карточка события",
				heading: "Фестиваль выходного дня",
				paragraph: "Программа включает музыку, мастер-классы и ярмарку.",
				note: "Отступ на телефоне должен быть компактнее.",
				rules: [{
					selector: ".card",
					property: "padding",
					value: "24px"
				}],
				mediaRule: {
					selector: ".card",
					property: "padding",
					value: "12px"
				}
			},
			{
				title: "Собери адаптивный макет",
				description: "Настрой гибкий контейнер и правило для узкого окна браузера.",
				pageTitle: "Адаптивный каталог",
				heading: "Мои материалы",
				paragraph: "Содержимое страницы подстраивается под доступную ширину.",
				note: "На узком экране контейнер использует всю ширину.",
				rules: [{
					selector: ".layout",
					property: "width",
					value: "100%"
				}, {
					selector: ".layout",
					property: "max-width",
					value: "1000px"
				}],
				mediaRule: {
					selector: ".layout",
					property: "max-width",
					value: "100%"
				}
			}
		]
	},
	"css-project": {
		id: "css-project",
		title: "Итоговая страница на HTML и CSS",
		theory: [
			{
				title: "Спланируй структуру",
				text: "Итоговая страница начинается с понятной структуры HTML: заголовок, основное содержание и отдельные блоки. Семантические элементы помогают организовать документ до того, как ты приступишь к оформлению.",
				code: `<header>
  <h1>Мой проект</h1>
</header>
<main>
  <section>
    <h2>О проекте</h2>
    <p>Описание проекта.</p>
  </section>
</main>`,
				takeaway: "Сначала создай содержимое и структуру, затем добавляй стили."
			},
			{
				title: "Собери стили в систему",
				text: "Используй общие правила для типографики и цвета, классы для повторяющихся карточек и Flexbox или Grid для размещения блоков. Последовательные отступы и цвета помогают странице выглядеть цельно.",
				code: `.layout { max-width: 960px; }
.items { display: grid; gap: 16px; }
.card { padding: 20px; }`,
				takeaway: "Повторяющиеся решения оформляй общими классами, а не отдельными случайными правилами."
			},
			{
				title: "Проверь результат",
				text: "Проверь страницу на узком и широком экране, убедись, что текст читается, а элементы не выходят за границы. Исправь несоответствия между классами в HTML и CSS и проверь, что все разделы заполнены.",
				code: `@media (max-width: 600px) {
  .layout { width: 100%; }
}`,
				takeaway: "Перед завершением проверь структуру, повторное использование стилей и адаптивность."
			}
		],
		practice: [
			{
				title: "Собери основу проекта",
				description: "Подготовь структуру страницы и оформи главный заголовок.",
				pageTitle: "Мой веб-проект",
				heading: "О проекте",
				paragraph: "Здесь находится краткое описание идеи.",
				note: "Это первая версия итоговой страницы.",
				rules: [{
					selector: "#page-title",
					property: "color",
					value: "darkslateblue"
				}, {
					selector: ".layout",
					property: "max-width",
					value: "960px"
				}]
			},
			{
				title: "Оформи карточки проекта",
				description: "Добавь внутренние отступы, фон и сеточное расположение карточек.",
				pageTitle: "Каталог проектов",
				heading: "Мои работы",
				paragraph: "Карточки показывают основные проекты.",
				note: "Сетка помогает организовать несколько блоков.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "grid"
					},
					{
						selector: ".items",
						property: "gap",
						value: "16px"
					},
					{
						selector: ".card",
						property: "padding",
						value: "20px"
					}
				]
			},
			{
				title: "Добавь адаптивное оформление",
				description: "Сделай страницу гибкой и добавь стиль для небольшого экрана.",
				pageTitle: "Портфолио",
				heading: "Избранные работы",
				paragraph: "Портфолио должно удобно открываться на разных устройствах.",
				note: "На узком экране контейнер использует всю ширину.",
				rules: [{
					selector: ".layout",
					property: "width",
					value: "100%"
				}, {
					selector: ".layout",
					property: "max-width",
					value: "960px"
				}],
				mediaRule: {
					selector: ".layout",
					property: "max-width",
					value: "100%"
				}
			}
		],
		homework: [
			{
				title: "Создай страницу о хобби",
				description: "Сочетай типографику, цвет и блочную модель в небольшой странице.",
				pageTitle: "Моё хобби",
				heading: "Фотография",
				paragraph: "Я снимаю городские улицы и природу.",
				note: "Любимый кадр всегда напоминает о прогулке.",
				rules: [
					{
						selector: "body",
						property: "font-family",
						value: "Arial, sans-serif"
					},
					{
						selector: "#page-title",
						property: "color",
						value: "teal"
					},
					{
						selector: ".card",
						property: "padding",
						value: "20px"
					}
				]
			},
			{
				title: "Собери страницу события",
				description: "Используй Flexbox, промежутки и цветовой акцент для блока события.",
				pageTitle: "Афиша события",
				heading: "День открытых дверей",
				paragraph: "Приходи познакомиться с мастерскими и преподавателями.",
				note: "Участие бесплатное.",
				rules: [
					{
						selector: ".items",
						property: "display",
						value: "flex"
					},
					{
						selector: ".items",
						property: "gap",
						value: "16px"
					},
					{
						selector: ".note",
						property: "background-color",
						value: "#e6f7f5"
					}
				]
			},
			{
				title: "Заверши итоговый проект",
				description: "Объедини сетку, ограничение ширины и мобильное правило в своей странице.",
				pageTitle: "Моё портфолио",
				heading: "Выбранные проекты",
				paragraph: "На странице собраны учебные работы и заметки.",
				note: "Проверь, что макет удобен на узком экране.",
				rules: [
					{
						selector: ".layout",
						property: "max-width",
						value: "1000px"
					},
					{
						selector: ".items",
						property: "display",
						value: "grid"
					},
					{
						selector: ".items",
						property: "gap",
						value: "20px"
					}
				],
				mediaRule: {
					selector: ".layout",
					property: "max-width",
					value: "100%"
				}
			}
		]
	}
};
var lessonCss03Exercises = createLessonExercises(cssLessons["css-cascade"]);
var lessonCss04Exercises = createLessonExercises(cssLessons["css-colors"]);
var lessonCss05Exercises = createLessonExercises(cssLessons["css-typography"]);
var lessonCss06Exercises = createLessonExercises(cssLessons["css-box-model"]);
var lessonCss07Exercises = createLessonExercises(cssLessons["css-flexbox"]);
var lessonCss08Exercises = createLessonExercises(cssLessons["css-grid"]);
var lessonCss09Exercises = createLessonExercises(cssLessons["css-responsive"]);
var lessonCss10Exercises = createLessonExercises(cssLessons["css-project"]);
function CssLessonTheory({ lessonId }) {
	const lesson = cssLessons[lessonId];
	if (!lesson) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "lesson-theory",
		children: lesson.theory.map((section, index) => {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lesson-theory-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(index === 0 ? Palette : index === 1 ? FileCodeCorner : Check, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "lesson-theory-kicker",
						children: index === 0 ? "БЛОК 2 · HTML + CSS" : index === 1 ? "ОСНОВЫ CSS" : "ПРОВЕРКА"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: section.title })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-theory-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: section.text }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code lesson-code-compact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-code-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lesson.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CSS" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: section.code }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-theory-takeaway",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: section.takeaway })]
						})
					]
				})]
			}, section.title);
		})
	});
}
function LessonCss03Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-cascade" });
}
function LessonCss04Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-colors" });
}
function LessonCss05Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-typography" });
}
function LessonCss06Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-box-model" });
}
function LessonCss07Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-flexbox" });
}
function LessonCss08Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-grid" });
}
function LessonCss09Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-responsive" });
}
function LessonCss10Theory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CssLessonTheory, { lessonId: "css-project" });
}
function PythonIntroTheory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ПЕРВЫЕ КОМАНДЫ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Программа и вывод текста" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Python — язык программирования, в котором можно записать последовательность команд для компьютера. Начнём с ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "print()" }),
						": эта встроенная функция выводит значение в консоль, чтобы программа могла показать результат."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Первая команда" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Python" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `print("Привет, мир!")` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Текст заключён в кавычки, а круглые скобки показывают, какое значение передаётся функции. При запуске программы Python выполнит команду и выведет сообщение. Регистр важен: команда пишется именно как ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "print" }),
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Кавычки обозначают текстовое значение, а скобки группируют данные, которые получает команда." })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ЗНАЧЕНИЯ И ПЕРЕМЕННЫЕ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Сохраняй данные под именем" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Переменная связывает понятное имя со значением. Знак ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "=" }),
						" присваивает значение имени слева. Позже это имя можно использовать в других командах."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code lesson-code-compact",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Имя и возраст" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Python" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `name = "Аня"
age = 12
print(name)
print(age)` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Здесь ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "name" }),
						" хранит текст, а ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "age" }),
						" — целое число. Текст записывают в кавычках, число — без них. Имена переменных помогают понять, для чего нужны данные."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "print(value)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Выводит значение в консоль." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "name = value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сохраняет значение под выбранным именем." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "\"текст\" и 12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Примеры текстового значения и целого числа." })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Попробуй сам" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Выведи своё приветствие командой ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "print()" }),
							", затем сохрани своё имя в переменную и выведи её значение."
						] })]
					})
				]
			})]
		})]
	});
}
function CSharpIntroTheory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ПЕРВАЯ ПРОГРАММА"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Что такое C#" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "C# (произносится «си-шарп») — язык программирования, на котором создают приложения, сервисы и игры. Код на C# обычно запускается на платформе .NET. Начнём с команды, которая выводит сообщение в консоль." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Сообщение в консоли" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "C#" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `Console.WriteLine("Привет, мир!");` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Console.WriteLine" }), " выводит текст и переносит курсор на следующую строку. Текст передаётся в круглых скобках и записывается в кавычках. Точка с запятой завершает эту инструкцию."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"В C# различаются большие и маленькие буквы: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Console" }),
							" и",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "console" }),
							" — разные имена."
						] })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ДАННЫЕ И ТИПЫ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Переменные в C#" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Переменная хранит значение, а её тип указывает, какие данные в ней находятся. В C# тип пишут перед именем переменной. Например, ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "string" }),
						" используют для текста, а",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "int" }),
						" — для целых чисел."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code lesson-code-compact",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Переменные и вывод" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "C#" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `string name = "Аня";
int age = 12;
Console.WriteLine(name);
Console.WriteLine(age);` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Знак ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "=" }),
						" присваивает значение переменной. Объявление переменной включает тип, имя и начальное значение; как и команда вывода, оно завершается точкой с запятой."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "string" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Тип для текстовых значений." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "int" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Тип для целых чисел." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: ";" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Знак завершения инструкции." })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Попробуй сам" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Измени текст сообщения, объяви переменную типа ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "string" }),
							" со своим именем и выведи её с помощью ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Console.WriteLine" }),
							"."
						] })]
					})
				]
			})]
		})]
	});
}
function GameDevIntroTheory() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "lesson-theory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ОСНОВА ИГРЫ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Как игра работает во время запуска" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Игра — это не только изображение на экране. Пока она запущена, программа постоянно получает действия игрока, обновляет состояние игрового мира и показывает новый кадр. Повторяющаяся последовательность этих шагов называется игровым циклом." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-code",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-code-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Упрощённая схема игрового цикла" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Псевдокод" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: `пока игра запущена:
    получить ввод игрока
    обновить состояние мира
    нарисовать кадр` }) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Это псевдокод: он передаёт идею, а не является готовой программой для конкретного языка. Цикл повторяется, пока игра не завершена. Каждый проход отвечает за очередной шаг симуляции и отображения." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Если игра только рисует кадры, но не обрабатывает ввод и не обновляет мир, игровой объект не сможет реагировать на действия игрока." })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "lesson-theory-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "lesson-theory-kicker",
					children: "ТРИ ШАГА КАДРА"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Ввод, обновление и отрисовка" })] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lesson-theory-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-concept-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Ввод" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Читает нажатия клавиш, кнопок или другие команды игрока." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Обновление" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Меняет состояние игры: позицию персонажа, счёт или состояние объектов." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Отрисовка" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Показывает текущее состояние мира на экране." })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Эти части полезно разделять: обработка ввода решает, чего хочет игрок, обновление применяет игровые правила, а отрисовка отображает результат. Такое устройство облегчает поиск ошибок и развитие игры." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-theory-takeaway",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Попробуй сам" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Представь игру с движущимся персонажем. Определи, что должно произойти на каждом из трёх шагов, когда игрок нажимает клавишу вправо." })]
					})
				]
			})]
		})]
	});
}
var courses = [
	{
		id: "web",
		name: "Веб-разработка",
		description: "Создавайте сайты и изучайте технологии, на которых работает современный интернет.",
		outline: {
			overview: "На курсе вы пройдёте путь от основ HTML и CSS до интерактивных веб-страниц и современных подходов к разработке.",
			topics: [
				"HTML и CSS",
				"JavaScript",
				"DOM и адаптивность",
				"Frontend-фреймворки",
				"Backend-сервисы"
			],
			outcome: "Сможете собрать и оформить собственную веб-страницу, добавить интерактивность и понять, как устроен современный сайт."
		},
		hasSubmenu: true
	},
	{
		id: "python",
		name: "Python: Старт",
		description: "Начните программировать на Python: от первых команд до собственных проектов.",
		outline: {
			overview: "Познакомьтесь с Python, научитесь работать с основными конструкциями языка и постепенно переходите к небольшим проектам.",
			topics: [
				"Основы Python",
				"Объектно-ориентированное программирование",
				"Работа с данными",
				"Библиотеки",
				"Проекты"
			],
			outcome: "Научитесь писать программы на Python и применять язык для решения учебных задач и создания проектов."
		}
	},
	{
		id: "csharp",
		name: "Основы C#",
		description: "Познакомьтесь с C# и основами разработки приложений.",
		outline: {
			overview: "Изучите основы C#, принципы объектно-ориентированного программирования и инструменты платформы .NET.",
			topics: [
				"Основы C#",
				"ООП в C#",
				".NET",
				"Desktop-приложения",
				"Разработка игр"
			],
			outcome: "Разберётесь в базовых конструкциях C# и сможете перейти к созданию приложений и игровых проектов."
		}
	},
	{
		id: "gamedev",
		name: "Геймдев на чистом коде",
		description: "Создавайте игры без готовых движков: изучайте игровой цикл, графику, физику и архитектуру проектов.",
		outline: {
			overview: "Разберитесь с основами создания игр на чистом коде: от рендеринга и игрового цикла до физики, ввода и организации проекта.",
			topics: [
				"Игровой цикл",
				"Рендеринг",
				"Ввод и управление",
				"Физика и столкновения",
				"Архитектура игры"
			],
			outcome: "Поймёте принципы работы игровых систем и сможете планировать и создавать собственные 2D-игры без готового игрового движка."
		}
	}
];
var defaultCourse = courses[0] ?? {
	id: "web",
	name: "Веб-разработка",
	description: "Создавайте сайты и изучайте технологии, на которых работает современный интернет.",
	outline: {
		overview: "На курсе вы пройдёте путь от основ HTML и CSS до интерактивных веб-страниц.",
		topics: ["HTML и CSS"],
		outcome: "Сможете собирать и оформлять собственные веб-страницы."
	},
	hasSubmenu: true
};
function getCourse(courseId) {
	return courses.find((course) => course.id === courseId);
}
function isCourseId(value) {
	return typeof value === "string" && courses.some((course) => course.id === value);
}
function createPracticePreviewDocument(html) {
	return `<!doctype html><html><head><meta name="color-scheme" content="dark"><base target="_blank"><style>html,body{min-height:100%;background:#070d16;color:#d6e0ed}body{margin:8px;font-family:system-ui,sans-serif}</style></head><body>${html}</body></html>`;
}
function parseStyleRules(css, mediaQuery) {
	const parsedRules = [];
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
			const declarations = /* @__PURE__ */ new Map();
			for (const declaration of body.split(";")) {
				const separator = declaration.indexOf(":");
				if (separator === -1) continue;
				declarations.set(declaration.slice(0, separator).trim().toLowerCase(), declaration.slice(separator + 1).trim().toLowerCase());
			}
			parsedRules.push({
				selectors: header.split(",").map((selector) => selector.trim().toLowerCase()),
				declarations,
				...mediaQuery === void 0 ? {} : { mediaQuery }
			});
		}
		cursor = closingBrace;
	}
	return parsedRules;
}
function createHtmlStructureChecks(solution) {
	const document = new DOMParser().parseFromString(solution, "text/html");
	const elementCounts = /* @__PURE__ */ new Map();
	const attributeCounts = /* @__PURE__ */ new Map();
	for (const element of Array.from(document.body.querySelectorAll("*"))) {
		const tagName = element.tagName.toLowerCase();
		elementCounts.set(tagName, (elementCounts.get(tagName) ?? 0) + 1);
		for (const attribute of Array.from(element.attributes)) {
			const key = `${tagName}[${attribute.name}]`;
			attributeCounts.set(key, (attributeCounts.get(key) ?? 0) + 1);
		}
	}
	const checks = [];
	for (const [tagName, count] of elementCounts) checks.push({
		type: "element",
		selector: tagName,
		count,
		error: `Добавь в решение <${tagName}> (минимум ${count}).`
	});
	for (const [selector, count] of attributeCounts) checks.push({
		type: "element",
		selector,
		count,
		error: `Проверь атрибуты элементов: ${selector}.`
	});
	return checks;
}
function validateHtmlAnswer(code, checks) {
	if (typeof code !== "string") return {
		valid: false,
		error: "Ответ должен быть строкой."
	};
	if (code.trim().length === 0) return {
		valid: false,
		error: "Сначала введи решение в редактор."
	};
	const document = new DOMParser().parseFromString(code, "text/html");
	for (const check of checks) {
		let valid = true;
		if (check.type === "heading") {
			const text = Array.from(document.querySelectorAll(check.heading ? check.heading : "h1,h2,h3")).find((item) => item.textContent?.trim())?.textContent?.trim() ?? "";
			valid = Boolean(text) && text.length >= 3;
			if (valid && check.notContains) valid = check.notContains.every((fragment) => !text.toLowerCase().includes(fragment.toLowerCase()));
		} else if (check.type === "paragraphs") {
			const paragraphs = Array.from(document.querySelectorAll("p"));
			valid = paragraphs.length >= check.count && paragraphs.slice(0, check.count).every((item) => (item.textContent?.trim().length ?? 0) >= (check.minLength ?? 1));
		} else if (check.type === "doctype") valid = code.trim().toLowerCase().startsWith("<!doctype html>");
		else if (check.type === "rootLang") valid = document.documentElement.getAttribute("lang")?.toLowerCase() === check.lang.toLowerCase();
		else if (check.type === "headBody") valid = Boolean(document.head) && Boolean(document.body) && Boolean(document.documentElement.querySelector("html > head")) && Boolean(document.documentElement.querySelector("html > body"));
		else if (check.type === "metaCharset") valid = Boolean(document.querySelector("meta[charset]"));
		else if (check.type === "metaViewport") valid = Boolean(document.querySelector("meta[name=\"viewport\"]"));
		else if (check.type === "title") valid = (document.querySelector("title")?.textContent?.trim().toLowerCase() ?? "") === check.text.toLowerCase();
		else if (check.type === "noCssJs") valid = !document.querySelector("style,script");
		else if (check.type === "element") valid = document.querySelectorAll(check.selector).length >= (check.count ?? 1);
		else if (check.type === "containsText") valid = code.toLowerCase().includes(check.value.toLowerCase());
		else if (check.type === "elementText") {
			const elements = Array.from(document.querySelectorAll(check.selector));
			valid = elements.length > 0 && elements.every((element) => (element.textContent?.trim().length ?? 0) >= (check.minLength ?? 1));
		} else if (check.type === "attribute") {
			const value = document.querySelector(check.selector)?.getAttribute(check.name);
			valid = value !== null && value !== void 0 && (!check.nonEmpty || value.trim().length > 0) && (check.value === void 0 || value.toLowerCase() === check.value.toLowerCase());
		} else if (check.type === "styleRule") valid = Boolean(document.querySelector(check.selector)) && Array.from(document.querySelectorAll("style")).some((style) => {
			return parseStyleRules(style.textContent ?? "").some((rule) => {
				if (!rule.selectors.includes(check.selector.toLowerCase())) return false;
				if (check.mediaQuery?.replace(/\s+/g, " ").trim().toLowerCase() !== rule.mediaQuery?.replace(/\s+/g, " ").trim().toLowerCase()) return false;
				const value = rule.declarations.get(check.property.toLowerCase());
				return value !== void 0 && (check.value === void 0 || value === check.value.toLowerCase());
			});
		});
		if (!valid) return {
			valid: false,
			error: check.error
		};
	}
	return { valid: true };
}
var PROGRESS_STORAGE_KEY = "codespace-progress-v1";
function getProgressKey(userId) {
	return userId ? `${PROGRESS_STORAGE_KEY}:${encodeURIComponent(userId)}` : PROGRESS_STORAGE_KEY;
}
var defaultProgress = () => ({
	version: 1,
	completedExercises: {},
	drafts: {},
	startedCourseIds: [],
	selectedCourseId: "web",
	selectedLessonId: null,
	selectedLessonSection: "theory"
});
function getBrowserStorage(storage) {
	if (storage) return storage;
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseProgress(value) {
	try {
		const parsed = JSON.parse(value);
		if (!isRecord$1(parsed) || parsed["version"] !== 1) return null;
		const progress = defaultProgress();
		if (isRecord$1(parsed["completedExercises"])) {
			for (const [exerciseId, entry] of Object.entries(parsed["completedExercises"])) if (isRecord$1(entry) && entry["completed"] === true) progress.completedExercises[exerciseId] = {
				completed: true,
				...typeof entry["updatedAt"] === "string" ? { updatedAt: entry["updatedAt"] } : {}
			};
		}
		if (isRecord$1(parsed["drafts"])) {
			for (const [exerciseId, draft] of Object.entries(parsed["drafts"])) if (typeof draft === "string") progress.drafts[exerciseId] = draft;
		}
		if (Array.isArray(parsed["startedCourseIds"])) progress.startedCourseIds = parsed["startedCourseIds"].filter(isCourseId);
		if (isCourseId(parsed["selectedCourseId"])) progress.selectedCourseId = parsed["selectedCourseId"];
		if (typeof parsed["selectedLessonId"] === "string" || parsed["selectedLessonId"] === null) progress.selectedLessonId = parsed["selectedLessonId"];
		if (parsed["selectedLessonSection"] === "theory" || parsed["selectedLessonSection"] === "practice" || parsed["selectedLessonSection"] === "homework") progress.selectedLessonSection = parsed["selectedLessonSection"];
		return progress;
	} catch {
		return null;
	}
}
function loadProgress(storage, userId) {
	const progress = defaultProgress();
	const browserStorage = getBrowserStorage(storage);
	if (!browserStorage) return progress;
	try {
		const saved = browserStorage.getItem(getProgressKey(userId));
		if (saved) {
			const parsed = parseProgress(saved);
			if (parsed) Object.assign(progress, parsed);
		}
		if (userId) return progress;
		for (let index = 0; index < browserStorage.length; index += 1) {
			const key = browserStorage.key?.(index);
			if (!key?.startsWith("codespace-exercise-complete-")) continue;
			try {
				if (browserStorage.getItem(key) === "true") {
					const exerciseId = key.slice(28);
					progress.completedExercises[exerciseId] = { completed: true };
				}
			} catch {}
		}
	} catch {
		return defaultProgress();
	}
	return progress;
}
function saveProgress(progress, storage, userId) {
	const browserStorage = getBrowserStorage(storage);
	if (!browserStorage) return false;
	try {
		browserStorage.setItem(getProgressKey(userId), JSON.stringify(progress));
		if (!userId) {
			for (const [exerciseId, entry] of Object.entries(progress.completedExercises)) if (entry.completed) browserStorage.setItem(`codespace-exercise-complete-${exerciseId}`, "true");
		}
		return true;
	} catch {
		return false;
	}
}
function markExerciseComplete(progress, exerciseId, storage, userId) {
	const next = {
		...progress,
		completedExercises: {
			...progress.completedExercises,
			[exerciseId]: {
				completed: true,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}
		}
	};
	saveProgress(next, storage, userId);
	return next;
}
function clearExerciseProgress(progress, exerciseId, storage, userId) {
	const completedExercises = { ...progress.completedExercises };
	delete completedExercises[exerciseId];
	const drafts = { ...progress.drafts };
	delete drafts[exerciseId];
	const next = {
		...progress,
		completedExercises,
		drafts
	};
	saveProgress(next, storage, userId);
	const browserStorage = getBrowserStorage(storage);
	try {
		if (!userId) browserStorage?.removeItem(`codespace-exercise-complete-${exerciseId}`);
	} catch {}
	return next;
}
var LESSON_BLOCKS = [{
	id: "html",
	lessonIds: [
		"intro",
		"structure",
		"tags",
		"headings",
		"links",
		"images",
		"lists",
		"tables",
		"forms",
		"semantic"
	]
}, {
	id: "html-css",
	lessonIds: [
		"css-connection",
		"css-selectors",
		"css-cascade",
		"css-colors",
		"css-typography",
		"css-box-model",
		"css-flexbox",
		"css-grid",
		"css-responsive",
		"css-project"
	]
}];
var INDEPENDENT_LESSON_IDS = [
	"python-intro",
	"csharp-intro",
	"gamedev-intro"
];
var PRACTICE_EXERCISE_IDS_BY_LESSON = {
	"python-intro": [
		"python-intro-practice-print",
		"python-intro-practice-variable",
		"python-intro-practice-profile"
	],
	"csharp-intro": [
		"csharp-intro-practice-print",
		"csharp-intro-practice-variable",
		"csharp-intro-practice-profile"
	],
	"gamedev-intro": [
		"gamedev-intro-practice-loop",
		"gamedev-intro-practice-input",
		"gamedev-intro-practice-state"
	],
	"css-connection": [
		"lesson-css-01-practice-first-rule",
		"lesson-css-01-practice-page-rules",
		"lesson-css-01-practice-full-page"
	],
	"css-selectors": [
		"lesson-css-02-practice-element-selector",
		"lesson-css-02-practice-class-selector",
		"lesson-css-02-practice-id-and-group"
	],
	"css-cascade": [
		"css-cascade-practice-1",
		"css-cascade-practice-2",
		"css-cascade-practice-3"
	],
	"css-colors": [
		"css-colors-practice-1",
		"css-colors-practice-2",
		"css-colors-practice-3"
	],
	"css-typography": [
		"css-typography-practice-1",
		"css-typography-practice-2",
		"css-typography-practice-3"
	],
	"css-box-model": [
		"css-box-model-practice-1",
		"css-box-model-practice-2",
		"css-box-model-practice-3"
	],
	"css-flexbox": [
		"css-flexbox-practice-1",
		"css-flexbox-practice-2",
		"css-flexbox-practice-3"
	],
	"css-grid": [
		"css-grid-practice-1",
		"css-grid-practice-2",
		"css-grid-practice-3"
	],
	"css-responsive": [
		"css-responsive-practice-1",
		"css-responsive-practice-2",
		"css-responsive-practice-3"
	],
	"css-project": [
		"css-project-practice-1",
		"css-project-practice-2",
		"css-project-practice-3"
	],
	intro: [
		"lesson-01-practice-intro",
		"lesson-01-practice-content",
		"lesson-01-practice-html-role"
	],
	structure: [
		"lesson-02-practice-skeleton",
		"lesson-02-practice-head",
		"lesson-02-practice-full-page"
	],
	tags: [
		"lesson-03-practice-attribute",
		"lesson-03-practice-emphasis",
		"lesson-03-practice-mini-page"
	],
	headings: [
		"lesson-04-practice-heading-levels",
		"lesson-04-practice-subsections",
		"lesson-04-practice-article"
	],
	links: [
		"lesson-05-practice-first-link",
		"lesson-05-practice-links-in-paragraph",
		"lesson-05-practice-navigation"
	],
	images: [
		"lesson-06-practice-first-image",
		"lesson-06-practice-image-in-article",
		"lesson-06-practice-gallery"
	],
	lists: [
		"lesson-07-practice-unordered-list",
		"lesson-07-practice-ordered-list",
		"lesson-07-practice-page-lists"
	],
	tables: [
		"lesson-08-practice-simple-table",
		"lesson-08-practice-books-table",
		"lesson-08-practice-schedule"
	],
	forms: [
		"lesson-09-practice-text-field",
		"lesson-09-practice-email",
		"lesson-09-practice-feedback-form"
	],
	semantic: [
		"lesson-10-practice-page-regions",
		"lesson-10-practice-sections",
		"lesson-10-practice-semantic-page"
	]
};
var HOMEWORK_EXERCISE_IDS_BY_LESSON = {
	"python-intro": [
		"python-intro-homework-greeting",
		"python-intro-homework-age",
		"python-intro-homework-profile"
	],
	"csharp-intro": [
		"csharp-intro-homework-greeting",
		"csharp-intro-homework-age",
		"csharp-intro-homework-profile"
	],
	"gamedev-intro": [
		"gamedev-intro-homework-loop",
		"gamedev-intro-homework-movement",
		"gamedev-intro-homework-frame"
	],
	"css-connection": [
		"lesson-css-01-homework-profile",
		"lesson-css-01-homework-recipe",
		"lesson-css-01-homework-hobby"
	],
	"css-selectors": [
		"lesson-css-02-homework-profile",
		"lesson-css-02-homework-menu",
		"lesson-css-02-homework-reading"
	],
	"css-cascade": [
		"css-cascade-homework-1",
		"css-cascade-homework-2",
		"css-cascade-homework-3"
	],
	"css-colors": [
		"css-colors-homework-1",
		"css-colors-homework-2",
		"css-colors-homework-3"
	],
	"css-typography": [
		"css-typography-homework-1",
		"css-typography-homework-2",
		"css-typography-homework-3"
	],
	"css-box-model": [
		"css-box-model-homework-1",
		"css-box-model-homework-2",
		"css-box-model-homework-3"
	],
	"css-flexbox": [
		"css-flexbox-homework-1",
		"css-flexbox-homework-2",
		"css-flexbox-homework-3"
	],
	"css-grid": [
		"css-grid-homework-1",
		"css-grid-homework-2",
		"css-grid-homework-3"
	],
	"css-responsive": [
		"css-responsive-homework-1",
		"css-responsive-homework-2",
		"css-responsive-homework-3"
	],
	"css-project": [
		"css-project-homework-1",
		"css-project-homework-2",
		"css-project-homework-3"
	],
	intro: [
		"lesson-01-homework-profile",
		"lesson-01-homework-hobby",
		"lesson-01-homework-mini-page"
	],
	structure: [
		"lesson-02-homework-profile",
		"lesson-02-homework-recipe",
		"lesson-02-homework-repair"
	],
	tags: [
		"lesson-03-homework-profile",
		"lesson-03-homework-day",
		"lesson-03-homework-page"
	],
	headings: [
		"lesson-04-homework-profile",
		"lesson-04-homework-hobby",
		"lesson-04-homework-article"
	],
	links: [
		"lesson-05-homework-resources",
		"lesson-05-homework-travel",
		"lesson-05-homework-page"
	],
	images: [
		"lesson-06-homework-hobby",
		"lesson-06-homework-pets",
		"lesson-06-homework-gallery"
	],
	lists: [
		"lesson-07-homework-shopping",
		"lesson-07-homework-recipe",
		"lesson-07-homework-plans"
	],
	tables: [
		"lesson-08-homework-courses",
		"lesson-08-homework-weather",
		"lesson-08-homework-catalog"
	],
	forms: [
		"lesson-09-homework-profile",
		"lesson-09-homework-contact",
		"lesson-09-homework-registration"
	],
	semantic: [
		"lesson-10-homework-profile",
		"lesson-10-homework-travel",
		"lesson-10-homework-hobby"
	]
};
function isLessonPracticeComplete(lessonId, completedExerciseIds) {
	const exerciseIds = PRACTICE_EXERCISE_IDS_BY_LESSON[lessonId];
	return Boolean(exerciseIds?.length && exerciseIds.every((exerciseId) => completedExerciseIds.has(exerciseId)));
}
function isLessonComplete(lessonId, completedExerciseIds) {
	const homeworkIds = HOMEWORK_EXERCISE_IDS_BY_LESSON[lessonId];
	return isLessonPracticeComplete(lessonId, completedExerciseIds) && Boolean(homeworkIds?.length && homeworkIds.every((id) => completedExerciseIds.has(id)));
}
function getUnlockedLessonIds(completedExerciseIds) {
	const unlocked = /* @__PURE__ */ new Set();
	for (let blockIndex = 0; blockIndex < LESSON_BLOCKS.length; blockIndex += 1) {
		const block = LESSON_BLOCKS[blockIndex];
		if (!block) continue;
		const previousBlockLastLessonId = LESSON_BLOCKS[blockIndex - 1]?.lessonIds.at(-1);
		if (previousBlockLastLessonId && !isLessonComplete(previousBlockLastLessonId, completedExerciseIds)) continue;
		const firstLessonId = block.lessonIds[0];
		if (!firstLessonId) continue;
		unlocked.add(firstLessonId);
		for (let index = 1; index < block.lessonIds.length; index += 1) {
			const previousLessonId = block.lessonIds[index - 1];
			const lessonId = block.lessonIds[index];
			if (!previousLessonId || !lessonId || !isLessonComplete(previousLessonId, completedExerciseIds)) break;
			unlocked.add(lessonId);
		}
	}
	return unlocked;
}
function getAvailableLessonIds(completedExerciseIds) {
	return /* @__PURE__ */ new Set([...getUnlockedLessonIds(completedExerciseIds), ...INDEPENDENT_LESSON_IDS]);
}
function getNextLessonId(lessonId) {
	for (const block of LESSON_BLOCKS) for (let index = 0; index < block.lessonIds.length; index += 1) if (block.lessonIds[index] === lessonId) return block.lessonIds[index + 1];
}
var supabaseUrl = "https://tbvovtvadobephrrkoyz.supabase.co";
var supabaseAnonKey = "sb_publishable_gRYeBHbbEzoDQi13pmtDDA_HRRywd8K";
var isSupabaseConfigured = Boolean(supabaseAnonKey);
var supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey, { auth: {
	persistSession: true,
	autoRefreshToken: true,
	detectSessionInUrl: true
} }) : null;
function isProgress(value) {
	return typeof value === "object" && value !== null && "version" in value;
}
var progressSaveQueues = /* @__PURE__ */ new Map();
async function loadRemoteProgress(userId) {
	if (!isSupabaseConfigured || !supabase) return null;
	const { data, error } = await supabase.from("learning_progress").select("progress").eq("user_id", userId).maybeSingle();
	if (error) throw new Error(error.message);
	if (!data || !isProgress(data.progress)) return null;
	return data.progress;
}
async function saveRemoteProgress(userId, progress) {
	if (!isSupabaseConfigured || !supabase) return false;
	const client = supabase;
	const previousSave = progressSaveQueues.get(userId) ?? Promise.resolve();
	let saved = false;
	const currentSave = previousSave.then(async () => {
		try {
			const { error } = await client.from("learning_progress").upsert({
				user_id: userId,
				progress,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}, { onConflict: "user_id" });
			if (error) {
				console.error("Не удалось сохранить прогресс в Supabase:", error);
				return;
			}
			saved = true;
		} catch (error) {
			console.error("Не удалось сохранить прогресс в Supabase:", error);
		}
	});
	progressSaveQueues.set(userId, currentSave);
	await currentSave;
	if (progressSaveQueues.get(userId) === currentSave) progressSaveQueues.delete(userId);
	return saved;
}
var USERS_KEY = "codespace-local-users-v1";
var SESSION_KEY = "codespace-local-session-v1";
var PASSWORD_ITERATIONS = 12e4;
function getStorage() {
	if (typeof window === "undefined") throw new Error("Авторизация доступна только в браузере.");
	try {
		return window.localStorage;
	} catch {
		throw new Error("Браузер заблокировал локальное хранилище.");
	}
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readUsers() {
	const raw = getStorage().getItem(USERS_KEY);
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) throw new Error("Некорректный формат списка аккаунтов.");
		return parsed.filter((item) => typeof item === "object" && item !== null && "id" in item && typeof item.id === "string" && "email" in item && typeof item.email === "string" && "displayName" in item && typeof item.displayName === "string" && "salt" in item && typeof item.salt === "string" && "passwordHash" in item && typeof item.passwordHash === "string");
	} catch {
		throw new Error("Не удалось прочитать локальные аккаунты. Очистите данные авторизации браузера.");
	}
}
function bytesToBase64(bytes) {
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}
function base64ToBytes(value) {
	return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}
function createId() {
	return crypto.randomUUID();
}
async function hashPassword(password, salt) {
	const passwordBytes = new TextEncoder().encode(password);
	const passwordBuffer = new ArrayBuffer(passwordBytes.byteLength);
	new Uint8Array(passwordBuffer).set(passwordBytes);
	const saltBuffer = new ArrayBuffer(salt.byteLength);
	new Uint8Array(saltBuffer).set(salt);
	const key = await crypto.subtle.importKey("raw", passwordBuffer, "PBKDF2", false, ["deriveBits"]);
	const bits = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: saltBuffer,
		iterations: PASSWORD_ITERATIONS,
		hash: "SHA-256"
	}, key, 256);
	return bytesToBase64(new Uint8Array(bits));
}
function toSession(user) {
	return { user: {
		id: user.id,
		email: user.email,
		displayName: user.displayName,
		role: "learner"
	} };
}
function saveSession(session) {
	getStorage().setItem(SESSION_KEY, JSON.stringify(session));
	return session;
}
function getCurrentLocalSession() {
	if (typeof window === "undefined") return null;
	try {
		const raw = getStorage().getItem(SESSION_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!isRecord(parsed) || !isRecord(parsed["user"])) return null;
		const { id, email, displayName, role } = parsed["user"];
		if (typeof id !== "string" || typeof email !== "string" || typeof displayName !== "string" || role !== "learner" && role !== "developer" || role === "developer" && id !== "codespace-developer-demo") return null;
		return { user: {
			id,
			email,
			displayName,
			role
		} };
	} catch {
		return null;
	}
}
async function registerLocalAccount(credentials) {
	const displayName = credentials.displayName.trim();
	const email = credentials.email.trim().toLowerCase();
	if (displayName.length < 2) throw new Error("Имя должно содержать не менее двух символов.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Укажите корректный email.");
	if (credentials.password.length < 8) throw new Error("Пароль должен содержать не менее 8 символов.");
	const users = readUsers();
	if (users.some((user) => user.email === email)) throw new Error("Аккаунт с таким email уже существует.");
	const salt = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	const user = {
		id: createId(),
		email,
		displayName,
		salt: bytesToBase64(salt),
		passwordHash: await hashPassword(credentials.password, salt)
	};
	users.push(user);
	getStorage().setItem(USERS_KEY, JSON.stringify(users));
	migrateLegacyProgress(user.id);
	return saveSession(toSession(user));
}
function migrateLegacyProgress(userId) {
	const storage = getStorage();
	const marker = "codespace-legacy-progress-owner-v1";
	if (storage.getItem(marker)) return;
	if (!saveProgress(loadProgress(), void 0, userId)) throw new Error("Не удалось перенести старый прогресс в новый аккаунт.");
	storage.setItem(marker, userId);
}
async function loginLocalAccount(credentials) {
	const email = credentials.email.trim().toLowerCase();
	const user = readUsers().find((item) => item.email === email);
	if (!user) throw new Error("Неверный email или пароль.");
	try {
		const expected = base64ToBytes(user.passwordHash);
		const actual = base64ToBytes(await hashPassword(credentials.password, base64ToBytes(user.salt)));
		if (!(expected.length === actual.length && expected.every((byte, index) => byte === actual[index]))) throw new Error("Неверный email или пароль.");
	} catch (error) {
		if (error instanceof Error && error.message === "Неверный email или пароль.") throw error;
		throw new Error("Не удалось проверить пароль в этом браузере.");
	}
	return saveSession(toSession(user));
}
function createLocalDeveloperSession() {
	return saveSession({ user: {
		id: "codespace-developer-demo",
		email: "developer@codespace.local",
		displayName: "Судейский аккаунт",
		role: "developer"
	} });
}
function logoutLocalAccount() {
	getStorage().removeItem(SESSION_KEY);
}
var localAuthService = {
	getCurrentSession: async () => getCurrentLocalSession(),
	register: registerLocalAccount,
	login: loginLocalAccount,
	createDeveloperSession: createLocalDeveloperSession,
	logout: logoutLocalAccount
};
async function migrateLocalProgress(userId) {
	if (!isSupabaseConfigured) return;
	const remoteProgress = await loadRemoteProgress(userId);
	if (remoteProgress) {
		saveProgress(remoteProgress, void 0, userId);
		return;
	}
	const localProgress = loadProgress();
	await saveRemoteProgress(userId, localProgress);
	saveProgress(localProgress, void 0, userId);
}
function toAuthSession(sessionUser) {
	const email = sessionUser.email ?? "";
	const metadataName = sessionUser.user_metadata?.["display_name"];
	const displayName = typeof metadataName === "string" && metadataName.trim().length >= 2 ? metadataName.trim() : email.split("@")[0] || "Ученик";
	return { user: {
		id: sessionUser.id,
		email,
		displayName,
		role: "learner"
	} };
}
async function getCurrentSupabaseSession() {
	if (!isSupabaseConfigured || !supabase) return localAuthService.getCurrentSession();
	const localSession = await localAuthService.getCurrentSession();
	if (localSession?.user.role === "developer") return localSession;
	const { data, error } = await supabase.auth.getSession();
	if (error) throw new Error("Не удалось восстановить сессию. Проверьте подключение и попробуйте снова.");
	if (!data.session) return null;
	return toAuthSession(data.session.user);
}
async function registerAccount(credentials) {
	if (!isSupabaseConfigured || !supabase) return localAuthService.register(credentials);
	const displayName = credentials.displayName.trim();
	const email = credentials.email.trim().toLowerCase();
	if (displayName.length < 2) throw new Error("Имя должно содержать не менее двух символов.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Укажите корректный email.");
	if (credentials.password.length < 8) throw new Error("Пароль должен содержать не менее 8 символов.");
	if ((await localAuthService.getCurrentSession())?.user.role === "developer") localAuthService.logout();
	const { data, error } = await supabase.auth.signUp({
		email,
		password: credentials.password,
		options: { data: { display_name: displayName } }
	});
	if (error) {
		if (error.message.toLowerCase().includes("already registered")) throw new Error("Аккаунт с таким email уже существует.");
		throw new Error(error.message);
	}
	if (!data.session || !data.user) throw new Error("Аккаунт создан. Проверьте email и подтвердите регистрацию, затем войдите.");
	await migrateLocalProgress(data.user.id);
	return toAuthSession(data.user);
}
async function loginAccount(credentials) {
	if (!isSupabaseConfigured || !supabase) return localAuthService.login(credentials);
	if ((await localAuthService.getCurrentSession())?.user.role === "developer") localAuthService.logout();
	const email = credentials.email.trim().toLowerCase();
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password: credentials.password
	});
	if (error || !data.session || !data.user) throw new Error("Неверный email или пароль.");
	await migrateLocalProgress(data.user.id);
	return toAuthSession(data.user);
}
async function logoutAccount() {
	if ((await localAuthService.getCurrentSession())?.user.role === "developer") {
		localAuthService.logout();
		return;
	}
	if (isSupabaseConfigured && supabase) await supabase.auth.signOut();
	else localAuthService.logout();
}
var supabaseAuthService = {
	getCurrentSession: getCurrentSupabaseSession,
	register: registerAccount,
	login: loginAccount,
	createDeveloperSession: () => {
		return localAuthService.createDeveloperSession();
	},
	logout: async () => {
		await logoutAccount();
	}
};
var THEME_STORAGE_KEY = "codespace-theme";
var webSubmodules = [{
	id: "html",
	name: "Блок 1 · HTML",
	hasLessons: true
}, {
	id: "html-css",
	name: "Блок 2 · HTML + CSS",
	hasLessons: true
}];
var htmlLessons = [
	{
		id: "intro",
		name: "Введение в HTML"
	},
	{
		id: "structure",
		name: "Структура документа"
	},
	{
		id: "tags",
		name: "Теги и атрибуты"
	},
	{
		id: "headings",
		name: "Заголовки и параграфы"
	},
	{
		id: "links",
		name: "Ссылки и навигация"
	},
	{
		id: "images",
		name: "Изображения"
	},
	{
		id: "lists",
		name: "Списки"
	},
	{
		id: "tables",
		name: "Таблицы"
	},
	{
		id: "forms",
		name: "Формы"
	},
	{
		id: "semantic",
		name: "Семантические теги"
	}
];
var htmlCssLessons = [
	{
		id: "css-connection",
		name: "Подключение CSS к HTML"
	},
	{
		id: "css-selectors",
		name: "Селекторы и правила CSS"
	},
	{
		id: "css-cascade",
		name: "Каскад и наследование"
	},
	{
		id: "css-colors",
		name: "Цвета и фон"
	},
	{
		id: "css-typography",
		name: "Текст и шрифты"
	},
	{
		id: "css-box-model",
		name: "Блочная модель"
	},
	{
		id: "css-flexbox",
		name: "Расположение элементов с Flexbox"
	},
	{
		id: "css-grid",
		name: "Сетки с CSS Grid"
	},
	{
		id: "css-responsive",
		name: "Адаптивная верстка"
	},
	{
		id: "css-project",
		name: "Итоговая страница на HTML и CSS"
	}
];
var standaloneCourseLessons = [
	{
		id: "python-intro",
		courseId: "python",
		name: "Первая программа на Python"
	},
	{
		id: "csharp-intro",
		courseId: "csharp",
		name: "Первая программа на C#"
	},
	{
		id: "gamedev-intro",
		courseId: "gamedev",
		name: "Как устроена игра"
	}
];
var cssLessonContent = {
	"css-connection": {
		Theory: LessonCss01Theory,
		exercises: lessonCss01Exercises
	},
	"css-selectors": {
		Theory: LessonCss02Theory,
		exercises: lessonCss02Exercises
	},
	"css-cascade": {
		Theory: LessonCss03Theory,
		exercises: lessonCss03Exercises
	},
	"css-colors": {
		Theory: LessonCss04Theory,
		exercises: lessonCss04Exercises
	},
	"css-typography": {
		Theory: LessonCss05Theory,
		exercises: lessonCss05Exercises
	},
	"css-box-model": {
		Theory: LessonCss06Theory,
		exercises: lessonCss06Exercises
	},
	"css-flexbox": {
		Theory: LessonCss07Theory,
		exercises: lessonCss07Exercises
	},
	"css-grid": {
		Theory: LessonCss08Theory,
		exercises: lessonCss08Exercises
	},
	"css-responsive": {
		Theory: LessonCss09Theory,
		exercises: lessonCss09Exercises
	},
	"css-project": {
		Theory: LessonCss10Theory,
		exercises: lessonCss10Exercises
	}
};
var allLessonExercises = [
	...Object.values(lesson01Exercises).flat(),
	...Object.values(lesson02Exercises).flat(),
	...Object.values(lesson03Exercises).flat(),
	...Object.values(lesson04Exercises).flat(),
	...Object.values(lesson05Exercises).flat(),
	...Object.values(lesson06Exercises).flat(),
	...Object.values(lesson07Exercises).flat(),
	...Object.values(lesson08Exercises).flat(),
	...Object.values(lesson09Exercises).flat(),
	...Object.values(lesson10Exercises).flat(),
	...Object.values(cssLessonContent).flatMap(({ exercises }) => Object.values(exercises).flat()),
	...Object.values(courseFirstLessonExercises).flatMap(({ practice, homework }) => [...practice, ...homework])
];
function LessonExercises({ userId, lessonId, mode, exercises, onGoToHomework, canGoToNextLesson, onGoToNextLesson, onExerciseComplete, onExerciseReset, onRemoteSaveError, canSyncRemote }) {
	const [selectedExerciseIndex, setSelectedExerciseIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [checkedExercises, setCheckedExercises] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [showSolution, setShowSolution] = (0, import_react.useState)(false);
	const [showHint, setShowHint] = (0, import_react.useState)(false);
	const [statuses, setStatuses] = (0, import_react.useState)({});
	const [previewRefreshKey, setPreviewRefreshKey] = (0, import_react.useState)(0);
	const initializedDrafts = (0, import_react.useRef)(false);
	const exercise = exercises[selectedExerciseIndex];
	(0, import_react.useEffect)(() => {
		const progress = loadProgress(void 0, userId);
		const completedIds = exercises.map((item) => item.id).filter((id) => progress.completedExercises[id]?.completed === true);
		setCheckedExercises(new Set(completedIds));
		setAnswers(progress.drafts);
	}, [exercises, userId]);
	(0, import_react.useEffect)(() => {
		if (!initializedDrafts.current) {
			initializedDrafts.current = true;
			return;
		}
		if (!canSyncRemote) return;
		const timeout = window.setTimeout(() => {
			const progress = loadProgress(void 0, userId);
			const latestProgress = {
				...progress,
				drafts: {
					...progress.drafts,
					...answers
				}
			};
			saveProgress(latestProgress, void 0, userId);
			saveRemoteProgress(userId, latestProgress).then((saved) => {
				if (!saved) onRemoteSaveError();
			});
		}, 500);
		return () => window.clearTimeout(timeout);
	}, [
		answers,
		canSyncRemote,
		onRemoteSaveError,
		userId
	]);
	if (!exercise) return null;
	const exerciseStatus = statuses[exercise.id];
	const language = lessonId === "python-intro" ? "Python" : lessonId === "csharp-intro" ? "C#" : lessonId === "gamedev-intro" ? "Псевдокод" : "HTML";
	const fileName = language === "Python" ? "main.py" : language === "C#" ? "Program.cs" : language === "Псевдокод" ? "game-loop.txt" : "index.html";
	const updateAnswer = (value) => {
		setAnswers((previous) => ({
			...previous,
			[exercise.id]: value
		}));
		const progress = loadProgress(void 0, userId);
		saveProgress({
			...progress,
			drafts: {
				...progress.drafts,
				[exercise.id]: value
			}
		}, void 0, userId);
		setStatuses((previous) => {
			const next = { ...previous };
			delete next[exercise.id];
			return next;
		});
	};
	const checkAnswer = () => {
		const code = answers[exercise.id] ?? "";
		const checks = exercise.checks?.length ? exercise.checks : createHtmlStructureChecks(exercise.solution);
		const result = checks.length ? validateHtmlAnswer(code, checks) : {
			valid: false,
			error: "Для этого задания пока не настроена проверка."
		};
		if (!result.valid) {
			setStatuses((previous) => ({
				...previous,
				[exercise.id]: {
					type: "error",
					message: result.error
				}
			}));
			return;
		}
		setStatuses((previous) => ({
			...previous,
			[exercise.id]: {
				type: "success",
				message: "Задание выполнено!"
			}
		}));
		setCheckedExercises((previous) => new Set(previous).add(exercise.id));
		const nextProgress = markExerciseComplete(loadProgress(void 0, userId), exercise.id, void 0, userId);
		if (canSyncRemote) saveRemoteProgress(userId, nextProgress).then((saved) => {
			if (!saved) onRemoteSaveError();
		});
		onExerciseComplete(exercise.id);
	};
	const clearAnswer = () => {
		setAnswers((previous) => {
			const next = { ...previous };
			delete next[exercise.id];
			return next;
		});
		setStatuses((previous) => {
			const next = { ...previous };
			delete next[exercise.id];
			return next;
		});
		setCheckedExercises((previous) => {
			const next = new Set(previous);
			next.delete(exercise.id);
			return next;
		});
		const nextProgress = clearExerciseProgress(loadProgress(void 0, userId), exercise.id, void 0, userId);
		if (canSyncRemote) saveRemoteProgress(userId, nextProgress).then((saved) => {
			if (!saved) onRemoteSaveError();
		});
		onExerciseReset(exercise.id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "lesson-exercises",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "exercise-list",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-list-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode === "practice" ? "ТРЕНИРОВКА" : "САМОСТОЯТЕЛЬНАЯ РАБОТА" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [exercises.length, " задания"] })]
				}),
				exercises.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `exercise-list-item ${index === selectedExerciseIndex ? "exercise-list-item-active" : ""}`,
					onClick: () => {
						setSelectedExerciseIndex(index);
						setShowSolution(false);
						setShowHint(false);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "exercise-list-number",
						children: checkedExercises.has(item.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }) : index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "exercise-list-title",
						children: item.title
					})]
				}, item.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-list-note",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Пиши код прямо в редакторе" })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "exercise-work",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "exercise-heading-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"ЗАДАНИЕ ",
						selectedExerciseIndex + 1,
						" ИЗ ",
						exercises.length
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: exercise.title })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-prompt",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Что нужно сделать" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: exercise.description }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: exercise.requirements.map((requirement) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: requirement }, requirement)) })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-sandbox",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "exercise-editor",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "exercise-editor-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "exercise-editor-dot" }),
									" ",
									fileName
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "exercise-reset-button",
									onClick: clearAnswer,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), " Сбросить код"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								"aria-label": `Поле для решения: ${exercise.title}`,
								autoCapitalize: "off",
								autoComplete: "off",
								autoCorrect: "off",
								spellCheck: false,
								value: answers[exercise.id] ?? "",
								onChange: (event) => updateAnswer(event.target.value),
								onKeyDown: (event) => {
									if (event.key !== "Tab") return;
									event.preventDefault();
									const textarea = event.currentTarget;
									const start = textarea.selectionStart;
									const end = textarea.selectionEnd;
									const value = textarea.value;
									const nextValue = `${value.slice(0, start)}  ${value.slice(end)}`;
									updateAnswer(nextValue);
									requestAnimationFrame(() => {
										textarea.selectionStart = start + 2;
										textarea.selectionEnd = start + 2;
									});
								},
								placeholder: "Напиши своё решение здесь..."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "exercise-editor-footer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(answers[exercise.id] ?? "").split("\n").length, " строк"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: language })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "exercise-preview",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "exercise-preview-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: language === "HTML" ? "Предпросмотр" : "Просмотр кода" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "exercise-live-badge",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " Live"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPreviewRefreshKey((key) => key + 1),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), " Обновить"]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: `Предпросмотр: ${exercise.title}`,
							sandbox: "allow-popups allow-popups-to-escape-sandbox",
							srcDoc: createPracticePreviewDocument(answers[exercise.id] ?? "")
						}, previewRefreshKey)]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "exercise-solution-toggle",
					"aria-expanded": showSolution,
					"aria-controls": `exercise-solution-${exercise.id}`,
					onClick: () => setShowSolution((isVisible) => !isVisible),
					children: [showSolution ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" }), showSolution ? "Скрыть эталонное решение" : "Показать эталонное решение"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-solution",
					id: `exercise-solution-${exercise.id}`,
					hidden: !showSolution,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "exercise-solution-header",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Эталонное решение" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: language })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: exercise.solution }) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "exercise-hint-button",
						"aria-expanded": showHint,
						onClick: () => setShowHint((isVisible) => !isVisible),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }),
							" ",
							showHint ? "Скрыть подсказку" : "Подсказка"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "exercise-check-button",
						onClick: checkAnswer,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " Проверить решение"]
					})]
				}),
				showHint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-hint",
					role: "note",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exercise.hint ?? `Используй конструкции ${language} из условия задания.` })]
				}),
				exerciseStatus?.type === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-error",
					role: "alert",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "exercise-status-icon",
						children: "!"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exerciseStatus.message })]
				}),
				exerciseStatus?.type === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-success",
					role: "status",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Задание выполнено!" }) }),
						mode === "practice" && selectedExerciseIndex === exercises.length - 1 && isLessonPracticeComplete(lessonId, checkedExercises) ? canGoToNextLesson && onGoToNextLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onGoToNextLesson,
							children: ["Перейти к следующему уроку ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						}) : onGoToHomework ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onGoToHomework,
							children: ["Перейти к домашке ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						}) : null : mode === "homework" && selectedExerciseIndex === exercises.length - 1 && canGoToNextLesson && onGoToNextLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onGoToNextLesson,
							children: ["Перейти к следующему уроку ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setSelectedExerciseIndex((index) => Math.min(exercises.length - 1, index + 1));
								setShowSolution(false);
								setShowHint(false);
							},
							children: ["Следующее задание ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "exercise-pagination",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: selectedExerciseIndex === 0,
							onClick: () => {
								setSelectedExerciseIndex((index) => Math.max(0, index - 1));
								setShowSolution(false);
								setShowHint(false);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Предыдущее"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							selectedExerciseIndex + 1,
							" / ",
							exercises.length
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: selectedExerciseIndex === exercises.length - 1,
							onClick: () => {
								setSelectedExerciseIndex((index) => Math.min(exercises.length - 1, index + 1));
								setShowSolution(false);
								setShowHint(false);
							},
							children: ["Следующее ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})
					]
				})
			]
		})]
	});
}
function CourseCatalog({ selectedCourse, onContinue, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "course-catalog custom-scrollbar",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "catalog-intro",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "catalog-kicker",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " ТВОЙ ПУТЬ В КОДЕ"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Выберите курс" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Учитесь в своём темпе и шаг за шагом осваивайте новые навыки." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "featured-course",
				"aria-label": "Начать обучение",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "featured-course-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "featured-course-kicker",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), " НАЧНИТЕ ОБУЧЕНИЕ"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: selectedCourse.name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selectedCourse.description }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "featured-course-button",
							onClick: () => onContinue(selectedCourse.id),
							children: ["Начать курс ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "catalog-section",
				"aria-labelledby": "catalog-courses-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "catalog-section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "catalog-courses-heading",
						children: "Все курсы"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Найдите направление, которое вам интересно" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "catalog-count",
						children: [courses.length, " направлений"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "catalog-course-grid",
					children: courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-course": course.id,
						className: "catalog-course-card",
						onClick: () => onSelect(course.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "catalog-course-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "catalog-course-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "catalog-course-name",
								children: course.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "catalog-course-description",
								children: course.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "catalog-course-bottom",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "catalog-course-action",
									children: ["Подробнее ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
								})
							})
						]
					}, course.id))
				})]
			})
		]
	});
}
function StartedCourses({ startedCourses, onOpen, onBrowse }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "started-courses custom-scrollbar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "started-courses-header",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "catalog-kicker",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-3.5 w-3.5" }), " ТВОЁ ОБУЧЕНИЕ"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Мой прогресс" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Здесь собраны курсы, которые ты уже начал. Выбери курс, чтобы продолжить обучение." })
			]
		}), startedCourses.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "started-course-section",
			"aria-labelledby": "started-courses-heading",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "catalog-section-heading",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "started-courses-heading",
					children: "Начатые курсы"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					startedCourses.length,
					" ",
					startedCourses.length === 1 ? "курс" : "курса"
				] })] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "started-course-grid",
				children: startedCourses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "started-course-card",
					onClick: () => onOpen(course.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "started-course-icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "started-course-copy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: course.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.description })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "started-course-action",
							children: ["Продолжить курс ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})
					]
				}, course.id))
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "started-courses-empty",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "started-empty-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Пока нет начатых курсов" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Выбери направление в каталоге и нажми «Начать курс» — после этого оно появится здесь." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "featured-course-button",
					onClick: onBrowse,
					children: ["Перейти к курсам ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})
			]
		})]
	});
}
function CoursePlaceholder({ course, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "started-courses custom-scrollbar",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "started-courses-empty",
			"aria-label": `Курс ${course.name} пока недоступен`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "started-empty-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Уроки скоро появятся" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Материалы курса «",
					course.name,
					"» пока готовятся."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "featured-course-button",
					onClick: onBack,
					children: ["Мой прогресс ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})
			]
		})
	});
}
function CourseDetails({ course, onBack, onStart }) {
	const outline = course.outline;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "course-details custom-scrollbar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "course-details-back",
			onClick: onBack,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Все курсы"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "course-details-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "course-start-panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "course-start-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "course-start-label",
						children: "ГОТОВЫ НАЧАТЬ?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "course-start-button",
						onClick: () => onStart(course.id),
						children: ["Начать курс ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "course-details-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "catalog-kicker",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), " О КУРСЕ"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: course.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "course-details-lead",
						children: course.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "course-details-section",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "О чём этот курс" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: outline.overview })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "course-details-section",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Что вы изучите" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "course-topic-list",
							children: outline.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), topic] }, topic))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "course-details-section course-outcome",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Результат обучения" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: outline.outcome })]
					})
				]
			})]
		})]
	});
}
function Index() {
	const [authReady, setAuthReady] = (0, import_react.useState)(false);
	const [session, setSession] = (0, import_react.useState)(null);
	const [authError, setAuthError] = (0, import_react.useState)("");
	const [theme, setTheme] = (0, import_react.useState)("dark");
	const themeStorageInitialized = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		supabaseAuthService.getCurrentSession().then((currentSession) => {
			if (!active) return;
			setSession(currentSession);
		}).catch((reason) => {
			if (!active) return;
			setAuthError(reason instanceof Error ? reason.message : "Не удалось восстановить сессию.");
		}).finally(() => {
			if (active) setAuthReady(true);
		});
		return () => {
			active = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			setTheme(window.localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark");
		} catch {
			setTheme("dark");
		}
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset["theme"] = theme;
		if (!themeStorageInitialized.current) {
			themeStorageInitialized.current = true;
			return;
		}
		try {
			window.localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {}
	}, [theme]);
	const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
	const handleAuthenticated = (nextSession) => setSession(nextSession);
	const handleLogout = async () => {
		try {
			await supabaseAuthService.logout();
			setSession(null);
			setAuthError("");
		} catch (reason) {
			setAuthError(reason instanceof Error ? reason.message : "Не удалось выйти из аккаунта.");
		}
	};
	if (!authReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center bg-background text-foreground",
		children: "Загрузка..."
	});
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthScreen, {
		theme,
		onToggleTheme: toggleTheme,
		onAuthenticated: handleAuthenticated,
		initialError: authError
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {
		account: session.user,
		theme,
		onToggleTheme: toggleTheme,
		onLogout: handleLogout
	}, session.user.id);
}
function AuthScreen({ theme, onToggleTheme, onAuthenticated, initialError }) {
	const [mode, setMode] = (0, import_react.useState)("login");
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(initialError);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const handleSubmit = async (event) => {
		event.preventDefault();
		setError("");
		setBusy(true);
		try {
			onAuthenticated(mode === "register" ? await supabaseAuthService.register({
				displayName,
				email,
				password
			}) : await supabaseAuthService.login({
				email,
				password
			}));
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Не удалось выполнить вход.");
		} finally {
			setBusy(false);
		}
	};
	const handleDeveloperLogin = () => {
		try {
			const developerSession = supabaseAuthService.createDeveloperSession();
			const progress = loadProgress(void 0, developerSession.user.id);
			const completedExercises = { ...progress.completedExercises };
			for (const exercise of allLessonExercises) completedExercises[exercise.id] = { completed: true };
			if (!saveProgress({
				...progress,
				completedExercises,
				startedCourseIds: courses.map((course) => course.id),
				selectedCourseId: "web",
				selectedLessonId: "intro",
				selectedLessonSection: "practice"
			}, void 0, developerSession.user.id)) {
				supabaseAuthService.logout();
				throw new Error("Не удалось сохранить прогресс демо-аккаунта в браузере.");
			}
			onAuthenticated(developerSession);
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Не удалось открыть демо-аккаунт.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "theme-auth-screen grid min-h-dvh place-items-center bg-background px-4 py-8 text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "theme-toggle theme-toggle-auth",
			onClick: onToggleTheme,
			"aria-label": `Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`,
			title: `Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`,
			children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { "aria-hidden": "true" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-2 text-sm font-semibold text-primary",
							children: "CodeSpace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-semibold",
							children: mode === "login" ? "С возвращением" : "Создать аккаунт"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: mode === "login" ? "Войди, чтобы продолжить обучение." : "Создай аккаунт для сохранения прогресса на всех устройствах."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-4",
					onSubmit: handleSubmit,
					children: [
						mode === "register" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Имя" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary",
								autoComplete: "name",
								required: true,
								minLength: 2,
								value: displayName,
								onChange: (event) => setDisplayName(event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary",
								type: "email",
								autoComplete: "email",
								required: true,
								value: email,
								onChange: (event) => setEmail(event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Пароль" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary",
								type: "password",
								autoComplete: mode === "login" ? "current-password" : "new-password",
								required: true,
								minLength: mode === "register" ? 8 : void 0,
								value: password,
								onChange: (event) => setPassword(event.target.value)
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
							role: "alert",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy,
							className: "w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60",
							children: busy ? "Подождите..." : mode === "login" ? "Войти" : "Зарегистрироваться"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 w-full text-sm text-primary hover:underline",
					onClick: () => {
						setError("");
						setMode((current) => current === "login" ? "register" : "login");
					},
					children: mode === "login" ? "Создать новый аккаунт" : "У меня уже есть аккаунт"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 border-t border-border pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleDeveloperLogin,
						className: "w-full rounded-lg border border-primary/40 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10",
						children: "Открыть судейский аккаунт — все уроки доступны"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs leading-relaxed text-muted-foreground",
						children: "Публичная демонстрационная сессия для проверки платформы. Её прогресс хранится только в этом браузере и не связан с реальными аккаунтами."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-xs leading-relaxed text-muted-foreground",
					children: isSupabaseConfigured ? "Аккаунт и прогресс синхронизируются через Supabase. Пароль не хранится в локальном хранилище приложения." : "Облачная авторизация не настроена: аккаунты и прогресс будут храниться только в этом браузере."
				})
			]
		})]
	});
}
function HelpCenter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "custom-scrollbar flex-1 overflow-y-auto px-5 py-8 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto max-w-4xl space-y-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-medium text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4" }), "СПРАВОЧНЫЙ ЦЕНТР"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-semibold tracking-tight",
							children: "Добро пожаловать в CodeSpace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-3xl text-sm leading-6 text-muted-foreground",
							children: "Здесь можно изучать программирование небольшими шагами: читать теорию, выполнять задания и возвращаться к сохранённому прогрессу."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mb-3 flex items-center gap-2 text-lg font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-primary" }), "Как начать обучение"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-inside list-decimal space-y-2 text-sm leading-6 text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Открой каталог и выбери курс, который хочешь изучать." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "В уроке сначала прочитай теорию, затем перейди к практике." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Введи ответ в редактор и нажми «Проверить решение»." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Для завершения урока выполни все задания практики и домашней работы." })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mb-3 flex items-center gap-2 text-lg font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4 text-primary" }), "Курсы и уроки"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-sm leading-6 text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Веб-разработка:"
								}), " сначала HTML, затем HTML и CSS. Уроки открываются по порядку после выполнения практики и домашки."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Python и C#:"
								}), " вводные уроки о командах, переменных и выводе данных."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Геймдев:"
								}), " знакомство с игровым циклом, вводом и состоянием игры."] })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mb-3 flex items-center gap-2 text-lg font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-primary" }), "Редактор и проверка"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-sm leading-6 text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "В HTML-уроках можно посмотреть предварительный вид страницы." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Кнопка «Подсказка» помогает вспомнить нужный элемент или конструкцию." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "«Показать эталонное решение» позволяет сравнить свой ответ с примером." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "В стартовых уроках Python, C# и геймдева редактор проверяет требуемые фрагменты текста, но не запускает код." })
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 text-lg font-semibold",
						children: "Прогресс и сохранение"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-6 text-muted-foreground",
						children: isSupabaseConfigured ? "Черновики и выполненные задания сохраняются в аккаунте и синхронизируются через Supabase. Если связь с облаком временно недоступна, приложение покажет уведомление; черновик также остаётся сохранённым в этом браузере. Для синхронизации между устройствами войди в тот же аккаунт." : "Облачная авторизация не настроена: аккаунт и прогресс хранятся только в этом браузере. Для сохранения между устройствами администратору нужно добавить переменные Supabase в настройки сайта."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-primary/30 bg-primary/5 p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mb-2 flex items-center gap-2 text-lg font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }), "Судейский аккаунт для проверки CodeSpace"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-6 text-muted-foreground",
						children: "На экране входа нажми «Открыть судейский аккаунт — все уроки доступны», чтобы открыть любой курс и урок без прохождения заданий по порядку. Это публичная демо-сессия без доступа к реальным аккаунтам и облачному прогрессу; её состояние хранится отдельно в браузере."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs leading-5 text-muted-foreground",
					children: "Совет: проходи задания самостоятельно, а эталонное решение используй для проверки после попытки."
				})
			]
		})
	});
}
function Dashboard({ account, theme, onToggleTheme, onLogout }) {
	const [initialProgress] = (0, import_react.useState)(() => loadProgress(void 0, account.id));
	const initialCompletedExerciseIds = new Set(Object.entries(initialProgress.completedExercises).filter(([, result]) => result.completed).map(([exerciseId]) => exerciseId));
	if (account.role === "developer") for (const exercise of allLessonExercises) initialCompletedExerciseIds.add(exercise.id);
	const restoredLessonId = initialProgress.selectedLessonId && getAvailableLessonIds(initialCompletedExerciseIds).has(initialProgress.selectedLessonId) ? initialProgress.selectedLessonId : null;
	const [completedExerciseIds, setCompletedExerciseIds] = (0, import_react.useState)(() => initialCompletedExerciseIds);
	const [selectedCourseId, setSelectedCourseId] = (0, import_react.useState)(() => initialProgress.selectedCourseId);
	const [showCatalog, setShowCatalog] = (0, import_react.useState)(() => restoredLessonId === null);
	const [showStartedCourses, setShowStartedCourses] = (0, import_react.useState)(false);
	const [showHelp, setShowHelp] = (0, import_react.useState)(false);
	const [startedCourseIds, setStartedCourseIds] = (0, import_react.useState)(() => initialProgress.startedCourseIds);
	const [detailCourseId, setDetailCourseId] = (0, import_react.useState)(null);
	const [coursePlaceholderId, setCoursePlaceholderId] = (0, import_react.useState)(null);
	const [expandedCourses, setExpandedCourses] = (0, import_react.useState)(/* @__PURE__ */ new Set(["web"]));
	const [expandedSubmodules, setExpandedSubmodules] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [selectedSubmoduleId, setSelectedSubmoduleId] = (0, import_react.useState)(null);
	const [selectedLessonId, setSelectedLessonId] = (0, import_react.useState)(() => restoredLessonId);
	const [selectedLessonSection, setSelectedLessonSection] = (0, import_react.useState)(() => initialProgress.selectedLessonSection);
	const [progressSynced, setProgressSynced] = (0, import_react.useState)(false);
	const [progressSyncError, setProgressSyncError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let active = true;
		if (account.role === "developer") {
			setProgressSynced(true);
			return () => {
				active = false;
			};
		}
		loadRemoteProgress(account.id).then((remoteProgress) => {
			if (!active) return;
			const nextProgress = remoteProgress ?? loadProgress(void 0, account.id);
			if (remoteProgress) saveProgress(remoteProgress, void 0, account.id);
			else saveRemoteProgress(account.id, nextProgress).then((saved) => {
				if (!saved && active) setProgressSyncError("Не удалось сохранить прогресс в облако. Попробуем ещё раз позже.");
			});
			const completedIds = new Set(Object.entries(nextProgress.completedExercises).filter(([, result]) => result.completed).map(([exerciseId]) => exerciseId));
			const lessonId = nextProgress.selectedLessonId && getAvailableLessonIds(completedIds).has(nextProgress.selectedLessonId) ? nextProgress.selectedLessonId : null;
			setCompletedExerciseIds(completedIds);
			setStartedCourseIds(nextProgress.startedCourseIds);
			setSelectedCourseId(nextProgress.selectedCourseId);
			setSelectedLessonId(lessonId);
			setSelectedLessonSection(nextProgress.selectedLessonSection);
			setShowCatalog(lessonId === null);
			setProgressSyncError("");
			setProgressSynced(true);
		}).catch((error) => {
			if (active) setProgressSyncError(error instanceof Error ? `Не удалось загрузить прогресс из облака: ${error.message}` : "Не удалось загрузить прогресс из облака. Повторите попытку позже.");
		});
		return () => {
			active = false;
		};
	}, [account.id, account.role]);
	(0, import_react.useEffect)(() => {
		const progress = loadProgress(void 0, account.id);
		const completedExerciseEntries = Array.from(completedExerciseIds).map((exerciseId) => {
			const updatedAt = progress.completedExercises[exerciseId]?.updatedAt;
			return [exerciseId, {
				completed: true,
				...updatedAt ? { updatedAt } : {}
			}];
		});
		const nextProgress = {
			...progress,
			completedExercises: account.role === "developer" ? {
				...progress.completedExercises,
				...Object.fromEntries(allLessonExercises.map((exercise) => [exercise.id, { completed: true }]))
			} : Object.fromEntries(completedExerciseEntries),
			startedCourseIds,
			selectedCourseId,
			selectedLessonId,
			selectedLessonSection
		};
		saveProgress(nextProgress, void 0, account.id);
		if (account.role !== "developer" && progressSynced) saveRemoteProgress(account.id, nextProgress).then((saved) => {
			if (saved) setProgressSyncError("");
			else setProgressSyncError("Не удалось сохранить прогресс в облако. Он пока сохранён в этом браузере.");
		});
	}, [
		account.id,
		account.role,
		completedExerciseIds,
		progressSynced,
		selectedCourseId,
		selectedLessonId,
		selectedLessonSection,
		startedCourseIds
	]);
	const selectedLesson = selectedLessonId ? htmlLessons.find((lesson) => lesson.id === selectedLessonId) ?? htmlCssLessons.find((lesson) => lesson.id === selectedLessonId) ?? standaloneCourseLessons.find((lesson) => lesson.id === selectedLessonId) : null;
	const isHtmlLesson = Boolean(selectedLesson && htmlLessons.some((lesson) => lesson.id === selectedLesson.id));
	const isHtmlCssLesson = Boolean(selectedLesson && htmlCssLessons.some((lesson) => lesson.id === selectedLesson.id));
	const selectedLessonCourseId = selectedLesson && "courseId" in selectedLesson ? selectedLesson.courseId : "web";
	const isStandaloneLesson = Boolean(selectedLesson && standaloneCourseLessons.some((lesson) => lesson.id === selectedLesson.id));
	const selectedStandaloneExercises = selectedLesson ? courseFirstLessonExercises[selectedLesson.id] : void 0;
	const selectedLessonNumber = selectedLesson ? isHtmlLesson ? htmlLessons.findIndex((lesson) => lesson.id === selectedLesson.id) + 1 : isHtmlCssLesson ? htmlCssLessons.findIndex((lesson) => lesson.id === selectedLesson.id) + 1 : 1 : 0;
	const selectedLessonCourseName = getCourse(selectedLessonCourseId)?.name ?? defaultCourse.name;
	const selectedCssLessonContent = selectedLesson ? cssLessonContent[selectedLesson.id] : void 0;
	const SelectedCssTheory = selectedCssLessonContent?.Theory;
	isHtmlCssLesson ? htmlCssLessons.length : htmlLessons.length;
	const unlockedLessonIds = getAvailableLessonIds(completedExerciseIds);
	const nextLessonId = selectedLesson ? getNextLessonId(selectedLesson.id) : void 0;
	const nextLesson = nextLessonId ? [...htmlLessons, ...htmlCssLessons].find((lesson) => lesson.id === nextLessonId) : void 0;
	const handleCourseClick = (courseId) => {
		const course = courses.find((c) => c.id === courseId);
		if (!course) return;
		if (course?.hasSubmenu) {
			setExpandedCourses((prev) => {
				const newSet = new Set(prev);
				if (newSet.has(courseId)) newSet.delete(courseId);
				else newSet.add(courseId);
				return newSet;
			});
			return;
		}
		setExpandedCourses((prev) => {
			const newSet = new Set(prev);
			if (newSet.has(courseId)) newSet.delete(courseId);
			else newSet.add(courseId);
			return newSet;
		});
	};
	const handleSubmoduleClick = (submoduleId) => {
		if (webSubmodules.find((s) => s.id === submoduleId)?.hasLessons) setExpandedSubmodules((prev) => {
			const newSet = new Set(prev);
			if (newSet.has(submoduleId)) newSet.delete(submoduleId);
			else newSet.add(submoduleId);
			return newSet;
		});
	};
	const handleLessonClick = (lessonId) => {
		if (!unlockedLessonIds.has(lessonId)) return;
		setShowHelp(false);
		const courseId = standaloneCourseLessons.find((lesson) => lesson.id === lessonId)?.courseId ?? "web";
		const submoduleId = htmlCssLessons.some((lesson) => lesson.id === lessonId) ? "html-css" : courseId === "web" ? "html" : null;
		setDetailCourseId(null);
		setCoursePlaceholderId(null);
		setShowStartedCourses(false);
		setShowCatalog(false);
		setSelectedCourseId(courseId);
		setStartedCourseIds((previous) => previous.includes(courseId) ? previous : [...previous, courseId]);
		setSelectedSubmoduleId(submoduleId);
		setSelectedLessonId(lessonId);
		setSelectedLessonSection("theory");
	};
	const handleCatalogCourseSelect = (courseId) => {
		setShowHelp(false);
		setDetailCourseId(courseId);
		setCoursePlaceholderId(null);
		setShowStartedCourses(false);
		setSelectedCourseId(courseId);
		setSelectedSubmoduleId(null);
		setShowCatalog(false);
	};
	const handleCourseStart = (courseId) => {
		setShowHelp(false);
		setStartedCourseIds((previous) => previous.includes(courseId) ? previous : [...previous, courseId]);
		setSelectedCourseId(courseId);
		setDetailCourseId(null);
		setShowCatalog(false);
		setExpandedCourses((prev) => new Set(prev).add(courseId));
		if (courseId === "web") {
			const lessonToResume = [...htmlLessons, ...htmlCssLessons].find((lesson) => lesson.id === selectedLessonId && unlockedLessonIds.has(lesson.id))?.id ?? htmlLessons.find((lesson) => unlockedLessonIds.has(lesson.id))?.id;
			setCoursePlaceholderId(null);
			setSelectedSubmoduleId(lessonToResume && htmlCssLessons.some((lesson) => lesson.id === lessonToResume) ? "html-css" : "html");
			setSelectedLessonId(lessonToResume ?? null);
			if (!selectedLessonId) setSelectedLessonSection("theory");
			setShowStartedCourses(false);
			return;
		}
		const firstLesson = standaloneCourseLessons.find((lesson) => lesson.courseId === courseId);
		setCoursePlaceholderId(firstLesson ? null : courseId);
		setSelectedSubmoduleId(null);
		setSelectedLessonId(firstLesson?.id ?? null);
		setSelectedLessonSection("theory");
		setShowStartedCourses(false);
	};
	const handleCatalogOpen = () => {
		setShowHelp(false);
		setShowStartedCourses(false);
		setDetailCourseId(null);
		setCoursePlaceholderId(null);
		setSelectedSubmoduleId(null);
		setShowCatalog(true);
	};
	const handleProgressOpen = () => {
		setShowHelp(false);
		setShowStartedCourses(true);
		setDetailCourseId(null);
		setCoursePlaceholderId(null);
		setShowCatalog(false);
		setSelectedSubmoduleId(null);
	};
	const catalogCourse = courses.find((course) => course.id === selectedCourseId) ?? defaultCourse;
	const startedCourses = courses.filter((course) => startedCourseIds.includes(course.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-dvh w-screen overflow-hidden bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dashboard-canvas flex shrink-0 overflow-hidden bg-background text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "dashboard-sidebar flex w-[172px] text-[11px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground h-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 px-4 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleCatalogOpen,
							"aria-label": "Открыть каталог курсов",
							className: "flex min-w-0 flex-1 items-center gap-2 rounded-md text-left transition-opacity hover:opacity-80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative h-8 w-8 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 32 32",
									className: "h-8 w-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
										points: "16,2 28,8 28,24 16,30 4,24 4,8",
										fill: "var(--color-line-active)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: "16",
										y: "21",
										textAnchor: "middle",
										fill: "white",
										fontSize: "14",
										fontWeight: "bold",
										children: "S"
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "dashboard-brand-copy min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-bold text-foreground",
									children: "CodeSpace"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block whitespace-nowrap text-[6px] text-muted-foreground",
									children: "Код · Проекты · Развитие"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "theme-toggle",
							onClick: onToggleTheme,
							"aria-label": `Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`,
							title: `Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`,
							children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
								"aria-hidden": "true",
								className: "h-4 w-4"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
								"aria-hidden": "true",
								className: "h-4 w-4"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dashboard-sidebar-menu-label px-4 pt-3 text-[9px] text-muted-foreground",
						children: "МЕНЮ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "dashboard-sidebar-nav space-y-1 px-3 pt-2 text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-label": "Мой прогресс",
							onClick: handleProgressOpen,
							className: `flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors ${showStartedCourses || !showCatalog && !detailCourseId && !selectedLesson ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-3.5 w-3.5 text-muted-foreground" }), "Мой прогресс"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-current": showHelp ? "page" : void 0,
							onClick: () => {
								setShowHelp(true);
								setShowCatalog(false);
								setShowStartedCourses(false);
								setDetailCourseId(null);
								setCoursePlaceholderId(null);
							},
							className: `flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors ${showHelp ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-3.5 w-3.5 text-muted-foreground" }), "Помощь"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dashboard-sidebar-courses-label px-4 pt-5 text-[9px] text-muted-foreground",
						children: [
							"КУРСЫ (",
							courses.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": "Открыть каталог курсов",
						onClick: handleCatalogOpen,
						className: "mx-3 mt-2 flex items-center gap-2 rounded-lg border border-transparent bg-muted/50 px-2 py-1.5 text-left text-[9px] text-muted-foreground transition-all hover:border-line-active/30 hover:bg-background hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3 w-3" }), "Каталог курсов"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dashboard-sidebar-course-list flex-1 overflow-y-auto overflow-x-hidden px-3 pt-2 custom-scrollbar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-0.5 text-[10px]",
							children: courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => handleCourseClick(course.id),
									className: `flex items-center gap-2 rounded-lg px-2 py-[9px] transition-colors cursor-pointer ${course.id === selectedCourseId && !selectedSubmoduleId ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-3 w-3 shrink-0 text-muted-foreground" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1 whitespace-nowrap text-[9px]",
											children: course.name
										}),
										course.hasSubmenu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3 w-3 text-muted-foreground transition-transform duration-200 ${expandedCourses.has(course.id) ? "rotate-180" : ""}` })
									]
								}),
								course.hasSubmenu && expandedCourses.has(course.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ml-4 mt-1 space-y-0.5 overflow-hidden transition-all duration-300 ease-in-out",
									children: webSubmodules.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleSubmoduleClick(sub.id),
										className: `flex items-center gap-2 rounded px-2 py-[7px] transition-colors cursor-pointer ${selectedSubmoduleId === sub.id ? "bg-sidebar-accent text-foreground" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-1 rounded-full bg-muted-foreground" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex-1 whitespace-nowrap text-[9px]",
												children: sub.name
											}),
											sub.hasLessons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-2.5 w-2.5 text-muted-foreground transition-transform duration-200 ${expandedSubmodules.has(sub.id) ? "rotate-180" : ""}` })
										]
									}), sub.hasLessons && expandedSubmodules.has(sub.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "ml-4 mt-1 space-y-0.5 overflow-hidden transition-all duration-300 ease-in-out",
										children: (sub.id === "html-css" ? htmlCssLessons : htmlLessons).map((lesson, index) => {
											const unlocked = unlockedLessonIds.has(lesson.id);
											const completed = isLessonComplete(lesson.id, completedExerciseIds);
											const hasPractice = PRACTICE_EXERCISE_IDS_BY_LESSON[lesson.id] !== void 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: !unlocked,
												title: unlocked ? lesson.name : hasPractice ? "Сначала пройди все задания практики предыдущего урока" : "Материалы этого урока скоро появятся",
												onClick: () => handleLessonClick(lesson.id),
												className: `flex w-full items-center gap-2 rounded border-0 bg-transparent px-2 py-[6px] text-left transition-colors ${selectedLessonId === lesson.id ? "bg-sidebar-accent text-foreground" : unlocked ? "hover:bg-sidebar-accent/50 hover:text-foreground" : "cursor-not-allowed opacity-50"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "grid w-4 shrink-0 place-items-center text-[7px] tabular-nums text-muted-foreground",
													children: completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-2.5 w-2.5" }) : unlocked ? String(index + 1).padStart(2, "0") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "h-2.5 w-2.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex-1 whitespace-nowrap text-[8px]",
													children: lesson.name
												})]
											}, lesson.id);
										})
									})] }, sub.id))
								}),
								!course.hasSubmenu && expandedCourses.has(course.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ml-4 mt-1 space-y-0.5 overflow-hidden",
									children: standaloneCourseLessons.filter((lesson) => lesson.courseId === course.id).map((lesson, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleLessonClick(lesson.id),
										className: `flex w-full items-center gap-2 rounded border-0 bg-transparent px-2 py-[6px] text-left transition-colors ${selectedLessonId === lesson.id ? "bg-sidebar-accent text-foreground" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid w-4 shrink-0 place-items-center text-[7px] tabular-nums text-muted-foreground",
											children: String(index + 1).padStart(2, "0")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1 whitespace-nowrap text-[8px]",
											children: lesson.name
										})]
									}, lesson.id))
								})
							] }, course.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dashboard-sidebar-account mt-auto flex items-center gap-2 border-t border-sidebar-border px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-7 w-7 place-items-center rounded-full bg-line-active text-xs text-primary-foreground transition-transform hover:scale-110",
								children: account.displayName.slice(0, 1).toLocaleUpperCase()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dashboard-sidebar-account-copy min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "truncate text-[11px] text-foreground",
									children: account.displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "truncate text-[9px] text-muted-foreground",
									children: account.role === "developer" ? "Доступ ко всем урокам" : account.email
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onLogout,
								"aria-label": "Выйти из аккаунта",
								title: "Выйти",
								className: "rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" })
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative flex flex-1 flex-col overflow-hidden",
				children: [
					selectedLesson && !showHelp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "lesson-topbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleCatalogOpen,
								className: "lesson-back-button",
								"aria-label": "Вернуться к курсам",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-topbar-title",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									selectedLessonCourseName.toLocaleUpperCase(),
									" ·",
									" ",
									isHtmlCssLesson ? "БЛОК 2" : "БЛОК 1",
									" · УРОК",
									" ",
									String(selectedLessonNumber).padStart(2, "0"),
									" /",
									" ",
									isHtmlCssLesson ? htmlCssLessons.length : isHtmlLesson ? htmlLessons.length : 1
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedLesson.name })]
							}),
							(isHtmlLesson || selectedCssLessonContent || isStandaloneLesson) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "lesson-sections",
								"aria-label": "Разделы урока",
								children: [
									{
										id: "theory",
										label: "Теория",
										icon: BookOpen
									},
									{
										id: "practice",
										label: "Практика",
										icon: CodeXml
									},
									{
										id: "homework",
										label: "Домашка",
										icon: ClipboardList
									}
								].map((section) => {
									const SectionIcon = section.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": selectedLessonSection === section.id,
										className: `lesson-section-button ${selectedLessonSection === section.id ? "lesson-section-button-active" : ""}`,
										onClick: () => setSelectedLessonSection(section.id),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionIcon, { className: "h-3.5 w-3.5" }), section.label]
									}, section.id);
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex items-center gap-4 border-b border-border px-5 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleCatalogOpen,
								className: "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-foreground/90 transition-colors hover:bg-sidebar-accent/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5 text-primary" }), " Все курсы"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4 text-muted-foreground transition-colors hover:text-foreground cursor-pointer" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-6 w-6 place-items-center rounded-full bg-sidebar-accent text-[10px] text-sidebar-accent-foreground",
								children: account.displayName.slice(0, 1).toLocaleUpperCase()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs",
								children: account.displayName
							}),
							account.role === "developer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-primary/10 px-1.5 py-0.5 text-[9px] text-primary",
								children: "СУДЬЯ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onLogout,
								"aria-label": "Выйти из аккаунта",
								className: "rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" })
							})
						]
					}),
					progressSyncError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-5 mt-3 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
						role: "alert",
						children: progressSyncError
					}),
					showHelp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpCenter, {}) : showCatalog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCatalog, {
						selectedCourse: catalogCourse,
						onContinue: handleCourseStart,
						onSelect: handleCatalogCourseSelect
					}) : showStartedCourses || !detailCourseId && !selectedLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StartedCourses, {
						startedCourses,
						onOpen: handleCourseStart,
						onBrowse: handleCatalogOpen
					}) : coursePlaceholderId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoursePlaceholder, {
						course: courses.find((course) => course.id === coursePlaceholderId) ?? defaultCourse,
						onBack: handleProgressOpen
					}) : detailCourseId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseDetails, {
						course: courses.find((course) => course.id === detailCourseId) ?? defaultCourse,
						onBack: handleCatalogOpen,
						onStart: handleCourseStart
					}) : selectedLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lesson-workspace custom-scrollbar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									className: "lesson-breadcrumb",
									"aria-label": "Путь к уроку",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleCatalogOpen,
											children: "Курсы"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedLessonCourseName }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHtmlCssLesson ? "Блок 2 · HTML + CSS" : isHtmlLesson ? "Блок 1 · HTML" : "Блок 1 · Введение" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedLesson.name })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lesson-heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										selectedLessonCourseName.toLocaleUpperCase(),
										" ·",
										" ",
										isHtmlCssLesson ? "БЛОК 2 · " : "БЛОК 1 · ",
										isHtmlCssLesson ? "HTML + CSS" : isHtmlLesson ? "HTML" : "ВВЕДЕНИЕ"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: selectedLesson.name })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "lesson-content-sheet",
									"aria-label": "Содержимое урока",
									children: [
										selectedLesson.id === "intro" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson01Theory, {}),
										selectedLesson.id === "structure" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson02Theory, {}),
										selectedLesson.id === "tags" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson03Theory, {}),
										selectedLesson.id === "headings" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson04Theory, {}),
										selectedLesson.id === "links" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson05Theory, {}),
										selectedLesson.id === "images" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson06Theory, {}),
										selectedLesson.id === "lists" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson07Theory, {}),
										selectedLesson.id === "tables" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson08Theory, {}),
										selectedLesson.id === "forms" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson09Theory, {}),
										selectedLesson.id === "semantic" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lesson10Theory, {}),
										selectedLessonSection === "theory" && SelectedCssTheory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectedCssTheory, {}),
										selectedLesson.id === "python-intro" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PythonIntroTheory, {}),
										selectedLesson.id === "csharp-intro" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CSharpIntroTheory, {}),
										selectedLesson.id === "gamedev-intro" && selectedLessonSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameDevIntroTheory, {}),
										isHtmlCssLesson && !selectedCssLessonContent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
											className: "lesson-theory",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
												className: "lesson-theory-section",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "lesson-theory-heading",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "lesson-theory-icon",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "lesson-theory-kicker",
														children: "ПЛАН УРОКА"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: selectedLesson.name })] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "lesson-theory-card",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "lesson-theory-takeaway",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Материалы появятся позже" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
															"Здесь позже появятся теория, практика и домашнее задание по теме",
															" ",
															selectedLesson.name.toLocaleLowerCase(),
															"."
														] })]
													})
												})]
											})
										}),
										([
											"intro",
											"structure",
											"tags",
											"headings",
											"links",
											"images",
											"lists",
											"tables",
											"forms",
											"semantic"
										].includes(selectedLesson.id) || selectedCssLessonContent || selectedStandaloneExercises) && selectedLessonSection !== "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonExercises, {
											userId: account.id,
											lessonId: selectedLesson.id,
											mode: selectedLessonSection,
											exercises: selectedStandaloneExercises ? selectedStandaloneExercises[selectedLessonSection] : selectedCssLessonContent ? selectedCssLessonContent.exercises[selectedLessonSection] : selectedLesson.id === "intro" ? lesson01Exercises[selectedLessonSection] : selectedLesson.id === "structure" ? lesson02Exercises[selectedLessonSection] : selectedLesson.id === "tags" ? lesson03Exercises[selectedLessonSection] : selectedLesson.id === "headings" ? lesson04Exercises[selectedLessonSection] : selectedLesson.id === "links" ? lesson05Exercises[selectedLessonSection] : selectedLesson.id === "images" ? lesson06Exercises[selectedLessonSection] : selectedLesson.id === "lists" ? lesson07Exercises[selectedLessonSection] : selectedLesson.id === "tables" ? lesson08Exercises[selectedLessonSection] : selectedLesson.id === "forms" ? lesson09Exercises[selectedLessonSection] : lesson10Exercises[selectedLessonSection],
											onGoToHomework: () => setSelectedLessonSection("homework"),
											canGoToNextLesson: Boolean(nextLesson && unlockedLessonIds.has(nextLesson.id)),
											onGoToNextLesson: () => {
												if (nextLesson) handleLessonClick(nextLesson.id);
											},
											onExerciseComplete: (exerciseId) => setCompletedExerciseIds((previous) => new Set(previous).add(exerciseId)),
											onExerciseReset: (exerciseId) => setCompletedExerciseIds((previous) => {
												const next = new Set(previous);
												next.delete(exerciseId);
												return next;
											}),
											onRemoteSaveError: () => setProgressSyncError("Не удалось сохранить прогресс в облако. Он пока сохранён в этом браузере."),
											canSyncRemote: progressSynced
										}, `${selectedLesson.id}-${selectedLessonSection}`)
									]
								})
							]
						})
					}) : null
				]
			})]
		})
	});
}
export { Index as component };
