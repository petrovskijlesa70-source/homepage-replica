import { Check, FileCode2, Lightbulb, Palette } from "lucide-react";
import { cssLessons } from "./lesson-css-03-10";

type CssLessonId = keyof typeof cssLessons;

function CssLessonTheory({ lessonId }: { lessonId: CssLessonId }) {
  const lesson = cssLessons[lessonId];
  if (!lesson) return null;

  return (
    <article className="lesson-theory">
      {lesson.theory.map((section, index) => {
        const SectionIcon = index === 0 ? Palette : index === 1 ? FileCode2 : Check;
        return (
          <section className="lesson-theory-section" key={section.title}>
            <div className="lesson-theory-heading">
              <span className="lesson-theory-icon">
                <SectionIcon className="h-4 w-4" />
              </span>
              <div>
                <span className="lesson-theory-kicker">
                  {index === 0 ? "БЛОК 2 · HTML + CSS" : index === 1 ? "ОСНОВЫ CSS" : "ПРОВЕРКА"}
                </span>
                <h2>{section.title}</h2>
              </div>
            </div>
            <div className="lesson-theory-card">
              <p>{section.text}</p>
              <div className="lesson-code lesson-code-compact">
                <div className="lesson-code-header">
                  <span>{lesson.title}</span>
                  <span>CSS</span>
                </div>
                <pre>
                  <code>{section.code}</code>
                </pre>
              </div>
              <div className="lesson-theory-takeaway">
                <Lightbulb className="h-4 w-4" />
                <p>{section.takeaway}</p>
              </div>
            </div>
          </section>
        );
      })}
    </article>
  );
}

export function LessonCss03Theory() {
  return <CssLessonTheory lessonId="css-cascade" />;
}

export function LessonCss04Theory() {
  return <CssLessonTheory lessonId="css-colors" />;
}

export function LessonCss05Theory() {
  return <CssLessonTheory lessonId="css-typography" />;
}

export function LessonCss06Theory() {
  return <CssLessonTheory lessonId="css-box-model" />;
}

export function LessonCss07Theory() {
  return <CssLessonTheory lessonId="css-flexbox" />;
}

export function LessonCss08Theory() {
  return <CssLessonTheory lessonId="css-grid" />;
}

export function LessonCss09Theory() {
  return <CssLessonTheory lessonId="css-responsive" />;
}

export function LessonCss10Theory() {
  return <CssLessonTheory lessonId="css-project" />;
}
