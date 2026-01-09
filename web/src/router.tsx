import { createBrowserRouter } from "react-router";

import Welcome from "./views/Welcome";
import Login from "./views/Login";
import Register from "./views/Register";
import ChatLayout from "./layouts/ChatLayout";
import Prompts from "./views/Prompts";
import Dashboard from "./views/Dashboard";

export const router = createBrowserRouter([
    {
        path: "/",
        children: [
            {
                path: "/", index: true, element: <Welcome />
            },
            {
                path: "/login", element: <Login />
            },
            {
                path: "/register", element: <Register />
            },
            {
                path: "/dashboard", element: <Dashboard />
            }
        ]
    },
    {
        path: "/prompts",
        element: <ChatLayout />,
        children: [
            {
                path: "", index: true, element: <Prompts />
            },
            {
                path: ":conversationId", element: <Prompts />
            }
        ]
    }
])