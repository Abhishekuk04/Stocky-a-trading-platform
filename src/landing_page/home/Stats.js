 import React from 'react';

 function Stats() {
    return ( 
       <div className='container p-3'>
        <div className='row'>
            <div className='col-6 p-5'>
                <h1 className='fs-2 mb-5'>Trust with Confidence</h1>
                <h2>Customer-first</h2>
                <p>That's why 1.3+ crore customers trust Zerodha With $3 lakh crores worth of equity investment.</p>
                <h2 className='fs-4'>No spam or gimmicks</h2>
                <p>No gimmics ,spam, 'gamification', or annoying push notifications.High quality apps that you use at your pace,the wy you like.</p>
                <h2 className='fs-4'>The Zerodha universe</h2>
                <p>Not just an app ,but a whole ecosystem.Our investment in 30+ fintech startups offer you tailored services specific to your needs.</p>
                <h2 className='fs-4'>Do better with money</h2>
                <p>With initiatives like nudge and kill Switch, we don't just facilitate transictions,but actively help you do better.</p>
            </div>
             <div className='col-6 p-5'>
                <img src='media/images/ecosystem.png' style={{width:'90%'}}/>
                <div className='text-center'>
                    <a href='' className='mx-5' style={{textDecoration:"none"}}>Explore our product</a>
                    <a href='' style={{textDecoration:"none"}}>Try kite demo</a>
                </div>
                </div>
             
        </div>
       </div>
     );
 }
 
 export default Stats;