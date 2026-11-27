export interface Measurement {
    value: number;
    levels: string;
}

export interface BloodPressure {
    systolic: Measurement;
    diastolic: Measurement;
}

export interface DiagnosisHistory {
    month: string;
    year: number;
    blood_pressure: BloodPressure;
    heart_rate: Measurement;
    respiratory_rate: Measurement;
    temperature: Measurement;
}

export interface Diagnostic {
    name: string;
    description: string;
    status: string;
}

export interface Patient {
    name: string;
    gender: string;
    age: number;
    profile_picture: string;
    date_of_birth: string;
    phone_number: string;
    emergency_contact: string;
    insurance_type: string;
    diagnosis_history: DiagnosisHistory[];
    diagnostic_list: Diagnostic[];
    lab_results: string[];
}
