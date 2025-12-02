import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import styles from './Toast.module.css';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className={`${styles.toast} ${styles[type]}`}>
            {type === 'success' ? (
                <CheckCircle className={styles.icon} size={20} />
            ) : (
                <AlertCircle className={styles.icon} size={20} />
            )}
            <span className={styles.message}>{message}</span>
        </div>
    );
};

export default Toast;
