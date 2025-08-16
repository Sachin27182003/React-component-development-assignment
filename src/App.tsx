import { useState } from 'react';
import { InputField } from './components/InputField';
import { DataTable } from './components/DataTable';
import { Column } from './types/table';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const users: User[] = [
  { id: 1, name: 'Sachin', email: 'sachin@example.com', role: 'Admin' },
  { id: 2, name: 'Rohan', email: 'rohan@example.com', role: 'User' },
  { id: 3, name: 'pushkar', email: 'pushkar@example.com', role: 'User' },
];

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', sortable: true },
];

function App() {
  const [value, setValue] = useState('');

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-4">React Component Development Assignment</h1>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 ">InputField</h2>
        <InputField
          label="Name"
          placeholder="Enter your name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">DataTable</h2>
        <DataTable data={users} columns={columns} selectable />
      </div>
    </div>
  );
}

export default App;
