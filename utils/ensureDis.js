import fs from "fs";
export const ensureDir = (dirPath) => {// If the directory does NOT exist, it will be created.
  if (!fs.existsSync(dirPath)) {// Check if the directory already exists
    fs.mkdirSync(dirPath, { recursive: true });
  }
};
