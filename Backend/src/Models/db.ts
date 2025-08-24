import mongoose from "mongoose";

const supplierSchema = new mongoose.Schema({
  supplierId: {
    type: String,
    required: true,
    unique: true, // ensures no duplicate supplier ids
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  contact: {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
  },
  serviceCategory: {
    type: String,
    required: true,
    trim: true,
  },
  volumeDistributing: {
    type: Number, // assuming quantity (kg, liters, units, etc.)
    required: true,
    min: 0,
  },
  deliveryLeadTimes: {
    type: Number, // in days
    required: true,
    min: 0,
  },
}, { timestamps: true });

const SupplierModel = mongoose.model("Supplier", supplierSchema);

export default SupplierModel;

//Consumer Schema 
const consumerSchema = new mongoose.Schema({
    consumerName: {
      type: String,
      required: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    purchaseHistory: [
      {
        type: String, // just storing product/service name for simplicity
        trim: true,
      }
    ],
    address: {
      type: String,
      required: true,
      trim: true,
    },
  }, { timestamps: true });
  
  const ConsumerModel = mongoose.model("Consumer", consumerSchema);
  
  export default ConsumerModel;
  