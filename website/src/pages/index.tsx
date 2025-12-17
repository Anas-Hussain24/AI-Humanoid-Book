import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/module-1/chapter-1">
            Start Learning - Chapter 1
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Academic book about Physical AI & Humanoid Robotics">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              <div className="col col--4">
                <h2>Physical AI</h2>
                <p>Understanding the intersection of artificial intelligence and physical systems.</p>
              </div>
              <div className="col col--4">
                <h2>Humanoid Robotics</h2>
                <p>Advanced robotics systems designed to mimic human form and behavior.</p>
              </div>
              <div className="col col--4">
                <h2>Academic Content</h2>
                <p>Rigorous, peer-reviewed content for researchers and students.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}