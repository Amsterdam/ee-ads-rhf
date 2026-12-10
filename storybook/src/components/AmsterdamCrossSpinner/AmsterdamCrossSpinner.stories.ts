import type { Meta, StoryObj } from '@storybook/react-vite';
import { AmsterdamCrossSpinner } from '@amsterdam/ee-ads-rhf';

const meta = {
  title: 'Components/AmsterdamCrossSpinner',
  component: AmsterdamCrossSpinner,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A loading spinner with three animated Amsterdam crosses. Styling is bundled with the component. It is a `role="status"` live region: screen readers announce the `label`, and the crosses themselves are hidden from assistive technology.',
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      table: { defaultValue: { summary: 'Bezig met laden' } },
      description: 'What is loading, announced to screen readers.',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AmsterdamCrossSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
