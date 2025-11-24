import React from "react";
import styles from './EventFormSection.module.css';

export default function EventFormSection({ title, children }) {
    return (
        <div className={styles.sectionContainer}>
            {title && <h2 className={styles.sectionTitle}>{title}</h2>}
            <hr className={styles.sectionDivider} />
            <div className={styles.sectionContent}>
                {children}
            </div>
        </div>
    );
}
