import mongoose, { Schema } from 'mongoose'

const BillSchema = new mongoose.Schema({
  propertyId: {
    type: Schema.Types.ObjectId,
    ref: 'Property',
    required: true,
  },
  roomId: {
    type: Schema.Types.ObjectId,
    ref: 'Room',
    required: true,
  },
  tenantId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  billDate: {
    type: Date,
    required: true,
  },
  bills: [
    {
      billType: {
        type: String,
        required: true,
        enum: [
          'Rent Bill',
          'Electricity Bill',
          'Water Bill',
          'Gas Bill',
          'Maintenance Bill',
          'Internet and Cable Bill',
          'Security Bill',
          'Property Tax',
          'Parking Fee',
          'Other',
        ],
      },
      amount: {
        type: Number,
        required: true,
      },
      meterReading: {
        current: {
          type: Number,
          required: function() {
            return ['Electricity Bill', 'Water Bill', 'Gas Bill'].includes(this.billType);
          }
        },
        previous: {
          type: Number,
          required: function() {
            return ['Electricity Bill', 'Water Bill', 'Gas Bill'].includes(this.billType);
          }
        },
        unitsConsumed: {
          type: Number,
          required: function() {
            return ['Electricity Bill', 'Water Bill', 'Gas Bill'].includes(this.billType);
          }
        },
        ratePerUnit: {
          type: Number,
          required: function() {
            return ['Electricity Bill', 'Water Bill', 'Gas Bill'].includes(this.billType);
          }
        }
      },
      meterPhotos: {
        current: {
          public_id: String,
          url: String
        },
        previous: {
          public_id: String,
          url: String
        }
      }
    },
  ],
  status: {
    type: String,
    enum: ['Pending', 'Paid', 'Overdue'],
    default: 'Pending'
  },
  dueDate: {
    type: Date,
    required: true,
    default: function() {
      const date = new Date(this.billDate);
      date.setDate(date.getDate() + 15); // Due in 15 days by default
      return date;
    }
  },

  paymentId: String,
  orderId: String,  // Add this field
  paidAt: Date,
  
}, { timestamps: true });

export const Bill = mongoose.model('Bill', BillSchema);