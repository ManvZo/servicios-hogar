import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-08-01' })

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end();
  const { price, service, name } = req.body;
  try{
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price_data: { currency: 'usd', product_data: { name: `Anticipo - ${service}` }, unit_amount: Math.round(price*100) }, quantity: 1 }],
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/?success=true`,
      cancel_url: `${process.env.NEXTAUTH_URL}/?canceled=true`,
    });
    res.status(200).json({ url: session.url });
  }catch(err){ console.error(err); res.status(500).json({ error: 'stripe error' }) }
}
