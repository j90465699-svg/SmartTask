
# SmartTask — Project Development Instructions

## 1. Project Identity

Project Name: SmartTask

Project Title:
SmartTask: An Intelligent Task, Workload, and Deadline Risk Management System with Machine Learning.

Project Goal:
Develop a responsive web application for individual users and teams to manage tasks, monitor workloads, predict potential deadline risks using machine learning, and improve productivity through actionable insights and real-time collaboration.

## 2. Technology Stack

Use the following agreed technologies:

- Frontend: React.js
- Backend: Node.js and Express.js
- Primary Database: MySQL 8
- Database Management: MySQL Workbench
- ORM: To be evaluated before selection
- Machine Learning: Python and scikit-learn
- ML API Service: Flask
- Real-time Communication: Socket.IO
- External Calendar Integration: Google Calendar API
- API Testing: Postman
- Version Control: Git
- Main Editor: VS Code
- AI Development Assistant: Google Antigravity

Do not replace these technologies without discussing the reasons and obtaining approval first.

Verify library and runtime compatibility before installing dependencies.

## 3. Development Principles

- Prioritize correctness, security, maintainability, and usability over development speed.
- Use clean, readable, modular, and reusable code.
- Follow established coding conventions.
- Avoid unnecessary dependencies and duplicate implementations.
- Do not create features outside the approved project scope.
- Do not assume that generated code is automatically correct.
- Explain important implementation decisions.
- Keep documentation updated when architecture or behavior changes.

## 4. Collaboration Workflow

For every major task:

1. Inspect the existing project before making changes.
2. Explain the proposed implementation.
3. Identify the files and components that will be affected.
4. Check for possible conflicts with existing architecture.
5. Implement only the approved task.
6. Run relevant tests and validation.
7. Report modified files, test results, and remaining issues.
8. Wait for approval before proceeding to the next major task.

Do not silently rewrite, delete, or replace existing project files.

Do not claim that a feature works unless it has been tested.

## 5. Architecture Guidelines

Keep the application separated into clear responsibilities:

- React handles the user interface.
- Express handles the main REST API and business logic.
- MySQL stores the application's relational data.
- Flask provides machine learning prediction services.
- Socket.IO handles authorized real-time communication.
- Google Calendar API handles approved calendar integration.

Keep the ML service separate from the main backend.

Avoid unnecessary direct database access from the frontend or ML service.

Use well-defined API contracts between services.

## 6. Security Requirements

- Hash passwords securely.
- Never store plaintext passwords.
- Never expose API keys, passwords, tokens, or database credentials.
- Use environment variables for secrets.
- Validate and sanitize incoming data.
- Implement authentication and authorization on the backend.
- Apply least-privilege access.
- Protect private team and project information.
- Check conversation membership before allowing access to messages.
- Authorize Socket.IO room access on the server.
- Do not rely on frontend visibility as a security mechanism.
- Protect against SQL injection and common web vulnerabilities.

Never commit .env files or other secrets to Git.

## 7. User Roles

The application must support:

- System Administrator
- Individual User (Solo)
- Team Leader
- Team Member
- Project Membership

Project membership is an assignment or relationship, not necessarily a separate account role.

Implement role permissions and resource-level authorization on the backend.

## 8. Chat Privacy Requirements

SmartTask must support:

- Global Chat
- Private Team Chat
- Direct Messages
- Project Chat

Privacy rules:

- Global Chat is accessible to authenticated users.
- Private Team Chat is accessible only to authorized members of that team.
- Direct Messages are accessible only to their authorized participants.
- Project Chat is accessible only to assigned project members.
- Team members must never access another team's private conversations.
- Removed members must lose access to protected team resources.
- Enforce these rules in REST APIs and Socket.IO.

## 9. Machine Learning Requirements

The ML system must:

- Predict potential task deadline risks.
- Support Low, Medium, and High risk classifications.
- Use relevant task and workload features.
- Provide understandable explanations of important risk factors.
- Be evaluated using appropriate metrics.
- Use separate training, validation, and independent test data.
- Avoid data leakage.
- Never fabricate accuracy or evaluation results.
- Never claim a target accuracy has been achieved without actual test evidence.

Target accuracy: 80%–90%, subject to actual evaluation.

Also evaluate precision, recall, F1-score, and confusion matrix.

Clearly distinguish synthetic training data from real-world task history.

Predictions should support human decision-making, not replace it.

## 10. Workload Management

- Monitor assigned tasks and workload.
- Identify potentially overloaded team members.
- Generate task redistribution recommendations.
- Require Team Leader approval before reassignment.
- Never automatically reassign tasks without authorization.

## 11. UI/UX Guidelines

Use a professional, restrained, and consistent design.

Preferred visual direction:

- Slate and neutral colors.
- White and light gray backgrounds.
- Clear typography.
- Consistent icons.
- Subtle borders and shadows.
- Good spacing and responsive layouts.
- Accessible forms and navigation.

Use meaningful status colors only:

- Green: Completed or success
- Amber: Warning or medium risk
- Red: Overdue or high risk
- Blue: Informational

Avoid excessive gradients, animations, decorative effects, and unnecessary cards.

## 12. Database Guidelines

- Use MySQL as the primary relational database.
- Design the ERD before implementing the complete schema.
- Use appropriate primary and foreign keys.
- Apply necessary constraints and indexes.
- Maintain referential integrity.
- Use database migrations instead of undocumented schema changes.
- Avoid duplicate or unnecessary data.
- Never drop or reset existing databases without explicit approval.

## 13. Git and Project Safety

- Use meaningful Git commits.
- Commit only verified working changes.
- Do not overwrite unrelated user work.
- Do not delete files without approval.
- Review changes before committing.
- Keep secrets and generated sensitive files out of version control.
- Prefer small, reversible changes.

## 14. Current Development Status

The project is currently in the planning and environment setup stage.

The project folder is:

C:\Users\USER\OneDrive\Finalproject

Git has been initialized.

The project is not yet implemented.

Do not assume that frontend, backend, database, or ML components already exist.

## 15. Important Final Instruction

The project owner must understand and approve major development decisions.

Act as a careful development assistant, not an unrestricted code generator.

When requirements are unclear, ask before making assumptions.

Work incrementally, test every important implementation, and prioritize a reliable final system over rushing development.
