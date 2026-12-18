import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider as Router,
} from "react-router-dom";
import "./index.css";
import JayDevPortfolio from "./pages/home/JayDevPortfolio.jsx";
import ProjectRebirth from "./pages/rebirth/ProjectRebirth.jsx";

const router = createBrowserRouter([
  { path: "/", element: <JayDevPortfolio /> },
  { path: "/projectRebirth", element: <ProjectRebirth /> },
]);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router router={router}></Router>
  </React.StrictMode>
);
