# CODER-Z Frontend Architecture

## 1. Overview

CODER-Z is a web-based AI application development platform. The frontend
is responsible for providing the product interface through which users
can discover the platform, authenticate, create and manage projects,
interact with the AI chat, edit generated code, preview applications,
manage integrations, configure settings, and collaborate with teams.

This document describes the **current frontend architecture visible in
the CODER-Z project structure** and establishes the intended
responsibility of each major directory.

> **Note:** This architecture document is based on the currently
> provided project structure/screenshot. Internal implementation details
> that are not visible in the structure are intentionally not assumed.

------------------------------------------------------------------------

## 2. Frontend Technology Structure

The current frontend is organized as a React + TypeScript application.

### Main application entry points

-   `src/main.tsx` --- frontend application entry point.
-   `src/App.tsx` --- root application component.
-   `src/index.css` --- global styling.
-   `src/app/` --- application-level configuration and infrastructure.
-   `src/features/` --- feature-based product modules.
-   `src/shared/` --- reusable application-wide resources.

------------------------------------------------------------------------

## 3. High-Level Architecture

The frontend follows a **feature-based architecture** with a separate
shared layer.

``` text
coder-z-frontend
│
├── .cursor/
│   └── rules/
│       └── project.mdc
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   ├── layouts/
│   │   ├── providers/
│   │   ├── router/
│   │   ├── App.tsx
│   │   └── ...
│   │
│   ├── features/
│   │   ├── ai-chat/
│   │   ├── auth/
│   │   ├── code-editor/
│   │   ├── connectors/
│   │   ├── marketing/
│   │   ├── preview/
│   │   ├── projects/
│   │   ├── settings/
│   │   ├── team/
│   │   └── templates/
│   │
│   ├── shared/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   └── cn.ts
│   │   └── types/
│   │
│   ├── index.css
│   └── main.tsx
│
└── .dockerignore
```

------------------------------------------------------------------------

# 4. Architecture Layers

The frontend can be understood as four main layers.

``` text
┌─────────────────────────────────────────────┐
│                 Presentation                │
│        Feature pages / UI / Components      │
├─────────────────────────────────────────────┤
│              Feature Modules                │
│ AI Chat | Projects | Editor | Preview ...   │
├─────────────────────────────────────────────┤
│             Application Layer               │
│ Router | Providers | Layouts | App          │
├─────────────────────────────────────────────┤
│                Shared Layer                 │
│ Components | Hooks | Types | Utils | Assets │
└─────────────────────────────────────────────┘
```

The purpose of this separation is to keep product-specific functionality
inside its corresponding feature while keeping reusable functionality
inside `shared`.

------------------------------------------------------------------------

# 5. `src/app/`

The `app` directory contains application-level infrastructure.

It should contain functionality that controls how the entire frontend
application is assembled rather than functionality belonging to one
specific product feature.

## `app/layouts/`

Responsible for reusable application layouts.

Examples may include:

-   Public/marketing layout
-   Authenticated application layout
-   Dashboard layout
-   Workspace layout
-   Editor/workspace shell

Layouts should define structural UI such as navigation, sidebars,
headers, and page containers.

------------------------------------------------------------------------

## `app/providers/`

Responsible for global React providers and application-wide context.

Potential responsibilities include:

-   Query/data provider
-   Authentication provider
-   Theme provider
-   Global state providers
-   Toast/notification provider
-   Other application-level contexts

Feature-specific state should remain inside its feature unless it
genuinely needs application-wide scope.

------------------------------------------------------------------------

## `app/router/`

Responsible for application routing.

Routes should be organized around product areas rather than placing all
route logic inside individual UI components.

Expected route groups may include:

``` text
/
├── marketing
├── auth
├── projects
├── editor
├── settings
├── team
└── other application routes
```

Route protection and authenticated/unauthenticated navigation should be
handled at the application routing layer.

------------------------------------------------------------------------

## `App.tsx`

The root application component.

Its responsibility should remain limited to composing the application's
primary structure rather than containing large amounts of
feature-specific business logic.

------------------------------------------------------------------------

# 6. `src/features/`

The `features` directory is the core product layer.

Each folder represents a major CODER-Z product domain.

This makes the architecture scalable because new functionality can be
introduced as a new feature module without unnecessarily modifying
unrelated modules.

------------------------------------------------------------------------

## `features/ai-chat/`

Responsible for the AI interaction experience.

Potential responsibilities:

-   AI conversation UI
-   Prompt input
-   Message history
-   Streaming responses
-   AI actions/status
-   Conversation state
-   AI generation feedback
-   Error states
-   Project-aware AI interactions

For CODER-Z, this is expected to be one of the primary product features.

------------------------------------------------------------------------

## `features/auth/`

