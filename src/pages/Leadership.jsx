import React from 'react'
import { useState } from 'react';
import diagnalarw from "../assets/images/home/brandclrdiagonalarw.svg";
import linkdin from '../assets/images/leadership/linkedinicn.svg';
import closeicn from '../assets/images/leadership/closeicn.svg';
import mahavir from '../assets/images/leadership/mahavir.webp';
import madhu from '../assets/images/leadership/madhu.webp';
import ambreesh from '../assets/images/leadership/ambrish.webp';
import { Grid, Modal, Box } from '@mui/material'
import '../assets/css/leaders.css'


const Leaders = () => {

  const leaders = [
    {
      id: 'mahavir',
      name: 'Mahavir Lunawat',
      title: 'Group Founder & Managing Director',
      desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
      img: mahavir,
      linkedin: '#'
    },
    {
      id: 'madhu',
      name: 'Madhu Lunawat',
      title: 'Co-Founder & Executive Director',
      desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
      img: madhu,
      linkedin: '#'
    },
    {
      id: 'ambareesh',
      name: 'Ambareesh Baliga',
      title: 'Independent Director',
      desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
      img: ambreesh,
      linkedin: '#'
    },
    {
      id: 'mahavir',
      name: 'Mahavir Lunawat',
      title: 'Group Founder & Managing Director',
      desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
      img: mahavir,
      linkedin: '#'
    },
    {
      id: 'madhu',
      name: 'Madhu Lunawat',
      title: 'Co-Founder & Executive Director',
      desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
      img: madhu,
      linkedin: '#'
    },
    {
      id: 'ambareesh',
      name: 'Ambareesh Baliga',
      title: 'Independent Director',
      desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
      img: ambreesh,
      linkedin: '#'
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
