import React from 'react';
import './Connect.css';  // links the spcecific CSS file
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Connect(){
    // array storing your links so we don't have to write HTML multiple times

    const socialLinks = [
        {name:"Instagram", url: "https://www.instagram.com/tata.divyanshu/?hl=en", icon: <FaInstagram />},
        {name: "Github", url: "https://github.com/divyanshutata09/", icon: <FaGithub />},
        {name:"LinkedIn", url:"https://www.linkedin.com/in/divyanshu-tata/", icon: <FaLinkedin />}
    ];

    return(
        // the main wrapper for this section
        <section className="connect-section">
            <h2>Let's Connect</h2>
            {/*Container to hold all the buttons*/}
            <div className="links-container">
                {/*Loop through the socialLinks*/}
                {socialLinks.map((link,index) => (
                    <a 
                    key = {index}  // required by react to track list items
                    href={link.url} // sets the destination URL
                    target="_blank" // forces the link to open in a new tab
                    rel="noreferrer" //security best practice for external links
                    className="link-btn" //connects to our CSS button styles
                    >
                        {/*Render the logo right next to the name*/}
                        <span className="icon-wrapper">{link.icon}</span>
                        {link.name}   
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Connect; // makes this block available to App.jsx
