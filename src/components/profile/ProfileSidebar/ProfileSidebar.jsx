import React from 'react';
import styles from './ProfileSidebar.module.css';
import {
  PeopleIcon ,
  OrganizationIcon,
  LocationIcon,
  MailIcon,
  LinkIcon
} from '@primer/octicons-react';


export const ProfileSidebar = ({ loading, error, profile }) => {
  const data = profile;
  return (
    <aside className={styles.sidebar}>
      {loading && <div className={styles.stateText}>Loading profile…</div>}
      {error && !profile && <div className={styles.errorText}>Failed to load profile.</div>}

      {data && (
        <>
          <div className={styles.avatarWrapper}>
            <img
              src={data.avatar_url}
              alt={`${data.name || data.login} avatar`}
              className={styles.avatar}
            />
          </div>

          <div className={styles.identity}>
            <h1 className={styles.name}>{data.name}</h1>
            <div className={styles.login}>{data.login}</div>
          </div>

          {data.bio && <p className={styles.bio}>{data.bio}</p>}

          <button className={styles.editButton}>Edit Profile</button>

          <div className={styles.meta}>
            <div className={styles.metaRow}>
              <PeopleIcon size={16} />
              <span className={styles.metaValue}>{data.followers}</span>
              <span className={styles.metaLabel}>Followers</span>
              <span className={styles.metaSeparator}>·</span>
              <span className={styles.metaValue}>{data.following}</span>
              <span className={styles.metaLabel}>Following</span>
            </div>

            {data.company && (
              <div className={styles.metaRow}>
                <OrganizationIcon size={16} />
                <span>{data.company}</span>
              </div>
            )}

            {data.location && (
              <div className={styles.metaRow}>
                <LocationIcon size={16} />
                <span>{data.location}</span>
              </div>
            )}

            {data.email && (
              <div className={styles.metaRow}>
                <MailIcon size={16} />
                <span>{data.email}</span>
              </div>
            )}

            {data.blog && (
              <div className={styles.metaRow}>
                <LinkIcon size={16} />
                <a href={data.blog} target="_blank" rel="noreferrer">
                  {data.blog}
                </a>
              </div>
            )}

            {data.twitter_username && (
              <div className={styles.metaRow}>
                <span className={styles.metaIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#ffffff" d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z"/></svg>
                </span>
                <a
                  href={`https://twitter.com/${data.twitter_username}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  @{data.twitter_username}
                </a>
              </div>
            )}
          </div>
        </>
      )}
    </aside>
  );
};


