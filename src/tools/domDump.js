import { launchBrowser } from "../utils/browser.js";
export default {
  name: "domDump",
  description: "Dump the full DOM of a page",
  inputSchema: {
    type: "object",
    properties: { url: { type: "string" } },
    required: ["url"]
  },
  handler: async ({ url }) => {
    const browser = await launchBrowser();
    const page = await browser.newPage();
    await page.goto(url);
    const dom = await page.content();
    await browser.close();
    return { dom };
  }
};
