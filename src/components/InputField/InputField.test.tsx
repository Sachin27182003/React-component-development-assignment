import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { InputField } from './InputField';

describe('InputField', () => {
  it('renders with label and placeholder', () => {
    render(<InputField label="Name" placeholder="Enter your name" />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your name')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const handleChange = vi.fn();
    render(<InputField label="Name" onChange={handleChange} />);
    const input = screen.getByLabelText('Name');
    fireEvent.change(input, { target: { value: 'test' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('shows error message when invalid', () => {
    render(<InputField label="Email" invalid errorMessage="Invalid email" />);
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
  });

  it('clears the input when clear button is clicked', () => {
    let value = 'test';
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      value = e.target.value;
    };
    const { rerender } = render(<InputField label="Name" value={value} onChange={handleChange} />);
    const clearButton = screen.getByRole('button');
    fireEvent.click(clearButton);
    rerender(<InputField label="Name" value={value} onChange={handleChange} />);
    expect(value).toBe('');
  });

  it('renders loading state', () => {
  render(<InputField label="Name" loading />);
  const input = screen.getByLabelText('Name') as HTMLInputElement;
  expect(input).toBeDisabled();
  expect(screen.getByRole('textbox')).toHaveClass('opacity-50');
  expect(screen.getByRole('textbox').parentElement).toContainElement(screen.getByTestId('loading-spinner'));
});


  it('toggles password visibility', () => {
    render(<InputField label="Password" type="password" value="secret" onChange={() => {}} />);
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');
    const toggleButton = screen.getByRole('button', { name: /toggle password visibility/i });
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute('type', 'text');
  });
});
