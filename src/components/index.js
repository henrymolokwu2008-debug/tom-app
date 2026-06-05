import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

/**
 * POST /api/ai/generate
 * Handles prompt generation requests
 */
app.post('/api/ai/generate', async (req, res) => {
  try {
    const { prompt } = req.body || {};

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'A valid text prompt is required' });
    }

    console.log(`Processing prompt: ${prompt}`);

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // This is where you would call OpenAI, Anthropic, or Gemini APIs
    const mockResponse = `Here is your generated content for: "${prompt}"\n\nAI automation is transforming how we handle social media. By leveraging LLMs, we can create consistent, high-quality engagement with minimal manual effort.`;

    res.json({ text: mockResponse });
  } catch (error) {
    console.error('AI Generation Error:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});