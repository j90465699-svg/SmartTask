import {
  getSoloTaskActionLabel,
  getTeamTaskActionLabel,
  REQUEST_TYPES,
} from '../../utils/taskPermissions.js';
import Badge from '../Badge.jsx';
import Button from '../Button.jsx';
import './TaskList.css';

const STATUS_META = {
  pending: { label: 'Pending', variant: 'amber' },
  in_progress: { label: 'In Progress', variant: 'blue' },
  completed: { label: 'Completed', variant: 'green' },
  overdue: { label: 'Overdue', variant: 'red' },
};

const PRIORITY_META = {
  low: { label: 'Low', variant: 'neutral' },
  medium: { label: 'Medium', variant: 'amber' },
  high: { label: 'High', variant: 'red' },
};

const PENDING_REQUEST_META = {
  [REQUEST_TYPES.DEADLINE_PRIORITY_CHANGE]: {
    label: 'Change Pending',
    variant: 'amber',
  },
  [REQUEST_TYPES.TASK_DELETION]: {
    label: 'Deletion Pending',
    variant: 'red',
  },
  [REQUEST_TYPES.TASK_CREATION]: {
    label: 'Approval Pending',
    variant: 'blue',
  },
};

function formatDueDate(dateString) {
  if (!dateString) return 'No Deadline';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

function TaskProgressCell({ progress, status }) {
  return (
    <div className="st-task-progress">
      <div className="st-task-progress__bar" aria-hidden="true">
        <div
          className={`st-task-progress__fill ${
            status === 'completed' ? 'st-task-progress__fill--completed' : ''
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="st-task-progress__value">{progress}%</span>
    </div>
  );
}

function TaskList({ mode, tasks, currentRole }) {
  const isTeamMode = mode === 'team';

  return (
    <div className="st-task-list">
      {/* Desktop Table */}
      <div className="st-task-list__desktop">
        <table className="st-task-table">
          <thead>
            <tr>
              <th scope="col">Task</th>
              {isTeamMode ? <th scope="col">Scope</th> : null}
              {isTeamMode ? <th scope="col">Assignee</th> : null}
              <th scope="col">Status</th>
              <th scope="col">Priority</th>
              <th scope="col">Due Date</th>
              <th scope="col">Progress</th>
              {isTeamMode ? <th scope="col">Pending Request</th> : null}
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const statusInfo = STATUS_META[task.status] || STATUS_META.pending;
              const priorityInfo =
                PRIORITY_META[task.priority] || PRIORITY_META.medium;
              const actionLabel = isTeamMode
                ? getTeamTaskActionLabel(task, currentRole)
                : getSoloTaskActionLabel();

              return (
                <tr key={task.id}>
                  <td>
                    <div className="st-task-row__title">{task.title}</div>
                    <div className="st-task-row__id">{task.id}</div>
                  </td>

                  {isTeamMode ? (
                    <td>
                      {task.projectName ? (
                        <Badge variant="neutral">{task.projectName}</Badge>
                      ) : (
                        <Badge variant="neutral">{task.teamName}</Badge>
                      )}
                    </td>
                  ) : null}

                  {isTeamMode ? <td>{task.assigneeName}</td> : null}

                  <td>
                    <Badge variant={statusInfo.variant} dot>
                      {statusInfo.label}
                    </Badge>
                  </td>

                  <td>
                    <Badge variant={priorityInfo.variant}>
                      {priorityInfo.label}
                    </Badge>
                  </td>

                  <td
                    className={`st-task-row__due ${
                      task.dueDate && task.status === 'overdue'
                        ? 'st-task-row__due--overdue'
                        : !task.dueDate
                          ? 'st-task-row__muted'
                          : ''
                    }`}
                  >
                    {formatDueDate(task.dueDate)}
                  </td>

                  <td>
                    <TaskProgressCell
                      progress={task.progress}
                      status={task.status}
                    />
                  </td>

                  {isTeamMode ? (
                    <td>
                      {task.pendingRequestTypes?.length ? (
                        <div className="st-task-row__requests">
                          {task.pendingRequestTypes.map((reqType) => {
                            const meta = PENDING_REQUEST_META[reqType];
                            if (!meta) return null;
                            return (
                              <Badge key={reqType} variant={meta.variant}>
                                {meta.label}
                              </Badge>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="st-task-row__muted">None</span>
                      )}
                    </td>
                  ) : null}

                  <td>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled
                      title="Interactive task detail and actions are scheduled for Phase 2"
                    >
                      {actionLabel}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Stacked List */}
      <ul className="st-task-list__mobile">
        {tasks.map((task) => {
          const statusInfo = STATUS_META[task.status] || STATUS_META.pending;
          const priorityInfo =
            PRIORITY_META[task.priority] || PRIORITY_META.medium;
          const actionLabel = isTeamMode
            ? getTeamTaskActionLabel(task, currentRole)
            : getSoloTaskActionLabel();

          return (
            <li key={task.id} className="st-task-mobile-card">
              <div className="st-task-mobile-card__top">
                <div>
                  <div className="st-task-row__title">{task.title}</div>
                  <div className="st-task-row__id">{task.id}</div>
                </div>
                <Badge variant={statusInfo.variant} dot>
                  {statusInfo.label}
                </Badge>
              </div>

              <div className="st-task-mobile-card__meta">
                {isTeamMode ? (
                  <>
                    <span>{task.projectName || task.teamName}</span>
                    <span>·</span>
                    <span>Assignee: {task.assigneeName}</span>
                    <span>·</span>
                  </>
                ) : null}
                <Badge variant={priorityInfo.variant}>
                  {priorityInfo.label}
                </Badge>
                <span
                  className={`st-task-row__due ${
                    task.dueDate && task.status === 'overdue'
                      ? 'st-task-row__due--overdue'
                      : !task.dueDate
                        ? 'st-task-row__muted'
                        : ''
                  }`}
                >
                  {task.dueDate
                    ? `Due ${formatDueDate(task.dueDate)}`
                    : 'No Deadline'}
                </span>
              </div>

              {isTeamMode && task.pendingRequestTypes?.length ? (
                <div className="st-task-row__requests">
                  {task.pendingRequestTypes.map((reqType) => {
                    const meta = PENDING_REQUEST_META[reqType];
                    if (!meta) return null;
                    return (
                      <Badge key={reqType} variant={meta.variant}>
                        {meta.label}
                      </Badge>
                    );
                  })}
                </div>
              ) : null}

              <div className="st-task-mobile-card__bottom">
                <TaskProgressCell
                  progress={task.progress}
                  status={task.status}
                />
                <Button
                  variant="secondary"
                  size="sm"
                  disabled
                  title="Interactive task detail and actions are scheduled for Phase 2"
                >
                  {actionLabel}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TaskList;
