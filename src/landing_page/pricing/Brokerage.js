import React from 'react'
function Brokerage() {
    return ( 
        <div className="container">
       <div className='row p-5 mt-5 text-center border-top'>
            <div className="col-8 p-5 ">
               <a href='' style={{textDecoration:"none"}}><h3 className='fs-5'>Brokerage Calculator</h3></a>
               <ul style={{textAlign:"left",lineHeight:"2"}} className='text-muted'>
                <li>
                    Call & Trade and RMS auto-squareoff.
                </li>
                 <li>
                    Digital contract note will be sent via e-mail
                </li>
                 <li>
                    physical copies of contract notes,if required,shall be charged ₹ 20 per contract note.
                </li>
                 <li>
                    For NRI account (non-PIS),0.5% of the transaction value or ₹ 300 per executed order,whichever is lower.
                 </li>
                 <li>
                    if the aaccount is in debit balance,any order placed will be charged  per executed ordrer insted of 20 per executed
                </li>
               </ul>
                </div>                       
            <div className="col-4 p-5">
                <a href=''style={{textDecoration:"none"}}><h3 className='fs-5'>List of Charges</h3></a>
            </div>
            

        </div>
        
      </div>
    
     );
}

export default Brokerage;