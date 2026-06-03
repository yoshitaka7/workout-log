import { render, screen } from '@testing-library/react';

import HomePage from '@/app/page';

describe('HomePage', () => {
  it('renders the app name', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'Workout Log' }),
    ).toBeInTheDocument();
  });
});
