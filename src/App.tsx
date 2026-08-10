import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/layouts/layout";
import ProtectedRoutes from "./auth/ProtectedRoutes";
import Login from "./pages/Login";
import Register from "./pages/Register";
// import DashBoardBanner from "./pages/DashBoardBanner";
import UserUI from "./pages/HomePage/UserUi";
import EmployeesPage from "./pages/Employees/EmployeesPage";
import AnalyticsPage from "./pages/Analytics/AnalyticsPage";
import ActivityLogsPage from "./pages/ActivityLog/ActivityLogPage";

export default function app(){
  const router = createBrowserRouter([
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/register',
      element: <Register />
    },
    {
      element: <ProtectedRoutes />,
      children: [
        {
          path: '/',
          element: <Layout />,
          children: [
            {
              path: '/',
              element: <UserUI /> 
            },
            {
              path: '/employees',
              element: <EmployeesPage />
            },
            {
              path: '/analytics',
              element: <AnalyticsPage />
            },
            {
              path:'/activity-logs',
              element:<ActivityLogsPage />
            }
            // {
            //   path: '/dashboard-api',
            //   element: <DashboardAPI />
            // },
            // {
            //   path: '/backup-ui',
            //   element: <BackupUserUI />
            // },
            // {
            //   path: '/fullstack-dashboard',
            //   element: <FullStackDashBoard />
            // },
            // {
            //   path: `/all-other-components`,
            //   element: <KendoUIComponents />
            // }
          ]
        },
      ]
    }, 
  ]);

  return(
    <RouterProvider router={router} />
  )
}