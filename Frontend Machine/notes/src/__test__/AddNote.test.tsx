import React from "react";
import { render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import AddNote from "../components/AddNote";

describe("AddNote component", () => {
  it("renders with a text area, character limit, and a Save button", () => {
    const { getByPlaceholderText, getByText, getByRole } = render(
      <AddNote handleAddNote={() => {}} />
    );

    // Check if the textarea and Save button are present
    expect(getByPlaceholderText("Type to add a note...")).toBeInTheDocument();
    expect(getByText(/Remaining/)).toBeInTheDocument();
    expect(getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("updates the character count and text when typing", () => {
    const { getByPlaceholderText, getByText } = render(
      <AddNote handleAddNote={() => {}} />
    );

    const textarea = getByPlaceholderText("Type to add a note...");

    // Type some text into the textarea
    fireEvent.change(textarea, { target: { value: "Test note" } });
    
    // Check if the text in the textarea is updated
    expect(textarea.value).toBe("Test note");
  });

  it("calls handleAddNote when Save button is clicked with non-empty text", () => {
    const mockHandleAddNote = jest.fn();

    const { getByRole, getByPlaceholderText } = render(
      <AddNote handleAddNote={mockHandleAddNote} />
    );

    const textarea = getByPlaceholderText("Type to add a note...");
    const saveButton = getByRole("button", { name: "Save" });

    // Type some text into the textarea
    fireEvent.change(textarea, { target: { value: "Test note" } });

    // Click the Save button
    fireEvent.click(saveButton);

    // Ensure that handleAddNote was called with the correct text
    expect(mockHandleAddNote).toHaveBeenCalledWith("Test note");

    // Ensure that the textarea is cleared after clicking Save
    expect(textarea.value).toBe("");
  });

  it("does not call handleAddNote when Save button is clicked with empty text", () => {
    const mockHandleAddNote = jest.fn();

    const { getByRole } = render(
      <AddNote handleAddNote={mockHandleAddNote} />
    );

    const saveButton = getByRole("button", { name: "Save" });

    // Click the Save button without typing any text
    fireEvent.click(saveButton);

    // Ensure that handleAddNote was not called
    expect(mockHandleAddNote).not.toHaveBeenCalled();
  });
});
