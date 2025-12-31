import { spawn } from "child_process";

export const convertToMp4 = (input, output) => {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn("ffmpeg", [
      "-y",
      "-allowed_extensions", "ALL",
      "-i", input,
      "-c", "copy",
      output
    ]);

    ffmpeg.stderr.on("data", data => {
      console.log(data.toString());
    });

    ffmpeg.on("close", code => {
      if (code === 0) resolve();
      else reject(new Error("FFmpeg conversion failed"));
    });
  });
};
