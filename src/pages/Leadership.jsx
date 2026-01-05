import React from 'react'
import '../assets/css/leaders.css'
import mahavir from '../assets/images/about/mahaveer.png'
import madhu from '../assets/images/about/madhu.png'
import ambreesh from '../assets/images/about/ambareesh.png'
import diagnalarw from '../assets/images/about/diagnalarw.png'
import linkdin from '../assets/images/about/linekdin.png'

const Leaders = () => {

  const leaders = [
    {
      no: 1,
      name: "Mahavir Lunawat",
      title: "Group Founder & Managing Director",
      img: mahavir,
      linkedin: "#"
    },
    {
      no: 2,
      name: "Madhu Lunawat",
      title: "Co-Founder & Executive Director",
      img: madhu,
      linkedin: "#"
    },
    {
      no: 3,
      name: "Ambareesh Baliga",
      title: "Independent Director",
      img: ambreesh,
      linkedin: "#"
    },
    {
      no: 1,
      name: "Mahavir Lunawat",
      title: "Group Founder & Managing Director",
      img: mahavir,
      linkedin: "#"
    },
    {
      no: 2,
      name: "Madhu Lunawat",
      title: "Co-Founder & Executive Director",
      img: madhu,
      linkedin: "#"
    },
    {
      no: 3,
      name: "Ambareesh Baliga",
      title: "Independent Director",
      img: ambreesh,
      linkedin: "#"
    },

  ]
  return (
    <>
      <section className="myleaderinnerbanner">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>About Us</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home | </a></li>
              <li className="breadcrumb-item">About Us |</li>
              <li className="breadcrumb-item">Leadership</li>
            </ul>
          </div>
        </div>
      </section>
      <div className='leaders-containers'>
        <div className="leaders-card-container">
          {
            leaders.map((person, i) => {
              return <div className={`leaderscard leaderscard${person.no}`} key={i}>
                <div className="leader-desc">
                  <div className='leadnameandlinkedin'>
                    <h3>
                      {person.name}
                      <img src={diagnalarw} alt="diagnal" />
                    </h3>
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leader-linkedin"
                    >
                      <img
                        src={linkdin}
                        alt="LinkedIn"
                        className="linkedin-icon"
                      />
                    </a>

                  </div>
                  <p>{person.title}</p>

                </div>
              </div>
            })
          }



        </div>

      </div>
    </>
  )
}

export default Leaders
