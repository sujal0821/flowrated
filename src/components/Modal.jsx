import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';
import styles from './Modal.module.css';

const Modal = ({ title, isOpen, onClose, children, footer }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{title}</h3>
                    <div className={styles.closeBtn} onClick={onClose}>
                        <X size={20} />
                    </div>
                </div>
                <div className={styles.content}>
                    {children}
                </div>
                {footer && (
                    <div className={styles.footer}>
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
