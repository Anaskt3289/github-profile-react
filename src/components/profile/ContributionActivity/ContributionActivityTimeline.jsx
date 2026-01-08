import React from "react";
import styles from "./ContributionActivity.module.css";
import { ContributionActivityItem } from "./ContributionActivityItem";

export const ContributionActivityTimeline = ({ activities = [] }) => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Contribution activity</h2>

      <div className={styles.timeline}>
        {activities.map((activity, index) => (
          <ContributionActivityItem
            key={index}
            activity={activity}
            isLast={index === activities.length - 1}
          />
        ))}
      </div>

      <button className={styles.showMore}>Show more activity</button>
    </section>
  );
};
