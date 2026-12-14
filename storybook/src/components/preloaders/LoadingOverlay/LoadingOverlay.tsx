import { PropsWithChildren } from 'react';
import styles from './LoadingOverlay.module.css';

interface LoadingOverlayProps extends PropsWithChildren {
  /**
   * Announces the loading state to screen readers. Leave it out when the
   * children already do this, such as an `AmsterdamCrossSpinner` with a
   * `label`, to avoid nested status regions.
   */
  label?: string;
}

const LoadingOverlay = ({ children, label }: LoadingOverlayProps) => (
  <div className={styles.root}>
    {label && (
      <div role="status">
        <span className="ams-visually-hidden">{label}</span>
      </div>
    )}
    {children}
  </div>
);

export default LoadingOverlay;
