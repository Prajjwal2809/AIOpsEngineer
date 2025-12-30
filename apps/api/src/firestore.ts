import admin from "firebase-admin";
import fs from "node:fs";

const keyPath = new URL("../../../.secrets/serviceAccount.json", import.meta.url);

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(fs.readFileSync(keyPath, "utf-8"));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export const db = admin.firestore();
