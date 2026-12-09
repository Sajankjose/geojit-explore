// Domain contract for a future authenticated Microsoft 365 backend adapter.
export type LearningEvent = {
  version: 1;
  id: string;
  type: "employee.registered" | "unit.completed" | "module.completed";
  employeeId: string;
  journeyId: string;
  occurredAt: string;
  moduleId?: string;
  unitId?: string;
};
export interface LearningEventPublisher {
  publish(events: readonly LearningEvent[]): Promise<{ accepted: string[] }>;
}
export const microsoft365 = {
  configured: false,
  delivery: "disabled",
} as const;
