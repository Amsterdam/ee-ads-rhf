import { render, screen } from '@testing-library/react';
import LoadingOverlay from './LoadingOverlay';

describe('LoadingOverlay', () => {
  it('renders its children', () => {
    render(
      <LoadingOverlay>
        <div>Loader</div>
      </LoadingOverlay>,
    );

    expect(screen.getByText('Loader')).toBeInTheDocument();
  });

  it('has no status region without a label', () => {
    render(
      <LoadingOverlay>
        <div>Loader</div>
      </LoadingOverlay>,
    );

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('announces the label in a status region', () => {
    render(
      <LoadingOverlay label="Bezig met verzenden">
        <div>Loader</div>
      </LoadingOverlay>,
    );

    expect(screen.getByRole('status')).toHaveTextContent('Bezig met verzenden');
  });
});
