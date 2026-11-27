import { useMemo, useState } from 'react';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import SectionCard from '../components/SectionCard.jsx';
import StatCard from '../components/StatCard.jsx';
import RequestsQueue from '../components/tasks/RequestsQueue.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import TaskToolbar from '../components/tasks/TaskToolbar.jsx';
import {
  ILLUSTRATIVE_REQUESTS,
  ILLUSTRATIVE_SOLO_TASKS,
  ILLUSTRATIVE_TEAM_TASKS,
} from '../utils/illustrativeTasksData.js';
import {
  getPreviewRoleById,
  getPrimaryActionMeta,
  getVisibleRequests,
  getVisibleSoloTasks,
  getVisibleTeamTasks,
  PREVIEW_ROLES,
} from '../utils/taskPermissions.js';
import './MyTasksPage.css';

const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

function filterAndSortTasks(tasks, filters) {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (query) {
      const matchesTitle = task.title.toLowerCase().includes(query);
      const matchesId = task.id.toLowerCase().includes(query);
      if (!matchesTitle && !matchesId) return false;
    }

    if (
      filters.statusFilter !== 'all' &&
      task.status !== filters.statusFilter
    ) {
      return false;
    }

    if (
      filters.priorityFilter !== 'all' &&
      task.priority !== filters.priorityFilter
    ) {
      return false;
    }

    if (filters.scopeFilter !== 'all') {
      if (filters.scopeFilter === 'team-only') {
        if (task.scopeType !== 'team') return false;
      } else if (task.projectId !== filters.scopeFilter) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'due_desc':
        return b.dueDate.localeCompare(a.dueDate);
      case 'priority_desc':
        return (
          (PRIORITY_WEIGHT[b.priority] || 0) -
          (PRIORITY_WEIGHT[a.priority] || 0)
        );
      case 'progress_desc':
        return b.progress - a.progress;
      case 'updated_desc':
        return b.updatedAt.localeCompare(a.updatedAt);
      case 'due_asc':
      default:
        return a.dueDate.localeCompare(b.dueDate);
    }
  });
}

