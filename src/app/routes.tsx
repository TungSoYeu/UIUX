import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { AppLayout } from "./layouts/AppLayout";
import { AuthLayout } from "./layouts/AuthLayout";
import { DashboardPage } from "./pages/app/DashboardPage";
import { CalendarPage } from "./pages/app/CalendarPage";
import { AddDeadlinePage } from "./pages/app/AddDeadlinePage";
import { DeadlineDetailPage } from "./pages/app/DeadlineDetailPage";
import { AIImportPage } from "./pages/app/AIImportPage";
import { AIReviewPage } from "./pages/app/AIReviewPage";
import { NotificationsPage } from "./pages/app/NotificationsPage";
import { AnalyticsPage } from "./pages/app/AnalyticsPage";
import { HeatmapPage } from "./pages/app/HeatmapPage";
import { FocusModePage } from "./pages/app/FocusModePage";
import { SettingsPage } from "./pages/app/SettingsPage";
import { DraftInboxPage } from "./pages/app/DraftInboxPage";
import { SprintPlannerPage } from "./pages/app/SprintPlannerPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
    ]
  },
  {
    path: "/app",
    Component: AppLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "calendar", Component: CalendarPage },
      { path: "deadlines/add", Component: AddDeadlinePage },
      { path: "deadlines/:id", Component: DeadlineDetailPage },
      { path: "deadlines/drafts", Component: DraftInboxPage },
      { path: "planner", Component: SprintPlannerPage },
      { path: "import", Component: AIImportPage },
      { path: "import/review", Component: AIReviewPage },
      { path: "notifications", Component: NotificationsPage },
      { path: "analytics", Component: AnalyticsPage },
      { path: "heatmap", Component: HeatmapPage },
      { path: "focus", Component: FocusModePage },
      { path: "settings", Component: SettingsPage },
    ],
  },
]);