Responsible for authentication-related functionality.

Potential responsibilities:

-   Login
-   Signup
-   Logout
-   Authentication forms
-   Password flows
-   OAuth/social authentication UI
-   Authentication state handling

Authentication infrastructure that is globally required can be connected
through `app/providers` or other application-level services.

------------------------------------------------------------------------

## `features/code-editor/`

Responsible for the coding workspace/editor experience.

Potential responsibilities:

-   Code editor
-   File explorer
-   Open files/tabs
-   Code editing
-   Search
-   Code navigation
-   Editor actions
-   File-related UI
-   AI-assisted code changes

The editor feature should remain independent from the AI chat so that
both can evolve independently while communicating through well-defined
interfaces.

------------------------------------------------------------------------

## `features/connectors/`

Responsible for external integrations/connectors.

Potential examples:

-   GitHub
-   Database integrations
-   Deployment providers
-   Third-party services
-   External API connections

Each connector should be implemented as an isolated integration where
possible.

------------------------------------------------------------------------

## `features/marketing/`

Responsible for public-facing product pages.

Potential responsibilities:

-   Landing page
-   Product sections
-   Pricing
-   Features
-   FAQs
-   Public navigation
-   Calls to action

Marketing functionality should remain separate from the authenticated
application workspace.

------------------------------------------------------------------------

## `features/preview/`

Responsible for the application preview experience.

Potential responsibilities:

-   Live application preview
-   Preview container/iframe UI
-   Preview controls
-   Refresh/reload
-   Preview URL handling
-   Preview loading state
-   Preview errors

The preview frontend should communicate with the backend/sandbox
infrastructure through defined APIs rather than directly managing
infrastructure.

------------------------------------------------------------------------

## `features/projects/`

Responsible for project management.

Potential responsibilities:

-   Project creation
-   Project list
-   Project details
-   Project selection
-   Project settings
-   Project deletion
-   Project metadata
-   Project history/version information

Projects are expected to be the main entity connecting AI, editor,
preview, and deployment workflows.

------------------------------------------------------------------------

## `features/settings/`

Responsible for user/application settings.

Potential responsibilities:

-   Profile settings
-   Account settings
-   Preferences
-   Security settings
-   Integration settings
-   Usage/billing settings where applicable

------------------------------------------------------------------------

## `features/team/`

Responsible for collaboration and team functionality.

Potential responsibilities:

-   Team members
-   Invitations
-   Roles
-   Permissions
-   Team management
-   Collaboration-related UI

------------------------------------------------------------------------

## `features/templates/`

Responsible for reusable project/application templates.

Potential responsibilities:

-   Template listing
-   Template details
-   Template selection
-   Create project from template
-   Template categories

Templates can provide starting points for AI-generated projects and
reduce the amount of work required to create common application types.

------------------------------------------------------------------------

# 7. `src/shared/`

The `shared` directory contains reusable functionality that is not owned
by a single feature.

A shared module should only be placed here when it has a genuine
cross-feature use case.

------------------------------------------------------------------------

## `shared/assets/`

Contains reusable static assets.

Examples:

-   Images
-   Icons
-   Logos
-   Illustrations
-   Fonts or related assets

------------------------------------------------------------------------

## `shared/components/`

Contains reusable UI components.

Examples:

-   Button
-   Modal
-   Input
-   Dropdown
-   Tabs
-   Card
-   Dialog
-   Tooltip
-   Table
-   Loading states

Feature-specific components should remain inside their feature instead
of being moved to `shared` prematurely.

------------------------------------------------------------------------

## `shared/constants/`

Contains application-wide constants.

Examples:

-   Route constants
-   Configuration keys
-   UI constants
-   Supported project types
-   Feature flags
-   Static values used across multiple features

------------------------------------------------------------------------

## `shared/hooks/`

Contains reusable React hooks.

Examples:

-   Common UI hooks
-   Debounce hooks
-   Media/query hooks
-   Reusable state hooks
-   Application-wide utility hooks

Hooks that are specific to AI chat, projects, or another feature should
remain inside that feature.

------------------------------------------------------------------------

## `shared/lib/`

Contains reusable utility/library functions.

The current structure includes:

``` text
shared/lib/
└── cn.ts
```

`cn.ts` is intended for reusable class-name composition.

Other generic utilities can be placed here as the application grows.

------------------------------------------------------------------------

## `shared/types/`

Contains shared TypeScript types/interfaces.

Examples:

-   User types
-   Project types
-   API response types
-   Common enums
-   Shared application models

Feature-specific types should preferably stay within their feature to
avoid making `shared/types` a dumping ground.

------------------------------------------------------------------------

# 8. Feature Dependency Rule

The recommended dependency direction is:

``` text
features
   ↓
shared

app
   ↓
features + shared
```

