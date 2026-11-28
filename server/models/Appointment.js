import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    service: {
      type: String,
      required: true,
      enum: ['Bridal Consultation', 'Custom Stitching', 'Styling Session', 'Alterations'],
      default: 'Bridal Consultation'
    },
    date: { type: String, required: true },
    time: { type: String, required: true },
    consultationType: { type: String, default: 'In-Person (Indiranagar Flagship)' },
    notes: { type: String, default: '' },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'confirmed' }
  },
  { timestamps: true }
);

export const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
