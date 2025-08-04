import React from "react";
import { render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect"; // for the expect() function

import Search from "../components/Search"; // Adjust the import path as needed

describe("Search component", () => {
  it("should call handleSearchNote when input value changes", () => {
    const mockHandleSearchNote = jest.fn();
    const { getByPlaceholderText } = render(
      <Search handleSearchNote={mockHandleSearchNote} />
    );
    const inputElement = getByPlaceholderText("Type to search...");
    fireEvent.change(inputElement, { target: { value: "search term" } });
    expect(mockHandleSearchNote).toHaveBeenCalledWith("search term");
  });

  it("should render the search icon", () => {
    const { container } = render(<Search handleSearchNote={() => {}} />);
    const searchIcon = container.querySelector(".search-icon");
    expect(searchIcon).toBeInTheDocument();
  });

  it("should render the input element with the correct placeholder", () => {
    const { getByPlaceholderText } = render(<Search handleSearchNote={() => {}} />);
    const inputElement = getByPlaceholderText("Type to search...");
    expect(inputElement).toBeInTheDocument();
  });
});
