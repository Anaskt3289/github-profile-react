import React from "react";
import styles from "./ActivityRadarGraph.module.css";
import { commonConstants } from "../../../constants/common_contants";

const SIZE = commonConstants.ACTIVITY_GRAPH_SIZE;
const CENTER = commonConstants.ACTIVITY_GRAPH_CENTER;
const MAX_RADIUS = commonConstants.ACTIVITY_GRAPH_MAX_RADIUS;

export const ActivityRadarGraph = ({
  commits = 0,
  issues = 0 ,
  pullRequests = 0,
  codeReviews = 0,
}) => {
  const scale = (value) => (value / 100) * MAX_RADIUS;

  const points = [
    { x: CENTER, y: CENTER - scale(codeReviews) },
    { x: CENTER + scale(issues), y: CENTER },
    { x: CENTER, y: CENTER + scale(pullRequests) },
    { x: CENTER - scale(commits), y: CENTER },
  ];

  const polygonPoints = points.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <div className={styles.wrapper}>
      <svg width={SIZE} height={SIZE} className={styles.svg}>
        <line x1={CENTER} y1={20} x2={CENTER} y2={SIZE - 20} className={styles.axis} />
        <line x1={20} y1={CENTER} x2={SIZE - 20} y2={CENTER} className={styles.axis} />

        <polygon points={polygonPoints} className={styles.polygon} />

        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" className={styles.point} />
        ))}
        <circle cx={CENTER} cy={CENTER} r="3" className={styles.center} />
      </svg>
      <div className={styles.labelTop}>Code review</div>
      <div className={styles.labelRight}>{issues}%<br />Issues</div>
      <div className={styles.labelBottom}>{pullRequests}%<br />Pull requests</div>
      <div className={styles.labelLeft}>{commits}%<br />Commits</div>
    </div>
  );
};
