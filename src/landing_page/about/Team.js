 import React from 'react'
 function Team() {
    return (  
        <div className="container">
      <div className="row p-5 mb-5 border-top">
        <h1 className="border-top mt-5 text-center">
          People
        </h1>
      </div>

      <div className="row p-5 mt-5  text-muted fs-6">
        <div className="col-6 p-5 text-center">
            <img src='media/images/profle.jpg' style={{borderRadius:"100%",width:'60%'}}/>
            <h4 className='mt-5'>Abhishek Singh Rawat</h4>
            <h6>Developer</h6>
        </div>
        
        <div className="col-6 p-5">
            <p>
                I’m a B.Tech Computer Science student and aspiring MERN stack developer with a strong interest in building scalable web applications. I work with MongoDB, Express.js, React, and Node.js to create responsive, user-friendly full-stack projects. <br/><br/>
                I enjoy solving real-world problems through code and continuously improving my skills in modern web technologies. My goal is to grow as a developer by contributing to impactful projects and staying updated with the latest industry trends.
            </p>
        </div>
      </div>
    </div>
    );
 }
 
 export default Team;