function MyTasksPage() {
  const [selectedRoleId, setSelectedRoleId] = useState('team_member');
  const [activeTab, setActiveTab] = useState('solo');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('due_asc');

  const currentRole = useMemo(
    () => getPreviewRoleById(selectedRoleId),
    [selectedRoleId],
  );

  const visibleSoloTasks = useMemo(
    () => getVisibleSoloTasks(ILLUSTRATIVE_SOLO_TASKS, currentRole),
    [currentRole],
  );

  const visibleTeamTasks = useMemo(
    () => getVisibleTeamTasks(ILLUSTRATIVE_TEAM_TASKS, currentRole),
    [currentRole],
  );

  const { awaitingDecision, submittedByMe } = useMemo(
    () => getVisibleRequests(ILLUSTRATIVE_REQUESTS, currentRole),
    [currentRole],
  );

  const pendingRequestCount = useMemo(() => {
    const pendingSubmitted = submittedByMe.filter(
      (req) => req.status === 'pending',
    ).length;
    return awaitingDecision.length + pendingSubmitted;
  }, [awaitingDecision, submittedByMe]);

  const allVisibleTasks = useMemo(
    () => [...visibleSoloTasks, ...visibleTeamTasks],
    [visibleSoloTasks, visibleTeamTasks],
  );

  const summaryCounts = useMemo(() => {
    const inProgress = allVisibleTasks.filter(
      (task) => task.status === 'in_progress',
    ).length;
    const overdue = allVisibleTasks.filter(
      (task) => task.status === 'overdue',
    ).length;

    return {
      visibleTasks: allVisibleTasks.length,
      inProgress,
      pendingRequests: pendingRequestCount,
      overdue,
    };
  }, [allVisibleTasks, pendingRequestCount]);

  const teamScopeOptions = useMemo(() => {
    const options = [];
    const seenProjects = new Set();
    let hasTeamWideTask = false;

    for (const task of visibleTeamTasks) {
      if (task.scopeType === 'team') {
        hasTeamWideTask = true;
      } else if (task.projectId && !seenProjects.has(task.projectId)) {
        seenProjects.add(task.projectId);
        options.push({
          value: task.projectId,
          label: task.projectName,
        });
      }
    }

    if (hasTeamWideTask) {
      options.unshift({
        value: 'team-only',
        label: currentRole.teamName || 'Team Tasks',
      });
    }

    return options;
  }, [visibleTeamTasks, currentRole.teamName]);

  const currentBaseTasks =
    activeTab === 'solo' ? visibleSoloTasks : visibleTeamTasks;

  const filteredTasks = useMemo(
    () =>
      filterAndSortTasks(currentBaseTasks, {
        searchQuery,
        statusFilter,
        priorityFilter,
        scopeFilter: activeTab === 'team' ? scopeFilter : 'all',
        sortBy,
      }),
    [
      currentBaseTasks,
      searchQuery,
      statusFilter,
      priorityFilter,
      activeTab,
      scopeFilter,
      sortBy,
    ],
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'all' ||
    priorityFilter !== 'all' ||
    (activeTab === 'team' && scopeFilter !== 'all') ||
    sortBy !== 'due_asc';

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setScopeFilter('all');
    setSortBy('due_asc');
  };

  const handleRoleChange = (roleId) => {
    setSelectedRoleId(roleId);
    setScopeFilter('all');
  };

  const primaryAction = getPrimaryActionMeta(activeTab, currentRole);

  return (
    <div className="st-my-tasks">
      <div className="st-my-tasks__header">
        <div>
          <h1 className="st-my-tasks__title">My Tasks</h1>
          <p className="st-my-tasks__subtitle">
            Manage personal Solo Workspace tasks, inspect authorized team and
            project tasks, and review permission-scoped request queues.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          disabled
          title={primaryAction.disabledReason}
        >
          <Icon name="plus" size={16} />
          <span>{primaryAction.label} (Phase 2)</span>
        </Button>
      </div>

      <div className="st-my-tasks__notice" role="status">
        <span className="st-my-tasks__notice-icon" aria-hidden="true">
          <Icon name="info" size={16} />
        </span>
        <div>
          <strong>Phase 1 Interface Preview (Illustrative Sample Data):</strong>{' '}
          All task records, assignments, and requests are local sample data. No
          live database, authentication, or Machine Learning predictions are
          connected.
        </div>
      </div>

      <section
        className="st-role-switcher"
        aria-label="Local UI Preview Role Switcher"
      >
        <div className="st-role-switcher__top">
          <div className="st-role-switcher__heading">
            <span className="st-role-switcher__title">
              UI Preview Role Switcher
            </span>
            <Badge variant="neutral">Illustrative Only · Not Security</Badge>
          </div>
          <span className="st-role-switcher__persona">
            Active Sample Persona: <strong>{currentRole.displayName}</strong> (
            {currentRole.label})
          </span>
        </div>

        <div className="st-role-switcher__pills" role="group" aria-label="Select preview role">
          {PREVIEW_ROLES.map((role) => {
            const isSelected = role.id === currentRole.id;
            return (
              <button
                key={role.id}
                type="button"
                className={`st-role-pill ${
                  isSelected ? 'st-role-pill--active' : ''
                }`}
                aria-pressed={isSelected}
                onClick={() => handleRoleChange(role.id)}
              >
                {role.label}
              </button>
            );
          })}
        </div>

        <p className="st-role-switcher__summary">
          {currentRole.permissionSummary}
        </p>
      </section>

      <section
        className="st-my-tasks__kpi-grid"
        aria-label="Illustrative task summary counts"
      >
        <StatCard
          label="Visible Tasks"
          value={summaryCounts.visibleTasks}
          caption={
            currentRole.id === 'individual_user'
              ? `${visibleSoloTasks.length} private solo tasks`
              : `${visibleSoloTasks.length} solo · ${visibleTeamTasks.length} team/project`
          }
          status="blue"
          icon="tasks"
        />
        <StatCard
          label="In Progress"
          value={summaryCounts.inProgress}
          caption="Active sample items currently underway"
          status="blue"
          icon="clock"
        />
        <StatCard
          label="Pending Requests"
          value={summaryCounts.pendingRequests}
          caption={
            awaitingDecision.length > 0
              ? `${awaitingDecision.length} awaiting your decision`
              : 'Submitted or authorized review queue'
          }
          status="amber"
          icon="shield"
        />
        <StatCard
          label="Overdue"
          value={summaryCounts.overdue}
          caption="Sample tasks past target due date"
          status="red"
          icon="risk"
        />
      </section>

      <div className="st-tabs" role="tablist" aria-label="Task workspace views">
        <button
          id="tab-solo"
          type="button"
          role="tab"
          aria-selected={activeTab === 'solo'}
          aria-controls="panel-tasks-view"
          className={`st-tab ${activeTab === 'solo' ? 'st-tab--active' : ''}`}
          onClick={() => setActiveTab('solo')}
        >
          <span>Solo Workspace</span>
          <span className="st-tab__count">{visibleSoloTasks.length}</span>
        </button>

        <button
          id="tab-team"
          type="button"
          role="tab"
          aria-selected={activeTab === 'team'}
          aria-controls="panel-tasks-view"
          className={`st-tab ${activeTab === 'team' ? 'st-tab--active' : ''}`}
          onClick={() => setActiveTab('team')}
        >
          <span>Team & Project Tasks</span>
          <span className="st-tab__count">{visibleTeamTasks.length}</span>
        </button>

        <button
          id="tab-requests"
          type="button"
          role="tab"
          aria-selected={activeTab === 'requests'}
          aria-controls="panel-tasks-view"
          className={`st-tab ${
            activeTab === 'requests' ? 'st-tab--active' : ''
          }`}
          onClick={() => setActiveTab('requests')}
        >
          <span>Requests & Approvals</span>
          <span className="st-tab__count">{pendingRequestCount}</span>
        </button>
      </div>

      <div
        id="panel-tasks-view"
        role="tabpanel"
        aria-labelledby={
          activeTab === 'solo'
            ? 'tab-solo'
            : activeTab === 'team'
              ? 'tab-team'
              : 'tab-requests'
        }
      >
        {activeTab === 'requests' ? (
          <RequestsQueue
            currentRole={currentRole}
            awaitingDecision={awaitingDecision}
            submittedByMe={submittedByMe}
          />
        ) : (
          <SectionCard
            title={
              activeTab === 'solo'
                ? 'Personal Solo Workspace'
                : 'Authorized Team & Project Tasks'
            }
            subtitle={
              activeTab === 'solo'
                ? 'Private personal tasks — direct control without approval requirements'
                : 'Official tasks visible to your selected preview role'
            }
            action={
              <Badge variant="neutral">
                {activeTab === 'solo' ? 'Private Solo' : currentRole.label}
              </Badge>
            }
            flushBody
          >
            <TaskToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              priorityFilter={priorityFilter}
              onPriorityChange={setPriorityFilter}
              scopeFilter={scopeFilter}
              onScopeChange={setScopeFilter}
              scopeOptions={teamScopeOptions}
              showScopeFilter={
                activeTab === 'team' && teamScopeOptions.length > 0
              }
              sortBy={sortBy}
              onSortChange={setSortBy}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={resetFilters}
            />

            {currentBaseTasks.length === 0 ? (
              <EmptyState
                icon={activeTab === 'solo' ? 'tasks' : 'users'}
                title={
                  activeTab === 'team' && currentRole.id === 'individual_user'
                    ? 'No team or project memberships'
                    : 'No tasks in this workspace yet'
                }
                description={
                  activeTab === 'team' && currentRole.id === 'individual_user'
                    ? 'Individual User accounts operate privately in Solo Workspace. Switch preview roles above to inspect Team or Project task visibility.'
                    : 'Illustrative tasks assigned to or created in this workspace will appear here.'
                }
              />
            ) : filteredTasks.length === 0 ? (
              <EmptyState
                icon="search"
                title="No tasks match your filters"
                description="Try clearing your search term or resetting the status, priority, or scope filters."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={resetFilters}
                  >
                    Reset Filters
                  </Button>
                }
              />
            ) : (
              <>
                <div className="st-my-tasks__result-meta">
                  <span>
                    Showing {filteredTasks.length} of {currentBaseTasks.length}{' '}
                    illustrative tasks
                  </span>
                  <span>
                    {activeTab === 'solo'
                      ? 'Direct Solo actions open in Phase 2'
                      : 'Interactive progress & request flows open in Phase 2'}
                  </span>
                </div>
                <TaskList
                  mode={activeTab}
                  tasks={filteredTasks}
                  currentRole={currentRole}
                />
              </>
            )}
          </SectionCard>
        )}
      </div>
    </div>
  );
}

export default MyTasksPage;
