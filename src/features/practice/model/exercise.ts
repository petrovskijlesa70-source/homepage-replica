export type ExerciseCheck =
  | {
      type: "heading";
      heading?: "h1" | "h2" | "h3";
      notContains?: readonly string[];
      error: string;
    }
  | { type: "paragraphs"; count: number; minLength?: number; error: string }
  | { type: "doctype"; error: string }
  | { type: "rootLang"; lang: string; error: string }
  | { type: "headBody"; error: string }
  | { type: "metaCharset"; error: string }
  | { type: "metaViewport"; error: string }
  | { type: "title"; text: string; error: string }
  | { type: "noCssJs"; error: string }
  | { type: "element"; selector: string; count?: number; error: string }
  | { type: "containsText"; value: string; error: string }
  | {
      type: "attribute";
      selector: string;
      name: string;
      value?: string;
      nonEmpty?: boolean;
      error: string;
    }
  | { type: "elementText"; selector: string; minLength?: number; error: string }
  | {
      type: "styleRule";
      selector: string;
      property: string;
      value?: string;
      mediaQuery?: string;
      error: string;
    };

export type LessonExercise = {
  id: string;
  title: string;
  description: string;
  requirements: readonly string[];
  placeholder: string;
  solution: string;
  hint?: string;
  checks?: readonly ExerciseCheck[];
};
