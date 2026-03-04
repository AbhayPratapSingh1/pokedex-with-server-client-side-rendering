import { createApp } from "./src/createApp.js";

const main = async () => {
  const app = await createApp()
  Deno.serve(app.fetch)
}
main()