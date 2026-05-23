import http from "http";

export class Server {
  constructor({ name, version }) {
    this.name = name;
    this.version = version;
    this.tools = [];
  }

  addTool(tool) {
    this.tools.push(tool);
  }

  findTool(name) {
    const toolName = name.split(".").pop();
    return this.tools.find((tool) => tool.name === toolName);
  }

  async handleInvoke(req, res) {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", async () => {
      try {
        const payload = JSON.parse(body || "{}");
        const toolName = payload.tool || payload.toolName;
        const input = payload.input || payload.inputs || {};
        const tool = this.findTool(toolName);
        if (!tool) {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: `Tool ${toolName} not found` }));
          return;
        }
        const result = await tool.handler(input);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ tool: toolName, result }));
      } catch (error) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: error.message }));
      }
    });
  }

  start(port) {
    const server = http.createServer((req, res) => {
      if (req.method === "GET" && req.url === "/tools") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ tools: this.tools.map((tool) => ({ name: tool.name, description: tool.description })) }));
      } else if (req.method === "POST" && req.url === "/invoke") {
        this.handleInvoke(req, res);
      } else if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ name: this.name, version: this.version, status: "ok" }));
      } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not found" }));
      }
    });
    server.listen(port);
  }
}
