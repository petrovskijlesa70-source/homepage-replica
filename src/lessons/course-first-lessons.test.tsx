import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CSharpIntroTheory, GameDevIntroTheory, PythonIntroTheory } from "./course-first-lessons";

describe("standalone course introductory lessons", () => {
  it("introduces Python output and variables", () => {
    render(<PythonIntroTheory />);

    expect(screen.getByRole("heading", { name: "Программа и вывод текста" })).toBeInTheDocument();
    expect(screen.getAllByText(/print/).length).toBeGreaterThan(0);
    expect(screen.getByText(/переменная/i)).toBeInTheDocument();
  });

  it("introduces C# output and typed variables", () => {
    render(<CSharpIntroTheory />);

    expect(screen.getByRole("heading", { name: "Что такое C#" })).toBeInTheDocument();
    expect(screen.getAllByText(/Console\.WriteLine/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/string/).length).toBeGreaterThan(0);
  });

  it("explains the game loop and its three steps", () => {
    render(<GameDevIntroTheory />);

    expect(
      screen.getByRole("heading", { name: "Как игра работает во время запуска" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Ввод")).toBeInTheDocument();
    expect(screen.getByText("Обновление")).toBeInTheDocument();
    expect(screen.getByText("Отрисовка")).toBeInTheDocument();
  });
});
