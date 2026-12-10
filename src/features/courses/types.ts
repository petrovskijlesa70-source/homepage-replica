export type CourseId = "web" | "python" | "csharp" | "gamedev";

export type CourseOutline = {
  overview: string;
  topics: readonly string[];
  outcome: string;
};

export type Course = {
  id: CourseId;
  name: string;
  description: string;
  outline: CourseOutline;
  hasSubmenu?: boolean;
};
