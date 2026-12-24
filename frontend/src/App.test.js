import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders Harshad Lohakare portfolio without AegisChain or TypeScript", () => {
  render(<App />);
  const headings = screen.getAllByText(/Harshad Lohakare/i);
  expect(headings.length).toBeGreaterThan(0);
  const navigation = screen.getByRole("navigation");
  expect(navigation).not.toHaveTextContent(/Harshad Lohakare|HLDev/i);
  expect(navigation.querySelector(".brand-logo")).toBeInTheDocument();
  expect(screen.queryByText(/AegisChain/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/TypeScript/i)).not.toBeInTheDocument();
});

test("shows Python Developer and Python Tester options in Download CV menu", () => {
  render(<App />);
  const downloadBtn = screen.getByRole("button", { name: /Download CV/i });
  fireEvent.click(downloadBtn);
  expect(screen.getByRole("menuitem", { name: /Python Developer/i })).toBeInTheDocument();
  expect(screen.getByRole("menuitem", { name: /Python Tester/i })).toBeInTheDocument();
});
