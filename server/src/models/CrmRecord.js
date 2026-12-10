import mongoose from 'mongoose';

const crmRecordSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['contact', 'account', 'deal', 'case', 'campaign', 'order', 'automation', 'todo'],
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    subtitle: {
      type: String,
      trim: true,
      maxlength: 200,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    company: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      trim: true,
      default: 'Active',
    },
    stage: {
      type: String,
      trim: true,
      default: '',
    },
    priority: {
      type: String,
      trim: true,
      default: 'Medium',
    },
    amount: {
      type: Number,
      default: 0,
    },
    active: {
      type: Boolean,
      default: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
  },
  { timestamps: true },
);

crmRecordSchema.index({ user: 1, type: 1, createdAt: -1 });

export const CrmRecord = mongoose.model('CrmRecord', crmRecordSchema);
