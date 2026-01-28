import { useRef, useState } from "react";
import whitedigonalarw from "../assets/images/home/whitedigonalarw.svg";
import myvideo from "../assets/images/home/home-why-partner-video.mp4";
import "../assets/css/homevideosection.css";

const blocks = [
  {
    id: 0,
    title: "Our Group Company",
    desc: "Learn more about our group portfolio",
    linkurl:'http://localhost:3000/about',
    linktitle:'Learn More',
  },
  {
    id: 1,
    title: "Pantopath in Media",
    desc: "Newsroom and press media",
    linkurl:'',
    linktitle:'Newsroom and Press Media',
  },
  {
    id: 2,
    title: "Pantopath Gallery",
    desc: "Our past events",
    linkurl:'http://localhost:3000/gallery',
    linktitle:'View Events',
  },
];

export default function HeroSection() {
  const containerRef = useRef(null);
  const [activeBlock, setActiveBlock] = useState(null);
  const [clip, setClip] = useState(null);


  const handleEnter = (e, id) => {
    const container = containerRef.current.getBoundingClientRect();
    const block = e.currentTarget.getBoundingClientRect();

    setActiveBlock(id);
    setClip({
      top: block.top - container.top,
      left: block.left - container.left,
      width: block.width,
      height: block.height,
    });
  };

  const handleLeave = () => {
    setActiveBlock(null);
    setClip(null);
  };


  // const handleLeave = () => setClip(null);

  return (
    <section className="videohoversec topgap100">
      <div className="cust-container">
        <div className="videohoversec-inner">
          <div className="hero-left">
            <div className="videohover-left-iner">
              <p className="io-tag text-white">Pantopath Capital</p>
              <h5 className="common-sec-title text-white">Highlights of<br />our Group</h5>
            </div>
          </div>

          <div className="hero-right" ref={containerRef}>
            {/* SINGLE VIDEO */}
            <video
              className={`bg-video ${clip ? "active" : ""}`}
              autoPlay
              muted
              loop
              src={myvideo}
            // style={
            //   clip
            //     ? {
            //         clipPath: `inset(${clip.top}px ${
            //           containerRef.current.offsetWidth -
            //           (clip.left + clip.width)
            //         }px ${
            //           containerRef.current.offsetHeight -
            //           (clip.top + clip.height)
            //         }px ${clip.left}px)`,
            //       }
            //     : {}
            // }
            />

            {/* BLOCKS */}
            {blocks.map((b) => (
              <div
                key={b.id}
                className={`block ${activeBlock === b.id ? "hovered" : ""}`}
                onMouseEnter={(e) => handleEnter(e, b.id)}
                onMouseLeave={handleLeave}
              >
                <span className="line" />

                <div className="content">
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>

                <a href={b.linkurl} className="learn-more">{b.linktitle} <img src={whitedigonalarw}/></a>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

