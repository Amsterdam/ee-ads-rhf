import type { Meta, StoryObj } from '@storybook/react-vite';
import { AmsterdamTicTacToeLoader } from '@amsterdam/ee-ads-rhf';

const meta = {
  title: 'Components/AmsterdamTicTacToeLoader',
  component: AmsterdamTicTacToeLoader,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A loader that plays a game of tic-tac-toe, won by three Amsterdam crosses. Styling is bundled with the component. It is a `role="status"` live region with a visible `label`; the board itself is hidden from assistive technology. With reduced motion, the finished board is shown without animation.',
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      table: { defaultValue: { summary: 'Bezig met laden' } },
      description: 'Visible loading message, also announced to screen readers.',
    },
    duration: {
      control: 'text',
      table: { defaultValue: { summary: '8s' } },
      description: "Duration of one round, as a CSS time (e.g. '8s').",
    },
    showGrid: {
      control: 'boolean',
      table: { defaultValue: { summary: 'true' } },
      description: 'Whether to show the grid lines of the board.',
    },
    theme: {
      control: 'radio',
      options: ['light', 'dark', 'auto'],
      table: { defaultValue: { summary: 'light' } },
      description:
        "Colours of the marks and grid. 'auto' follows the system setting.",
    },
    size: {
      control: 'number',
      table: { defaultValue: { summary: '140' } },
      description: 'Size of the board: a number in pixels, or a CSS length.',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AmsterdamTicTacToeLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const WithoutGrid: Story = {
  args: {
    showGrid: false,
  },
};
