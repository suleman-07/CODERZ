import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { MarketingLayout } from '@/app/layouts/MarketingLayout'
import { AppShellLayout } from '@/app/layouts/AppShellLayout'
import { AuthLayout } from '@/app/layouts/AuthLayout'
import { GuestRoute, ProtectedRoute } from '@/app/router/ProtectedRoute'
import { LandingPage, PricingPage, VsChatgptPage, VsLovablePage, VsManusPage } from '@/features/marketing'
import {
  ForgotPasswordPage,
  LoginPage,
  ResetPasswordPage,
  SignupPage,
} from '@/features/auth'
import {
  DashboardPage,
  ProjectsPage,
  ProjectWorkspacePage,
} from '@/features/projects'
import { CreditsPage, PlansPage } from '@/features/billing'
import { SettingsPage } from '@/features/settings'
import {
  CreateTicketPage,
  SupportPage,
  TicketDetailsPage,
} from '@/features/support'
import { TeamPage } from '@/features/team'
import { TemplatesPage } from '@/features/templates'
import { ConnectorsPage } from '@/features/connectors'
import { ErrorPage } from '@/app/router/ErrorPage'
import { NotFoundPage } from '@/app/router/NotFoundPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MarketingLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'pricing',
        element: <PricingPage />,
      },
      {
        path: 'compare/vs-chatgpt',
        element: <VsChatgptPage />,
      },
      {
        path: 'compare/vs-lovable',
        element: <VsLovablePage />,
      },
      {
        path: 'compare/vs-manus',
        element: <VsManusPage />,
      },
    ],
  },
  {
    element: <GuestRoute />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'signup', element: <SignupPage /> },
          { path: 'forgot-password', element: <ForgotPasswordPage /> },
          { path: 'reset-password', element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
  {
    path: '/app',
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AppShellLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: 'projects',
            element: <ProjectsPage />,
          },
          {
            path: 'projects/:projectId',
            element: <ProjectWorkspacePage />,
          },
          {
            path: 'templates',
            element: <TemplatesPage />,
          },
          {
            path: 'connectors',
            element: <ConnectorsPage />,
          },
          {
            path: 'settings',
            element: <SettingsPage />,
          },
          {
            path: 'plans',
            element: <PlansPage />,
          },
          {
            path: 'credits',
            element: <CreditsPage />,
          },
          {
            path: 'team',
            element: <TeamPage />,
          },
          {
            path: 'support',
            element: <SupportPage />,
          },
          {
            path: 'support/new',
            element: <CreateTicketPage />,
          },
          {
            path: 'support/:ticketId',
            element: <TicketDetailsPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
