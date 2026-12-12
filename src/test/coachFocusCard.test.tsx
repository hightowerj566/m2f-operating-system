// Coach Focus only takes dashboard space when the coach has actually assigned
// something for the week. An empty card is clutter (the 1:1 coaching gate in
// HomeTab already hides the card for members who aren't active 1:1 clients).
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const priorities = vi.hoisted(() => ({ current: [] as unknown[] }));

vi.mock("@/hooks/useWeeklyCheckIns", () => ({
  useCurrentWeeklyCheckIn: () => ({
    checkIn: { status: "acknowledged" },
    previousCheckIn: null,
  }),
}));

vi.mock("@/hooks/useWeeklyPriorities", () => ({
  useWeeklyPriorities: () => ({ data: priorities.current }),
  useUpdatePriorityStatus: () => ({ mutate: vi.fn(), isPending: false }),
  effectiveStatus: (p: { status: string }) => p.status,
}));

import { CoachFocusCard } from "@/components/home/CoachFocusCard";

function priority(over: Record<string, unknown> = {}) {
  return {
    id: "p1",
    check_in_id: null,
    response_id: null,
    user_id: "u1",
    coach_id: "c1",
    week_start: "2026-12-06",
    category: "fitness",
    title: "Hit all four workouts",
    description: null,
    completion_criteria: null,
    due_date: null,
    linked_entity_type: null,
    linked_entity_id: null,
    status: "not_started",
    na_reason: null,
    completed_at: null,
    coach_verified_at: null,
    coach_note: null,
    ...over,
  };
}

describe("CoachFocusCard", () => {
  it("stays off the dashboard when the coach has assigned nothing this week", () => {
    priorities.current = [];
    const { container } = render(
      <MemoryRouter>
        <CoachFocusCard />
      </MemoryRouter>,
    );
    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText("Coach Focus")).not.toBeInTheDocument();
    expect(screen.queryByText(/No personalized focus assigned yet/)).not.toBeInTheDocument();
  });

  it("shows the assigned priorities when the coach has assigned some", () => {
    priorities.current = [priority()];
    render(
      <MemoryRouter>
        <CoachFocusCard />
      </MemoryRouter>,
    );
    expect(screen.getByText("Coach Focus")).toBeInTheDocument();
    expect(screen.getByText("Hit all four workouts")).toBeInTheDocument();
    expect(screen.getByText("0 of 1")).toBeInTheDocument();
  });
});
