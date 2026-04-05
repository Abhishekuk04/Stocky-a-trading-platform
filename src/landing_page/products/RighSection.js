import React from 'react'
function RighSection({imageURL,
  productName,
  productDescription,
  
  learnMore,}) {
    return ( <div>
        <div className="container mt-5">
        <div className="row">
            <div className="col-6 p-5 mt-5 ">
                <h1>{productName}</h1>
                <p>{productDescription}</p>
                <div>
                   
                    <a href={learnMore} >learn More</a>
                </div>
               
            </div>
            <div className="col-6 ">
                <img src={imageURL}/>
            </div>
        </div>
      
    </div>
    </div> );
}

export default RighSection;