import React, { useState } from 'react';

const PrescriptionForm = () => {
    const [formData, setFormData] = useState({
        patient: '',
        medication: '',
        dosage: '',
        instructions: '',
    });

    const { patient, medication, dosage, instructions } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = e => {
        e.preventDefault();
        // Handle prescription submission logic here
        console.log(formData);
    };

    return (
        <div>
            <h2>Create Prescription</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <input
                        type="text"
                        placeholder="Patient Username"
                        name="patient"
                        value={patient}
                        onChange={onChange}
                        required
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Medication"
                        name="medication"
                        value={medication}
                        onChange={onChange}
                        required
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Dosage"
                        name="dosage"
                        value={dosage}
                        onChange={onChange}
                        required
                    />
                </div>
                <div>
                    <textarea
                        placeholder="Instructions"
                        name="instructions"
                        value={instructions}
                        onChange={onChange}
                        required
                    ></textarea>
                </div>
                <input type="submit" value="Create Prescription" />
            </form>
        </div>
    );
};

export default PrescriptionForm;
