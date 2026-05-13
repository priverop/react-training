# Frontend Coding Challenge — Job Application Tracker

This exercise is designed to evaluate your ability to build a small but realistic frontend application using modern React practices.

The goal is to create a **Job Application Tracker**, a simple SPA where users can manage their job applications.

You are encouraged to focus on:
- clean architecture
- component composition
- state management
- user experience
- maintainable code

---

# Objective

Build a single-page application that allows users to:

- view job applications
- create new applications
- edit existing applications
- delete applications
- navigate between pages
- persist data locally

---

# Technical Requirements

The project must use:

- React
- React Router
- React Hook Form

You may use additional libraries if needed.

---

# Functional Requirements

## 1. Application List

Create a page displaying all job applications.

Each application should include:

- company name
- job title
- application status
- application date

Possible statuses:
- Applied
- Interview
- Offer
- Rejected

Users should be able to:
- navigate to application details
- edit an application
- delete an application

---

## 2. Create Application

Create a form for adding a new job application.

The form must contain:

| Field     | Type     | Validation        |
| --------- | -------- | ----------------- |
| Company   | Text     | Required          |
| Job Title | Text     | Required          |
| Salary    | Number   | Optional          |
| Status    | Select   | Required          |
| Job URL   | URL      | Must be valid URL |
| Notes     | Textarea | Optional          |

Use React Hook Form for form handling and validation.

---

## 3. Edit Application

Users must be able to edit an existing application.

The edit form should:
- preload existing values
- reuse as much code as possible from the create form

---

## 4. Routing

Use React Router to implement the following routes:

```txt
/
```

Application list page

```txt
/new
```

Create application page

```txt
/applications/:id
```

Application details page

```txt
/applications/:id/edit
```

Edit application page

---

## 5. Persistence

Applications must persist after page refresh.

You may use:
- localStorage
- mock API
- JSON server
- any lightweight persistence solution

No backend implementation is required.

---

# Expected React Knowledge

Your solution should demonstrate understanding of:

- React hooks
- component composition
- controlled/uncontrolled forms
- reusable components
- routing
- state management
- side effects
- derived state

---

# Bonus Points (Optional)

These are not required, but appreciated:

- search/filter functionality
- sorting
- responsive design
- loading states
- empty states
- toast notifications
- custom hooks
- unit tests
- TypeScript
- accessibility improvements
- form schema validation with Zod/Yup
