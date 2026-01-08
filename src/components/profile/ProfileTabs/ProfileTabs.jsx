import React, { useState } from 'react';
import styles from './ProfileTabs.module.css';
import { TABS } from '../../../constants/tabs';

export const ProfileTabs = ({activeTab, setActiveTab}) => {

  return (
    <div className={styles.tabsRow}>
      {Object.values(TABS).map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          className={`${styles.tabButton} ${
            activeTab === key ? styles.tabButtonActive : ''
          }`}
          onClick={() => setActiveTab(key)}
        >
          <Icon size={16} className={styles.tabIcon} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
};



