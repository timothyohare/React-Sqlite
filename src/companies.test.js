import { render, screen } from '@testing-library/react';
import { CompanyRegister } from './companies';
import axios from 'axios';

test('renders CompanyRegister', async () => {
  vi.spyOn(axios, 'get').mockResolvedValue({ data: [] });
  render(<CompanyRegister />);
  const linkElement = await screen.findByText(/Exchange Symbol/i);
  expect(linkElement).toBeInTheDocument();
});
