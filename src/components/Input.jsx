import React from 'react';
import styles from './Input.module.css';

const Input = ({ label, icon: Icon, ...props }) => {
    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <div className={`${styles.inputContainer} ${Icon ? styles.hasIcon : ''}`}>
                {Icon && <Icon className={styles.icon} size={18} />}
                <input className={styles.input} {...props} />
            </div>
        </div>
    );
};

export default Input;
