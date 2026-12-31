import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('User Registration Preview', () => {
  it('renders the registration form and default preview text', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'User Registration Preview' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByTestId('preview-name')).toHaveTextContent(
      'Not entered yet'
    );
    expect(screen.getByTestId('preview-email')).toHaveTextContent(
      'Not entered yet'
    );
  });

  it('displays the entered Name instantly as the user types', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nameInput = screen.getByLabelText('Name');
    const namePreview = screen.getByTestId('preview-name');

    await user.type(nameInput, 'Alice');
    expect(namePreview).toHaveTextContent('Alice');
  });

  it('displays the entered Email instantly as the user types', async () => {
    const user = userEvent.setup();
    render(<App />);

    const emailInput = screen.getByLabelText('Email');
    const emailPreview = screen.getByTestId('preview-email');

    await user.type(emailInput, 'alice@example.com');
    expect(emailPreview).toHaveTextContent('alice@example.com');
  });

  it('updates both preview fields independently and handles clearing input', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nameInput = screen.getByLabelText('Name');
    const emailInput = screen.getByLabelText('Email');

    await user.type(nameInput, 'Bob');
    await user.type(emailInput, 'bob@example.com');

    expect(screen.getByTestId('preview-name')).toHaveTextContent('Bob');
    expect(screen.getByTestId('preview-email')).toHaveTextContent(
      'bob@example.com'
    );

    await user.clear(nameInput);
    expect(screen.getByTestId('preview-name')).toHaveTextContent(
      'Not entered yet'
    );
    expect(screen.getByTestId('preview-email')).toHaveTextContent(
      'bob@example.com'
    );
  });
});
