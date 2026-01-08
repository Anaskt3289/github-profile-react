import React, { useState } from 'react';
import styles from './Header.module.css';
import githubLogo from '../../../Assets/Images/github-logo.png';
import { RepoIcon, IssueOpenedIcon, GitPullRequestIcon, PlusIcon, CopilotIcon, ChevronDownIcon } from '@primer/octicons-react';
import { ProfileTabs } from '../../profile/ProfileTabs/ProfileTabs';

export const Header = ({ profile, activeTab, setActiveTab }) => {
  const [openCopilotDropdown, setOpenCopilotDropdown] = useState(false)
  const [openNewDropdown, setOpenNewDropdown] = useState(false)
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.logoSection}>
          <img
            src={githubLogo}
            width={32}
            height={32}
            alt="GitHub"
          />
          <p className={styles.userName}>{profile?.login}</p>
        </div>

        <div className={styles.actions}>
          <input
            className={styles.search}
            placeholder="Search..."
            aria-label="Search"
          />
          <div className={styles.splitWrapper}>
            <button className={styles.iconBtn} aria-label="Copilot">
              <CopilotIcon size={16} />
            </button>
            <span className={styles.divider} />
            <button
              className={styles.arrowBtn}
              aria-expanded={openCopilotDropdown}
              aria-haspopup="menu"
              onClick={() => setOpenCopilotDropdown(!openCopilotDropdown)}
            >
              <ChevronDownIcon size={14} />
            </button>

            {openCopilotDropdown && (
              <div className={styles.dropdown}>
                <button className={styles.dropdownItem}>Assistive</button>
                <button className={styles.dropdownItem}>Spaces</button>
                <button className={styles.dropdownItem}>Download For</button>
                <button className={styles.dropdownItem}>Settings</button>
              </div>
            )}
          </div>

          <div className={styles.splitWrapper}>
            <button className={styles.iconBtn} aria-label="Copilot">
              <PlusIcon size={16} />
            </button>
            <span className={styles.divider} />
            <button
              className={styles.arrowBtn}
              aria-expanded={openNewDropdown}
              aria-haspopup="menu"
              onClick={() => setOpenNewDropdown(!openNewDropdown)}
            >
              <ChevronDownIcon size={14} />
            </button>

            {openNewDropdown && (
              <div className={styles.dropdown}>
                <button className={styles.dropdownItem}>New issue</button>
                <button className={styles.dropdownItem}>New repository</button>
                <button className={styles.dropdownItem}>Import repository</button>
                <button className={styles.dropdownItem}>New codespace</button>
                <button className={styles.dropdownItem}>New gits</button>
                <button className={styles.dropdownItem}>New organization</button>
                <button className={styles.dropdownItem}>New project</button>
              </div>
            )}
          </div>

          <div className={styles.splitWrapper}>
            <button className={styles.iconBtn} aria-label="Issues">
              <IssueOpenedIcon size={16} />
            </button>
          </div>

          <div className={styles.splitWrapper}>
            <button className={styles.iconBtn} aria-label="PullRequest">
              <GitPullRequestIcon size={16} />
            </button>
          </div>

          <div className={styles.splitWrapper}>
            <button className={styles.iconBtn} aria-label="Repository">
              <RepoIcon size={16} />
            </button>
          </div>

          <img
            src={profile?.avatar_url}
            width={32}
            height={32}
            alt="Profile"
            className={styles.headerAvatar}
          />
        </div>
      </div>

      <div className={styles.tabsWrapper}>
         <ProfileTabs setActiveTab={setActiveTab} activeTab={activeTab}/>
      </div>
    </header>
  );
};



