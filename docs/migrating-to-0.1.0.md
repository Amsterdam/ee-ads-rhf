# Migrating to 0.1.0

0.1.0 makes the props types of the controls match what the controls actually do. Up to 0.0.8 some declared props were silently ignored, or ended up on the DOM element as junk attributes. This release removes them from the types, so TypeScript now reports them.

## `attributes` prop removed

Affects: `CheckboxControl`, `CheckboxControlGroup`, `DateControl`, `FileInputControl`, `PasswordInputControl`, `RadioControl`, `SelectControl`, `SwitchControl`, `TextAreaControl`, `TextInputControl` and `TimeControl`.

`attributes` was never applied. `attributes={{ type: 'number', min: 0 }}` rendered as `attributes="[object Object]"` on the element, and `min` was not set.

Move the contents of `attributes={{ … }}` to direct props. Element props such as `inputMode`, `min`, `step`, `className` and `data-*` are already part of each control's type, and are passed on to the underlying design system component.

```tsx
// Before (0.0.8): attributes were ignored
<TextInputControl name="points" attributes={{ inputMode: 'decimal', min: 0 }} />

// After (0.1.0)
<TextInputControl name="points" inputMode="decimal" min={0} />
```

> **Note:** these props were never applied before, but they are after you move them. Check that the resulting behaviour is what you want.

`TextInputControl` follows the design system's `TextInput`, which only allows `type` to be `text`, `email`, `tel` or `url`. For numeric input, use `inputMode="numeric"` or `inputMode="decimal"` instead of `type="number"`.

## `testId` prop removed

Affects: all controls (it was part of `FormControlBase`).

`testId` was never used. Pass `data-testid` directly instead:

```tsx
// Before
<TextInputControl name="name" testId="name-input" />

// After
<TextInputControl name="name" data-testid="name-input" />
```

## `rules` prop removed

Affects: all controls (it was part of `FormControlBase`).

The controls only ever passed `registerOptions` to React Hook Form, so `rules` was ignored. Use `registerOptions`:

```tsx
// Before: `required` was not enforced
<TextInputControl name="name" rules={{ required: 'Required' }} />

// After
<TextInputControl name="name" registerOptions={{ required: 'Required' }} />
```

> **Note:** this enables validation that was not running before.

## `ReactSelectControl` no longer accepts `div` props

`ReactSelectControl` declared all `div` props (`className`, `style`, `data-*`, …) but never applied them. They have been removed from its type. Use `wrapperProps` for the surrounding field, or `inputProps` for the select itself.

A `className` passed through `inputProps` is now added to the select's own `react-select__container` class. Before, it replaced that class, which removed the select's styling.

## Stricter prop checking

The controls used to have an extra `any` call signature, so TypeScript accepted any unknown prop unless you passed the form values type explicitly (`<TextInputControl<FormValues> … />`). That signature is gone, so unknown or misspelled props are now a type error in every usage. If your project shows new type errors after upgrading, they point to props that were never applied.
