# Design Philosophy

This document outlines the core decisions that guide the user interface and presentation layer of this application.

## Layout and Spatial Decisions

The UI follows a strict single-screen workflow designed to maximize focus. We place the user parameters on the left and the resulting multi-format outputs on the right.

* **Density over Clutter**: We use generous padding and consistent card gaps. This ensures that the generated campaign assets stand out as the primary visual elements.
* **Aspect Ratios**: Each brand layout respects its realistic proportions. The billboard occupies a 16:9 slot, the newspaper a 3:4 slot, and the social post a 1:1 slot.

## Color and Contrast

* **Neutral Canvas**: The app shell uses a dark base (Slate and Zinc) so that the generated brand colors do not clash with the controller panel.
* **Palette Injection**: When the AI generates a customized color palette for your product, the container cards and labels immediately adapt to those colors. This gives you a taste of the brand identity before you even look at the campaign graphics.

## Graphic Integrity

* **Object Focused Imagery**: The generation engine strictly forbids human hands or figures. This is an intentional decision to prioritize pure product form, architecture, and typographic layout.
* **Vector Safety**: In modern development, API rate limits are common. The design treats the vector fallbacks not as basic error panels, but as high-quality geometric blueprints. If image rendering is delayed, the app displays custom, highly-stylized SVGs that use the exact generated color values.
