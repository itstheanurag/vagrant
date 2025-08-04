import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";

import Note from "../components/Note"; // Adjust the import path

describe("Note component", () => {
  it("renders the note text and date correctly", () => {
    const id = 1;
    const text = "This is a test note";
    const date = "2023-09-15";
    const { getByText } = render(<Note id={id} text={text} date={date} />);
    
    // Check if the note text and date are rendered correctly
    const textElement = getByText(text);
    const dateElement = getByText(date);
    
    expect(textElement).toBeInTheDocument();
    expect(dateElement).toBeInTheDocument();
  });

});
