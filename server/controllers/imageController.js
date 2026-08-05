import axios from 'axios'
import userModel from '../models/userModel.js'

// Helper: Poll AI Horde for completed image
const pollForResult = async (jobId, maxWait = 120000) => {
  const startTime = Date.now();
  while (Date.now() - startTime < maxWait) {
    const check = await axios.get(`https://stablehorde.net/api/v2/generate/check/${jobId}`);
    if (check.data.done) {
      const result = await axios.get(`https://stablehorde.net/api/v2/generate/status/${jobId}`);
      return result.data.generations[0].img; // base64 string
    }
    console.log(`Waiting... (${check.data.wait_time}s estimated)`);
    await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
  }
  throw new Error("Image generation timed out");
};

// Controller function to generate image from prompt
export const generateImage = async (req, res) => {
  try {
    const { userId, prompt } = req.body
    const user = await userModel.findById(userId)

    if (!user || !prompt) {
      return res.json({ success: false, message: 'Missing Details' })
    }

    console.log("Generating image for:", prompt);

    // Using AI Horde - Free, No API Key Required, Community Powered
    const submitResponse = await axios.post('https://stablehorde.net/api/v2/generate/async', {
      prompt: prompt,
      params: {
        cfg_scale: 7,
        steps: 20,
        width: 512,
        height: 512,
        sampler_name: "k_euler",
      },
      nsfw: false,
      r2: false, // Return base64 directly
      models: ["stable_diffusion"],
    }, {
      headers: {
        'apikey': '0000000000', // Anonymous access (no key needed)
        'Content-Type': 'application/json',
      }
    });

    const jobId = submitResponse.data.id;
    console.log("Job submitted! ID:", jobId);

    // Poll for completion
    const base64Image = await pollForResult(jobId);
    const resultImage = `data:image/png;base64,${base64Image}`;

    res.json({ success: true, message: "Image Generated", resultImage })

  } catch (error) {
    console.log("Error:", error.message);
    res.json({ success: false, message: error.message })
  }
}