# Application Architecture

This application is built as a full-stack Node.js project using Express and React.

## Technology Stack

* **Vite + React (Frontend)**: Standard React 18 is used to build a highly responsive client dashboard. Vite handles fast asset loading.
* **Express (Backend)**: Node.js web server handling the API endpoints and proxying requests securely to the Gemini API.
* **@google/genai SDK**: Used on the server to communicate with Gemini models. Keeping this on the server protects API keys from client exposure.
* **Tailwind CSS**: Utility-first framework used for the interface layout, colors, and responsive sizing.
* **Motion (framer-motion)**: Integrated for fluid card entry transitions and tab switches.

## Folder Structure

```
.
├── server.ts             # Express backend serving APIs and Vite files
├── src/
│   ├── main.tsx          # Client entry point
│   ├── App.tsx           # Main React component orchestration
│   ├── types.ts          # Shared TypeScript type interfaces
│   └── components/
│       ├── BrandBoard.tsx  # Display panel for billboards, newspapers, and social posts
│       └── ProductForm.tsx # Input panel for product parameters and audience specs
├── package.json          # Package manifest and build scripts
└── tsconfig.json         # TypeScript configuration
```

## Critical Architecture Decisions

### 1. Unified Full-Stack Port Binding
The production system binds the Express app directly to port 3000. In development mode, Vite runs as a middleware inside Express. This means the frontend and backend share the exact same origin and port, which avoids CORS issues entirely.

### 2. Multi-Stage AI Pipeline
The image generation happens in two sequential phases:
* **Phase 1 (Structural Planning)**: The server calls Gemini 3.5 Flash using Structured JSON outputs. This model generates a cohesive color palette, designs optimized graphic prompts for all three mediums, and drafts highly tailored brand slogans. It also outputs custom inner-vector SVG tags representing the product's design.
* **Phase 2 (Visual Rendering)**: The backend triggers parallel requests to Gemini 2.5 Flash Image to render high-resolution raster images based on the custom prompts generated in Phase 1.

### 3. Dual-Layer Asset Serving
If the image generation API is throttled or the project runs out of quota, the server switches to a high-contrast vector mode. It takes the custom SVG tags produced in Phase 1 and wraps them in a fully structured SVG template that adapts to the generated brand colors.
