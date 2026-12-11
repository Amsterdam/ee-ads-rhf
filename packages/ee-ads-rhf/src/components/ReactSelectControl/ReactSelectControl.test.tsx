import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import {
  FormProvider as RHFFormProvider,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import { createRef, ReactNode } from 'react';
import { SelectInstance } from 'react-select';
import { SelectOption } from '../../types';
import { FormProvider } from '../FormProvider/FormProvider';
import { ReactSelectControl } from './ReactSelectControl';

// A simple type for form values
type FormValues = {
  color: { label: string; value: string } | null;
};

const Wrapper = ({
  children,
  defaultValues = { color: null },
  onSubmit = vi.fn(),
}: {
  children: ReactNode;
  defaultValues?: Partial<FormValues>;
  onSubmit?: SubmitHandler<FormValues>;
}) => {
  const form = useForm<FormValues>({
    defaultValues,
  });

  return (
    <FormProvider form={form} onSubmit={onSubmit}>
      {children}
    </FormProvider>
  );
};

describe('ReactSelectControl', () => {
  const options = [
    { value: 'red', label: 'Red' },
    { value: 'green', label: 'Green' },
    { value: 'blue', label: 'Blue' },
  ];

  it('renders label and options', () => {
    render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          options={options}
        />
      </Wrapper>,
    );

    // The label should render
    expect(screen.getByText('Favorite Color')).toBeInTheDocument();

    // React Select renders a combobox (input)
    const combo = screen.getByRole('combobox');
    expect(combo).toBeInTheDocument();
    expect(combo).toHaveAttribute('id', 'color');
  });

  it('renders a description when provided', () => {
    render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          description="Pick your favorite"
          options={options}
        />
      </Wrapper>,
    );

    expect(screen.getByText('Pick your favorite')).toBeInTheDocument();
    const combo = screen.getByRole('combobox');
    expect(combo).toHaveAttribute(
      'aria-describedby',
      expect.stringContaining('color-description'),
    );
  });

  it('shows error message when validation fails', async () => {
    render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          options={options}
          registerOptions={{ required: 'Color is required' }}
        />
        <button type="submit">Submit</button>
      </Wrapper>,
    );
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));

    // Should show our error message and attach aria-invalid
    expect(await screen.findByText('Color is required')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('submits selected value via react-hook-form', async () => {
    const onSubmitMock: SubmitHandler<FormValues> = vi.fn();

    render(
      <Wrapper onSubmit={onSubmitMock}>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          options={options}
        />
        <button type="submit">Submit</button>
      </Wrapper>,
    );

    // open the menu
    const combo = screen.getByRole('combobox');
    await userEvent.click(combo);

    // click an option
    await userEvent.click(screen.getByText('Green'));

    // submit the form
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() => {
      expect(onSubmitMock).toHaveBeenCalledWith(
        { color: { value: 'green', label: 'Green' } },
        expect.anything(),
      );
    });
  });

  it('renders with initial value', () => {
    render(
      <Wrapper
        defaultValues={{
          color: { value: 'blue', label: 'Blue' },
        }}
      >
        <ReactSelectControl
          name="color"
          label="Favorite Color"
          options={options}
        />
      </Wrapper>,
    );

    expect(screen.getByText('Blue')).toBeInTheDocument();
  });

  it('respects disabled prop', () => {
    render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          disabled
          options={options}
        />
      </Wrapper>,
    );

    const combo = screen.getByRole('combobox', { hidden: true });
    expect(combo).toBeDisabled();
  });

  it('hides the error message when hideErrorMessage is true', async () => {
    render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          disabled
          options={options}
          registerOptions={{ required: 'Color is required' }}
          hideErrorMessage
        />
        <button type="submit">Submit</button>
      </Wrapper>,
    );

    fireEvent.click(screen.getByText(/submit/i));

    // error message should NOT appear
    expect(screen.queryByText(/Color is required/i)).not.toBeInTheDocument();

    await waitFor(() => {
      const input = screen.getByLabelText(/Favorite Color/i);
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });
  });

  it('does not add error to aria-describedby when hideErrorMessage is true', async () => {
    render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          disabled
          options={options}
          registerOptions={{ required: 'Color is required' }}
          hideErrorMessage
        />
        <button type="submit">Submit</button>
      </Wrapper>,
    );

    fireEvent.click(screen.getByText(/submit/i));

    await waitFor(() => {
      const input = screen.getByLabelText(/Favorite Color/i);
      expect(input.getAttribute('aria-describedby')).not.toMatch(/color-error/);
    });
  });

  it('does not render when shouldShow returns false', () => {
    render(
      <Wrapper onSubmit={vi.fn()}>
        <ReactSelectControl
          name="color"
          label="Favorite color"
          shouldShow={() => false}
        />
      </Wrapper>,
    );

    expect(screen.queryByLabelText(/Favorite color/i)).not.toBeInTheDocument();
  });

  it('renders when shouldShow returns true', () => {
    render(
      <Wrapper onSubmit={vi.fn()}>
        <ReactSelectControl
          name="color"
          label="Favorite color"
          shouldShow={() => true}
        />
      </Wrapper>,
    );

    expect(screen.getByLabelText(/Favorite color/i)).toBeInTheDocument();
  });

  it('applies the in-fieldset label style when inFieldSet is true', () => {
    const { container } = render(
      <Wrapper>
        <ReactSelectControl<FormValues>
          name="color"
          label="Favorite Color"
          options={options}
          inFieldSet
        />
      </Wrapper>,
    );

    expect(container.querySelector('label')).toHaveClass(
      'ams-label--in-fieldset',
    );
  });

  it('re-renders when shouldShow depends on watched value', async () => {
    const user = userEvent.setup();

    const ConditionalForm = () => {
      const methods = useForm<{ color: string; showField: boolean }>({
        defaultValues: { color: '', showField: false },
      });

      return (
        <RHFFormProvider {...methods}>
          <label>
            <input
              type="checkbox"
              {...methods.register('showField')}
              aria-label="Toggle field"
            />
          </label>

          <ReactSelectControl<{ color: string; showField: boolean }>
            name="color"
            label="Favorite color"
            shouldShow={(watch) => watch('showField')}
          />
        </RHFFormProvider>
      );
    };

    render(<ConditionalForm />);

    // Initially hidden
    expect(screen.queryByLabelText(/Favorite color/i)).not.toBeInTheDocument();

    // Toggle checkbox - field should appear
    await user.click(screen.getByLabelText('Toggle field'));
    expect(await screen.findByLabelText(/Favorite color/i)).toBeInTheDocument();

    // Toggle checkbox - field should disappear
    await user.click(screen.getByLabelText('Toggle field'));
    expect(screen.queryByLabelText(/Favorite color/i)).not.toBeInTheDocument();
  });

  it('forwards a ref to the react-select instance', () => {
    const ref = createRef<SelectInstance<SelectOption> | null>();
    const inputRef = createRef<HTMLInputElement>();

    render(
      <Wrapper>
        <ReactSelectControl name="color" label="Color" ref={ref} />
        <ReactSelectControl
          name="color"
          label="Other color"
          // @ts-expect-error the ref is the select instance, not an input
          ref={inputRef}
        />
      </Wrapper>,
    );

    expect(ref.current).not.toBeNull();
    expect(typeof ref.current?.focus).toBe('function');
    expect(typeof ref.current?.clearValue).toBe('function');
  });

  it('forwards a multi-select ref to the react-select instance', () => {
    const ref = createRef<SelectInstance<SelectOption, true> | null>();

    render(
      <Wrapper>
        <ReactSelectControl name="color" label="Colors" isMulti ref={ref} />
      </Wrapper>,
    );

    expect(ref.current).not.toBeNull();
    expect(ref.current?.props.isMulti).toBe(true);
  });
});
