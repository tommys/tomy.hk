import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero section with main heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Create your digital reality/i);
  expect(headingElement).toBeInTheDocument();
});

test('renders brand name', () => {
  render(<App />);
  const brandElement = screen.getByText(/Tommy SZE/i);
  expect(brandElement).toBeInTheDocument();
});
