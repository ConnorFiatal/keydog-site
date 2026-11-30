const express = require('express');
const router  = express.Router();
const Stripe  = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// KeyDog MAX is the only plan sold online. Desktop and Self Hosted are quoted by sales.
const PRICE_IDS = {
  max: process.env.STRIPE_PRICE_MAX,
};

// POST /checkout/session  · body: { company, email, plan? }
router.post('/session', async (req, res) => {
  const { company, email } = req.body;
  const plan = req.body.plan || 'max';

  if (!PRICE_IDS[plan]) return res.redirect('/pricing');

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer_email: email || undefined,
      line_items: [{ price: PRICE_IDS[plan], quantity: 1 }],
      metadata: { plan, company: company || '' },
      allow_promotion_codes: true,
      subscription_data: {
        metadata: { plan, company: company || '' },
      },
      success_url: `${process.env.BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${process.env.BASE_URL}/cancel`,
    });

    res.redirect(303, session.url);
  } catch (err) {
    console.error('Stripe checkout error:', err.message);
    res.redirect('/pricing?error=checkout_failed');
  }
});

module.exports = router;
