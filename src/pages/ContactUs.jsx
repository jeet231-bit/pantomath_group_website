import React, { useState } from "react";
import {
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiUser,
  FiThumbsUp,
} from "react-icons/fi";
import imgcontact from "../assets/images/Contactus/imgcontact.png";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
    accept: false,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};

    if (!form.name.trim()) temp.name = "Name is required";
    if (!form.email.trim()) temp.email = "Email is required";
    if (!form.phone.trim()) temp.phone = "Phone number is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert("Form submitted successfully!");
  };

  const contactItems = [
    {
      icon: <FiPhoneCall />,
      title: "Call Us Anytime",
      desc: "9876543210",
    },
    {
      icon: <FiMail />,
      title: "E-mail Us",
      desc: "info@pantamathgroup.com",
    },
    {
      icon: <FiMapPin />,
      title: "Our Locations",
      desc: (
        <>
          {" "}
          <div className="desccontent">
            <span>
              <strong className="textcolor1">Corporate Headquarters</strong>
            </span>
            <br />
            <span>
              <strong className="textcolor1">Pantomath Nucleus House</strong>
            </span>
            <br />
            <span>Saki Vihar Road, Andheri (East)</span>
            <br />
            <span>Mumbai 400072, India</span>
            <br />
            <span>Phone: (022) 6194 6700</span>
            <br />
            <span>Email: info@pantomathgroup.com</span>
            <br />
            <p>
              <span>
                <p className="textcolor2">Pantomath Capital Advisors</p>
              </span>
            </p>
            <p>
              <span>
                6 Maker Chamber Nariman Point Mumbai,
                <br /> Maharashtra 400021
              </span>
            </p>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <section className="innerbannercontactus">
        <div className="cust-container">
          {/* <div className="banner-title-outer"> */}
          <div className="banniner-title">
            <h1>Contact Us</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Contact Us</li>
            </ul>
          </div>
          {/* </div> */}
        </div>
      </section>

      <section>
        <div className="slide-content-wrapper invbankbac">
          <div className="left-col">
            <div className="left-col-inner mainconta">
              <h1 className="headingcontent">
                End-to-End Execution <br /> Professional Teams
              </h1>
              <p>
                We're here to support your investment, advisory, technology, and <br />
                partnership needs. <br /> Reach out to us for inquiries, collaborations
                or to join our network.
              </p>
            </div>
          </div>
          <div className="right-col newAbout mygraph">
            <img src={imgcontact} alt="slide visual" />
          </div>
        </div>
      </section>

      <section className="contact-form">
        <div className="cust-container">
          <div className="contact-wrapper">
            <div className="contact-container">
              {/* LEFT SECTION */}
              <div className="left-section">
                {contactItems.map((item, index) => (
                  <div className="contact-item" key={index}>
                    <div className="icon-wrapper">
                      <span className="icon-bg"></span>
                      <span className="icon">{item.icon}</span>
                    </div>
                    <div>
                      <h3 className="textcolor">{item.title}</h3>
                      <p className="textpink">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* RIGHT SECTION — FORM */}
              <div className="form-section">
                <p className="subtitle">CONTACT US</p>
                <h2 className="title">Get In Touch With Us</h2>

                <form onSubmit={handleSubmit}>
                  {/* ROW 1 */}
                  <div className="form-row two-col">
                    <div className="form-group half">
                      <input
                        type="text"
                        placeholder="Enter Name*"
                        value={form.name}
                        className={errors.name ? "error" : ""}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                      />
                      <FiUser className="input-icon" />
                      {errors.name && (
                        <span className="error-text">{errors.name}</span>
                      )}
                    </div>

                    <div className="form-group half">
                      <input
                        type="email"
                        placeholder="Enter Email*"
                        value={form.email}
                        className={errors.email ? "error" : ""}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                      />
                      <FiMail className="input-icon" />
                      {errors.email && (
                        <span className="error-text">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  {/* ROW 2 */}
                  <div className="form-row two-col">
                    <div className="form-group half">
                      <select
                        value={form.subject}
                        onChange={(e) =>
                          setForm({ ...form, subject: e.target.value })
                        }
                      >
                        <option value="">Your Subject</option>
                        <option value="Bangla">Bangla</option>
                        <option value="Arabic">Arabic</option>
                        <option value="China">China</option>
                      </select>
                    </div>

                    <div className="form-group half">
                      <input
                        type="text"
                        placeholder="Enter Number*"
                        value={form.phone}
                        className={errors.phone ? "error" : ""}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                      />
                      <FiPhoneCall className="input-icon" />
                      {errors.phone && (
                        <span className="error-text">{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <textarea
                      placeholder="Write a short message..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                    ></textarea>
                  </div>

                  <label className="checkbox">
                    <input
                      type="checkbox"
                      checked={form.accept}
                      onChange={(e) =>
                        setForm({ ...form, accept: e.target.checked })
                      }
                    />
                    <span>I accept all terms & conditions.</span>
                  </label>

                  <button className="submit-btn" type="submit">
                    <FiThumbsUp /> Submit Now
                  </button>
                </form>
              </div>
            </div>

            {/* MAP */}
            <div className="map-wrapper">
              {/* <iframe
                            title="map"
                            className="map"
                            src="https://www.google.com/maps/embed?pb=!1m18..."
                            loading="lazy"
                        ></iframe> */}

              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.718188405663!2d72.88766737520653!3d19.120015082093737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b61f240319b9%3A0xd4baa2efa96b3283!2sPantomath%20Nucleus%20House!5e0!3m2!1sen!2sin!4v1747220793740!5m2!1sen!2sin"
                width="100%"
                height="500"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                class="rounded-lg w-full saturate-0"
                className="map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
