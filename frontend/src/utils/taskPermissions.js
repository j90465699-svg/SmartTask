/*
 * SmartTask My Tasks v1.0 — UI Permission & Visibility Helpers
 *
 * NOTE: These helpers govern local UI presentation for the illustrative
 * Preview Role Switcher only. Real authentication and authorization must
 * be enforced on the Express backend and Socket.IO server.
 */

export const REQUEST_TYPES = {
  TASK_CREATION: 'task_creation',
  DEADLINE_PRIORITY_CHANGE: 'deadline_priority_change',
  TASK_DELETION: 'task_deletion',
};

export const PREVIEW_ROLES = [
  {
    id: 'individual_user',
    label: 'Individual User',
    userId: 'u-solo',
    displayName: 'D. Morales',
    teamId: null,
    teamName: null,
    authorizedProjectIds: [],
    managedProjectIds: [],
    delegatedCategories: [],
    permissionSummary:
      'Full direct control over private Solo Workspace tasks. No team or project memberships.',
  },
  {
    id: 'team_member',
    label: 'Team Member',
    userId: 'u-tm-santos',
    displayName: 'M. Santos',
    teamId: 'team-core',
    teamName: 'Product Delivery Team',
    authorizedProjectIds: ['proj-core', 'proj-collab'],
    managedProjectIds: [],
    delegatedCategories: [],
    permissionSummary:
      'Full Solo control. Can update progress/status on assigned team tasks and submit creation, change, or deletion requests.',
  },
  {
    id: 'team_leader',
    label: 'Team Leader',
    userId: 'u-tl-rivera',
    displayName: 'A. Rivera',
    teamId: 'team-core',
    teamName: 'Product Delivery Team',
    authorizedProjectIds: ['proj-core', 'proj-data', 'proj-collab'],
    managedProjectIds: [],
    delegatedCategories: [],
    permissionSummary:
      'Full Solo control, direct management of team tasks, and approval/override authority for Product Delivery Team requests (excluding own requests).',
  },
  {
    id: 'project_member',
    label: 'Project Member',
    userId: 'u-pm-patel',
    displayName: 'K. Patel',
    teamId: null,
    teamName: null,
    authorizedProjectIds: ['proj-data'],
    managedProjectIds: [],
    delegatedCategories: [],
    permissionSummary:
      'Full Solo control. Scoped strictly to authorized project (Data Layer) with Team Member task permissions.',
  },
  {
    id: 'project_leader',
    label: 'Project Leader',
    userId: 'u-pl-chen',
    displayName: 'L. Chen',
    teamId: null,
    teamName: null,
    authorizedProjectIds: ['proj-data', 'proj-collab'],
    managedProjectIds: ['proj-data', 'proj-collab'],
    delegatedCategories: [],
    permissionSummary:
      'Full Solo control. Primary approver for task creation requests in assigned projects (Data Layer, Team Collaboration). Cannot directly create official project tasks or approve change/deletion requests in v1.0.',
  },
  {
    id: 'co_leader',
    label: 'Authorized Co-Leader',
    userId: 'u-cl-reyes',
    displayName: 'J. Reyes',
    teamId: 'team-core',
    teamName: 'Product Delivery Team',
    authorizedProjectIds: ['proj-core', 'proj-collab'],
    managedProjectIds: [],
    delegatedCategories: [
      REQUEST_TYPES.DEADLINE_PRIORITY_CHANGE,
      REQUEST_TYPES.TASK_DELETION,
    ],
    permissionSummary:
      'Full Solo control. Delegated approval authority in Product Delivery Team for Deadline/Priority Change and Task Deletion requests only (no self-approval).',
  },
];

export function getPreviewRoleById(roleId) {
  return (
    PREVIEW_ROLES.find((role) => role.id === roleId) || PREVIEW_ROLES[0]
  );
}

export function getVisibleSoloTasks(soloTasks, user) {
  return soloTasks.filter((task) => task.ownerId === user.userId);
}

