import { NextResponse } from "next/server";
import {
  createAssignment,
  listAssignments,
} from "@/lib/assignments";

// GET all assignments
export async function GET() {
  return NextResponse.json(listAssignments());
}

// POST create new assignment
export async function POST(request: Request) {
  const body = await request.json();

  const { title, description, status, dueDate } = body;

  const allowedStatus = ["Create", "On Process", "Submitted"];

  if (!title || !description || !status || !dueDate) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  if (!allowedStatus.includes(status)) {
    return NextResponse.json(
      {
        error:
          "Invalid status. Allowed values: Create, On Process, Submitted",
      },
      { status: 400 }
    );
  }

  const newAssignment = createAssignment({
    title,
    description,
    status,
    dueDate,
  });

  return NextResponse.json(newAssignment, { status: 201 });
}