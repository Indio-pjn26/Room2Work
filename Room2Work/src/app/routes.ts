import { createBrowserRouter } from "react-router";
import { Layout } from "./Layout";
import { Home } from "./pages/Home";
import { Search } from "./pages/Search";
import { RoomDetails } from "./pages/RoomDetails";
import { OwnerDashboard } from "./pages/OwnerDashboard";
import { Chat } from "./pages/Chat";
import { AdminDashboard } from "./pages/AdminDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "search", Component: Search },
      { path: "room/:id", Component: RoomDetails },
      { path: "owner-dashboard", Component: OwnerDashboard },
      { path: "chat", Component: Chat },
      { path: "admin", Component: AdminDashboard },
    ],
  },
]);