export function canViewTeamTask(task, user) {
  if (user.id === 'individual_user') {
    return false;
  }

  if (user.id === 'team_leader') {
    return task.teamId === user.teamId;
  }

  if (user.id === 'project_leader') {
    return (
      Boolean(task.projectId) &&
      user.managedProjectIds.includes(task.projectId)
    );
  }

  if (user.id === 'project_member') {
    return (
      Boolean(task.projectId) &&
      user.authorizedProjectIds.includes(task.projectId)
    );
  }

  if (user.id === 'team_member') {
    if (task.teamId !== user.teamId) return false;
    if (task.assigneeId === user.userId) return true;
    if (task.scopeType === 'team') return true;
    return (
      Boolean(task.projectId) &&
      user.authorizedProjectIds.includes(task.projectId)
    );
  }

  if (user.id === 'co_leader') {
    if (task.teamId !== user.teamId) return false;
    if (task.assigneeId === user.userId) return true;
    if (task.scopeType === 'team') return true;
    return (
      Boolean(task.projectId) &&
      user.authorizedProjectIds.includes(task.projectId)
    );
  }

  return false;
}

export function getVisibleTeamTasks(teamTasks, user) {
  return teamTasks.filter((task) => canViewTeamTask(task, user));
}

export function canApproveRequest(request, user) {
  if (!request || request.status !== 'pending') {
    return false;
  }

  // Approved Rule: No user may approve their own request.
  if (request.requesterId === user.userId) {
    return false;
  }

  if (user.id === 'team_leader') {
    return Boolean(user.teamId) && request.teamId === user.teamId;
  }

  if (user.id === 'project_leader') {
    return (
      request.requestType === REQUEST_TYPES.TASK_CREATION &&
      Boolean(request.projectId) &&
      user.managedProjectIds.includes(request.projectId)
    );
  }

  if (user.id === 'co_leader') {
    const inTeamScope = Boolean(user.teamId) && request.teamId === user.teamId;
    const inResourceScope = request.projectId
      ? user.authorizedProjectIds.includes(request.projectId)
      : inTeamScope;

    return (
      inTeamScope &&
      inResourceScope &&
      user.delegatedCategories.includes(request.requestType)
    );
  }

  return false;
}

export function canCancelRequest(request, user) {
  return (
    Boolean(request) &&
    request.status === 'pending' &&
    request.requesterId === user.userId
  );
}

export function getVisibleRequests(requests, user) {
  const awaitingDecision = [];
  const submittedByMe = [];

  for (const request of requests) {
    if (request.requesterId === user.userId) {
      submittedByMe.push(request);
      continue;
    }

    if (canApproveRequest(request, user)) {
      awaitingDecision.push(request);
    }
  }

  return {
    awaitingDecision,
    submittedByMe,
  };
}

export function getPrimaryActionMeta(activeTab, user) {
  if (activeTab === 'solo') {
    return {
      label: 'New Personal Task',
      disabledReason:
        'Phase 1 UI preview — direct Solo task creation opens in Phase 2.',
    };
  }

  if (user.id === 'individual_user') {
    return {
      label: 'Team Tasks Unavailable',
      disabledReason:
        'Individual User accounts manage personal tasks in Solo Workspace only.',
    };
  }

  if (user.id === 'team_leader') {
    return {
      label: 'New Team Task',
      disabledReason:
        'Phase 1 UI preview — direct Team Leader task creation opens in Phase 2.',
    };
  }

  return {
    label: 'Request New Task',
    disabledReason:
      'Phase 1 UI preview — task creation request form opens in Phase 2.',
  };
}

export function getSoloTaskActionLabel() {
  return 'Edit / Delete (Phase 2)';
}

export function getTeamTaskActionLabel(task, user) {
  if (user.id === 'team_leader') {
    return 'Manage Task (Phase 2)';
  }

  if (task.assigneeId === user.userId) {
    return 'Progress / Request (Phase 2)';
  }

  return 'View Details (Phase 2)';
}
