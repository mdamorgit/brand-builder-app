# Brand Builder App

This is a web application that lets you describe a product and visualize its marketing campaign across multiple mediums. It generates custom advertising layouts for a billboard, a printed newspaper, and a social post.

The application is configured to maintain visual consistency of the product characteristics between each medium. It enforces a strict constraint that forbids any human figures or hands in the layouts, keeping the focus entirely on the product itself.

## Features

* **Instant Layout Synthesis**: Generate three different layouts based on a simple text description of a product.
* **Medium Specific Layouts**:
  * **Billboard**: 16:9 wide aspect ratio designed for high visual impact and bold copywriting.
  * **Newspaper**: 3:4 vertical aspect ratio designed for classic, high-contrast, vintage printed editorial ads.
  * **Social Post**: 1:1 square aspect ratio styled like a modern studio product grid post.
* **Dynamic Styling**: Generates custom color palettes and high-fidelity layouts.
* **SVG Vector Fallbacks**: Robust server-side layout system that renders beautiful custom vector diagrams if the image generation quota is reached.

## Installation

### Prerequisites

* Node.js (v18 or higher recommended)
* A Gemini API key (configured as an environment variable)

### Steps

1. **Clone the repository and enter the directory**:
   ```bash
   cd brand-builder-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and define the following variables:
   ```env
   GEMINI_API_KEY="your_api_key_here"
   NODE_ENV="development"
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   This will start the full-stack server on `http://localhost:3000`.

5. **Build for Production**:
   ```bash
   npm run build
   ```
   This compiles the React frontend assets and bundles the Express server file into `dist/server.cjs`.

6. **Start Production Build**:
   ```bash
   npm run start
   ```
