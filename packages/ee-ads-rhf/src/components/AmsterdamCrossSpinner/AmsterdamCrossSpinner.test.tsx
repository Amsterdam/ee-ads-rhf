import { render, screen } from '@testing-library/react';
import { AmsterdamCrossSpinner } from '../../index';

describe('AmsterdamCrossSpinner', () => {
  it('is a status with a default label for screen readers', () => {
    render(<AmsterdamCrossSpinner />);

    expect(screen.getByRole('status')).toHaveTextContent('Bezig met laden');
  });

  it('uses the given label', () => {
    render(<AmsterdamCrossSpinner label="De pagina wordt geladen" />);

    expect(screen.getByRole('status')).toHaveTextContent(
      'De pagina wordt geladen',
    );
  });

  it('renders three crosses, hidden from assistive technology', () => {
    const { container } = render(<AmsterdamCrossSpinner />);
    const svgs = container.querySelectorAll('svg');

    expect(svgs).toHaveLength(3);
    expect(svgs[0].parentElement).toHaveAttribute('aria-hidden', 'true');
    svgs.forEach((svg) => {
      expect(svg).toHaveAttribute('focusable', 'false');
    });
  });

  it('staggers the spinner animations', () => {
    const { container } = render(<AmsterdamCrossSpinner />);

    container.querySelectorAll('svg').forEach((svg, index) => {
      expect(svg.style.animationDelay).toBe(`${index * 0.75}s`);
    });
  });

  it('passes className and other props on', () => {
    render(<AmsterdamCrossSpinner className="custom" data-testid="spin" />);

    expect(screen.getByTestId('spin')).toHaveClass('custom');
    expect(screen.getByTestId('spin')).toHaveAttribute('role', 'status');
  });

  it('hides the label visually with its own bundled class', () => {
    render(<AmsterdamCrossSpinner label="Laden" />);

    const label = screen.getByText('Laden');
    expect(label.className).toMatch(/visuallyHidden/);
    expect(label).not.toHaveClass('ams-visually-hidden');
  });
});
