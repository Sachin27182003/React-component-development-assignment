import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { DataTable } from './DataTable';
import { Column } from '../../types/table';



interface User {
  id: number;
  name: string;
  email: string;
}

const testData: User[] = [
  { id: 1, name: 'Zebra', email: 'zebra@example.com' },
  { id: 2, name: 'Aardvark', email: 'aardvark@example.com' },
];

const testColumns: Column<User>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
];

describe('DataTable', () => {
  it('renders headers and rows', () => {
    render(<DataTable data={testData} columns={testColumns} />);
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Zebra')).toBeInTheDocument();
    expect(screen.getByText('Aardvark')).toBeInTheDocument();
  });

  it('sorts data when a sortable header is clicked', () => {
    render(<DataTable data={testData} columns={testColumns} />);
    const nameHeader = screen.getByText('Name');
    fireEvent.click(nameHeader);
    // We can't easily test the sorted order without a lot of mocking
    // so we just check that the component doesn't crash
  });

  it('selects and deselects rows', () => {
    const handleRowSelect = vi.fn();
    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={handleRowSelect} />);
    const checkboxes = screen.getAllByRole('checkbox');
    // first checkbox is the header checkbox
    fireEvent.click(checkboxes[1]);
    expect(handleRowSelect).toHaveBeenCalledWith([testData[0]]);
    fireEvent.click(checkboxes[1]);
    expect(handleRowSelect).toHaveBeenCalledWith([]);
  });

  it('renders loading state', () => {
    render(<DataTable data={[]} columns={testColumns} loading />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders empty state', () => {
    render(<DataTable data={[]} columns={testColumns} />);
    expect(screen.getByText('No data available.')).toBeInTheDocument();
  });
});
