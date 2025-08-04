import React from "react";
import { render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";

import Header from "../components/Header"; // Adjust the import path

describe("Header component", () => {
  it("renders the header text", () => {
    const { getByText } = render(<Header />);
    const headerText = getByText("Notes");
    expect(headerText).toBeInTheDocument();
  });

  it("calls handleDarkMode when the toggle button is clicked", () => {
    // Mock the handleDarkMode function
    const mockHandleDarkMode = jest.fn();

    const { getByText } = render(<Header handleDarkMode={mockHandleDarkMode} />);
    const toggleButton = getByText("Toggle Mode");
    // Simulate a click on the toggle button
    fireEvent.click(toggleButton);
    // Ensure that the handleDarkMode function was called
    expect(mockHandleDarkMode).toHaveBeenCalled();
  });
});
