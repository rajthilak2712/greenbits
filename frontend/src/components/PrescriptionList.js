import React, { useState, useEffect } from 'react';

const PrescriptionList = () => {
    const [prescriptions, setPrescriptions] = useState([]);

    useEffect(() => {
        // Fetch prescriptions from the API
        // This is a placeholder for the actual API call
        const fetchPrescriptions = async () => {
            // You would replace this with a real API call
            const dummyData = [
                { id: 1, medication: 'Medication A', dosage: '10mg', instructions: 'Take once daily' },
                { id: 2, medication: 'Medication B', dosage: '20mg', instructions: 'Take twice daily' },
            ];
            setPrescriptions(dummyData);
        };

        fetchPrescriptions();
    }, []);

    return (
        <div>
            <h2>My Prescriptions</h2>
            <ul>
                {prescriptions.map(p => (
                    <li key={p.id}>
                        <strong>{p.medication}</strong> - {p.dosage}
                        <p>{p.instructions}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PrescriptionList;
