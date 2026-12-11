import { CSSProperties, HTMLAttributes } from 'react';
import { Paragraph } from '@amsterdam/design-system-react';
import clsx from 'clsx';
import styles from './AmsterdamTicTacToeLoader.module.css';

export type AmsterdamTicTacToeLoaderProps = HTMLAttributes<HTMLDivElement> & {
  /** Visible loading message, also announced to screen readers. */
  label?: string;
  /** Duration of one round, as a CSS time (e.g. `'8s'`, `'5000ms'`). */
  duration?: string;
  /** Whether to show the grid lines of the board. */
  showGrid?: boolean;
  /** Colours of the marks and grid. `'auto'` follows the system setting. */
  theme?: 'light' | 'dark' | 'auto';
  /** Size of the board: a number in pixels, or a CSS length. */
  size?: number | string;
};

type Mark = { shape: 'x' | 'o'; animation: string } | null;

// The board, row by row; the crosses win down the middle column
const cells: Mark[] = [
  { shape: 'o', animation: styles.o1 },
  { shape: 'x', animation: styles.x2 },
  null,
  null,
  { shape: 'x', animation: styles.x1 },
  null,
  null,
  { shape: 'x', animation: styles.x3 },
  { shape: 'o', animation: styles.o2 },
];

/**
 * A loader that plays a game of tic-tac-toe, won by three Amsterdam crosses.
 */
export const AmsterdamTicTacToeLoader = ({
  label = 'Bezig met laden',
  duration = '8s',
  showGrid = true,
  theme = 'light',
  size = 140,
  className,
  style,
  ...restProps
}: AmsterdamTicTacToeLoaderProps) => (
  <div
    role="status"
    className={clsx(
      styles.root,
      theme === 'dark' && styles.dark,
      theme === 'auto' && styles.auto,
      className,
    )}
    style={
      {
        '--ttt-duration': duration,
        '--ttt-size': typeof size === 'number' ? `${size}px` : size,
        ...style,
      } as CSSProperties
    }
    {...restProps}
  >
    <div
      className={clsx(styles.board, showGrid && styles.grid)}
      aria-hidden="true"
    >
      {cells.map((mark, index) => (
        <div key={index} className={styles.cell}>
          {mark && <div className={clsx(styles[mark.shape], mark.animation)} />}
        </div>
      ))}
    </div>
    <Paragraph>{label}</Paragraph>
  </div>
);
