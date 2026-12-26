import { Fragment } from 'react';
import styles from './Sentences.module.css';

/** Text whose sentences each start on a new line, unless they fit on one together. */
export function Sentences({ children }: { children: readonly string[] }) {
  return children.map((sentence, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className={styles.sentence}>{sentence}</span>
    </Fragment>
  ));
}
