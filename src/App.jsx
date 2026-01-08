import React from 'react';
import { ProfileLayout } from './components/layout/ProfileLayout/ProfileLayout.jsx';
import styles from './styles/App.module.css';
import { commonConstants } from './constants/common_contants.js';

function App() {
  return (
    <div className={styles.appRoot}>
      <ProfileLayout username={commonConstants.GITHUB_USERNAME} />
    </div>
  );
}

export default App;


