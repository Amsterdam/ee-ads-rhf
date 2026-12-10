import { render, screen } from '@testing-library/react';
import { AmsterdamTicTacToeLoader } from '../../index';

describe('AmsterdamTicTacToeLoader', () => {
  it('is a status with a visible default message', () => {
    render(<AmsterdamTicTacToeLoader />);

    expect(screen.getByRole('status')).toHaveTextContent('Bezig met laden');
  });

  it('uses the given label', () => {
    render(<AmsterdamTicTacToeLoader label="Bezig met verzenden" />);

    expect(screen.getByRole('status')).toHaveTextContent('Bezig met verzenden');
  });

  it('hides the board from assistive technology', () => {
    const { container } = render(<AmsterdamTicTacToeLoader />);

    const board = container.querySelector('[aria-hidden="true"]');
    expect(board?.children).toHaveLength(9);
  });

  it('sets size and duration as CSS variables', () => {
    render(<AmsterdamTicTacToeLoader size={80} duration="5s" />);

    const status = screen.getByRole('status');
    expect(status.style.getPropertyValue('--ttt-size')).toBe('80px');
    expect(status.style.getPropertyValue('--ttt-duration')).toBe('5s');
  });

  it('accepts a CSS length as size', () => {
    render(<AmsterdamTicTacToeLoader size="10rem" />);

    expect(
      screen.getByRole('status').style.getPropertyValue('--ttt-size'),
    ).toBe('10rem');
  });

  it('merges className and style and passes other props on', () => {
    render(
      <AmsterdamTicTacToeLoader
        className="custom"
        style={{ marginTop: '1rem' }}
        data-testid="ttt"
      />,
    );

    const status = screen.getByTestId('ttt');
    expect(status).toHaveClass('custom');
    expect(status.className).toMatch(/root/);
    expect(status.style.marginTop).toBe('1rem');
    expect(status.style.getPropertyValue('--ttt-size')).toBe('140px');
  });
});
