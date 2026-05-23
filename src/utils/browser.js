import { chromium } from "playwright";
export async function launchBrowser() {
  return await chromium.launch({ headless: true });
}
