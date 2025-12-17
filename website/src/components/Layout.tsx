import React from 'react';
import clsx from 'clsx';
import styles from './Layout.module.css';

type LayoutProps = {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
};

const Layout: React.FC<LayoutProps> = ({ children, className, title, description }) => {
  return (
    <div className={clsx('container', styles.layout, className)}>
      {(title || description) && (
        <header className={styles.header}>
          {title && <h1>{title}</h1>}
          {description && <p>{description}</p>}
        </header>
      )}
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
};

export default Layout;