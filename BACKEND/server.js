import dotenv from "dotenv";
dotenv.config({ path: "./config/config.env" });
  // load env first

import app from "./app.js";

const PORT = process.env.PORT || 4000;     // fallback for safety

app.listen(PORT, () => {
    console.log(`SERVER HAS STARTED AT PORT ${PORT}`);
});
