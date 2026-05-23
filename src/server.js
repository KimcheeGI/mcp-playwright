import { Server } from "@modelcontextprotocol/sdk";
import screenshotTool from "./tools/screenshot.js";
import extractScriptsTool from "./tools/extractScripts.js";
import networkMonitorTool from "./tools/networkMonitor.js";
import domDumpTool from "./tools/domDump.js";

const server = new Server({
  name: "playwright-mcp",
  version: "1.0.0"
});

server.addTool(screenshotTool);
server.addTool(extractScriptsTool);
server.addTool(networkMonitorTool);
server.addTool(domDumpTool);

server.start(3000);
console.log("Playwright MCP server running on port 3000");
