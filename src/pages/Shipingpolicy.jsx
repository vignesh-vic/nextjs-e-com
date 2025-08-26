import MergeNav from '@/components/homePage/mergeNav'
import React from 'react'

export const Shippingpolicy = () => {
  return (
    <>
      <div className='bg-slate-50 px-20 py-5'>
        <div className='  border border-gray-200 p-5 shadow-md'>
          <h1 className='text-2xl font-bold '>Shipping</h1>
          <p className='py-2'>
            We offer shipping across India. Orders are typically processed and dispatched within 2-3 business days.
            Thank you for choosing Zetbazer. We are committed to delivering your orders quickly and safely. Please review our shipping policy below.
            Delivery times may vary depending on your location. Typically, orders are delivered
            within 3-7 business days. Please note that delays may occur due to high demand during
            the festive season or unforeseen circumstances like weather conditions.
          </p>

          <h1 className='text-xl font-bold '>Order Processing</h1>
          <p className='py-2'>
            Processing Time: All orders are processed within 1–3 business days (excluding weekends and holidays).
          </p>
          <p>
            Order Confirmation: You will receive a confirmation email once your order has been received and another email when your order has shipped.

          </p>
          <h1 className='text-xl font-bold py-2'> Shipping Methods & Delivery Times</h1>
          <p>We offer multiple shipping options to accommodate your needs:</p>
          <h2 className='text-md font-bold px-4 py-2'> Standard Shipping:</h2>
          <p className='px-8'>Delivery Time: Typically 3–7 business days for domestic orders.</p>
          <p className='px-8'>Cost: Calculated based on your order weight and destination.</p>

          <h2 className='text-md font-bold px-4 py-2'> Expedited Shipping:</h2>
          <p className='px-8'>Delivery Time: Generally 2–3 business days.</p>
          <p className='px-8'>Cost: An additional fee will apply at checkout.</p>

          <h2 className='text-md font-bold px-4 py-2'>International Shipping:</h2>
          <p className='px-8'>Delivery Time: Varies between 7–21 business days depending on your country’s customs and local postal service.</p>
          <p className='px-8'>Note: International orders may be subject to customs fees, duties, and taxes, which are the responsibility of the recipient..</p>

          <h1 className='text-xl font-bold py-2'>Order Processing</h1>
          <p className='py-1'>
            Shipping fees are determined by the total weight of your order and your delivery location. Any applicable shipping charges will be clearly displayed at checkout. We occasionally offer promotions that include free shipping on qualifying orders.
          </p>
          <h1 className='text-xl font-bold py-2'>Tracking Your Order</h1>
          <p className='py-1'>
            SOnce your order is shipped, you will receive an email with a tracking number. You can use this number to follow your package’s progress online. Please note that tracking information may take 24–48 hours to update.
          </p>



        </div>
      </div>
    </>
  )
}
export default Shippingpolicy