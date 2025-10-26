import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { supabase } from './supabase';

const App: React.FC = () => {
    const [userEmail, setUserEmail] = useState<string>('');
    const [showEmailModal, setShowEmailModal] = useState<boolean>(false);
    const [showEditModal, setShowEditModal] = useState<boolean>(false);
    const [editingChart, setEditingChart] = useState<string>('');
    const [hasPreviousData, setHasPreviousData] = useState<boolean>(false);

    // Default chart data
    const [callVolumeData, setCallVolumeData] = useState([
        { name: 'Jan', calls: 1200 },
        { name: 'Feb', calls: 1350 },
        { name: 'Mar', calls: 1500 },
        { name: 'Apr', calls: 1420 },
        { name: 'May', calls: 1680 },
        { name: 'Jun', calls: 1750 },
    ]);

    const [responseTimeData, setResponseTimeData] = useState([
        { name: 'Mon', avgTime: 2.3 },
        { name: 'Tue', avgTime: 2.1 },
        { name: 'Wed', avgTime: 2.5 },
        { name: 'Thu', avgTime: 2.2 },
        { name: 'Fri', avgTime: 2.4 },
        { name: 'Sat', avgTime: 2.0 },
        { name: 'Sun', avgTime: 2.6 },
    ]);

    const [satisfactionData, setSatisfactionData] = useState([
        { name: 'Very Satisfied', value: 45 },
        { name: 'Satisfied', value: 35 },
        { name: 'Neutral', value: 15 },
        { name: 'Dissatisfied', value: 5 },
    ]);

    const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

    useEffect(() => {
        if (userEmail) {
            checkPreviousData();
        }
    }, [userEmail]);

    const checkPreviousData = async () => {
        try {
            const { data, error } = await supabase
                .from('user_analytics')
                .select('*')
                .eq('email', userEmail)
                .single();

            if (data && !error) {
                setHasPreviousData(true);
                if (data.callVolumeData) setCallVolumeData(data.callVolumeData);
                if (data.responseTimeData) setResponseTimeData(data.responseTimeData);
                if (data.satisfactionData) setSatisfactionData(data.satisfactionData);
            }
        } catch (error) {
            console.error('Error checking previous data:', error);
        }
    };

    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (userEmail) {
            setShowEmailModal(false);
            if (hasPreviousData) {
                const confirmed = window.confirm('You have previous data. Do you want to overwrite it?');
                if (!confirmed) return;
            }
        }
    };

    const handleEditChart = (chartType: string) => {
        setEditingChart(chartType);
        setShowEditModal(true);
    };

    const handleSaveData = async () => {
        if (!userEmail) {
            alert('Please enter your email first');
            return;
        }

        try {
            const dataToSave = {
                email: userEmail,
                callVolumeData,
                responseTimeData,
                satisfactionData,
                updated_at: new Date().toISOString(),
            };

            const { error } = await supabase
                .from('user_analytics')
                .upsert(dataToSave);

            if (error) {
                alert('Error saving data. Please try again.');
            } else {
                alert('Data saved successfully!');
                setShowEditModal(false);
            }
        } catch (error) {
            alert('Error saving data. Please try again.');
        }
    };

    const handleDataUpdate = (newData: any[], chartType: string) => {
        switch (chartType) {
            case 'callVolume':
                setCallVolumeData(newData);
                break;
            case 'responseTime':
                setResponseTimeData(newData);
                break;
            case 'satisfaction':
                setSatisfactionData(newData);
                break;
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px', color: 'white' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Voice Agent Analytics</h1>
                <p style={{ fontSize: '1.2rem' }}>Real-time insights into your voice agent performance</p>
                {!userEmail && (
                    <button
                        onClick={() => setShowEmailModal(true)}
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            marginTop: '20px'
                        }}
                    >
                        Enter Email to Customize Data
                    </button>
                )}
                {userEmail && (
                    <p style={{ marginTop: '10px' }}>Welcome, {userEmail}</p>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
                {/* Call Volume Chart */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Call Volume Trends</h3>
                    <div style={{ height: '300px', marginBottom: '20px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={callVolumeData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="calls" stroke="#667eea" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    {userEmail && (
                        <button
                            onClick={() => handleEditChart('callVolume')}
                            style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                        >
                            Edit Data
                        </button>
                    )}
                </div>

                {/* Response Time Chart */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Average Response Time</h3>
                    <div style={{ height: '300px', marginBottom: '20px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={responseTimeData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="avgTime" fill="#764ba2" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    {userEmail && (
                        <button
                            onClick={() => handleEditChart('responseTime')}
                            style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                        >
                            Edit Data
                        </button>
                    )}
                </div>

                {/* Satisfaction Chart */}
                <div style={{ background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Customer Satisfaction</h3>
                    <div style={{ height: '300px', marginBottom: '20px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={satisfactionData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {satisfactionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    {userEmail && (
                        <button
                            onClick={() => handleEditChart('satisfaction')}
                            style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                        >
                            Edit Data
                        </button>
                    )}
                </div>
            </div>

            {/* Email Modal */}
            {showEmailModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ background: 'white', borderRadius: '16px', padding: '40px', maxWidth: '500px', width: '90%' }}>
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Enter Your Email</h3>
                        <form onSubmit={handleEmailSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email Address</label>
                                <input
                                    type="email"
                                    value={userEmail}
                                    onChange={(e) => setUserEmail(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: '8px' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                <button type="button" onClick={() => setShowEmailModal(false)} style={{ padding: '12px 24px', background: '#e2e8f0', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                                    Cancel
                                </button>
                                <button type="submit" style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                                    Continue
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {showEditModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ background: 'white', borderRadius: '16px', padding: '40px', maxWidth: '500px', width: '90%' }}>
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Edit Chart Data</h3>
                        <ChartEditor
                            chartType={editingChart}
                            data={editingChart === 'callVolume' ? callVolumeData :
                                editingChart === 'responseTime' ? responseTimeData : satisfactionData}
                            onUpdate={(newData) => handleDataUpdate(newData, editingChart)}
                            onClose={() => setShowEditModal(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

// Chart Editor Component
const ChartEditor: React.FC<{ chartType: string; data: any[]; onUpdate: (data: any[]) => void; onClose: () => void }> = ({ chartType, data, onUpdate, onClose }) => {
    const [editedData, setEditedData] = useState(data);

    const handleSave = () => {
        onUpdate(editedData);
        onClose();
    };

    const updateDataPoint = (index: number, field: string, value: string) => {
        const newData = [...editedData];
        newData[index] = { ...newData[index], [field]: parseFloat(value) || 0 };
        setEditedData(newData);
    };

    return (
        <div>
            <div style={{ marginBottom: '20px' }}>
                {editedData.map((item, index) => (
                    <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
                        <span style={{ minWidth: '100px' }}>{item.name}:</span>
                        {chartType === 'satisfaction' ? (
                            <input
                                type="number"
                                value={item.value}
                                onChange={(e) => updateDataPoint(index, 'value', e.target.value)}
                                style={{ width: '80px', padding: '5px' }}
                            />
                        ) : (
                            Object.keys(item).filter(key => key !== 'name').map(key => (
                                <input
                                    key={key}
                                    type="number"
                                    value={item[key]}
                                    onChange={(e) => updateDataPoint(index, key, e.target.value)}
                                    placeholder={key}
                                    style={{ width: '80px', padding: '5px', marginRight: '5px' }}
                                />
                            ))
                        )}
                    </div>
                ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button onClick={onClose} style={{ padding: '12px 24px', background: '#e2e8f0', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                    Cancel
                </button>
                <button onClick={handleSave} style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                    Save Changes
                </button>
            </div>
        </div>
    );
};

export default App;
