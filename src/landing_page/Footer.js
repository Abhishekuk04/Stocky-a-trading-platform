 import React from 'react';

 function Footer() {
    return (  
        <footer style={{backgroundColor:"rgb(250,250,250)"}}>
       <div className='container border-top mt-5'>
        <div className='row mt-5'>
            <div className='col'>
                <img src='media/images/logo.svg' style={{width:'50%'}}/>
            </div>
            <div className='col'>
                <p>Company</p>
                <a href='' style={{textDecoration:"none",marginBottom: "0.5px",display: "block"}}>About</a><br/>
                <a href='' style={{textDecoration:"none",marginBottom: "3px",display: "block"}} >Products</a><br/>
                <a href=''style={{textDecoration:"none",marginBottom: "1px",display: "block"}}>Pricing</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Referral Programe</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Carrers</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Press and media</a><br/>
            </div>
            <div className='col'>
                <p>Support</p>
                
                <a href='' style={{textDecoration:"none",display: "block"}}>Contact</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Support portal</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Z-connect blog</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>List of Charges</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Download and resources</a><br/>
                
            </div>
            <div className='col'>
                <p>Account</p>
                 <a href='' style={{textDecoration:"none",display: "block"}}>Open an account</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>Fund Transfer</a><br/>
                <a href='' style={{textDecoration:"none",display: "block"}}>60 day Challenge</a><br/>
            </div>
        </div>
       
       </div>
       </footer>
    );
 }
 
 export default Footer;