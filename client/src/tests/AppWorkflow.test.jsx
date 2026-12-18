import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import App from "../App";
import * as api from "../services/api";

vi.mock("../services/api");

describe("Interview Scheduling Workflow in App", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.fetchInterviews.mockResolvedValue([]);
  });

  it("opens InterviewModal with preselected app when creating a new application with Interview status, and restores Applied on cancel", async () => {
    api.fetchApplications.mockResolvedValue([]);
    api.createApplication.mockResolvedValue({
      id: "new-1",
      companyName: "Frigga Cloud",
      jobTitle: "MERN Intern",
      applicationDate: "2026-12-18",
      applicationStatus: "Interview",
    });
    api.updateApplication.mockResolvedValue({
      id: "new-1",
      companyName: "Frigga Cloud",
      jobTitle: "MERN Intern",
      applicationDate: "2026-12-18",
      applicationStatus: "Applied",
    });

    render(<App />);
    await screen.findByText(/no applications yet/i);

    fireEvent.click(screen.getAllByRole("button", { name: /\+ add application/i })[0]);
    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: "Frigga Cloud" },
    });
    fireEvent.change(screen.getByLabelText(/position/i), {
      target: { value: "MERN Intern" },
    });
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Interview" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save application/i }));

    expect(
      await screen.findByRole("heading", { name: /schedule interview/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/application \*/i)).toHaveValue("new-1");

    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    await waitFor(() => {
      expect(api.updateApplication).toHaveBeenCalledWith("new-1", {
        applicationStatus: "Applied",
      });
    });
    expect(
      await within(screen.getByRole("table")).findByText("Applied")
    ).toBeInTheDocument();
  });

  it("opens InterviewModal when editing an existing app to Interview, and keeps Interview status when scheduled", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-1",
        companyName: "Google",
        jobTitle: "SWE",
        applicationDate: "2026-12-18",
        applicationStatus: "Applied",
      },
    ]);
    api.updateApplication.mockResolvedValue({
      id: "app-1",
      companyName: "Google",
      jobTitle: "SWE",
      applicationDate: "2026-12-18",
      applicationStatus: "Interview",
    });
    api.createInterview.mockResolvedValue({
      id: "int-1",
      applicationId: "app-1",
      companyName: "Google",
      jobTitle: "SWE",
      interviewRound: "Round 1",
      interviewDate: "2026-12-22",
      interviewTime: "10:00",
      interviewType: "Online",
      interviewStatus: "Scheduled",
    });

    render(<App />);
    await screen.findByText("Google");

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Interview" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update application/i }));

    expect(
      await screen.findByRole("heading", { name: /schedule interview/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/application \*/i)).toHaveValue("app-1");

    fireEvent.change(screen.getByLabelText(/interview round/i), {
      target: { value: "Round 1" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^schedule interview$/i }));

    await waitFor(() => {
      expect(api.createInterview).toHaveBeenCalledTimes(1);
    });
    expect(api.updateApplication).toHaveBeenCalledTimes(1);
    expect(
      within(screen.getByRole("table")).getByText("Interview")
    ).toBeInTheDocument();
  });

  it("shows visible error if restoring previous status fails on cancel", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-1",
        companyName: "Google",
        jobTitle: "SWE",
        applicationDate: "2026-12-18",
        applicationStatus: "Applied",
      },
    ]);
    api.updateApplication
      .mockResolvedValueOnce({
        id: "app-1",
        companyName: "Google",
        jobTitle: "SWE",
        applicationDate: "2026-12-18",
        applicationStatus: "Interview",
      })
      .mockRejectedValueOnce(new Error("Restore failed"));

    render(<App />);
    await screen.findByText("Google");

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Interview" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update application/i }));

    await screen.findByRole("heading", { name: /schedule interview/i });
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    expect(await screen.findByText("Restore failed")).toBeInTheDocument();
  });

  it("does not reopen InterviewModal when editing an app already in Interview status", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-1",
        companyName: "Google",
        jobTitle: "SWE",
        applicationDate: "2026-12-18",
        applicationStatus: "Interview",
      },
    ]);
    api.updateApplication.mockResolvedValue({
      id: "app-1",
      companyName: "Google",
      jobTitle: "Senior SWE",
      applicationDate: "2026-12-18",
      applicationStatus: "Interview",
    });

    render(<App />);
    await screen.findByText("Google");

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    fireEvent.change(screen.getByLabelText(/position/i), {
      target: { value: "Senior SWE" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update application/i }));

    expect(await screen.findByText("Senior SWE")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /schedule interview/i })
    ).not.toBeInTheDocument();
  });

  it("does not trigger status rollback when scheduling modal is opened manually and cancelled", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-1",
        companyName: "Google",
        jobTitle: "SWE",
        applicationDate: "2026-12-18",
        applicationStatus: "Interview",
      },
    ]);

    render(<App />);
    await screen.findByText("Google");

    fireEvent.click(screen.getByRole("link", { name: /interviews/i }));
    fireEvent.click(screen.getByRole("button", { name: /\+ schedule interview/i }));

    expect(
      await screen.findByRole("heading", { name: /schedule interview/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    expect(api.updateApplication).not.toHaveBeenCalled();
  });

  it("keeps InterviewModal open and preserves Interview status if interview save fails", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-1",
        companyName: "Google",
        jobTitle: "SWE",
        applicationDate: "2026-12-18",
        applicationStatus: "Applied",
      },
    ]);
    api.updateApplication.mockResolvedValue({
      id: "app-1",
      companyName: "Google",
      jobTitle: "SWE",
      applicationDate: "2026-12-18",
      applicationStatus: "Interview",
    });
    api.createInterview.mockRejectedValue(new Error("Interview save failed"));

    render(<App />);
    await screen.findByText("Google");

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Interview" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update application/i }));

    await screen.findByRole("heading", { name: /schedule interview/i });
    fireEvent.change(screen.getByLabelText(/interview round/i), {
      target: { value: "Round 1" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^schedule interview$/i }));

    const errors = await screen.findAllByText("Interview save failed");
    expect(errors.length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("heading", { name: /schedule interview/i })
    ).toBeInTheDocument();
    expect(api.updateApplication).toHaveBeenCalledTimes(1);
  });

  it("restores Assessment status when an Assessment application transitions to Interview and is cancelled", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-2",
        companyName: "Infosys",
        jobTitle: "Developer",
        applicationDate: "2026-12-18",
        applicationStatus: "Assessment",
      },
    ]);
    api.updateApplication
      .mockResolvedValueOnce({
        id: "app-2",
        companyName: "Infosys",
        jobTitle: "Developer",
        applicationDate: "2026-12-18",
        applicationStatus: "Interview",
      })
      .mockResolvedValueOnce({
        id: "app-2",
        companyName: "Infosys",
        jobTitle: "Developer",
        applicationDate: "2026-12-18",
        applicationStatus: "Assessment",
      });

    render(<App />);
    await screen.findByText("Infosys");

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Interview" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update application/i }));

    await screen.findByRole("heading", { name: /schedule interview/i });
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    await waitFor(() => {
      expect(api.updateApplication).toHaveBeenLastCalledWith("app-2", {
        applicationStatus: "Assessment",
      });
    });
    expect(
      await within(screen.getByRole("table")).findByText("Assessment")
    ).toBeInTheDocument();
    expect(api.createInterview).not.toHaveBeenCalled();
  });

  it("allows retrying status restoration when the first rollback fails without creating duplicate interviews", async () => {
    api.fetchApplications.mockResolvedValue([
      {
        id: "app-3",
        companyName: "TCS",
        jobTitle: "Engineer",
        applicationDate: "2026-12-18",
        applicationStatus: "Assessment",
      },
    ]);
    api.updateApplication
      .mockResolvedValueOnce({
        id: "app-3",
        companyName: "TCS",
        jobTitle: "Engineer",
        applicationDate: "2026-12-18",
        applicationStatus: "Interview",
      })
      .mockRejectedValueOnce(new Error("Temporary network error"))
      .mockResolvedValueOnce({
        id: "app-3",
        companyName: "TCS",
        jobTitle: "Engineer",
        applicationDate: "2026-12-18",
        applicationStatus: "Assessment",
      });

    render(<App />);
    await screen.findByText("TCS");

    fireEvent.click(screen.getByRole("button", { name: /^edit$/i }));
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Interview" },
    });
    fireEvent.click(screen.getByRole("button", { name: /update application/i }));

    await screen.findByRole("heading", { name: /schedule interview/i });
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    expect(
      await screen.findByText("Temporary network error")
    ).toBeInTheDocument();
    const retryBtn = screen.getByRole("button", {
      name: /retry status restore/i,
    });
    fireEvent.click(retryBtn);

    expect(
      await within(screen.getByRole("table")).findByText("Assessment")
    ).toBeInTheDocument();
    expect(api.createInterview).not.toHaveBeenCalled();
  });
});
