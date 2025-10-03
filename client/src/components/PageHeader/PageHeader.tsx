import React from 'react';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, children }) => {
  return (
    <header className={styles.header}>
      <h1 className={`${styles.title} text-30-med`}>{title}</h1>
      {children && <div className={styles.actions}>{children}</div>}
    </header>
  );
};