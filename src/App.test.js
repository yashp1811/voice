import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { makeCall } from './services/twilioService';

jest.mock('./services/twilioService', () => ({ makeCall: jest.fn() }));

test('calls the number that was entered', () => {
  makeCall.mockResolvedValue({ sid: 'test' });
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/enter phone number/i), {
    target: { value: '+15550100' },
  });
  fireEvent.click(screen.getByRole('button', { name: /call borrower/i }));
  expect(makeCall).toHaveBeenCalledWith('+15550100');
});
