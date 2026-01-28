import React from 'react'
import { useState } from 'react';
import diagnalarw from "../assets/images/home/brandclrdiagonalarw.svg";
import linkdin from '../assets/images/leadership/linkedinicn.svg';
import closeicn from '../assets/images/leadership/closeicn.svg';
import mahavir from '../assets/images/leadership/mahavir.webp';
import madhu from '../assets/images/leadership/madhu.webp';
import ambreesh from '../assets/images/leadership/ambrish.webp';
import suresh from '../assets/images/leadership/suresh.webp';
import pndarik from '../assets/images/leadership/pndarik.webp';
import krishankumar from '../assets/images/leadership/krishankumar.webp';

import { Grid, Modal, Box } from '@mui/material'


const Leaders = () => {

  const leaders = [
    {
      id: 'mahavir',
      name: 'Mahavir Lunawat',
      title: 'Group Founder & Managing Director',
      desc: 'A seasoned investment banker and corporate strategist with over 25 years of experience, Mr. Lunawat is a gold medalist FCS, CFA (ICFAI), and CFA Level II (AIMR US). Having led marquee IPOs and complex M&A mandates, he has worked with ITC, RIL, and PwC. He currently serves as Chairman of the Association of Investment Bankers of India (AIBI) and is an advisor to SEBI and various capital market committees.',
      img: mahavir,
      linkedin: 'https://www.linkedin.com/in/mahavir-lunawat-487b651/'
    },
    {
      id: 'madhu',
      name: 'Madhu Lunawat',
      title: 'Co-Founder & Executive Director',
      desc: 'A visionary leader with cross-functional expertise in corporate finance, merchant banking, and asset reconstruction, Ms. Lunawat has driven multiple record-breaking IPOs and co-promoted Asit C. Mehta Financial Services Ltd. She is also the Founder & CIO of Bharat Value Fund and has led India’s only listed SME Fund. Former CFO at Edelweiss ARC, she is passionate about empowering underrepresented entrepreneurs.',
      img: madhu,
      linkedin: 'https://www.linkedin.com/in/madhu-lunawat-1a3b719/'
    },
    {
      id: 'ambareesh',
      name: 'Ambareesh Baliga',
      title: 'Independent Director',
      desc: 'Mr. Ambareesh Baliga has over 35 years of experience in Wealth Management, Fund Management, Corporate Advisory, Retail Finance & Stock Broking. In the past he has been associated with reputed firms such as Kotak, Karvy, Way2Wealth &, Edelweiss. Mr. Baliga is acknowledged for his acumen and deep understanding of the capital market.',
      img: ambreesh,
      
    },
    {
      id: 'krishan Kumar',
      name: 'Krishan Kumar Jalan ',
      title: 'Independent Director',
      desc: 'Mr. Krishan Kumar Jalan, IAS (Retd.), has over 35 years of experience and has served at various senior positions with distinction. Mr. Jalan, retired as Principal Secretary, Govt. of India, Ministry of Micro, Small and Medium Enterprises. Before that Mr. Jalan held various positions such as Central Provident Fund Commissioner, Additional Chief Secretary to the Government of Haryana, Administrative Secretary of departments of Public Works & Architecture, Town and Country Planning, Urban Estate, Urban Local Bodies and Irrigation. Also, Mr. Jalan has worked in Govt. of India as Director and Joint Secretary in the Ministry of Textiles and Secretary General of the Apparel Export Promotion Council and was instrumental in construction of Apparel Mart at Gurgaon.',
      img: krishankumar,
    
    },
    {
      id: 'pundarik',
      name: 'Pundarik Sanyal ',
      title: 'Independent Director',
      desc: 'Mr. Pundarik Sanyal is an Independent Director on the Board of Asit C. Mehta Financial Services Limited since 31st July 2014. He has completed his graduation in B.Sc. Tech. with experience of more than 34 Years in general banking in India and abroad. Mr. Pundarik Sanyal was Chief Executive of Bank’s operation posted in Kenya, also served as Managing Director of a Lending and Investment NBFC which was under CAG audit and was also a holding company for a Primary dealer in G-Sec and a Commodity brokingcompany. Over the years, Mr. Pundarik Sanyal has worked on various products, services, channels, and functions. He is also engaged with Ashapura International Limited, Ashapura Minechem Limited, Ashapura Perfoclay Limited, Orient Advanced Materials Private Limited, as non-executive Director.',
      img: pndarik,
      
    },
    {
      id: 'suresh',
      name: 'Suresh Kumar Jain ',
      title: 'Independent Director',
      desc: 'Mr. Suresh Kumar Jain is an Independent Director of ACMIIL, He holds a bachelors degree in science (honors), Masters in Economics, and Diploma in Personnel Management & Labour Welfare. Suresh Kumar Jain is a certified associate of the Indian Institute of Bankers with experience of a banker for over 36 years and was a General Manager of Bank of India. Mr. Suresh Kumar Jain was selected by Government of India as Executive Director of Union Bank of India and retired in May 2014. Mr. Suresh Kumar Jain has experience in dealing in credit and foreign exchange, with stints in London and Hong Kong. Mr. Suresh Kumar Jain has also served as an independent Director in Fino Payments Bank Limited from September 2019 to January 2024. At present Mr. Suresh Kumar Jain holds Directorship in Anand Rathi Global Finance Limited and IFCI Factors Limited (a Government of India Undertaking) as an Independent Director.',
      img: suresh,
    
    },
  ]
  const [open, setOpen] = useState(false)
  const [selectedLeader, setSelectedLeader] = useState(null)

  const handleOpen = (leader) => {
    setSelectedLeader(leader)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setSelectedLeader(null)
  }

  return (
    <>

      <section className="innerbannercontactus leadership-page-sec first-section">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Leadership</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item"><a href="/about">About Us</a></li>
              <li className="breadcrumb-item">Leadership</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="leaders-cardsec topgap100 bottomgap100">
        <div className="cust-container">
          {/* <Grid container spacing={1}> */}
          <div className="leader-card-grid">
            {leaders.map(person => (
              // <Grid
              //   item
              //   key={person.id}
              //   xs={12}
              //   sm={6}
              //   md={4}
              // >
              <div className="leaderscard" onClick={() => handleOpen(person)} style={{ cursor: 'pointer' }}>
                <div className="leader-prof-image">
                  <img
                    src={person.img}
                    alt={person.name}
                    className="leader-image"
                  />
                </div>
                <div className="leader-desc">
                  <div className="leadnameandlinkedin">
                    <h3>
                      {person.name}
                      <img src={diagnalarw} alt="" />
                    </h3>

                    {person.linkedin && (
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="leader-linkedin"
                      >
                        <img src={linkdin} alt="LinkedIn" />
                      </a>
                    )}
                  </div>

                  <p>{person.title}</p>
                </div>
              </div>
              // </Grid>
            ))}
            {/* </Grid> */}
          </div>
        </div>
      </section>

      <Modal open={open} onClose={handleClose}>
        <Box
          className="leadership-modalbox"
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            // width: { xs: '90%', sm: 500 },
            bgcolor: 'background.paper',
            borderRadius: 3,
            boxShadow: 24,
            p: 3,
            outline: 'none'
          }}
        >
          <div className="leader-modal-closebtn">
            <button className='leadermodalclose-btn' onClick={handleClose}>
              <img src={closeicn} />
            </button>
          </div>


          {selectedLeader && (
            <div className='leader-modal-container'>
              <div className="leader-modal-per-imag">
                <img
                  src={selectedLeader.img}
                  alt={selectedLeader.name}
                  className='leader-modal-image'
                />
              </div>
              <div className='leader-modal-content'>
                <div className='leader-modal-header'>
                  <div className='leader-modal-title'>
                    <h2>{selectedLeader.name}</h2>
                    <span>{selectedLeader.title}</span>
                  </div>
                  <div>
                    {selectedLeader.linkedin && (
                      <a
                        href={selectedLeader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="leader-linkedin"
                      >
                        <img src={linkdin} alt="LinkedIn" />
                      </a>
                    )}
                  </div>
                </div>
                <p>{selectedLeader.desc}</p>
              </div>
            </div>
          )}
        </Box>
      </Modal>

    </>
  )
}

export default Leaders
