export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 font-sans">
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black">
            Jason Assignment Log Book App
          </h1>
          <p className="text-zinc-600">
            This Next.js app exposes a small REST API for managing
            assignments (list, create, view details, update, and
            delete), plus interactive Swagger documentation.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-black">
            Available endpoints
          </h2>
          <ul className="space-y-2 text-sm text-zinc-800">
            <li>
              <code className="rounded bg-zinc-100 px-2 py-1 text-xs">
                GET /api/assignments
              </code>{" "}
              – list all assignments
            </li>
            <li>
              <code className="rounded bg-zinc-100 px-2 py-1 text-xs">
                POST /api/assignments
              </code>{" "}
              – create a new assignment
            </li>
            <li>
              <code className="rounded bg-zinc-100 px-2 py-1 text-xs">
                GET /api/assignments/{"{id}"}
              </code>{" "}
              – view assignment details
            </li>
            <li>
              <code className="rounded bg-zinc-100 px-2 py-1 text-xs">
                PUT /api/assignments/{"{id}"}
              </code>{" "}
              – update an assignment
            </li>
            <li>
              <code className="rounded bg-zinc-100 px-2 py-1 text-xs">
                DELETE /api/assignments/{"{id}"}
              </code>{" "}
              – delete an assignment
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-black">
            API documentation
          </h2>
          <p className="text-sm text-zinc-700">
            You can explore and test all endpoints (including success
            and error scenarios) using Swagger UI at:
          </p>
          <a
            href="/docs"
            className="inline-flex w-fit items-center justify-center rounded-full bg-black px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Open Swagger documentation
          </a>
        </section>
      </div>
    </main>
  );
}
