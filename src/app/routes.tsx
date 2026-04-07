import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Landing } from "./pages/Landing";
import { Assessment } from "./pages/Assessment";
import { Dashboard } from "./pages/Dashboard";
import { Track } from "./pages/Track";
import { Journal } from "./pages/Journal";
import { Report } from "./pages/Report";
import { Resources } from "./pages/Resources";
import { Support } from "./pages/Support";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Landing },
      { path: "assessment", Component: Assessment },
      { path: "dashboard", Component: Dashboard },
      { path: "track", Component: Track },
      { path: "journal", Component: Journal },
      { path: "report", Component: Report },
      { path: "resources", Component: Resources },
      { path: "support", Component: Support },
      { path: "*", Component: NotFound },
    ],
  },
]);
