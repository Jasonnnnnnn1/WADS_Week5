export type AssignmentStatus = "Create" | "On Process" | "Submitted";

export type Assignment = {
  id: number;
  title: string;
  description: string;
  status: AssignmentStatus;
  createdAt: string;
  dueDate: string;
};

let assignments: Assignment[] = [
  {
    id: 1,
    title: "Math Homework",
    description: "Chapter 5 exercises 1–10",
    status: "Create",
    createdAt: "2026-03-05",
    dueDate: "2026-03-10",
  },
];

export function listAssignments(): Assignment[] {
  return assignments;
}

export function createAssignment(
  data: Omit<Assignment, "id" | "createdAt">
): Assignment {
  const nextId =
    assignments.length > 0
      ? Math.max(...assignments.map((a) => a.id)) + 1
      : 1;

  const newAssignment: Assignment = {
    id: nextId,
    createdAt: new Date().toISOString().slice(0, 10),
    ...data,
  };

  assignments.push(newAssignment);
  return newAssignment;
}

export function getAssignment(id: number): Assignment | undefined {
  return assignments.find((assignment) => assignment.id === id);
}

export function updateAssignment(
  id: number,
  updates: Partial<Omit<Assignment, "id">>
): Assignment | undefined {
  const index = assignments.findIndex(
    (assignment) => assignment.id === id
  );

  if (index === -1) {
    return undefined;
  }

  assignments[index] = {
    ...assignments[index],
    ...updates,
  };

  return assignments[index];
}

export function deleteAssignment(
  id: number
): Assignment | undefined {
  const index = assignments.findIndex(
    (assignment) => assignment.id === id
  );

  if (index === -1) {
    return undefined;
  }

  const [removed] = assignments.splice(index, 1);
  return removed;
}

