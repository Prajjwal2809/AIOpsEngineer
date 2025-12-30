import express from "express";
import { db } from "./firestore.ts";

const app = express();
app.use(express.json());

app.get("/health", async (_, res) => {
  // simple Firestore connectivity check
  await db.collection("_health").doc("ping").set({ ts: Date.now() }, { merge: true });
  res.json({ status: "ok", firestore: "connected" });
});

app.listen(4000, () => console.log("API running on http://localhost:4000"));
