import React, { useState, useEffect } from 'react';
import { Phone, PhoneOutgoing, PhoneIncoming, Users, Play, Loader2, FileSpreadsheet, Type } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Toast from '../components/Toast';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [toast, setToast] = useState(null);

    const [campaignData, setCampaignData] = useState({
        campaignName: '',
        spreadsheetId: ''
    });

    // Load default sheet URL from settings to pre-fill
    useEffect(() => {
        if (isModalOpen) {
            const savedSettings = localStorage.getItem('flowrated_settings');
            if (savedSettings) {
                const { sheetUrl } = JSON.parse(savedSettings);
                if (sheetUrl) {
                    // Try to extract ID if it's a full URL
                    const idMatch = sheetUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
                    setCampaignData(prev => ({
                        ...prev,
                        spreadsheetId: idMatch ? idMatch[1] : sheetUrl
                    }));
                }
            }
        }
    }, [isModalOpen]);

    const handleOpenModal = () => {
        const savedSettings = localStorage.getItem('flowrated_settings');
        if (!savedSettings || !JSON.parse(savedSettings).webhookUrl) {
            setToast({ type: 'error', message: 'Please configure Webhook URL in Settings first!' });
            return;
        }
        setIsModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCampaignData(prev => ({ ...prev, [name]: value }));
    };

    const handleStartCampaign = async () => {
        if (!campaignData.campaignName || !campaignData.spreadsheetId) {
            setToast({ type: 'error', message: 'Please fill in all fields' });
            return;
        }

        const savedSettings = localStorage.getItem('flowrated_settings');
        const { webhookUrl } = JSON.parse(savedSettings);

        setLoading(true);
        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    spreadsheetId: campaignData.spreadsheetId,
                    campaignName: campaignData.campaignName
                }),
            });

            if (response.ok) {
                setToast({ type: 'success', message: 'Campaign Triggered Successfully!' });
                setIsModalOpen(false);
                setCampaignData({ campaignName: '', spreadsheetId: '' });
            } else {
                const errorText = await response.text();
                console.error('Webhook failed:', response.status, errorText);
                setToast({ type: 'error', message: `Failed: ${response.status} ${response.statusText}` });
            }
        } catch (error) {
            console.error('Error starting campaign:', error);
            setToast({ type: 'error', message: 'Network error. Check Webhook URL.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            {toast && (
                <div className={styles.toastContainer}>
                    <Toast
                        message={toast.message}
                        type={toast.type}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className={styles.actions}>
                <Button icon={Play} onClick={handleOpenModal}>Start New Campaign</Button>
            </div>

            <div className={styles.statsGrid}>
                <StatsCard
                    title="Total Calls"
                    value="1,234"
                    icon={Phone}
                    trend={12}
                    trendLabel="vs last week"
                />
                <StatsCard
                    title="Connected"
                    value="856"
                    icon={PhoneIncoming}
                    trend={5}
                    trendLabel="vs last week"
                />
                <StatsCard
                    title="Success Rate"
                    value="69%"
                    icon={PhoneOutgoing}
                    trend={-2}
                    trendLabel="vs last week"
                />
                <StatsCard
                    title="Active Agents"
                    value="3"
                    icon={Users}
                />
            </div>

            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Recent Activity</h2>
                </div>
                <div className={styles.contactsCard}>
                    <Users size={48} style={{ opacity: 0.2 }} />
                    <p>No recent activity to show</p>
                    <Button variant="secondary">View All Contacts</Button>
                </div>
            </div>

            <Modal
                title="Start New Campaign"
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button
                            icon={loading ? Loader2 : Play}
                            onClick={handleStartCampaign}
                            disabled={loading}
                        >
                            {loading ? 'Starting...' : 'Confirm & Start'}
                        </Button>
                    </>
                }
            >
                <Input
                    label="Campaign Name"
                    name="campaignName"
                    value={campaignData.campaignName}
                    onChange={handleInputChange}
                    placeholder="e.g. Q4 Sales Outreach"
                    icon={Type}
                />
                <Input
                    label="Google Sheet ID"
                    name="spreadsheetId"
                    value={campaignData.spreadsheetId}
                    onChange={handleInputChange}
                    placeholder="1PClIi8vIYw..."
                    icon={FileSpreadsheet}
                />
            </Modal>
        </div>
    );
};

export default Dashboard;
