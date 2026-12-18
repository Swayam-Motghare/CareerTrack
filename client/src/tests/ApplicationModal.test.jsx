import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ApplicationModal from "../components/ApplicationModal";

describe("ApplicationModal", () => {
  it("shows validation error when required fields are empty", async () => {
    const onSave = vi.fn();
    render(
      <ApplicationModal
        isOpen={true}
        onClose={vi.fn()}
        onSaveApplication={onSave}
        editingApplication={null}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /save application/i }));

    expect(
      await screen.findByText(/company name and job title are required/i)
    ).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("closes modal after successful save", async () => {
    const onSave = vi.fn().mockResolvedValue({});
    const onClose = vi.fn();

    render(
      <ApplicationModal
        isOpen={true}
        onClose={onClose}
        onSaveApplication={onSave}
        editingApplication={null}
      />
    );

    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: "Google" },
    });
    fireEvent.change(screen.getByLabelText(/position/i), {
      target: { value: "Frontend Developer" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save application/i }));

    await waitFor(() => {
      expect(onSave).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  it("keeps modal open and preserves input when save fails", async () => {
    const onSave = vi.fn().mockRejectedValue(new Error("Network error"));
    const onClose = vi.fn();

    render(
      <ApplicationModal
        isOpen={true}
        onClose={onClose}
        onSaveApplication={onSave}
        editingApplication={null}
      />
    );

    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: "Frigga Cloud" },
    });
    fireEvent.change(screen.getByLabelText(/position/i), {
      target: { value: "MERN Intern" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save application/i }));

    expect(await screen.findByText("Network error")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/company name/i)).toHaveValue("Frigga Cloud");
  });

  it("disables submit button while saving and prevents duplicate submits", async () => {
    let resolveSave;
    const onSave = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveSave = resolve;
        })
    );

    render(
      <ApplicationModal
        isOpen={true}
        onClose={vi.fn()}
        onSaveApplication={onSave}
        editingApplication={null}
      />
    );

    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: "TCS" },
    });
    fireEvent.change(screen.getByLabelText(/position/i), {
      target: { value: "Developer" },
    });

    const submitBtn = screen.getByRole("button", { name: /save application/i });
    fireEvent.click(submitBtn);
    fireEvent.click(submitBtn);

    expect(screen.getByRole("button", { name: /saving\.\.\./i })).toBeDisabled();
    expect(onSave).toHaveBeenCalledTimes(1);

    resolveSave({});
    await waitFor(() => {
      expect(onSave).toHaveBeenCalledTimes(1);
    });
  });
});
