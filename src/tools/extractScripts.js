import { launchBrowser } from "../utils/browser.js";
export default {
  name: "extractScripts",
  description: "Extract external script URLs from a page",
  inputSchema: {
    type: "object",
    properties: { url: { type: "string" } },
    required: ["url"]
  },
  handler: async ({ url }) => {
    const browser = await launchBrowser();
    const page = await browser.newPage();
    await page.goto(url);
    const scripts = await page.evaluate(() =>
      [...document.querySelectorAll("script[src]")].map(s => s.src)
    );
    await browser.close();
    return { scripts };
  }
};
