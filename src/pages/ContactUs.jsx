import React, { useState } from "react";
import {
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiUser,
  FiThumbsUp,
} from "react-icons/fi";
import imgcontact from "../assets/images/Contactus/contacete.webp";
import callicn from "../assets/images/Contactus/callicn.svg";
import mailicn from "../assets/images/Contactus/mailicn.svg";
import locaicn from "../assets/images/Contactus/locaicn.svg";
import formperson from "../assets/images/Contactus/formperson.svg";
import formcall from "../assets/images/Contactus/formcall.svg";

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

  return (
    <>
      <section className="innerbannercontactus first-section">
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

      <section className="innerpage-des-blk topgap100 lightpinkbg">
        <div className="cust-container">
          <div className="slide-content-wrapper">
            <div className="left-col">
              <div className="left-col-inner">
                <h2 className="common-sec-title">
                  End-to-End Execution<br /> Professional Teams
                </h2>
                <p className="comon-desc">We're here to support your investment, advisory, technology, and partnership needs.<br />
                  Reach out to us for inquiries, collaborations or to join our network.</p>
              </div>
            </div>
            <div className="right-col">
              <img src={imgcontact} alt="slide visual" />
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form topgap100">
        <div className="cust-container">
          <div className="contact-wrapper">
            <div className="contact-container">
              {/* LEFT SECTION */}
              <div className="left-section lightpinkbg">
                <div className="contact-item">
                  <div className="icon-wrapper">
                    <span><img src={callicn} alt="" /></span>
                  </div>
                  <div className="contact-desc-items">
                    <h3>Call Us Anytime</h3>
                    <a href="tel:+919876543210" className="brandcolor">9876543210</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-wrapper">
                    <span><img src={mailicn} alt="" /></span>
                  </div>
                  <div className="contact-desc-items">
                    <h3>Mail Us On</h3>
                    <a href="mailto:Info@pantomathgroup.com" className="brandcolor">Info@pantomathgroup.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-wrapper">
                    <span><img src={locaicn} alt="" /></span>
                  </div>
                  <div className="contact-desc-items">
                    <h3>Our Locations</h3>
                    <p className="brandcolor">Global Headquarters<br />
                      Pantomath Nucleus House</p>
                    <p>Saki Vihar Road, Andheri (East) Mumbai 400072, India<br />Phone: (022) 6194 6700<br /> Email: info@pantomathgroup.com</p>
                    <p className="brandcolor">Pantomath Capital Advisors<br />
                      Pantomath Nucleus House</p>
                    <p>6 Maker Chamber Nariman Point Mumbai,<br /> Maharashtra 400021</p>
                  </div>
                </div>
              </div>

              {/* RIGHT SECTION — FORM */}
              <div className="form-section">
                <p className="brandcolor">CONTACT US</p>
                <h2 className="brandcolor">Get In Touch With Us</h2>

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
                      {/* <FiUser className="input-icon" /> */}
                      <img src={formperson}/>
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
                      {/* <FiMail className="input-icon" /> */}
                      <img src={mailicn}/>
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
                      {/* <FiPhoneCall className="input-icon" /> */}
                      <img src={formcall}/>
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
                     Submit Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form topgap100 bottomgap100">
        <div className="cust-container">
          <div className="map-wrapper">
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
      </section>
    </>
  );
};

export default ContactUs;
