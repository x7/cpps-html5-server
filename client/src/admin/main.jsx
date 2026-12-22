import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { applyTheme } from "./theme.js";
import "./styles/base.css";
import "./styles/controls.css";
import "./styles/lists.css";
import "./styles/pages.css";
import "./styles/small.css";

applyTheme();

createRoot(document.getElementById("root")).render(<App />);
