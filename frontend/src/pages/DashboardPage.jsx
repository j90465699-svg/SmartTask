import Badge from '../components/Badge.jsx';
import Icon from '../components/Icon.jsx';
import SectionCard from '../components/SectionCard.jsx';
import StatCard from '../components/StatCard.jsx';
import {
  SAMPLE_KPI_SUMMARY,
  SAMPLE_TASK_OVERVIEW,
  SAMPLE_TEAM_WORKLOAD,
  SAMPLE_UPCOMING_DEADLINES,
} from '../utils/illustrativeDashboardData.js';
import './DashboardPage.css';

function DashboardPage() {
  return (
    <div className="st-dashboard">
      <div className="st-dashboard__header">
        <div>
          <h1 className="st-dashboard__title">Workspace Overview</h1>
          <p className="st-dashboard__subtitle">
            Structured view of task progress, team workload balance, and
            illustrative deadline risk indicators.
          </p>
        </div>
        <Badge variant="neutral">Illustrative Sample Data</Badge>
      </div>

      <div className="st-dashboard__notice" role="status">
        <span className="st-dashboard__notice-icon" aria-hidden="true">
          <Icon name="info" size={16} />
        </span>
        <div>
          <strong>UI Foundation Preview (Sample Data Only):</strong> All
          counts, tasks, workload capacities, and risk labels shown on this page
          are static illustrative examples. They do not represent live user
          accounts or actual Machine Learning predictions.
        </div>
      </div>

      <section
        className="st-dashboard__kpi-grid"
        aria-label="Illustrative summary metrics"
      >
        {SAMPLE_KPI_SUMMARY.map((item) => (
          <StatCard
            key={item.id}
            label={item.label}
            value={item.value}
            caption={item.caption}
            status={item.status}
            icon={item.icon}
          />
        ))}
      </section>

      <div className="st-dashboard__main-grid">
        <SectionCard
          title="Task & Deadline Risk Overview"
          subtitle="Illustrative task rows with sample status and non-ML risk labels"
          action={<Badge variant="neutral">Sample Table</Badge>}
          flushBody
        >
          <div className="st-table-wrap">
            <table className="st-table">
              <thead>
                <tr>
                  <th scope="col">Task</th>
                  <th scope="col">Assignee</th>
                  <th scope="col">Due Date</th>
                  <th scope="col">Status</th>
                  <th scope="col">Sample Risk Indicator</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_TASK_OVERVIEW.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <div className="st-task-cell__title">{task.title}</div>
                      <div className="st-task-cell__meta">
                        {task.id} · {task.project}
                      </div>
                    </td>
                    <td>{task.assignee}</td>
                    <td className="tabular-nums">{task.dueDate}</td>
                    <td>
                      <Badge variant={task.status.variant} dot>
                        {task.status.label}
                      </Badge>
                    </td>
                    <td>
                      <div className="st-risk-cell">
                        <Badge variant={task.risk.variant}>
                          {task.risk.label}
                        </Badge>
                        <span className="st-risk-cell__factor">
                          {task.factor}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <div className="st-dashboard__side-stack">
          <SectionCard
            title="Team Workload Snapshot"
            subtitle="Illustrative member allocation vs. 6-task target"
            action={<Icon name="users" size={16} />}
          >
            <div className="st-workload-list">
              {SAMPLE_TEAM_WORKLOAD.map((member) => (
                <div key={member.id}>
                  <div className="st-workload-item__top">
                    <div>
                      <span className="st-workload-item__name">
                        {member.name}
                      </span>{' '}
                      <span className="st-workload-item__role">
                        · {member.role}
                      </span>
                    </div>
                    <span className="st-workload-item__count">
                      {member.assignedTasks}/{member.capacityTasks} tasks
                    </span>
                  </div>

                  <div
                    className="st-workload-bar"
                    role="progressbar"
                    aria-label={`${member.name} sample task capacity`}
                    aria-valuenow={Math.min(
                      member.assignedTasks,
                      member.capacityTasks,
                    )}
                    aria-valuemin={0}
                    aria-valuemax={member.capacityTasks}
                    aria-valuetext={`${member.assignedTasks} of ${member.capacityTasks} tasks`}
                  >
                    <div
                      className={`st-workload-bar__fill st-workload-bar__fill--${member.variant}`}
                      style={{ width: `${member.loadPercent}%` }}
                    />
                  </div>

                  <div className="st-workload-item__foot">
                    <Badge variant={member.variant}>{member.statusLabel}</Badge>
                  </div>
                </div>
              ))}
            </div>

            <p className="st-workload-note">
              Workload redistribution recommendations will require Team Leader
              approval once the workload module is connected.
            </p>
          </SectionCard>

          <SectionCard
            title="Upcoming Deadlines"
            subtitle="Illustrative milestone schedule"
            action={<Icon name="calendar" size={16} />}
          >
            <ul className="st-deadline-list">
              {SAMPLE_UPCOMING_DEADLINES.map((deadline) => (
                <li key={deadline.id} className="st-deadline-item">
                  <div>
                    <div className="st-deadline-item__title">
                      {deadline.title}
                    </div>
                    <div className="st-deadline-item__meta">
                      {deadline.project} · {deadline.date}
                    </div>
                  </div>
                  <Badge variant={deadline.badge.variant} dot>
                    {deadline.badge.label}
                  </Badge>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
