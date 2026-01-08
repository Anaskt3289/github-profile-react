import React, { act } from 'react';
import Plot from 'react-plotly.js';
import styles from './ContributionGraph.module.css';
import { fetchLastYears } from '../../../constants/common_contants';
import { List } from 'react-content-loader';
import {ActivitySection} from '../ActivitySection/ActivitySection'
import { mockActivityData , mockContributionActivityTimeline} from '../../../constants/common_contants';
import { ContributionActivityTimeline } from '../ContributionActivity/ContributionActivityTimeline';

const DAY_TICKS = [
  { label: 'Mon', index: 1 },
  { label: 'Wed', index: 3 },
  { label: 'Fri', index: 5 },
];


export const ContributionGraph = ({
  loading,
  error,
  contributions,
  activeYear,
  onYearChange,
}) => {
  if (error) return <div className={styles.errorText}>Failed to load contributions.</div>;
  if (!contributions) return null;
  let years = fetchLastYears(13)

  const { matrix, maxCount, monthLabels, totalCount } = contributions;

  const colorscale = [
    [0, '#161b22'],
    [0.00001, '#0e4429'],
    [0.25, '#006d32'],
    [0.5, '#26a641'],
    [0.75, '#39d353'],
    [1, '#39d353'],
  ];

  return (
    <section className={styles.graphSection}>
      <div className={styles.headerRow}>
        <h2 className={styles.title}>{totalCount} contributions in {activeYear}</h2>
      </div>

      <div className={styles.graphLayout}>
        <div className={styles.graphWrapper}>
          {loading ?
            <List backgroundOpacity="0.3" foregroundOpacity="0.3" />
            : <>
              <Plot
                data={[
                  {
                    z: matrix,
                    type: 'heatmap',
                    colorscale,
                    showscale: false,
                    hoverinfo: 'none',
                    xgap: 2,
                    ygap: 2
                  },
                ]}
                layout={{
                  paper_bgcolor: 'rgba(0,0,0,0)',
                  plot_bgcolor: 'rgba(0,0,0,0)',
                  margin: { l: 40, r: 10, t: 30, b: 10 },

                  xaxis: {
                    tickmode: 'array',
                    tickvals: monthLabels.map(m => m.index),
                    ticktext: monthLabels.map(m => m.label),
                    side: 'top',
                    showgrid: false,
                    zeroline: false,
                    tickfont: {
                      color: '#ffffff',
                      size: 11,
                    },
                  },

                  yaxis: {
                    tickmode: 'array',
                    tickvals: DAY_TICKS.map(d => d.index),
                    ticktext: DAY_TICKS.map(d => d.label),
                    autorange: 'reversed',
                    showgrid: false,
                    zeroline: false,
                    tickfont: {
                      color: '#ffffff',
                      size: 11,
                    },
                  },

                  autosize: true,
                }}
                useResizeHandler
                style={{ width: '100%', height: '160px' }}
                config={{ displayModeBar: false, responsive: true }}
              />

              <div className={styles.legend}>
                <span>Less</span>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={styles.legendBox} />
                ))}
                <span>More</span>
              </div>

              <div className={styles.summaryText}>
                Max daily contributions this year: <strong>{maxCount}</strong>
              </div>
            </>}

            <ActivitySection
                activity={mockActivityData}
              />

              <ContributionActivityTimeline
              activities = {mockContributionActivityTimeline}
              />
        </div>

        <aside className={styles.yearsPanel}>
          {years.map(year => (
            <button
              key={year}
              className={`${styles.yearBtn} ${year === activeYear ? styles.activeYear : ''
                }`}
              onClick={() => onYearChange?.(year)}
            >
              {year}
            </button>
          ))}
        </aside>
      </div>
    </section>
  );
};


