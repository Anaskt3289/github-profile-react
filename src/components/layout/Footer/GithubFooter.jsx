import React from "react";
import styles from "./GithubFooter.module.css";
import githubLogo from '../../../Assets/Images/github-logo.png';
import { footerLinks } from "../../../constants/common_contants";

export const GithubFooter = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.left}>
                <img
                    src={githubLogo}
                    width={15}
                    height={15}
                    alt="GitHub"
                    className={styles.githubLogo}
                />
                © 2026 GitHub, Inc.
            </div>

            <ul className={styles.links}>
                {footerLinks.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </footer>
    );
};
