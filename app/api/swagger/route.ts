import { NextResponse } from "next/server";

const openApiDocument = {
  openapi: "3.0.0",
  info: {
    title: "Jason Assignment Log Book App",
    version: "1.0.0",
    description:
      "Jason Assignment Log Book App REST API built with Next.js app router.",
  },
  servers: [
    {
      url: "http://localhost:3000",
    },
  ],
  paths: {
    "/api/assignments": {
      get: {
        summary: "List all assignments",
        responses: {
          "200": {
            description: "Array of assignments",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Assignment" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create a new assignment",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["title", "description", "status", "dueDate"],
                properties: {
                  title: {
                    type: "string",
                    example: "Math Homework",
                  },
                  description: {
                    type: "string",
                    example: "Chapter 5 exercises 1–10",
                  },
                  status: {
                    type: "string",
                    enum: ["Create", "On Process", "Submitted"],
                    example: "Create",
                  },
                  dueDate: {
                    type: "string",
                    format: "date",
                    example: "2026-03-10",
                  },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Assignment created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "400": {
            description:
              "Missing required fields or invalid status value",
          },
        },
      },
    },
    "/api/assignments/{id}": {
      get: {
        summary: "Get a single assignment by id",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          "200": {
            description: "Assignment found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "400": {
            description: "Invalid assignment id",
          },
          "404": {
            description: "Assignment not found",
          },
        },
      },
      put: {
        summary: "Update an existing assignment",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  status: {
                    type: "string",
                    enum: ["Create", "On Process", "Submitted"],
                  },
                  dueDate: { type: "string", format: "date" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Assignment updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "400": {
            description: "Invalid assignment id",
          },
          "404": {
            description: "Assignment not found",
          },
        },
      },
      delete: {
        summary: "Delete an assignment",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          "200": {
            description: "Assignment deleted",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Assignment" },
              },
            },
          },
          "400": {
            description: "Invalid assignment id",
          },
          "404": {
            description: "Assignment not found",
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Assignment: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          title: { type: "string", example: "Math Homework" },
          description: {
            type: "string",
            example: "Chapter 5 exercises 1–10",
          },
          status: {
            type: "string",
            enum: ["Create", "On Process", "Submitted"],
            example: "On Process",
          },
          createdAt: {
            type: "string",
            format: "date",
            example: "2026-03-05",
          },
          dueDate: {
            type: "string",
            format: "date",
            example: "2026-03-10",
          },
        },
      },
    },
  },
};

export async function GET() {
  return NextResponse.json(openApiDocument);
}

