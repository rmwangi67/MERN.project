import { render, screen, act } from '@testing-library/react';
import App from './App';
import axios from 'axios';

// Mock Axios to avoid real API requests
jest.mock('axios');

beforeEach(() => {
  jest.clearAllMocks();
});

// Test 1: Verify Todo application heading
test('renders the Todo application heading', async () => {
  axios.get.mockResolvedValue({
    data: []
  });

  await act(async () => {
    render(<App />);
  });

  expect(
    screen.getByRole('heading', {
      name: /My Todo\(s\)/i
    })
  ).toBeInTheDocument();

  expect(axios.get).toHaveBeenCalledWith('/api/todos');
});

// Test 2: Verify Todo items retrieved from the API
test('displays Todo items retrieved from the API', async () => {
  axios.get.mockResolvedValue({
    data: [
      {
        _id: '123',
        action: 'StegHub MERN Test'
      }
    ]
  });

  await act(async () => {
    render(<App />);
  });

  expect(
    screen.getByText('StegHub MERN Test')
  ).toBeInTheDocument();

  expect(axios.get).toHaveBeenCalledWith('/api/todos');
});
