import React from "react";
import styles from "./ContributionActivity.module.css";

export const ContributionActivityItem = ({ activity, isLast }) => {
  return (
    <div className={styles.item}>

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.month}>{activity.month}</span>
          <div class={styles.horizontalLine}></div>
        </div>

        <p className={styles.description}>
          {activity.description}
          <span className={styles.dateRange}>{activity.range}</span>
        </p>
      </div>
    </div>
  );
};
