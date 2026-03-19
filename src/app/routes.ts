import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Landing } from "./pages/Landing";
import { Dashboard } from "./pages/Dashboard";
import { PetProfile } from "./pages/PetProfile";
import { HealthTracking } from "./pages/HealthTracking";
import { Community } from "./pages/Community";
import { Services } from "./pages/Services";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Landing },
      { path: "dashboard", Component: Dashboard },
      { path: "pet-profile", Component: PetProfile },
      { path: "health-tracking", Component: HealthTracking },
      { path: "community", Component: Community },
      { path: "services", Component: Services },
    ],
  },
]);
