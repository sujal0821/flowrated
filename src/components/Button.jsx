import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'primary', fullWidth, icon: Icon, ...props }) => {
    return (
        <button
            className={`${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`}
            {...props}
        >
            {Icon && <Icon size={18} />}
            {children}
        </button>
    );
};

export default Button;
