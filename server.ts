import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Lazy Google Gen AI helper to prevent startup crash if API key is not yet set
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is missing. Please set your Gemini API key in the Settings > Secrets menu."
    );
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Highly stylized geometric SVG fallback generator in case image model is rate-limited or quota-capped
function generateFallbackSVG(
  medium: "billboard" | "newspaper" | "socialPost",
  productName: string,
  brandPalette: string[],
  parsedData: any
): string {
  const primaryColor = brandPalette[0] || "#1e293b";
  const secondaryColor = brandPalette[1] || "#64748b";
  const accentColor = brandPalette[2] || "#f59e0b";

  let width = 800;
  let height = 450;

  if (medium === "newspaper") {
    width = 600;
    height = 800;
  } else if (medium === "socialPost") {
    width = 800;
    height = 800;
  }

  // Look for dynamic AI-generated custom SVG content from Gemini Flash
  const generatedInner = parsedData?.[medium]?.customSvgContent;

  let content = "";

  if (generatedInner && generatedInner.trim().length > 30) {
    // If we have dynamic bespoke SVG from Gemini, we wrap it in a clean studio frame
    if (medium === "billboard") {
      content = `
        <defs>
          <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#070a13" />
            <stop offset="100%" stop-color="#111827" />
          </linearGradient>
          <filter id="shadow">
            <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.5" />
          </filter>
        </defs>
        <!-- Background -->
        <rect width="100%" height="100%" fill="url(#bg-grad)" />
        <!-- Custom physical product elements generated dynamically -->
        <g filter="url(#shadow)">
          ${generatedInner}
        </g>
        <!-- Layout Grid and borders -->
        <rect x="15" y="15" width="770" height="420" rx="4" fill="none" stroke="${accentColor}" stroke-opacity="0.15" stroke-width="1" />
        <text x="40" y="45" font-family="'Space Grotesk', sans-serif" font-size="10" font-weight="bold" fill="white" fill-opacity="0.25" letter-spacing="4">${productName.toUpperCase()} / BILLBOARD AD</text>
      `;
    } else if (medium === "newspaper") {
      content = `
        <defs>
          <pattern id="halftone" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.5" fill="#2d2a29" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="#faf8f5" />
        <rect x="25" y="25" width="550" height="750" fill="url(#halftone)" stroke="#2d2a29" stroke-width="0.5" />
        <g fill="#2d2a29" stroke="#2d2a29" stroke-width="0.5">
          ${generatedInner}
        </g>
        <text x="300" y="730" font-family="'Playfair Display', serif" font-size="22" font-weight="bold" fill="#2d2a29" text-anchor="middle" letter-spacing="4">${productName.toUpperCase()}</text>
      `;
    } else if (medium === "socialPost") {
      content = `
        <defs>
          <linearGradient id="social-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#18181b" />
            <stop offset="100%" stop-color="#09090b" />
          </linearGradient>
          <filter id="soft-shadow">
            <feDropShadow dx="8" dy="16" stdDeviation="10" flood-color="#000" flood-opacity="0.6" />
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#social-bg)" />
        <g filter="url(#soft-shadow)">
          ${generatedInner}
        </g>
        <circle cx="740" cy="60" r="15" fill="none" stroke="${accentColor}" stroke-opacity="0.3" stroke-width="1.5" />
        <text x="80" y="90" font-family="'Space Grotesk', sans-serif" font-size="12" font-weight="bold" fill="white" fill-opacity="0.3" letter-spacing="4">${productName.toUpperCase()}</text>
      `;
    }
  }

  // Backup static templates if AI custom SVG content generation was blank
  if (!content) {
    if (medium === "billboard") {
      // Wide 16:9 minimalist structural showcase
      content = `
        <defs>
          <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#090d16" />
            <stop offset="100%" stop-color="#111827" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.18" />
            <stop offset="100%" stop-color="${accentColor}" stop-opacity="0" />
          </radialGradient>
          <filter id="shadow">
            <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#000" flood-opacity="0.6" />
          </filter>
        </defs>

        <!-- Background -->
        <rect width="100%" height="100%" fill="url(#bg-grad)" />
        
        <!-- Studio Light Glow -->
        <circle cx="400" cy="225" r="300" fill="url(#glow)" />

        <!-- Minimalist Architectural Pillars & Pedestals using brand palette -->
        <rect x="180" y="280" width="120" height="200" rx="4" fill="${secondaryColor}" opacity="0.4" />
        <rect x="330" y="240" width="140" height="230" rx="8" fill="${primaryColor}" filter="url(#shadow)" />
        <rect x="320" y="235" width="160" height="15" rx="4" fill="${accentColor}" />

        <!-- Symbolic High-Tech Product Cylinder -->
        <circle cx="400" cy="140" r="45" fill="none" stroke="${accentColor}" stroke-width="4" stroke-dasharray="10, 5" filter="url(#shadow)" />
        <path d="M 370 140 L 430 140" stroke="${accentColor}" stroke-width="3" />
        <path d="M 400 110 L 400 170" stroke="${accentColor}" stroke-width="3" />

        <text x="400" y="380" font-family="'Space Grotesk', sans-serif" font-size="11" font-weight="bold" fill="white" fill-opacity="0.3" letter-spacing="8" text-anchor="middle">${productName.toUpperCase()}</text>
      `;
    } else if (medium === "newspaper") {
      content = `
        <defs>
          <pattern id="halftone" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2" fill="#2d2a29" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="#faf8f5" />
        <rect x="50" y="100" width="500" height="420" fill="url(#halftone)" stroke="#2d2a29" stroke-width="1" />
        <rect x="220" y="240" width="160" height="240" fill="#2d2a29" />
        <polygon points="220,240 380,240 310,140" fill="#eae1cb" stroke="#2d2a29" stroke-width="2" />
        <circle cx="300" cy="240" r="90" fill="none" stroke="#2d2a29" stroke-width="1.5" stroke-dasharray="4, 4" />
        <text x="300" y="500" font-family="'Playfair Display', serif" font-size="20" font-weight="bold" fill="#2d2a29" text-anchor="middle">${productName.toUpperCase()}</text>
      `;
    } else {
      content = `
        <defs>
          <linearGradient id="social-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#18181b" />
            <stop offset="100%" stop-color="#09090b" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#social-bg)" />
        <circle cx="400" cy="350" r="110" fill="none" stroke="${accentColor}" stroke-width="2" stroke-opacity="0.2" />
        <circle cx="400" cy="380" r="65" fill="${accentColor}" />
      `;
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%">${content}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Generate brand ideas, prompts, copy and then render images
app.post("/api/brand/generate", async (req, res) => {
  try {
    const { productName, productDesc, targetAudience, coreColors } = req.body;

    if (!productName || !productDesc) {
      return res.status(400).json({ error: "Product name and description are required." });
    }

    const ai = getAIClient();

    // Step 1: Use gemini-3.5-flash to generate visual layout guidelines and enhanced prompts
    // along with minimalist copywriting slogans for all 3 mediums.
    // Ensure "no people / human figures" constraint is strictly maintained.
    const textPrompt = `You are an elite high-end graphic designer and classic branding consultant.
Create a detailed Brand Board for a product with the following details:
Product Name: "${productName}"
Product Description: "${productDesc}"
Target Audience: "${targetAudience || "General Public"}"
Preferred Visual Colors/Style: "${coreColors || "Modern Minimalist"}"

We want to visualize this product across three distinct mediums:
1. Billboard (Wide banner display, high visual impact, bold copywriting)
2. Newspaper (Classic, editorial text-heavy or high-contrast printed layout, half-tone or ink feeling)
3. Social Post (Modern, square format, intimate studio setup, aesthetic composition)

CRITICAL DESIGN REQUIREMENT: All generated visuals must depict the product itself in beautiful scenes. You MUST NOT include any human figures, hands, or people in any of the visual prompts. The images must be 100% focused on product styling, environment, shapes, typography, and architecture.

For each medium, generate:
- A beautifully detailed, descriptive image prompt optimized for an AI image generator. Finish the prompt with phrases like 'studio product photography, clean backdrop, no humans, no people, minimalist'.
- A powerful minimalist brand copywriting headline/slogan.
- A secondary layout describer (which fonts to pair or aesthetic mood).
- A recommended background or contextual container.
- An extremely custom, stylized vector SVG representation ("customSvgContent") representing ONLY the inner graphic nodes of this specific product (e.g., using <rect>, <circle>, <path>, <polygon>, <ellipse> with filled gradients and sharp aesthetics).
  - The SVG must look like a high-end vector silhouette, diagram, line-art or stylistic drawing of the actual physical product: "${productName}" described as: "${productDesc}".
  - Make sure to ONLY output children tags (no outer <svg> tag, no markdown enclosing code blocks).
  - Coordinate system uses bounds 0 0 800 450 (for billboard), 0 0 600 800 (for newspaper), or 0 0 800 800 (for socialPost).
  - Use coordinates that center your drawing.
  - Apply beautiful colors using the brand's palette (refer to your chosen brandPalette hex keys).
  - Include beautiful overlapping geometric plates, sleek product shapes, reflections, pedestals, or glowing product lines to make it look highly professional and polished.

Provide your response in JSON format according to this exact structure:
{
  "brandTagline": "A generic global tagline",
  "brandPalette": ["#hex1", "#hex2", "#hex3"],
  "billboard": {
    "imagePrompt": "Optimized image prompt for gemini-2.5-flash-image",
    "headline": "Short bold high-impact billboard text",
    "subtext": "Slogan or call to action",
    "aesthetic": "Styling and contrast palette notes",
    "customSvgContent": "Valid XML inner-only tags for SVG representing the product (no outer <svg> envelope)"
  },
  "newspaper": {
    "imagePrompt": "Optimized black-and-white or vintage ink style image prompt for gemini-2.5-flash-image",
    "headline": "Serif vintage newspaper ad title",
    "subtext": "Editorial small text snippet",
    "aesthetic": "Half-tone print textures and newspaper style notes",
    "customSvgContent": "Valid XML inner-only tags for SVG representing the product suited for black-and-white/sepia classic print (no outer <svg> envelope)"
  },
  "socialPost": {
    "imagePrompt": "Optimized minimalist square-suited image prompt for gemini-2.5-flash-image",
    "headline": "Modern chic catchphrase",
    "subtext": "Aesthetic social caption with matching hashtags",
    "aesthetic": "Soft studio shadows and architectural props notes",
    "customSvgContent": "Valid XML inner-only tags for SVG representing the product inside a cozy, trendy square studio (no outer <svg> envelope)"
  }
}`;

    const textResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: textPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["brandTagline", "brandPalette", "billboard", "newspaper", "socialPost"],
          properties: {
            brandTagline: { type: Type.STRING },
            brandPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            billboard: {
              type: Type.OBJECT,
              required: ["imagePrompt", "headline", "subtext", "aesthetic", "customSvgContent"],
              properties: {
                imagePrompt: { type: Type.STRING },
                headline: { type: Type.STRING },
                subtext: { type: Type.STRING },
                aesthetic: { type: Type.STRING },
                customSvgContent: { type: Type.STRING }
              }
            },
            newspaper: {
              type: Type.OBJECT,
              required: ["imagePrompt", "headline", "subtext", "aesthetic", "customSvgContent"],
              properties: {
                imagePrompt: { type: Type.STRING },
                headline: { type: Type.STRING },
                subtext: { type: Type.STRING },
                aesthetic: { type: Type.STRING },
                customSvgContent: { type: Type.STRING }
              }
            },
            socialPost: {
              type: Type.OBJECT,
              required: ["imagePrompt", "headline", "subtext", "aesthetic", "customSvgContent"],
              properties: {
                imagePrompt: { type: Type.STRING },
                headline: { type: Type.STRING },
                subtext: { type: Type.STRING },
                aesthetic: { type: Type.STRING },
                customSvgContent: { type: Type.STRING }
              }
            }
          }
        },
      },
    });

    const parsedData = JSON.parse(textResponse.text || "{}");

    // Force "no people" into each image prompt returned by gemini-3.5-flash, just to be absolutely bulletproof
    const sanitizedBillboardPrompt = `${parsedData.billboard.imagePrompt}. Award-winning commercial product photography. Strictly no people, no hands, zero human figures. High resolution.`;
    const sanitizedNewspaperPrompt = `${parsedData.newspaper.imagePrompt}. High-contrast newsprint ink print engraving. Strictly no people, no hands, zero human figures.`;
    const sanitizedSocialPostPrompt = `${parsedData.socialPost.imagePrompt}. Chic minimalist modern studio photography. Placed on flat concrete or silk. Strictly no people, no hands, zero human figures.`;

    // Step 2: Trigger image generation tasks on the Nano-Banana model (gemini-2.5-flash-image) parallelly.
    // Billboard aspect ratio is 16:9, newspaper is 3:4, social post is 1:1.
    const imagePromises = [
      // Billboard Image
      ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: { parts: [{ text: sanitizedBillboardPrompt }] },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
          },
        },
      }).then(res => {
        let base64 = "";
        if (res.candidates?.[0]?.content?.parts) {
          for (const part of res.candidates[0].content.parts) {
            if (part.inlineData?.data) {
              base64 = part.inlineData.data;
              break;
            }
          }
        }
        return base64;
      }).catch(err => {
        console.error("Error generating billboard image:", err);
        return "";
      }),

      // Newspaper Image
      ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: { parts: [{ text: sanitizedNewspaperPrompt }] },
        config: {
          imageConfig: {
            aspectRatio: "3:4",
          },
        },
      }).then(res => {
        let base64 = "";
        if (res.candidates?.[0]?.content?.parts) {
          for (const part of res.candidates[0].content.parts) {
            if (part.inlineData?.data) {
              base64 = part.inlineData.data;
              break;
            }
          }
        }
        return base64;
      }).catch(err => {
        console.error("Error generating newspaper image:", err);
        return "";
      }),

      // Social Post Image
      ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: { parts: [{ text: sanitizedSocialPostPrompt }] },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          },
        },
      }).then(res => {
        let base64 = "";
        if (res.candidates?.[0]?.content?.parts) {
          for (const part of res.candidates[0].content.parts) {
            if (part.inlineData?.data) {
              base64 = part.inlineData.data;
              break;
            }
          }
        }
        return base64;
      }).catch(err => {
        console.error("Error generating social post image:", err);
        return "";
      }),
    ];

    const [billboardImg, newspaperImg, socialPostImg] = await Promise.all(imagePromises);

    const finalPalette = parsedData.brandPalette || ["#111111", "#777777", "#CCCCCC"];

    // Format final image payload with robust dynamic vector fallbacks if image generation failed (e.g. quota limit: 0)
    const billboardImageSrc = billboardImg 
      ? `data:image/png;base64,${billboardImg}` 
      : generateFallbackSVG("billboard", productName, finalPalette, parsedData);

    const newspaperImageSrc = newspaperImg 
      ? `data:image/png;base64,${newspaperImg}` 
      : generateFallbackSVG("newspaper", productName, finalPalette, parsedData);

    const socialPostImageSrc = socialPostImg 
      ? `data:image/png;base64,${socialPostImg}` 
      : generateFallbackSVG("socialPost", productName, finalPalette, parsedData);

    return res.json({
      success: true,
      brandInfo: {
        brandTagline: parsedData.brandTagline,
        brandPalette: finalPalette,
        billboard: {
          ...parsedData.billboard,
          prompt: sanitizedBillboardPrompt,
          image: billboardImageSrc,
        },
        newspaper: {
          ...parsedData.newspaper,
          prompt: sanitizedNewspaperPrompt,
          image: newspaperImageSrc,
        },
        socialPost: {
          ...parsedData.socialPost,
          prompt: sanitizedSocialPostPrompt,
          image: socialPostImageSrc,
        },
      },
    });

  } catch (error: any) {
    console.error("API Error in brand builder:", error);
    return res.status(500).json({ error: error.message || "An unexpected error occurred during brand generation." });
  }
});

// Setup Vite Dev server or static files server
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

initServer();
