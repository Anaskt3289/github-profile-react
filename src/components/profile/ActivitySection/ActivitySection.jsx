import React from "react";
import styles from "./ActivitySection.module.css";
import { ActivityRadarGraph } from "../ActivityRadarGraph/ActivityRadarGraph";

export const ActivitySection = ({ activity }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.overview}>
        <h3 className={styles.title}>Activity overview</h3>

        {/* <ul className={styles.list}>
          <li>
            <span className={styles.count}>{activity.commits}</span>
            <span className={styles.label}>Commits</span>
          </li>
          <li>
            <span className={styles.count}>{activity.pullRequests}</span>
            <span className={styles.label}>Pull requests</span>
          </li>
          <li>
            <span className={styles.count}>{activity.issues}</span>
            <span className={styles.label}>Issues</span>
          </li>
          <li>
            <span className={styles.count}>{activity.codeReviews}</span>
            <span className={styles.label}>Code reviews</span>
          </li>
        </ul> */}
      </div>

      <div className={styles.graph}>


        <div className={styles.plusGrid}>
          <ActivityRadarGraph
            commits = {activity?.commits}
            issues = {activity?.issues}
            pullRequests = {activity?.pullRequests}
            codeReviews = {activity?.codeReviews}
          />

        </div>
      </div>
    </div>
  );
};
