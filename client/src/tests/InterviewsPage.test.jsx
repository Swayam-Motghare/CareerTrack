import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import InterviewsPage from "../pages/InterviewsPage";

describe("InterviewsPage", () => {
  it("renders empty state when no interviews exist", () => {
    render(
      <InterviewsPage
        interviews={[]}
        applications={[{ id: "1", companyName: "Google", jobTitle: "SWE" }]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.getByText(/no interviews scheduled yet/i)).toBeInTheDocument();
  });

  it("renders interview details and meeting link", () => {
    render(
      <InterviewsPage
        interviews={[
          {
            id: "i1",
            applicationId: "1",
            companyName: "Frigga Cloud",
            jobTitle: "Intern",
            interviewRound: "Technical Round 1",
            interviewDate: "2026-12-22",
            interviewTime: "15:00",
            interviewType: "Online",
            interviewStatus: "Scheduled",
            meetingLink: "https://meet.google.com/abc-defg-hij",
          },
        ]}
        applications={[{ id: "1", companyName: "Frigga Cloud", jobTitle: "Intern" }]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.getByText("Frigga Cloud")).toBeInTheDocument();
    expect(screen.getByText("Technical Round 1")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /join/i })).toHaveAttribute(
      "href",
      "https://meet.google.com/abc-defg-hij"
    );
  });
});
