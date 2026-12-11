import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { ReactNode } from 'react';
import { TextInputControl } from './TextInputControl';

const Wrapper = ({ children }: { children: ReactNode }) => {
  const methods = useForm();
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('prop forwarding', () => {
  it('puts direct element props like inputMode and min on the input', () => {
    render(
      <Wrapper>
        <TextInputControl
          name="points"
          label="Points"
          inputMode="decimal"
          min={0}
          step="0.5"
          data-testid="points"
        />
      </Wrapper>,
    );

    const input = screen.getByLabelText(/Points/);
    expect(input).toHaveAttribute('inputmode', 'decimal');
    expect(input).toHaveAttribute('min', '0');
    expect(input).toHaveAttribute('step', '0.5');
    expect(input).toHaveAttribute('data-testid', 'points');
  });

  it('rejects the removed props at the type level', () => {
    // The `@ts-expect-error` lines are checked by `tsc` (the `typecheck`
    // script); at runtime this only needs to render without throwing.
    render(
      <Wrapper>
        <TextInputControl
          name="a"
          label="A"
          // @ts-expect-error `attributes` was removed, pass props directly
          attributes={{ type: 'number' }}
        />
        <TextInputControl
          name="b"
          label="B"
          // @ts-expect-error `testId` was removed, use `data-testid`
          testId="b"
        />
        <TextInputControl
          name="c"
          label="C"
          // @ts-expect-error `rules` was removed, use `registerOptions`
          rules={{ required: true }}
        />
      </Wrapper>,
    );
  });
});
