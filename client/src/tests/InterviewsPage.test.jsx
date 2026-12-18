import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import InterviewsPage from "../pages/InterviewsPage";
import InterviewModal from "../components/InterviewModal";

describe("InterviewsPage", () => {
  it("renders empty state when no interviews exist", () => {
    render(
      <InterviewsPage
        interviews={[]}
        applications={[{ id: "1", companyName: "Google", jobTitle: "SWE", applicationStatus: "Applied" }]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.getByText(/no interviews scheduled yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/pending scheduling/i)).not.toBeInTheDocument();
  });

  it("shows Interview-status applications under Pending Scheduling and removes them when status changes", () => {
    const { rerender } = render(
      <InterviewsPage
        interviews={[]}
        applications={[
          {
            id: "1",
            companyName: "Google",
            jobTitle: "SWE",
            applicationDate: "2026-12-18",
            applicationStatus: "Interview",
          },
        ]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.getByText(/pending scheduling \(1\)/i)).toBeInTheDocument();
    expect(screen.getByText("Google")).toBeInTheDocument();

    rerender(
      <InterviewsPage
        interviews={[]}
        applications={[
          {
            id: "1",
            companyName: "Google",
            jobTitle: "SWE",
            applicationDate: "2026-12-18",
            applicationStatus: "Rejected",
          },
        ]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.queryByText(/pending scheduling/i)).not.toBeInTheDocument();
  });

  it("calls onOpenAddInterviewModal with application id when Schedule Interview is clicked", () => {
    const onOpenAdd = vi.fn();
    render(
      <InterviewsPage
        interviews={[]}
        applications={[
          {
            id: "app-42",
            companyName: "Frigga Cloud",
            jobTitle: "MERN Intern",
            applicationDate: "2026-12-18",
            applicationStatus: "Interview",
          },
        ]}
        onOpenAddInterviewModal={onOpenAdd}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /^schedule interview$/i }));
    expect(onOpenAdd).toHaveBeenCalledWith("app-42");
  });

  it("preselects the application in InterviewModal when preselectedApplicationId is provided", () => {
    render(
      <InterviewModal
        isOpen={true}
        onClose={vi.fn()}
        onSaveInterview={vi.fn()}
        editingInterview={null}
        applications={[
          { id: "1", companyName: "Google", jobTitle: "SWE" },
          { id: "app-42", companyName: "Frigga Cloud", jobTitle: "MERN Intern" },
        ]}
        preselectedApplicationId="app-42"
      />
    );

    expect(screen.getByLabelText(/application/i)).toHaveValue("app-42");
  });

  it("moves application out of Pending Scheduling once scheduled and supports multiple rounds", () => {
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
          {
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
          },
        ]}
        applications={[
          {
            id: "1",
            companyName: "Frigga Cloud",
            jobTitle: "Intern",
            applicationStatus: "Interview",
          },
        ]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={vi.fn()}
        onDeleteInterview={vi.fn()}
      />
    );

    expect(screen.queryByText(/pending scheduling/i)).not.toBeInTheDocument();
    expect(screen.getByText(/scheduled interviews \(2\)/i)).toBeInTheDocument();
    expect(screen.getByText("Technical Round 1")).toBeInTheDocument();
    expect(screen.getByText("HR Round")).toBeInTheDocument();
  });

  it("triggers edit and delete callbacks on scheduled interviews", () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    const interview = {
      id: "i1",
      applicationId: "1",
      companyName: "Frigga Cloud",
      jobTitle: "Intern",
      interviewRound: "Technical Round 1",
      interviewDate: "2026-12-22",
      interviewTime: "15:00",
      interviewType: "Online",
      interviewStatus: "Scheduled",
      meetingLink: "",
    };

    render(
      <InterviewsPage
        interviews={[interview]}
        applications={[{ id: "1", companyName: "Frigga Cloud", jobTitle: "Intern" }]}
        onOpenAddInterviewModal={vi.fn()}
        onEditInterview={onEdit}
        onDeleteInterview={onDelete}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    expect(onEdit).toHaveBeenCalledWith(interview);

    fireEvent.click(screen.getByRole("button", { name: /^delete$/i }));
    expect(onDelete).toHaveBeenCalledWith("i1");
  });
});
