
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponses } from "../utils/ApiResponses.js";
// import { Bill } from "../models/Bills.Model.js"; // No longer needed
// import Razorpay from "razorpay"; // No longer needed
// import crypto from "crypto"; // No longer needed

// Dummy razorpay instance, not actually used
const razorpay = {
    orders: {
        create: (options) => {
            return Promise.resolve({
                id: `order_${Math.random().toString(36).substring(2, 15)}`,
                entity: "order",
                amount: options.amount,
                amount_paid: 0,
                amount_due: options.amount,
                currency: "INR",
                receipt: options.receipt,
                status: "created",
                attempts: 0,
                notes: options.notes,
                created_at: Date.now(),
            });
        }
    }
};

const addBill = asyncHandler(async (req, res) => {
    const { propertyId, roomId, billDate, bills, tenantId } = req.body;

    // Dummy implementation: Pretend a bill was created and return it.
    const dummyNewBill = {
        _id: `bill_${Math.random().toString(36).substring(2, 15)}`,
        propertyId,
        roomId,
        billDate,
        bills,
        tenantId,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    res.status(201).json(
        new ApiResponses(201, dummyNewBill, "Bill added successfully (Dummy)")
    );
});

const fetchBill = asyncHandler(async (req, res) => {
    const { id } = req.params; // property id
    const { roomId } = req.query;

    // Dummy implementation: Return a static list of bills.
    const dummyBills = [{
        _id: "bill_12345",
        propertyId: id,
        roomId: roomId,
        tenantId: "tenant_abc",
        billDate: new Date().toISOString(),
        bills: [
            { billType: 'Rent', amount: 5000 },
            { billType: 'Electricity', amount: 500 },
        ],
        status: 'Paid'
    }];

    res.status(200).json(
        new ApiResponses(200, dummyBills, "Bill Fetched Successfully (Dummy)")
    );
});

const deleteBill = asyncHandler(async (req, res) => {
    const { billId } = req.body;

    // Dummy implementation: Return a success message with the "deleted" bill's info.
    const dummyDeletedBill = {
        _id: billId,
        message: "This bill was successfully deleted.",
    };

    return res.status(200).json(
        new ApiResponses(200, dummyDeletedBill, "Bill deleted successfully (Dummy)")
    );
});

const fetchTenantBill = asyncHandler(async (req, res) => {
    const tenantId = req.user?._id || "dummy_tenant_id";

    // Dummy implementation: Return a static list of bills for the tenant.
    const dummyBill = [{
        _id: "bill_67890",
        propertyId: "prop_xyz",
        roomId: "room_101",
        tenantId: tenantId,
        billDate: new Date().toISOString(),
        bills: [
            { billType: 'Rent', amount: 7000 },
            { billType: 'Water', amount: 300 },
        ],
        status: 'Pending'
    }];

    return res.status(200).json(
        new ApiResponses(200, dummyBill, "Bill Fetched Successfully (Dummy)")
    );
});

const createPaymentOrder = asyncHandler(async (req, res) => {
    const { amount, roomId } = req.body;

    // Dummy implementation: Return a fake Razorpay order object.
    const dummyOrder = {
        id: `order_${Math.random().toString(36).substring(2, 15)}`,
        entity: "order",
        amount: amount * 100,
        currency: "INR",
        status: "created",
        notes: {
            roomId,
            tenantId: req.user?._id || "unknown"
        }
    };

    return res.status(201).json({
        success: true,
        message: "Razorpay order created successfully (Dummy)",
        order: dummyOrder,
    });
});

const createBillAndOrder = asyncHandler(async (req, res) => {
    const { propertyId, roomId, tenantId, billDate, bills } = req.body;

    // Dummy implementation: Create a fake bill and a fake order.
    const dummyBill = {
        _id: `bill_${Math.random().toString(36).substring(2, 15)}`,
        propertyId,
        roomId,
        tenantId,
        billDate,
        bills,
        status: 'Pending'
    };

    const totalAmount = bills.reduce((sum, bill) => sum + Number(bill.amount), 0);

    const dummyOrder = {
        id: `order_${Math.random().toString(36).substring(2, 15)}`,
        entity: "order",
        amount: totalAmount * 100,
        currency: "INR",
        status: "created",
        notes: {
            billId: dummyBill._id,
            roomId,
            tenantId
        }
    };

    res.status(201).json(new ApiResponses(201, { bill: dummyBill, order: dummyOrder }, "Bill and order created (Dummy)"));
});

const verifyPayment = asyncHandler(async (req, res) => {
    const { paymentId, orderId, signature } = req.body;

    // Dummy implementation: Always assume the payment is valid.
    console.log("Verifying payment (Dummy):", { paymentId, orderId, signature });

    return res.status(200).json(
        new ApiResponses(200, { status: "verified" }, "Payment verified successfully (Dummy)")
    );
});

const getBillHistory = asyncHandler(async (req, res) => {
    // Dummy implementation: Return a static list of past bills.
    const dummyHistory = [
        { _id: "hist_bill_1", roomId: { name: "Room 101" }, status: "Paid", createdAt: "2025-09-01T00:00:00.000Z", bills: [{billType: 'Rent', amount: 5000}] },
        { _id: "hist_bill_2", roomId: { name: "Room 101" }, status: "Paid", createdAt: "2025-08-01T00:00:00.000Z", bills: [{billType: 'Rent', amount: 5000}] },
        { _id: "hist_bill_3", roomId: { name: "Room 101" }, status: "Paid", createdAt: "2025-07-01T00:00:00.000Z", bills: [{billType: 'Rent', amount: 5000}] }
    ];

    return res.status(200).json(
        new ApiResponses(200, dummyHistory, "Bill history fetched successfully (Dummy)")
    );
});

export {
    addBill,
    deleteBill,
    fetchBill,
    fetchTenantBill,
    createPaymentOrder,
    verifyPayment,
    getBillHistory,
    createBillAndOrder
};


// import { asyncHandler } from "../utils/asyncHandler.js";
// import { ApiError } from "../utils/ApiError.js";
// import { ApiResponses } from "../utils/ApiResponses.js";
// import { Bill } from "../models/Bills.Model.js";
// import Razorpay from "razorpay";
// import crypto from "crypto";

// // Validate Razorpay credentials

// // if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_SECRET) {
// //     console.error("ERROR: Razorpay credentials are missing in environment variables!");
// //     console.error("Please ensure RAZORPAY_KEY_ID and RAZORPAY_SECRET are set in your .env file");
// //     process.exit(1);
// // }



// const razorpay = new Razorpay({
//     key_id: process.env.RAZORPAY_KEY_ID,
//     key_secret: process.env.RAZORPAY_SECRET
// });

// const addBill = asyncHandler(async (req, res)=>{
//     const {propertyId, roomId, billDate, bills, tenantId} = req.body;

//     // console.log(billDate, bills, roomId, propertyId, tenantId)

//     const billTypes = bills.map((bill) => bill.billType);
//     const uniqueBillTypes = new Set(billTypes);

//     if (uniqueBillTypes.size !== billTypes.length) {
//         throw new ApiError(400, "Duplicate bill types are not allowed");
//     }


//     if(!billDate || !Array.isArray(bills) || bills.length === 0){
//         throw new ApiError(400, "All fields are required");
//     }

//     for (const bill of bills) {
//         bill.amount = Number(bill.amount); // convert string to number
        
//         if (!bill.billType || isNaN(bill.amount)) {
//           throw new ApiError(400, "Each bill must have billType and a valid amount");
//         }
//       }
      
//     const newBill = await Bill.create({
//         propertyId,
//         roomId,
//         billDate,
//         bills,
//         tenantId
//     })

//     res.status(201).json(
//         new ApiResponses(201, newBill, "Bill added successfully")
//     );
    
// })

// const fetchBill = asyncHandler(async (req, res)=>{
//     const {id} = req.params; //property id
//     const { roomId } = req.query;

//     if(!id || !roomId){
//         throw new ApiError(401, "PropertyId and RoomId is required to fetch bills ")
//     }

//     const filter = { propertyId: id };

//     if(!filter){
//         throw new ApiError(500, "Can not filter properties")
//     }

//     if (roomId) {
//         filter.roomId = roomId;
//     }

    
//     const bill = await Bill.find(filter)
//     // .populate("tenantId")
//     // .lean()
//     // console.log("fetch bill", bill)


//     res
//     .status(200)
//     .json(
//         new ApiResponses(
//             201, 
//             bill,
//             "Bill Fetched Successfully"

//         )
//     )
// })

// const deleteBill = asyncHandler(async (req, res) => {
//     const {billId} = req.body
//     if(!billId){
//         throw new ApiError(400, "Bill id is required")
//     }
//     const deletedBill = await Bill.findByIdAndDelete({
//         _id: billId,
        
//     })

//     if (!deletedBill) {
//         throw new ApiError(404, "Bill not found or you are not authorized to delete it");
//     }

//     return res.json(
//         new ApiResponses(
//             200,
//             deletedBill,
//             "Property deleted successfully"
//         )
//     );
// })

// const fetchTenantBill = asyncHandler( async (req, res)=>{
    
//     const tenantId = req.user._id;
    
//     const bill = await Bill.find();

//     return res
//     .status(200)
//     .json(
//         new ApiResponses(
//             201, 
//             bill,
//             "Bill Fetched Successfully"
//         )
//     )
// })


// const createPaymentOrder = asyncHandler(async (req, res) => {
//     const { amount, roomId } = req.body;

//     console.log("Environment Key ID:", process.env.RAZORPAY_KEY_ID);
//     console.log("Environment Secret:", process.env.RAZORPAY_SECRET ? "*****" : "MISSING");

//     if (!amount || !roomId) {
//         throw new ApiError(400, "Amount and Room ID are required");
//     }

//     // Initialize Razorpay client
//     const razorpay = new Razorpay({
//         key_id: process.env.RAZORPAY_KEY_ID,
//         key_secret: process.env.RAZORPAY_SECRET,
//     });

//     const options = {
//         amount: amount * 100, // in paise
//         currency: "INR",
//         receipt: `receipt_${Date.now()}`,
//         notes: {
//             roomId,
//             tenantId: req.user?._id || "unknown" // fallback in case user not populated
//         },
//     };

//     try {
//         const order = await razorpay.orders.create(options);

//         console.log("Razorpay Order Created:", order);

//         return res.status(201).json({
//             success: true,
//             message: "Razorpay order created successfully",
//             order,
//         });
//     } catch (error) {
//         console.error("Razorpay Error:", error);

//         // Handle possible missing error structure
//         const description =
//             error?.error?.description || error.message || "Unknown Razorpay error";

//         throw new ApiError(500, `Payment failed: ${description}`);
//     }


// });


// const createBillAndOrder = asyncHandler(async (req, res) => {
//   const { propertyId, roomId, tenantId, billDate, bills } = req.body;

//   // First create the bill in your database
//   const bill = await Bill.create({
//     propertyId,
//     roomId,
//     tenantId,
//     billDate,
//     bills,
//     status: 'Pending'
//   });

//   // Then create Razorpay order with this bill's ID
//   const options = {
//     amount: calculateTotalAmount(bills) * 100, // in paise
//     currency: "INR",
//     receipt: `receipt_${Date.now()}`,
//     notes: {
//       billId: bill._id.toString(), // Store your bill ID in notes
//       roomId,
//       tenantId
//     }
//   };

//   const order = await razorpay.orders.create(options);
  
//   // Update bill with order ID
//   bill.orderId = order.id;
//   await bill.save();

//   res.status(201).json(new ApiResponses(201, { bill, order }, "Bill and order created"));
// });


// const verifyPayment = asyncHandler(async (req, res) => {
//   const { paymentId, orderId, signature, amount } = req.body;

//   if (!orderId || !paymentId || !signature) {
//     throw new ApiError(400, "Payment verification details missing");
//   }

//   // Verify signature
//   const body = orderId + "|" + paymentId;
//   const expectedSignature = crypto
//     .createHmac("sha256", process.env.RAZORPAY_SECRET)
//     .update(body)
//     .digest("hex");

//   if (expectedSignature !== signature) {
//     throw new ApiError(400, "Invalid payment signature");
//   }

//   // Find and update bill by orderId (which we stored earlier)
// //   const bill = await Bill.findOneAndUpdate(
// //     { orderId },
// //     {
// //       paymentId,
// //       status: "paid",
// //       paidAt: new Date()
// //     },
// //     { new: true }
// //   );

// //   if (!bill) {
// //     throw new ApiError(404, "Bill not found for this order");
// //   }

//   return res.status(200).json(
//     new ApiResponses(200, "Payment verified successfully")
//   );
// });

// const getBillHistory = asyncHandler(async (req, res) => {
//     const bills = await Bill.find({ tenantId: req.user._id })
//         .populate("roomId")
//         .sort({ createdAt: -1 });

//     return res.status(200).json(
//         new ApiResponses(
//             200,
//             bills,
//             "Bill history fetched successfully"
//         )
//     );
// });

// export {
//     addBill,
//     deleteBill, 
//     fetchBill, 
//     fetchTenantBill,
//     createPaymentOrder,
//     verifyPayment,
//     getBillHistory,
//     createBillAndOrder
// };
