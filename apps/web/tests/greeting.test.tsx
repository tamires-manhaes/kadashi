import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

// smoke de esqueleto — features de UI no board (F4)
import Home from "@/app/page";

describe("<Home /> (smoke)", () => {
  it("renderiza a página mínima", () => {
    render(<Home />);
    expect(screen.getByText("Kagashi")).toBeTruthy();
  });
});
