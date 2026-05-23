import { launchBrowser } from "../utils/browser.js";
export default {
  name: "screenshot",
  description: "Capture a screenshot of a URL",
  inputSchema: {
    type: "object",
    properties: { url: { type: "string" } },
    required: ["url"]
  },
  handler: async ({ url }) => {
    const browser = await launchBrowser();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    const buffer = await page.screenshot();
    await browser.close();
    return { type: "binary", data: buffer.toString("base64") };
  }
};
