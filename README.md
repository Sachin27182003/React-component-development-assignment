# React-component-development-assignment

This project contains two reusable React components, `InputField` and `DataTable`, built with Vite, TypeScript, Tailwind CSS, and documented with Storybook.

## Tech Stack

*   **Framework:** React 18.3.1
*   **Build Tool:** Vite 5.3.4
*   **Language:** TypeScript 5.4.5
*   **Styling:** Tailwind CSS 3.4.7
*   **Component Documentation:** Storybook 8.1.10 (with Vite builder)
*   **Testing:** Vitest 1.6.0 + React Testing Library 16.0.0

## Setup and Run

### Prerequisites

*   Node.js 20.x LTS
*   npm

### Installation

1.  Clone the repository.

    ```bash
    git clone https://github.com/Sachin27182003/React-component-development-assignment.git
    ```

2. move to directory.

    ```bash
    cd React-component-development-assignment
    ```

3.  Install dependencies:

    ```bash
    npm install
    ```

### Development Scripts

*   **Run the Vite development server:**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

*   **Run Storybook:**

    ```bash
    npm run storybook
    ```

    Storybook will be available at `http://localhost:6006`.

*   **Run tests:**

    ```bash
    npm run test
    ```

*   **Run tests in watch mode:**

    ```bash
    npm run test:watch
    ```

### Build Scripts

*   **Build the application for production:**

    ```bash
    npm run build
    ```

*   **Build Storybook for deployment:**

    ```bash
    npm run build-storybook
    ```

## Folder Structure

```
/
|-- .storybook/
|   |-- main.ts
|   `-- preview.ts
|-- public/
|   `-- favicon.svg
|-- src/
|   |-- components/
|   |   |-- DataTable/
|   |   |   |-- DataTable.stories.tsx
|   |   |   |-- DataTable.test.tsx
|   |   |   |-- DataTable.tsx
|   |   |   `-- index.ts
|   |   `-- InputField/
|   |       |-- InputField.stories.tsx
|   |       |-- InputField.test.tsx
|   |       |-- InputField.tsx
|   |       `-- index.ts
|   |-- types/
|   |   `-- table.ts
|   |-- utils/
|   |   |-- cn.ts
|   |   |-- empty-state.tsx
|   |   `-- sort.ts
|   |-- App.tsx
|   |-- index.css
|   `-- main.tsx
|-- .gitignore
|-- index.html
|-- package.json
|-- postcss.config.js
|-- README.md
|-- tailwind.config.js
|-- tsconfig.json
|-- tsconfig.node.json
`-- vite.config.ts
```

## Approach and Design Decisions

### InputField

*   **Variants:** The `InputField` component supports `filled`, `outlined`, and `ghost` variants, which are implemented purely with Tailwind CSS classes. This approach avoids external UI libraries and keeps the component lightweight.
*   **State Management:** The component manages its own state for features like the clear button and password toggle. The `onChange` handler is passed down from the parent to control the input's value.
*   **Accessibility:** The `InputField` is designed with accessibility in mind. Labels are linked to inputs using `htmlFor` and `id`. `aria-invalid` and `aria-describedby` are used to provide context for screen readers.

### DataTable

*   **Generics:** The `DataTable` component is fully generic, allowing it to work with any data type. The `Column` interface provides flexibility for defining columns, including custom accessors.
*   **Sorting:** The sorting logic is implemented in a stable sort utility function. The component visually indicates the current sort order.
*   **Selection:** The `DataTable` supports both single and multiple row selection. The `onRowSelect` callback provides the selected rows to the parent component.
*   **Empty and Loading States:** The component includes built-in support for loading and empty states to provide a better user experience.

### Theming

The components support dark mode out of the box using Tailwind's `dark` class. The Storybook stories include examples of how the components look in dark mode.

## Deploying Storybook

The Storybook for this project is deployed on **Vercel** for easy access and review.  
🔗 [Preview Storybook here](https://react-component-development-assignm-alpha.vercel.app/?path=/story/components-datatable--default)

---

This project is built with ❤️ using React, TypeScript, and Tailwind CSS.  
Thank you for visiting! Feel free to explore the components in Storybook and use them in your projects. Happy coding! 🚀



