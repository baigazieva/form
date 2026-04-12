# 📬 Contact Form — Next.js + TypeScript Project

A full-stack contact form built with **Next.js**, **TypeScript**, and **React** as part of a frontend development learning project.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework, routing, API routes |
| TypeScript | Type safety and interfaces |
| React 19 | UI components, state management |
| CSS Modules | Component-level styling |

---

## ✨ Features

- ✅ **Contact Form** with Name, Email, Topic, and Message fields
- ✅ **TypeScript Interfaces** for form data and error types
- ✅ **Form Validation** with real-time error messages
- ✅ **Dynamic Topic Dropdown** fetched from external API (JSONPlaceholder)
- ✅ **Submissions List** displayed below form after submit
- ✅ **Next.js API Route** to handle form submission server-side
- ✅ **Disabled Submit Button** until all fields are filled
- ✅ **Async Form Submission** with fetch to internal API

---

## 📁 Project Structure

```
contact-form/
  app/
    api/
      contact/
        route.ts        ← Next.js API route (handles POST request)
    components/
      ContactForm.tsx   ← Main form component
    globals.css         ← Global styles
    layout.tsx          ← Root layout
    page.tsx            ← Home page (renders ContactForm)
  public/
  package.json
  tsconfig.json         ← TypeScript config
```

---

## 🧠 TypeScript Concepts Used

```typescript
// Interface for form fields
interface InputForm {
  name: string;
  email: string;
  topic: string;
  message: string;
}

// Interface for validation errors (optional fields)
interface Errors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

// useState with types
const [inputForm, setInputForm] = useState<InputForm>(inputValues)
const [errors, setError] = useState<Errors>({})
const [topics, setTopics] = useState<string[]>([])
const [submissions, setSubmission] = useState<InputForm[]>([])

// Event types
handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>)
handleSubmit(e: React.FormEvent<HTMLFormElement>)
```

---

## 🔄 How It Works

```
1. User fills out the form
2. Client-side validation runs on submit
3. If valid → form data sent to /api/contact via POST
4. Next.js API route receives and processes data
5. Returns { message: "success", data: {...} }
6. Submission added to list below form
7. Form resets for next submission
```

---

## 🌐 API Route

```typescript
// app/api/contact/route.ts
export async function POST(request: Request) {
  const data = await request.json()
  console.log("Form received:", data)

  return Response.json({
    message: "success",
    data: data
  })
}
```

---

## ✔️ Form Validation Rules

| Field | Rule |
|---|---|
| Name | Required, cannot be empty |
| Email | Required, must be valid email format |
| Topic | Required, must select from dropdown |
| Message | Required, minimum 10 characters |

---

## 🔗 External API

Topics dropdown is dynamically populated from:
```
https://jsonplaceholder.typicode.com/posts?_limit=5
```
Fetched on component mount using `useEffect` and `async/await`.

---

## 💡 Key Learnings

- Setting up a **Next.js project** with TypeScript from scratch
- Writing **TypeScript interfaces** for React state and props
- Typing **React event handlers** correctly
- Using **useEffect** for API data fetching
- Building **Next.js API routes** for server-side handling
- Connecting a **React form** to an internal API endpoint
- **CSS Modules** for scoped component styling
- Managing **form state** with controlled inputs
- Implementing **client-side validation** with error display

---

## 🛠️ Getting Started

```bash
# Clone the repo
git clone https://github.com/YOURUSERNAME/contact-form.git

# Install dependencies
cd contact-form
npm install

# Run development server
npm run dev

# Open in browser
http://localhost:3000
```

---

## 👩‍💻 Developer

Built by **Aidai Baigazieva** as part of a frontend development learning journey focusing on React, TypeScript, and Next.js.
