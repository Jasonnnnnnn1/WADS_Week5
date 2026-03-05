"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-8">
      <div className="mx-auto max-w-5xl space-y-4">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-black">
            Jason Assignment Log Book App – Swagger Docs
          </h1>
          <p className="text-sm text-zinc-600">
            Use the interface below to try all endpoints with both
            successful and error scenarios.
          </p>
        </header>

        <section className="rounded-lg bg-white p-4 text-sm shadow-sm">
          <h2 className="mb-2 text-base font-semibold text-black">
            Testing scenarios (success and error)
          </h2>
          <p className="mb-3 text-zinc-700">
            You can use these example inputs in Swagger UI as evidence
            that each endpoint works for both success and fail cases.
          </p>
          <ul className="space-y-2 text-zinc-800">
            <li>
              <span className="font-semibold">
                GET /api/assignments
              </span>{" "}
              – success: call with no body →{" "}
              <code>200 OK</code> and list of assignments.
            </li>
            <li>
              <span className="font-semibold">
                POST /api/assignments
              </span>{" "}
              – success body:
              <pre className="mt-1 rounded bg-zinc-100 p-2 text-xs">
{`{
  "title": "Math Homework",
  "description": "Chapter 5 exercises 1–10",
  "status": "Create",
  "dueDate": "2026-03-10"
}`}
              </pre>
              Expected: <code>201 Created</code> with assignment JSON.
              <br />
              Fail example: missing fields or{" "}
              <code>"status": "Done"</code> →{" "}
              <code>400 Bad Request</code> with an{" "}
              <code>error</code> message.
            </li>
            <li>
              <span className="font-semibold">
                GET /api/assignments/&#123;id&#125;
              </span>{" "}
              – success: after creating, call{" "}
              <code>/api/assignments/1</code> →{" "}
              <code>200 OK</code> with that assignment.
              <br />
              Fail examples:{" "}
              <code>/api/assignments/abc</code> →{" "}
              <code>400 Bad Request</code>;{" "}
              <code>/api/assignments/999</code> →{" "}
              <code>404 Not Found</code>.
            </li>
            <li>
              <span className="font-semibold">
                PUT /api/assignments/&#123;id&#125;
              </span>{" "}
              – success body (after create):
              <pre className="mt-1 rounded bg-zinc-100 p-2 text-xs">
{`{
  "status": "Submitted"
}`}
              </pre>
              Expected: <code>200 OK</code> with updated assignment.
              <br />
              Fail example:{" "}
              <code>/api/assignments/999</code> →{" "}
              <code>404 Not Found</code>.
            </li>
            <li>
              <span className="font-semibold">
                DELETE /api/assignments/&#123;id&#125;
              </span>{" "}
              – success: delete existing{" "}
              <code>/api/assignments/1</code> →{" "}
              <code>200 OK</code> and it disappears from{" "}
              <code>GET /api/assignments</code>.
              <br />
              Fail example: delete{" "}
              <code>/api/assignments/999</code> →{" "}
              <code>404 Not Found</code>.
            </li>
          </ul>
        </section>

        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <SwaggerUI url="/api/swagger" />
        </div>
      </div>
    </main>
  );
}