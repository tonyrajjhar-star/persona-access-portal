import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { PersonaSelector } from "@/components/persona-selector";

afterEach(cleanup);

function ExtendedSelector() {
  const [selected, setSelected] = useState<string[]>([]);
  return <PersonaSelector options={["Business", "Operations", "Data", "Technology", "Risk", "Finance", "Compliance", "Customer Service"]} selected={selected} onToggle={profile => setSelected(previous => previous.includes(profile) ? previous.filter(item => item !== profile) : [...previous, profile])} onClear={() => setSelected([])}/>;
}

describe("Extended persona selector", () => {
  it("supports searching and selecting beyond four options without a fixed limit", () => {
    render(<ExtendedSelector/>);
    fireEvent.click(screen.getByRole("button", { name: "Select persona profiles" }));
    expect(screen.getAllByRole("checkbox")).toHaveLength(8);
    fireEvent.change(screen.getByRole("textbox", { name: "Search profiles" }), { target: { value: "risk" } });
    expect(screen.getAllByRole("checkbox")).toHaveLength(1);
    fireEvent.click(screen.getByRole("checkbox", { name: "Risk" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Search profiles" }), { target: { value: "" } });
    for (const profile of ["Business", "Operations", "Data", "Technology", "Finance"]) fireEvent.click(screen.getByRole("checkbox", { name: profile }));
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByText("6 profiles selected")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove Risk profile" }));
    expect(screen.getByText("5 profiles selected")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(screen.getByText("Choose your profiles")).toBeInTheDocument();
  });
});