import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import configureMcpServer from "./configure/configureMcpServer.js";
async function main() {
    const server = new McpServer({
        name: "cars",
        version: "1.0.0",
        capabilities: {
            tools: {},
            resources: {}
        }
    });
    configureMcpServer(server);
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Cars MCP Server running on stdio");
}
main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});
