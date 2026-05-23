import { launchBrowser } from "../utils/browser.js";
export default {
  name: "networkMonitor",
  description: "Capture all network requests from a URL",
  inputSchema: {
    type: "object",
    properties: { url: { type: "string" } },
    required: ["url"]
  },
  handler: async ({ url }) => {
    const browser = await launchBrowser();
    const page = await browser.newPage();
    const requests = [];
    page.on("request", req => {
      requests.push({
        url: req.url(),
        method: req.method(),
        resourceType: req.resourceType()
      });
    });
    await page.goto(url, { waitUntil: "networkidle" });
    await browser.close();
    return { requests };
  }
};
