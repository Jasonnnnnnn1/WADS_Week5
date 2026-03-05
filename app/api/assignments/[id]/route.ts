import { NextResponse } from "next/server";
import {
  deleteAssignment,
  getAssignment,
  updateAssignment,
} from "@/lib/assignments";

type Params = {
  params: { id: string };
};

function parseId(id: string) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  return numericId;
}

// GET assignment by id
export async function GET(
  _request: Request,
  { params }: Params
) {
  const id = parseId(params.id);

  if (id === null) {
    return NextResponse.json(
      { error: "Invalid assignment id" },
      { status: 400 }
    );
  }

  const assignment = getAssignment(id);

  if (!assignment) {
    return NextResponse.json(
      { error: "Assignment not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(assignment);
}

// UPDATE assignment
export async function PUT(
  request: Request,
  { params }: Params
) {
  const id = parseId(params.id);

  if (id === null) {
    return NextResponse.json(
      { error: "Invalid assignment id" },
      { status: 400 }
    );
  }

  const body = await request.json();

  const updated = updateAssignment(id, body);

  if (!updated) {
    return NextResponse.json(
      { error: "Assignment not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(updated);
}

// DELETE assignment
export async function DELETE(
  _request: Request,
  { params }: Params
) {
  const id = parseId(params.id);

  if (id === null) {
    return NextResponse.json(
      { error: "Invalid assignment id" },
      { status: 400 }
    );
  }

  const deleted = deleteAssignment(id);

  if (!deleted) {
    return NextResponse.json(
      { error: "Assignment not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(deleted);
}