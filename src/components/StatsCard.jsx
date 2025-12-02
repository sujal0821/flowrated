import React from 'react';
import styles from './StatsCard.module.css';

const StatsCard = ({ title, value, icon: Icon, trend, trendLabel }) => {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <span className={styles.title}>{title}</span>
                {Icon && <Icon className={styles.icon} size={20} />}
            </div>
            <div className={styles.value}>{value}</div>
            {trend && (
                <div className={`${styles.trend} ${trend > 0 ? styles.trendUp : styles.trendDown}`}>
                    <span>{trend > 0 ? '+' : ''}{trend}%</span>
                    <span style={{ color: 'var(--text-muted)' }}>{trendLabel}</span>
                </div>
            )}
        </div>
    );
};

export default StatsCard;
