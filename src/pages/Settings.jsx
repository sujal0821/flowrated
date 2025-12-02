import React, { useState, useEffect } from 'react';
import { Save, Link, FileSpreadsheet } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import styles from './Settings.module.css';

const Settings = () => {
    const [settings, setSettings] = useState({
        webhookUrl: '',
        sheetUrl: '',
    });

    useEffect(() => {
        const saved = localStorage.getItem('flowrated_settings');
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        localStorage.setItem('flowrated_settings', JSON.stringify(settings));
        alert('Configuration saved successfully!');
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.sectionTitle}>Integration Settings</h2>

                <div className={styles.formGroup}>
                    <Input
                        label="n8n Webhook URL"
                        name="webhookUrl"
                        value={settings.webhookUrl}
                        onChange={handleChange}
                        placeholder="https://your-n8n-instance.com/webhook/..."
                        icon={Link}
                    />
                </div>

                <div className={styles.formGroup}>
                    <Input
                        label="Default Google Sheet URL or ID"
                        name="sheetUrl"
                        value={settings.sheetUrl}
                        onChange={handleChange}
                        placeholder="1PClIi8vIYwBZTCD40Lkdg-biNtEUclnu2kF-f6IOQoE"
                        icon={FileSpreadsheet}
                    />
                </div>

                <div className={styles.actions}>
                    <Button variant="secondary" onClick={() => window.history.back()}>Cancel</Button>
                    <Button onClick={handleSave} icon={Save}>Save Configuration</Button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
