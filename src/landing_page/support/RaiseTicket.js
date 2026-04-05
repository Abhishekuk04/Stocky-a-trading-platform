import React from 'react'
function RaiseTicket() {
    return ( 
        <div className='container'>
            <div className='row p-5 mt-5 mb-5'>
                <h1 className='fs-2 '>To create a ticket,select a relevant topic</h1>
                
                <div className='col-4 p-5 mt-5 mb-5'>
                <h4 className='fs-5 '> <i class="fa-solid fa-plus"></i> Account opening</h4>
               <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}> Online Account Opening</a>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Offline Account Opening</a>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Company,partnership and HUF account</a>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Opening</a>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>NRI Account Opening</a>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Getting Started</a>
                
                </div>

                <div className='col-4 p-5 mt-5 mb-5'>
                <h4 className='fs-5 '> <i class="fa-solid fa-circle-user"></i> your Account </h4>
               <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}> Kite web and mobile</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Trading FAQ's</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Corporate Actions</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Kite API</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>GTT</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Pi and other platforms</a><br/>
                
                </div>

                <div className='col-4 p-5 mt-5 mb-5'>
                <h4 className='fs-5 '> <i class="fa-solid fa-circle-info"></i> Your Account</h4>
               <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}> Login credentials</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Account Modification and Segment Addition</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Your Profile</a><br/>
                <a href='' style={{textDecoration:'none',lineHeight:'2.5'}}>Transfer and conversion of Shares</a><br/>
                
                
                </div>
            
            </div>
        </div>
     );
}

export default RaiseTicket;