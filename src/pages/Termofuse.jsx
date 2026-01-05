import React from 'react'
import "swiper/css";
import "swiper/css/navigation";
import '../assets/css/myfinalecss.css'
import graph from '../assets/images/termofuse/banner.png'

const Termofuse = () => {

    return (
        <>
            <section className="myinnerbannerterm">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Term of use</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item"><a href="/">Home</a></li>
                            <li className="breadcrumb-item"><a href="/terms">term of use</a></li>
                        </ul>
                    </div>
                </div>
            </section>

            <section>
                <div className="mytermscontainer">
                    <p className='mytermspara'>These Terms of Use (“Agreement”) govern your use of this website operated by Pantomath Group ("Pantomath", "we", "us", or "our"). By accessing or using our website, you agree to be bound by this Agreement and our Privacy Policy. If you do not agree, please do not use the site.</p>

                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            1. Use of Website
                        </h1>
                        <p className='mytermsinnerpara'>
                            This website is intended solely for informational purposes and for non-commercial use by users interested in Pantomath’s products and services. You may not modify, copy, distribute, transmit, display, or exploit any part of this website for any commercial purpose without prior written consent.
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            2. Intellectual Property
                        </h1>
                        <p className='mytermsinnerpara'>
                            All content including text, images, logos, graphics, trademarks, and software is the property of Pantomath or its licensors and is protected under Indian laws. Unauthorized use or reproduction is strictly prohibited.
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            3. User Conduct
                        </h1>
                        <p className='mytermsinnerpara'>
                            <ul>
                                <li>
                                    You agree not to misuse the website or interfere with its security.
                                </li>

                                <li>
                                    You shall not transmit any malware, spam, or unauthorized advertisements.
                                </li>

                                <li>
                                    You must not impersonate any person or falsely represent your affiliation.
                                </li>
                            </ul>
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            4. Disclaimers
                        </h1>
                        <p className='mytermsinnerpara'>
                            While we strive for accuracy, the content on the site may not always be complete or up to date. Pantomath does not guarantee the accuracy or reliability of any information provided. All use of the site is at your own risk.
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            5. Limitation of Liability
                        </h1>
                        <p className='mytermsinnerpara'>
                            Under no circumstances shall Pantomath be liable for any direct, indirect, or incidental damages resulting from your use or inability to use the website, even if we were advised of such possibilities.
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            6. External Links
                        </h1>
                        <p className='mytermsinnerpara'>
                            The website may contain links to third-party websites. We are not responsible for the content, policies, or practices of these websites. Use of third-party sites is at your own discretion
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            7. Modifications
                        </h1>
                        <p className='mytermsinnerpara'>
                            Pantomath reserves the right to modify or update these Terms of Use at any time. Your continued use of the website after changes indicates your acceptance of those changes.
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            8. Governing Law
                        </h1>
                        <p className='mytermsinnerpara'>
                            This Agreement is governed by the laws of India. Any dispute arising out of or in connection with this Agreement shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
                        </p>
                    </div>
                    <div className='mydivcontterms'>
                        <h1 className='mytermshead'>
                            9. Contact Us
                        </h1>
                        <p className='mytermsinnerpara'>
                            For any queries or concerns regarding these terms, please contact us at info@pantomathgroup.com.
                        </p>
                    </div>
                </div>
            </section>

            <div className="slide-content-wrapper invbankbac">
            </div>




        </>
    )
}
export default Termofuse;