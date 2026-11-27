import { useMemo, useState } from 'react';
import {
  ILLUSTRATIVE_ASSIGNEE_POOL,
  ILLUSTRATIVE_PROJECT_CATALOG,
} from '../../utils/illustrativeTasksData.js';
import {
  getEligibleAssigneesForScope,
  getTaskCreationScopes,
} from '../../utils/taskPermissions.js';
import Badge from '../Badge.jsx';
import Button from '../Button.jsx';
import Icon from '../Icon.jsx';
import Modal from '../Modal.jsx';
import './TaskFormModal.css';

function TaskFormModal({
  isOpen,
  currentRole,
  defaultScopeKey = 'solo',
  onClose,
  onCreateTaskOrRequest,
}) {
  const scopeOptions = useMemo(
    () => getTaskCreationScopes(currentRole, ILLUSTRATIVE_PROJECT_CATALOG),
    [currentRole],
  );

  const resolvedInitialScopeKey = useMemo(() => {
    const exists = scopeOptions.some((scope) => scope.key === defaultScopeKey);
    return exists ? defaultScopeKey : scopeOptions[0]?.key || 'solo';
  }, [scopeOptions, defaultScopeKey]);

  const [scopeKey, setScopeKey] = useState(resolvedInitialScopeKey);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [errors, setErrors] = useState({});

  const selectedScope = useMemo(
    () =>
      scopeOptions.find((scope) => scope.key === scopeKey) || scopeOptions[0],
    [scopeOptions, scopeKey],
  );

  const eligibleAssignees = useMemo(
    () =>
      getEligibleAssigneesForScope(selectedScope, ILLUSTRATIVE_ASSIGNEE_POOL),
    [selectedScope],
  );

  const isRequestMode = selectedScope?.mode === 'request';
  const showAssigneeField =
    selectedScope?.mode === 'direct' && selectedScope?.scopeType !== 'solo';

  const resolvedAssigneeId = useMemo(() => {
    if (!showAssigneeField) return '';
    const stillValid = eligibleAssignees.some(
      (member) => member.userId === assigneeId,
    );
    if (stillValid) return assigneeId;
    return eligibleAssignees[0]?.userId || '';
  }, [showAssigneeField, eligibleAssignees, assigneeId]);

  const validate = () => {
    const nextErrors = {};
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Task title is required.';
    } else if (trimmedTitle.length < 3) {
      nextErrors.title = 'Task title must be at least 3 characters.';
    } else if (trimmedTitle.length > 120) {
      nextErrors.title = 'Task title must be 120 characters or fewer.';
    }

    if (showAssigneeField && !resolvedAssigneeId) {
      nextErrors.assigneeId = 'Select an assignee for this official task.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const chosenAssignee = eligibleAssignees.find(
      (member) => member.userId === resolvedAssigneeId,
    );

    onCreateTaskOrRequest({
      scope: selectedScope,
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
      assignee: chosenAssignee || null,
    });
  };

  const modalTitle = isRequestMode
    ? 'Submit Task Creation Request'
    : selectedScope?.scopeType === 'solo'
      ? 'Create Personal Solo Task'
      : 'Create Official Team / Project Task';

  const modalDescription = isRequestMode
    ? 'Your request will remain pending in Requests & Approvals until reviewed by an authorized approver.'
    : 'Creates an active task in local UI preview state.';

  return (
    <Modal
      isOpen={isOpen}
      title={modalTitle}
      description={modalDescription}
      size="md"
      onClose={onClose}
      footer={
        <>
          <span className="st-task-form__preview-note">
            Local preview only — not saved to MySQL.
          </span>
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="st-task-form" variant="primary" size="md">
            {isRequestMode ? 'Submit Request' : 'Create Task'}
          </Button>
        </>
      }
    >
      <form
        id="st-task-form"
        className="st-task-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div
          className={`st-task-form__mode-banner ${
            isRequestMode
              ? 'st-task-form__mode-banner--request'
              : 'st-task-form__mode-banner--direct'
          }`}
          role="status"
        >
          <span className="st-task-form__mode-icon" aria-hidden="true">
            <Icon name={isRequestMode ? 'shield' : 'info'} size={15} />
          </span>
          <div>
            {isRequestMode ? (
              <>
                <strong>Request Mode ({currentRole.label}):</strong>{' '}
                Submitting creates a pending request (`Pending Review`). It will
                not appear as an official team or project task until approved.
                {currentRole.id === 'project_leader'
                  ? ' Project Leaders cannot directly create official project tasks in v1.0.'
                  : ''}
              </>
            ) : selectedScope?.scopeType === 'solo' ? (
              <>
                <strong>Private Solo Workspace:</strong> Personal tasks are
                created directly with full user control and require no approval.
              </>
            ) : (
              <>
                <strong>Direct Creation ({currentRole.label}):</strong> As Team
                Leader, you can create and assign official team and project
                tasks directly.
              </>
            )}
          </div>
        </div>

        <div className="st-task-form__field">
          <label htmlFor="task-form-scope" className="st-task-form__label">
            Workspace / Team / Project Scope
            <span className="st-task-form__required" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id="task-form-scope"
            className="st-task-form__select"
            value={selectedScope?.key || 'solo'}
            onChange={(event) => {
              setScopeKey(event.target.value);
              setErrors((prev) => ({ ...prev, assigneeId: undefined }));
            }}
          >
            {scopeOptions.map((scope) => (
              <option key={scope.key} value={scope.key}>
                {scope.label}
              </option>
            ))}
          </select>
          <div className="st-task-form__hint">
            Active Persona: {currentRole.displayName} ({currentRole.label}) ·{' '}
            <Badge variant={isRequestMode ? 'amber' : 'blue'}>
              {isRequestMode ? 'Approval Required' : 'Direct Creation'}
            </Badge>
          </div>
        </div>

        <div className="st-task-form__field">
          <label htmlFor="task-form-title" className="st-task-form__label">
            Task Title
            <span className="st-task-form__required" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="task-form-title"
            type="text"
            className={`st-task-form__input ${
              errors.title ? 'st-task-form__input--error' : ''
            }`}
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (errors.title) {
                setErrors((prev) => ({ ...prev, title: undefined }));
              }
            }}
            placeholder={
              isRequestMode
                ? 'e.g., Add integration tests for project authorization'
                : 'e.g., Review sprint deliverables checklist'
            }
            maxLength={120}
            aria-invalid={errors.title ? 'true' : 'false'}
            aria-describedby={errors.title ? 'task-form-title-error' : undefined}
          />
          {errors.title ? (
            <span
              id="task-form-title-error"
              className="st-task-form__error"
              role="alert"
            >
              {errors.title}
            </span>
          ) : null}
        </div>

        <div className="st-task-form__field">
          <label
            htmlFor="task-form-description"
            className="st-task-form__label"
          >
            {isRequestMode ? 'Description / Request Justification' : 'Description'}
          </label>
          <textarea
            id="task-form-description"
            className="st-task-form__textarea"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder={
              isRequestMode
                ? 'Optional context explaining why this task should be added...'
                : 'Optional notes, acceptance criteria, or checklist details...'
            }
            maxLength={500}
          />
        </div>

        <div className="st-task-form__grid-2">
          <div className="st-task-form__field">
            <label htmlFor="task-form-priority" className="st-task-form__label">
              {isRequestMode ? 'Proposed Priority' : 'Priority'}
            </label>
            <select
              id="task-form-priority"
              className="st-task-form__select"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="st-task-form__field">
            <label htmlFor="task-form-due-date" className="st-task-form__label">
              {isRequestMode ? 'Proposed Due Date' : 'Due Date'}
            </label>
            <input
              id="task-form-due-date"
              type="date"
              className="st-task-form__input"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              aria-describedby="task-form-due-date-hint"
            />
            <span id="task-form-due-date-hint" className="st-task-form__hint">
              Optional — recommended for team and project planning.
            </span>
          </div>
        </div>

        {showAssigneeField ? (
          <div className="st-task-form__field">
            <label htmlFor="task-form-assignee" className="st-task-form__label">
              Assignee
              <span className="st-task-form__required" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id="task-form-assignee"
              className={`st-task-form__select ${
                errors.assigneeId ? 'st-task-form__select--error' : ''
              }`}
              value={resolvedAssigneeId}
              onChange={(event) => {
                setAssigneeId(event.target.value);
                if (errors.assigneeId) {
                  setErrors((prev) => ({ ...prev, assigneeId: undefined }));
                }
              }}
              aria-invalid={errors.assigneeId ? 'true' : 'false'}
              aria-describedby={
                errors.assigneeId ? 'task-form-assignee-error' : undefined
              }
            >
              {eligibleAssignees.map((member) => (
                <option key={member.userId} value={member.userId}>
                  {member.name} ({member.roleLabel})
                </option>
              ))}
            </select>
            {errors.assigneeId ? (
              <span
                id="task-form-assignee-error"
                className="st-task-form__error"
                role="alert"
              >
                {errors.assigneeId}
              </span>
            ) : null}
          </div>
        ) : null}
      </form>
    </Modal>
  );
}

export default TaskFormModal;
