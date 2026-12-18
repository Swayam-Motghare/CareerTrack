import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import InterviewsPage from "../pages/InterviewsPage";

describe("InterviewsPage", () => {
  it("renders empty state with a single Schedule Interview button in header", () => {
    render(
      <InterviewsPage
        interviews={[]}
        applications={[
          { id: "1", companyName: "Google", jobTitle: "SWE", applicationStatus: "Applied" },
        ]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.getByText(/no interviews scheduled yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/pending scheduling/i)).not.toBeInTheDocument();
    expect(
      screen.getAllByRole("button", { name: /schedule interview/i })
    ).toHaveLength(1);
  });

  it("renders multiple interview rounds and supports edit/delete", () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    const round1 = {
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
    };
    const round2 = {
      id: "i2",
      applicationId: "1",
      companyName: "Frigga Cloud",
      jobTitle: "Intern",
      interviewRound: "HR Round",
      interviewDate: "2026-12-24",
      interviewTime: "11:00",
      interviewType: "Phone",
      interviewStatus: "Scheduled",
      meetingLink: "",
    };

    render(
      <InterviewsPage
        interviews={[round1, round2]}
        applications={[{ id: "1", companyName: "Frigga Cloud", jobTitle: "Intern" }]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={onEdit}
        onDeleteInterview={onDelete}
      />
    );

    expect(screen.getByText(/scheduled interviews \(2\)/i)).toBeInTheDocument();
    expect(screen.getByText("Technical Round 1")).toBeInTheDocument();
    expect(screen.getByText("HR Round")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /^edit$/i })[0]);
    expect(onEdit).toHaveBeenCalledWith(round1);

    fireEvent.click(screen.getAllByRole("button", { name: /^delete$/i })[1]);
    expect(onDelete).toHaveBeenCalledWith("i2");
  });
});