Features should be able to use shared resources.

For example:

``` text
features/projects
      ↓
shared/components
shared/hooks
shared/types
shared/lib
```

Avoid unnecessary dependencies between unrelated features.

For example:

``` text
ai-chat → projects → code-editor → settings
```

should generally be avoided.

Instead, cross-feature communication should happen through shared
contracts, application state, routing, or backend APIs.

------------------------------------------------------------------------

# 9. CODER-Z Core Product Flow

The frontend should support the following high-level product journey:

``` text
User
 │
 ↓
Authentication
 │
 ↓
Projects
 │
 ↓
Create Project
 │
 ↓
AI Chat
 │
 ↓
Generate / Modify Application
 │
 ↓
Code Editor
 │
 ↓
Live Preview
 │
 ↓
Test / Iterate
 │
 ↓
Connectors / Integrations
 │
 ↓
Deployment
```

The most important relationship is:

``` text
Project
 ├── AI Chat
 ├── Code Editor
 ├── Preview
 ├── Connectors
 └── Deployment
```

The project should act as the central product context.

------------------------------------------------------------------------

# 10. Recommended Workspace Structure

The primary CODER-Z workspace can conceptually be organized as:

``` text
┌──────────────────────────────────────────────────────────────┐
│                         Header                               │
├──────────────┬───────────────────────────────┬───────────────┤
│              │                               │               │
│   Project    │          Code Editor          │    Preview    │
│   / Files    │                               │               │
│              │                               │               │
│              │                               │               │
├──────────────┴───────────────────────────────┴───────────────┤
│                         AI Chat                              │
├──────────────────────────────────────────────────────────────┤
│                         Status / Terminal                    │
└──────────────────────────────────────────────────────────────┘
```

This is a conceptual product structure; the exact UI layout should
follow the approved CODER-Z design.

------------------------------------------------------------------------

# 11. Data and Backend Boundary

The frontend should not directly contain infrastructure logic.

The expected boundary is:

``` text
CODER-Z Frontend
       │
       │ HTTP / WebSocket / Streaming
       ↓
CODER-Z Backend/API
       │
       ├── Authentication
       ├── Projects
       ├── AI/Agents
       ├── Files
       ├── Preview/Sandbox
       ├── Connectors
       └── Deployment
```

The frontend is responsible for:

-   User interaction
-   State presentation
-   Form handling
-   API interaction
-   Streaming UI
-   Editor/preview experience
-   Client-side validation
-   Navigation

The backend is responsible for:

-   Business logic
-   AI orchestration
-   Project persistence
-   Code execution
-   Sandbox management
-   Secrets
-   Deployment operations
-   Authentication enforcement

------------------------------------------------------------------------

# 12. Scalability Principles

The frontend should follow these principles as CODER-Z grows:

### Feature isolation

Keep feature-specific code inside its feature directory.

### Shared only when reusable

Do not move code to `shared` simply because it is used once.

### Thin application layer

`app/` should compose the application rather than becoming a
business-logic container.

### Typed boundaries

Use TypeScript types for API and feature boundaries.

### Reusable UI

Generic UI components belong in `shared/components`.

### Independent features

AI Chat, Editor, Preview, Projects, Connectors, Team, and Settings
should be independently maintainable.

### Backend-driven infrastructure

Sandbox, AI execution, deployment, and other infrastructure operations
should not be implemented directly inside frontend components.

------------------------------------------------------------------------

# 13. Current Architecture Summary

Based on the provided project structure, CODER-Z already has a strong
foundation for a scalable frontend architecture:

``` text
Application Infrastructure
        ↓
      app/
        ↓
Feature Modules
        ↓
┌───────────────────────────────────────────┐
│ AI Chat │ Editor │ Preview │ Projects     │
│ Auth    │ Team   │ Settings │ Connectors │
│ Marketing │ Templates                     │
└───────────────────────────────────────────┘
        ↓
      shared/
        ↓
Reusable UI / Hooks / Types / Utilities
```

The current structure is therefore **feature-oriented rather than
page-oriented**, which is a suitable direction for a complex AI
development platform such as CODER-Z.

------------------------------------------------------------------------

# 14. Future Architecture Areas

As development progresses, the following areas should be formally
defined before implementation:

1.  API/service layer
2.  Global state strategy
3.  Server-state/data-fetching strategy
4.  AI streaming architecture
5.  Code editor architecture
6.  File-system/project state management
7.  Sandbox communication
8.  Preview architecture
9.  Deployment workflow
10. GitHub integration
11. Authentication architecture
12. Permission/RBAC model
13. Error handling strategy
14. Observability and logging
15. Frontend testing strategy
16. Performance strategy
17. Security boundaries

These areas should be documented separately once their actual
implementation is finalized.
