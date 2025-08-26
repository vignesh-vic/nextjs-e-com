import MergeNav from '@/components/homePage/mergeNav'
import React from 'react'

export const Returnpolicy = () => {
  return (
   <>
      <div>
        <div className="container mx-auto bg-slate-50 p-5">
          <h1 className="text-xl font-bold p-1">Return Policy</h1>
          {/* <h2 className="font-medium p-1">What are the delivery charges?</h2>
          <p className="p-1">
            We want you to be fully satisfied with your purchase. If you are not, we’re here to help. Please review the
            guidelines below for returning items.
          </p> */}

          {/* Return Eligibility Section */}
          <h2 className="font-medium p-1">Return Eligibility</h2>
          <p className="p-1">
            Items must be unused, in their original packaging, and in the same condition as received.
          </p>
          <p className="p-1">Returns must be initiated within 2 days of the delivery date.</p>
          <p className="p-1">
          </p>

          {/* How to Initiate a Return Section */}
          <h2 className="font-medium p-1">How to Initiate a Return</h2>
          <p className="p-1">Log in to your account on our website.</p>
          <p className="p-1">Navigate to the "Orders" section and select the item you wish to return.</p>
          <p className="p-1">Follow the on-screen instructions to complete the return request.</p>

          {/* Refunds Section */}
          <p className='mt-5'></p>
          <h1 className="text-xl font-bold p-1" >Refund Policy</h1>
          <p className="p-1">
            - All sales are final. We do not offer refunds or exchanges once the purchase is complete. Please ensure you
            select the correct variant and quantity before placing your order.
          </p>
          <p className="p-1">
            - In case of receipt of damaged items, please report this to our customer service team within 24 hours of
            receiving the products.
          </p>
          <p className="p-1">
            - In case of any refunds approved, it will take 4-7 business days for the refund to be credited to your bank
            account.
          </p>
        </div>
      </div>
   </>
  )
}
export default Returnpolicy