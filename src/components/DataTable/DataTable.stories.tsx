import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';
import { Column } from '../../types/table';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const users: User[] = [
  { id: 1, name: 'Sachin', email: 'sachin@example.com', role: 'Admin' },
  { id: 2, name: 'Rohan', email: 'rohan@example.com', role: 'User' },
  { id: 3, name: 'Pushkar', email: 'pushkar@example.com', role: 'User' },
  { id: 4, name: 'Rahul', email: 'rahul@example.com', role: 'User' },
];

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', sortable: true },
];

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
};

export default meta;
type Story = StoryObj<typeof DataTable<User>>;

export const Default: Story = {
  args: {
    data: users,
    columns,
  },
};

export const Sortable: Story = {
  args: {
    ...Default.args,
  },
};

export const SelectableMultiple: Story = {
  args: {
    ...Default.args,
    selectable: true,
    onRowSelect: (selected) => console.log('Selected rows:', selected),
  },
};

export const SelectableSingle: Story = {
  args: {
    ...Default.args,
    selectable: true,
    onRowSelect: (selected) => {
      if (selected.length > 1) {
        // In a real app, you might want to handle this differently
        console.log('Single selection mode, but multiple selected:', selected);
      } else {
        console.log('Selected row:', selected[0]);
      }
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'In single selection mode, clicking a row should select only that row. The `onRowSelect` callback will still receive an array, but it will contain only one item.',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    ...Default.args,
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    ...Default.args,
    data: [],
  },
};

export const NarrowContainer: Story = {
  args: {
    ...Default.args,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '600px' }}>
        <Story />
      </div>
    ),
  ],
};
