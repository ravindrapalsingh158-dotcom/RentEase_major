import Router from 'express'
import { verifyJWT } from '../middlewares/auth.middleware.js';
import { addBill,
    deleteBill,
    fetchBill, 
    fetchTenantBill,
    createPaymentOrder,
    verifyPayment,
    getBillHistory,
    createBillAndOrder
} from '../controllers/bill.controller.js';

const router = Router()

router.route('/add-bill').post(verifyJWT, addBill)
// router.route('/fetch-bill').get(verifyJWT, fetchBill)

router.route('/fetch-bill/:id').get(verifyJWT, fetchBill);
router.route('/delete-bill').post(verifyJWT, deleteBill);
router.route('/create-order').post(verifyJWT, createPaymentOrder);
router.route('/verify-payment').post(verifyJWT, verifyPayment);
router.route('/createBillAndOrder').post(verifyJWT, createBillAndOrder);



// Razorpay Webhook Endpoint
router.post(
  '/razorpay-webhook',
  // Middleware to get raw body for signature verification
  (req, res, next) => {
    let data = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      req.rawBody = data;
      next();
    });
  },
  async (req, res) => {
    try {
      // 1. Verify the webhook signature
      const receivedSignature = req.headers['x-razorpay-signature'];
      const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(req.rawBody)
        .digest('hex');

      if (receivedSignature !== expectedSignature) {
        console.error('⚠️ Invalid webhook signature');
        return res.status(400).json({ success: false, message: 'Invalid signature' });
      }

      // 2. Parse the JSON body
      const payload = JSON.parse(req.rawBody);
      const { event } = payload;

      // 3. Handle payment.captured event
      if (event === 'payment.captured') {
        const { order_id, payment_id } = payload.payload.payment.entity;

        // 4. Update the bill in database
        const updatedBill = await Bill.findOneAndUpdate(
          { orderId: order_id },
          {
            paymentId: payment_id,
            status: 'Paid',
            paidAt: new Date(),
          },
          { new: true }
        );

        if (!updatedBill) {
          console.error('❌ Bill not found for order:', order_id);
          return res.status(404).json({ success: false, message: 'Bill not found' });
        }

        console.log('✅ Payment verified via webhook for bill:', updatedBill._id);
      }

      res.status(200).json({ success: true });
    } catch (error) {
      console.error('❌ Webhook error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
);

export default router