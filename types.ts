
export interface ProfileData {
  fullName: string;
  age: string;
  suburb: string;
  emergencyContact1: string;
  emergencyContact2: string;
  medicalAidScheme: string;
  medicalAidNumber: string;
  bloodType: string;
  allergies: string;
}

export enum BloodType {
  APositive = 'A+',
  ANegative = 'A-',
  BPositive = 'B+',
  BNegative = 'B-',
  ABPositive = 'AB+',
  ABNegative = 'AB-',
  OPositive = 'O+',
  ONegative = 'O-',
}
