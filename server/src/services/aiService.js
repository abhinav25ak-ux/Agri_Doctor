const OpenAI = require('openai');
const fs = require('fs');

class AIService {
    constructor() {
        this.openai = new OpenAI({
            apiKey: process.env.AI_API_KEY,
        });
    }

    async analyzeCrop(imagePath, metadata) {
        try {
            // Encode image to base64
            const imageBuffer = fs.readFileSync(imagePath);
            const base64Image = imageBuffer.toString('base64');

            const prompt = `
        You are an expert plant pathologist. Analyze this crop leaf image.
        
        Context:
        - Crop: ${metadata.cropType}
        - Growth Stage: ${metadata.growthStage}
        - Season: ${metadata.season}
        - Location: ${metadata.location || 'Unknown'}

        Return a JSON response strictly in this format:
        {
          "diseaseName": "Name of disease or 'Healthy'",
          "confidence": 0-100,
          "description": "Short description of symptoms",
          "treatment": {
            "chemical": ["List of chemical treatments"],
            "organic": ["List of organic treatments"],
            "prevention": ["List of preventive measures"]
          }
        }
      `;

            const response = await this.openai.chat.completions.create({
                model: "gpt-4-vision-preview",
                messages: [
                    {
                        role: "user",
                        content: [
                            { type: "text", text: prompt },
                            {
                                type: "image_url",
                                image_url: {
                                    url: `data:image/jpeg;base64,${base64Image}`,
                                },
                            },
                        ],
                    },
                ],
                max_tokens: 500,
            });

            const content = response.choices[0].message.content;
            return JSON.parse(content.replace(/```json/g, '').replace(/```/g, ''));

        } catch (error) {
            console.error("AI Analysis Failed:", error);
            throw new Error("Failed to analyze image");
        }
    }
}

module.exports = new AIService();
