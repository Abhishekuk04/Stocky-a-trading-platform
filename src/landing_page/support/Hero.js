import React from 'react'
function Hero() {
    return ( <section className='container' id='supportHero'>
            
            <div className=' p-3 ' id='supportWrapper'>
                <h4 >Support Portal</h4>
                <a href=''style={{textDecoration:'none'}}>Track Ticket</a>
                
           </div>

           <div className='row p-5 m-5' >
                <div className='col-6 p-5'>
                    <h1 className='fs-3'>Search for an answer or browser help topics to create a ticket.</h1>
                    <input placeholder='Eg. how do i activate F&O'/><br/>
                    
                    <a href='' style={{textDecoration:'none'}} >Track account opening</a>
                    <a href='' style={{textDecoration:'none'}}>Track segment activation</a>
                    <a href='' style={{textDecoration:'none'}}>Intraday margins</a>
                    <a href='' style={{textDecoration:'none'}}>Kite user manual</a>
                </div>
                <div className='col-6 p-5 '>
                    <h1 className='fs-3'>Featured</h1>
                    <ol>
                        <li><a href='' style={{textDecoration:'none'}}>Current Takeover Delisting </a></li>
                        <li>
                    <a href='' style={{textDecoration:'none'}}>Last Intraday-MIS & CO</a></li>
                    </ol>
                    

                </div>

               
                
           </div>
        </section> );
}

export default Hero;