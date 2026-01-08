import React from "react";
import styles from "./PopularRepositories.module.css";
import { List } from 'react-content-loader';

export const PopularRepositories = ({ repositories, loading, error }) => {
  if (error) return <div className={styles.errorText}>Failed to load repositories.</div>;
  if (!repositories || repositories.length === 0) {
    return <p className={styles.empty}>No repositories found.</p>;
  }
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Popular Repositories</h2>
      <div className={styles.repoGrid}>
        {loading ?
          <List backgroundOpacity="0.3" foregroundOpacity="0.3" />
          :
          <>
            {repositories.map((repo) => (
              <div key={repo.id} className={styles.repoCard}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.repoName}
                >
                  {repo.name}
                </a>
                {repo.description && (
                  <p className={styles.repoDescription}>{repo.description}</p>
                )}
                <div className={styles.repoStats}>
                  {repo.language && (
                    <span className={styles.language}>
                      <span
                        className={styles.languageColor}
                        style={{ backgroundColor: repo.languageColor || "#f1e05a" }}
                      ></span>
                      {repo.language}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </>}
      </div>
    </div>
  );
};
