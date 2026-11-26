/*
 * Illustrative sample dataset for the SmartTask UI Foundation Dashboard.
 * Static placeholder data only — does not represent real users, live tasks,
 * or actual Machine Learning deadline risk predictions.
 */

export const SAMPLE_KPI_SUMMARY = [
  {
    id: 'active-tasks',
    label: 'Active Sample Tasks',
    value: '18',
    caption: 'Across 3 illustrative project tracks',
    status: 'blue',
    icon: 'tasks',
  },
  {
    id: 'on-track',
    label: 'Completed / On Track',
    value: '9',
    caption: 'Sample items within target schedule',
    status: 'green',
    icon: 'check',
  },
  {
    id: 'medium-risk',
    label: 'Pending / Medium Risk',
    value: '6',
    caption: 'Illustrative items awaiting review or tight buffer',
    status: 'amber',
    icon: 'clock',
  },
  {
    id: 'high-risk',
    label: 'Overdue / High Risk',
    value: '3',
    caption: 'Illustrative items flagged for leader attention',
    status: 'red',
    icon: 'risk',
  },
];

export const SAMPLE_TASK_OVERVIEW = [
  {
    id: 'ST-104',
    title: 'Finalize API authentication contract',
    project: 'Core Platform',
    assignee: 'M. Santos',
    dueDate: 'Nov 25, 2026',
    status: { label: 'Overdue', variant: 'red' },
    risk: { label: 'High Risk', variant: 'red' },
    factor: 'Past target date; 3 dependent tasks queued',
  },
  {
    id: 'ST-108',
    title: 'Prepare MySQL relational schema draft',
    project: 'Data Layer',
    assignee: 'K. Patel',
    dueDate: 'Nov 28, 2026',
    status: { label: 'In Progress', variant: 'blue' },
    risk: { label: 'Medium Risk', variant: 'amber' },
    factor: 'Assignee has 2 overlapping deadlines',
  },
  {
    id: 'ST-112',
    title: 'Review Socket.IO room authorization spec',
    project: 'Team Collaboration',
    assignee: 'J. Reyes',
    dueDate: 'Nov 29, 2026',
    status: { label: 'Pending', variant: 'amber' },
    risk: { label: 'Medium Risk', variant: 'amber' },
    factor: 'Awaiting peer review sign-off',
  },
  {
    id: 'ST-115',
    title: 'Establish React design tokens and shell',
    project: 'Frontend UI',
    assignee: 'L. Chen',
    dueDate: 'Dec 02, 2026',
    status: { label: 'Completed', variant: 'green' },
    risk: { label: 'Low Risk', variant: 'green' },
    factor: 'Completed ahead of milestone buffer',
  },
  {
    id: 'ST-119',
    title: 'Document ML dataset feature dictionary',
    project: 'Risk Analytics',
    assignee: 'A. Rivera',
    dueDate: 'Dec 05, 2026',
    status: { label: 'In Progress', variant: 'blue' },
    risk: { label: 'Low Risk', variant: 'green' },
    factor: 'Steady progress; balanced workload',
  },
];

export const SAMPLE_TEAM_WORKLOAD = [
  {
    id: 'member-1',
    name: 'M. Santos',
    role: 'Backend Developer',
    assignedTasks: 7,
    capacityTasks: 6,
    loadPercent: 100,
    statusLabel: 'Overloaded (Review)',
    variant: 'red',
  },
  {
    id: 'member-2',
    name: 'K. Patel',
    role: 'Database & API',
    assignedTasks: 5,
    capacityTasks: 6,
    loadPercent: 83,
    statusLabel: 'Near Capacity',
    variant: 'amber',
  },
  {
    id: 'member-3',
    name: 'J. Reyes',
    role: 'Full-Stack Member',
    assignedTasks: 4,
    capacityTasks: 6,
    loadPercent: 67,
    statusLabel: 'Balanced',
    variant: 'neutral',
  },
  {
    id: 'member-4',
    name: 'L. Chen',
    role: 'Frontend Developer',
    assignedTasks: 2,
    capacityTasks: 6,
    loadPercent: 33,
    statusLabel: 'Available',
    variant: 'green',
  },
];

export const SAMPLE_UPCOMING_DEADLINES = [
  {
    id: 'dl-1',
    title: 'Sprint 1 Schema Review',
    project: 'Data Layer',
    date: 'Nov 28, 2026',
    badge: { label: 'Pending', variant: 'amber' },
  },
  {
    id: 'dl-2',
    title: 'Chat Room Privacy Checklist',
    project: 'Team Collaboration',
    date: 'Nov 30, 2026',
    badge: { label: 'In Progress', variant: 'blue' },
  },
  {
    id: 'dl-3',
    title: 'Frontend Shell Milestone',
    project: 'Frontend UI',
    date: 'Dec 02, 2026',
    badge: { label: 'Completed', variant: 'green' },
  },
  {
    id: 'dl-4',
    title: 'ML Feature Plan Sign-Off',
    project: 'Risk Analytics',
    date: 'Dec 05, 2026',
    badge: { label: 'In Progress', variant: 'blue' },
  },
];
