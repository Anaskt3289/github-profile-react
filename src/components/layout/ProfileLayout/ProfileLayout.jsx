import React, { useState } from 'react';
import { Header } from '../Header/Header.jsx';
import { useGithubProfile } from '../../../hooks/useGithubProfile.js';
import { useContributions } from '../../../hooks/useContributions.js';
import { useGithubRepositories } from '../../../hooks/useGithubRepositories.js';
import { ProfileSidebar } from '../../profile/ProfileSidebar/ProfileSidebar.jsx';
import { ContributionGraph } from '../../profile/ContributionGraph/ContributionGraph.jsx';
import styles from './ProfileLayout.module.css';
import { PopularRepositories } from '../../profile/PopularRepositories/PopularRepositories.jsx';
import { GithubFooter } from '../Footer/GithubFooter.jsx';
export const ProfileLayout = ({ username }) => {

  const [activeYear, setActiveYear] = useState(new Date().getFullYear())
  const { profile, loading: profileLoading, error: profileError } = useGithubProfile(username);
  const { repositories, loading: repoLoading, error: repoError } = useGithubRepositories(username);
  const {
    contributions,
    loading: contribLoading,
    error: contribError,
  } = useContributions(username, activeYear);

  const onYearChange = (year) => {setActiveYear(year)}
  const [activeTab , setActiveTab] = useState("OVERVIEW")

  return (
    <>
    <Header profile={profile} activeTab={activeTab} setActiveTab={setActiveTab}/>
    <main className={styles.page}>
      <div className={styles.container}>
        <section className={styles.sidebarSection}>
          <ProfileSidebar loading={profileLoading} error={profileError} profile={profile} />
        </section>
        <section className={styles.mainSection}>
          {
            activeTab == "OVERVIEW" ? 
          <div className={styles.content}>
             <PopularRepositories
             repositories={repositories}
             loading={repoLoading}
              error={repoError}
            />
            <ContributionGraph
              loading={contribLoading}
              error={contribError}
              contributions={contributions}
              activeYear={activeYear}
              onYearChange={onYearChange}
            />
          </div> 
          : <></>
          }
        </section>
      </div>
    </main>
    <GithubFooter/>
    </>
  );
};


