import swaggerJsdoc from "swagger-jsdoc"

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Assignment API",
      version: "1.0.0",
      description: "API for managing assignments"
    }
  },
  apis: ["./app/api/**/*.ts"]
}

export const swaggerSpec = swaggerJsdoc(options)