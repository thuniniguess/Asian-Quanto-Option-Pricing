# Implementation Plan: Final React Application

That inspiration image is fantastic! The orbiting badges and dashed circles create a highly dynamic and premium "fintech" feel. 

Since you want to start completely from scratch using React in a new folder, we will pivot to a fresh **Vite + React** setup. Vite is the modern, lightning-fast standard for building pure React applications.

## 1. Project Initialization
- **Framework:** React + Vite (Fastest build tool for React).
- **Styling:** TailwindCSS for the structural layout, and custom CSS for the complex orbiting animations.
- **Folder:** We will create a brand new folder named `quanto-app-ui/` in your current directory.

## 2. The Swirling Animation (The Home Page)
To perfectly replicate the inspiration image, we will build a custom CSS animation system:
1. **The Core:** Your new `Quanto System` logo (or the CSX logo) will sit perfectly still in the center of a white circle.
2. **The Orbiting Rings:** We will create dashed SVG circles that rotate slowly using CSS `@keyframes spin`.
3. **The Floating Badges:** We will place cards (e.g., "Risk-Free", "Accurate", "CSX Data") on an invisible rotating track. 
   - *Pro-Tip:* To prevent the text inside the badges from turning upside-down as they orbit, we apply a counter-rotation animation to the badges themselves!

## 3. The Application Flow
We will translate the logic from the prototype into proper React components:
- `Sidebar.tsx`: The navigation menu.
- `Home.tsx`: Featuring the massive swirling animation.
- `Board.tsx`: The CSX company selection grid.
- `Calculator.tsx`: The detailed chart and pricing inputs that will eventually connect to the Python backend we built earlier.

## Open Questions

> [!IMPORTANT]
> Please confirm before I initialize the new React project:

1. **Folder Name:** Is the folder name `quanto-app-ui/` okay with you?
2. **Backend Connection:** We will build the React frontend now. Do you still plan to use the `quanto-web-app/api` (FastAPI) backend we built earlier to do the actual math when they click "Calculate"?

## Verification Plan
1. I will initialize the Vite React app in the new folder.
2. I will build the complex swirling animation component first so you can see it in action.
3. Once approved, I will build out the rest of the pages (Board, Calculator, About).
