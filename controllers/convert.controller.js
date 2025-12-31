import path from "path";                 // Path utilities for file/folder handling
import fs from "fs";                     // File system module
import { fileURLToPath } from "url";     // Convert ES module URL to file path
import { convertToMp4 } from "../services/ffmpeg.service.js"; // FFmpeg conversion service
// __filename and __dirname replacement for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const convertM3U8 = async (req, res) => {// Controller to convert M3U8 stream or file to MP4
  try {
    let inputSource;

    // URL input(M3U8 URL provided in request body)
    if (req.body.url) {
      inputSource = req.body.url;
    }
    // Uploaded file
    else if (req.file) {
      inputSource = req.file.path;
    }
    else {
      return res.status(400).json({
        message: "M3U8 file or URL is required"
      });
    }

    const outputPath = path.join(// Create output file path for converted MP4
      __dirname,
      "../videos",
      `video-${Date.now()}.mp4`
    );

    await convertToMp4(inputSource, outputPath);// Convert M3U8 to MP4 using FFmpeg service

    // // Remove uploaded file after conversion (cleanup)
    if (req.file) fs.unlinkSync(req.file.path);

    return res.status(200).json({//Sucess Response
      message: "Conversion Successful",
      file: outputPath
    });

  } catch (error) {
    console.error("Conversion error:",error);
    return res.status(500).json({
      message: error.message
    });
  }
};
