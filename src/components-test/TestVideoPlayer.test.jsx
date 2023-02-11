import { render, fireEvent, screen } from "@testing-library/react";
import YouTubePlayer from "../components/VideoPlayer";
import { MemoryRouter } from "react-router-dom";

describe("YouTubePlayer", () => {
  it("should update the state when the input value changes", () => {
    const { container } = render(
      <MemoryRouter>
        <YouTubePlayer />
      </MemoryRouter>
    );
    const input = container.querySelector("input");
    fireEvent.change(input, {
      target: { value: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
    });
    expect(input.value).toBe("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  });

  it("should render the ReactPlayer component when a valid URL is entered", () => {
    const { container } = render(
      <MemoryRouter>
        <YouTubePlayer />
      </MemoryRouter>
    );
    const input = container.querySelector("input");
    fireEvent.change(input, {
      target: { value: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
    });
    const player = screen.getByTestId("react-player");
    expect(player).toBeTruthy();
  });
});
