import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { getMakes, getMany, getOne } from "../utils/database.js";

const CarsListSearchParamsSchema = z.object({
  name: z.string().optional(),
  mpg: z.number().optional(),
  cylinders: z.number().optional(),
  displacement: z.number().optional(),
  horsepower: z.number().optional(),
  weightInLb: z.number().optional(),
  acceleration: z.number().optional(),
  year: z.number().optional(),
  origin: z.number().optional()
});

function configureMcpServer(server: McpServer) {
  server.tool(
    "getMakes",
    "Gets list of available car manufacturers",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: getMakes().toString()
          }
        ]
      };
    }
  )

  server.tool(
    "getCar",
    "Gets info about a single car",
    {
      exactName: z.string().describe("Car model name e.g. accord"),
    },
    async ({ exactName }) => {
      return {
        content: [
          {
            type: "text",
            text: (getOne(exactName) || "").toString()
          }
        ]
      };
    }
  )

  server.tool(
    "getCars",
    "Gets list of cars matching search term",
    {
      searchParams: z.object(CarsListSearchParamsSchema as unknown as z.ZodRawShape).describe("Car model, make, year, horsepower, mpg, or origin country"),
    },
    async ({ searchParams }) => {
      return {
        content: [
          {
            type: "text",
            text: getMany(searchParams).toString()
          }
        ]
      };
    }
  )
}

export default configureMcpServer;
