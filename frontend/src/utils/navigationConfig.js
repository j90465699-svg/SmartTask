/*
 * Centralized navigation and route metadata for SmartTask.
 * Drives route registration, sidebar links, topbar titles/breadcrumbs,
 * and module placeholder descriptions.
 */

export const NAVIGATION_GROUPS = [
  {
    label: 'Workspace',
    items: [
      {
        id: 'dashboard',
        path: '/dashboard',
        title: 'Dashboard',
        breadcrumb: 'SmartTask Workspace / Overview',
        icon: 'dashboard',
        isImplemented: true,
        badgeText: 'Sample Data Preview',
      },
      {
        id: 'tasks',
        path: '/tasks',
        title: 'My Tasks',
        breadcrumb: 'SmartTask Workspace / My Tasks',
        icon: 'tasks',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Personal and team task management workspace for creating, filtering, prioritizing, and tracking task progress.',
        plannedCapabilities: [
          'Task creation, status updates, priority levels, and due date tracking',
          'Filtering by project, assignee, status, and deadline urgency',
          'Backend validation and role-based access enforcement via Express and MySQL',
        ],
      },
      {
        id: 'projects',
        path: '/projects',
        title: 'Projects',
        breadcrumb: 'SmartTask Workspace / Projects',
        icon: 'projects',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Project organization hub for grouping tasks, managing project membership, and reviewing milestone timelines.',
        plannedCapabilities: [
          'Project directory with member assignment and role visibility',
          'Project-level task progress and milestone tracking',
          'Scoped project permissions for Team Leaders and assigned members',
        ],
      },
    ],
  },
  {
    label: 'Workload & Risk',
    items: [
      {
        id: 'workload',
        path: '/workload',
        title: 'Team Workload',
        breadcrumb: 'SmartTask Workspace / Team Workload',
        icon: 'workload',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Workload monitoring workspace to identify potentially overloaded team members and review balanced task allocation.',
        plannedCapabilities: [
          'Member-level task capacity and concurrent deadline visibility',
          'Overload indicators to highlight imbalance before deadlines slip',
          'Task redistribution recommendations requiring explicit Team Leader approval',
        ],
      },
      {
        id: 'deadline-risks',
        path: '/deadline-risks',
        title: 'Deadline Risks',
        breadcrumb: 'SmartTask Workspace / Deadline Risks',
        icon: 'risk',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Dedicated risk review workspace for Low, Medium, and High deadline risk classifications produced by the Flask ML service.',
        plannedCapabilities: [
          'On-demand risk classification (Low, Medium, High) from the ML API service',
          'Human-readable explanations of key contributing workload and schedule factors',
          'Decision-support triage for Team Leaders and individual contributors',
        ],
      },
      {
        id: 'analytics',
        path: '/analytics',
        title: 'Analytics & Reports',
        breadcrumb: 'SmartTask Workspace / Analytics & Reports',
        icon: 'analytics',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Productivity and delivery reporting module for reviewing completed task trends, schedule adherence, and workload history.',
        plannedCapabilities: [
          'Completion rate and schedule adherence summaries across projects',
          'Historical workload trends grounded in persisted MySQL task records',
          'Exportable project status summaries for team reviews',
        ],
      },
    ],
  },
  {
    label: 'Collaboration & System',
    items: [
      {
        id: 'chat',
        path: '/chat',
        title: 'Team Chat',
        breadcrumb: 'SmartTask Workspace / Team Chat',
        icon: 'messages',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Authorized real-time collaboration workspace supporting Global Chat, Private Team Chat, Project Chat, and Direct Messages.',
        plannedCapabilities: [
          'Socket.IO real-time messaging with server-verified room membership',
          'Strict conversation isolation across teams, projects, and direct participants',
          'Automatic access revocation when a member leaves a team or project',
        ],
      },
      {
        id: 'calendar',
        path: '/calendar',
        title: 'Calendar',
        breadcrumb: 'SmartTask Workspace / Calendar',
        icon: 'calendar',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Schedule view and external Google Calendar integration for aligning task deadlines with upcoming team availability.',
        plannedCapabilities: [
          'Calendar timeline of upcoming task due dates and project milestones',
          'Authorized Google Calendar API synchronization',
          'Conflict visibility alongside team workload planning',
        ],
      },
      {
        id: 'settings',
        path: '/settings',
        title: 'Settings',
        breadcrumb: 'SmartTask Workspace / Settings',
        icon: 'settings',
        isImplemented: false,
        badgeText: 'Planned Module',
        summary:
          'Account preferences, role information, notification controls, and connected integration settings.',
        plannedCapabilities: [
          'Profile preferences and workspace display settings',
          'Role-aware workspace administration and team membership controls',
          'Connected Google Calendar integration status management',
        ],
      },
    ],
  },
];

export const ALL_NAV_ITEMS = NAVIGATION_GROUPS.flatMap((group) => group.items);

export const PLACEHOLDER_NAV_ITEMS = ALL_NAV_ITEMS.filter(
  (item) => !item.isImplemented,
);

export function getRouteMeta(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const matched = ALL_NAV_ITEMS.find((item) => item.path === normalizedPath);

  if (matched) {
    return {
      ...matched,
      isNotFound: false,
    };
  }

  return {
    id: 'not-found',
    path: pathname,
    title: 'Page Not Found',
    breadcrumb: 'SmartTask Workspace / Not Found',
    badgeText: '404 Route',
    isImplemented: false,
    isNotFound: true,
  };
}
