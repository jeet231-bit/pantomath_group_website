import React, { useState, useMemo } from 'react'
import '../assets/css/shivamstyle.css'
import newsgirl from '../assets/images/newspaper/femalecropimg.webp'
import newsman from '../assets/images/newspaper/mancropimg.webp'
import newsgraph from '../assets/images/newspaper/graphcutimg.webp'
import down_def from '../assets/images/newspaper/news-default-download.svg'
import down_hov from '../assets/images/newspaper/news-hover-downld.svg'
import readmor_def from '../assets/images/newspaper/pressreleasereadmoredef.svg'
import readmor_hov from '../assets/images/newspaper/pressreleasereadmorehov.svg'

// pdfs 
import girlpdf from '../assets/files/newspaper/imagewithgirl.pdf'
import graphpdf from '../assets/files/newspaper/imagewithgraph.pdf'
import manpdf from '../assets/files/newspaper/imagewithman.pdf'

const newsData = [
    {
        id: 1,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        source: "VCIRCLE",
        date: "October 17, 2024",
        image: newsgirl,
        downloadFile: girlpdf
    },
    {
        id: 2,
        title: "QIP fundraising hits record high this year",
        source: "Business Standard",
        date: "December 20, 2024",
        image: newsman,
        downloadFile: manpdf

    },
    {
        id: 3,
        title: "SEBI's framework for MA&A transactions",
        source: "Moneycontrol",
        date: "January 5, 2025",
        image: newsgraph,
        downloadFile: graphpdf
    },
    {
        id: 4,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        source: "VCIRCLE",
        date: "October 17, 2024",
        image: newsgirl,
        downloadFile: girlpdf
    },
    {
        id: 5,
        title: "QIP fundraising hits record high this year",
        source: "Business Standard",
        date: "December 20, 2024",
        image: newsman,
        downloadFile: manpdf
    },
    {
        id: 6,
        title: "SEBI's framework for MA&A transactions",
        source: "Moneycontrol",
        date: "January 5, 2025",
        image: newsgraph,
        downloadFile: graphpdf
    }
]

const pressReleases = [
    {
        id: 1,
        title: "Philanthropist, Billionaire and serial entrepreneur Dr Kiran C Patel Acquired close to 50% stake in Axiom",
        source: "Pantomath Capital",
        date: "11/9/2021"
    },
    {
        id: 2,
        title: "Exxaro Tiles got listed on 16th Aug in main bourses of BSE and NSE",
        source: "Pantomath Capital",
        date: "8/16/2021"
    },
    {
        id: 3,
        title: "Skotch Special Award for SME Enablement Markets",
        source: "Pantomath Capital",
        date: "3/29/2019"
    }
]

const articles = [
    {
        id: 1,
        title: "Pantomath's Bharat Value Fund Strikes Third Local Bet In Two Months",
        source: "VCIRCLE",
        date: "October 17, 2024",
        image: newsgirl
    },
    {
        id: 2,
        title: "QIP fundraising hits record high this year",
        source: "Business Standard",
        date: "December 20, 2024",
        image: newsman
    },
    {
        id: 3,
        title: "SEBI's framework for MA&A transactions",
        source: "Moneycontrol",
        date: "January 5, 2025",
        image: newsgraph
    }
]


const Pantonews = () => {
    const [month, setMonth] = useState('')
    const [year, setYear] = useState('')
    // for tabs 
    const [activeTab, setActiveTab] = useState("press")


    const getFileExtension = (fileUrl) => {
        return fileUrl.split('.').pop()
    }

    const formatFileName = (name) => {
        return name.replace(/[^a-z0-9]/gi, '_').toLowerCase()
    }

    // download button functionality 
    const handleDownload = (fileUrl, fileName) => {
        const link = document.createElement('a')
        link.href = fileUrl
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }




    // 🔹 Date-wise filtered news
    const filteredNews = useMemo(() => {
        return newsData.filter(item => {
            const newsDate = new Date(item.date)
            const matchMonth = month ? newsDate.getMonth() + 1 === Number(month) : true
            const matchYear = year ? newsDate.getFullYear() === Number(year) : true
            return matchMonth && matchYear
        })
    }, [month, year])

    return (
        <>
            <section className="innerbannercontactus innerbanpantonews first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Newsroom</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item"><a href="/">Home</a></li>
                            <li className="breadcrumb-item">Newsroom</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className='pantonews-firstsec topgap100'>
                <div className='cust-container'>
                    <div className='pantonews-firstsec-wrapper'>
                        <h2 class="common-sec-title">Pantomath in News</h2>
                        <div className='pantonews-newsfilter'>
                            <select value={month} onChange={(e) => setMonth(e.target.value)}>
                                <option value="">Month</option>
                                <option value="1">January</option>
                                <option value="2">February</option>
                                <option value="3">March</option>
                                <option value="4">April</option>
                                <option value="5">May</option>
                                <option value="6">June</option>
                                <option value="7">July</option>
                                <option value="8">August</option>
                                <option value="9">September</option>
                                <option value="10">October</option>
                                <option value="11">November</option>
                                <option value="12">December</option>
                            </select>

                            <select value={year} onChange={(e) => setYear(e.target.value)}>
                                <option value="">Year</option>
                                <option value="2024">2024</option>
                                <option value="2025">2025</option>
                            </select>

                        </div>
                    </div>
                </div>
            </section>

            {/* News Cards */}
            <section className="pantonews">
                <div className="cust-container">
                    <div className="pantonews-grid">
                        {filteredNews.length > 0 ? (
                            filteredNews.map(item => (
                                <div className="pantonews-card" key={item.id}>
                                    <div className="pantonews-card-img">
                                        <img src={item.image} alt={item.title} />
                                    </div>

                                    <div className="pantonews-card-content">
                                        <div className="news-date-down">
                                            <div>Article
                                                <span className="news-date">
                                                    {item.date}
                                                </span>
                                            </div>
                                            <div className='news-downldimg'
                                                onClick={() =>
                                                    handleDownload(
                                                        item.downloadFile,
                                                        `${formatFileName(item.title)}.${getFileExtension(item.downloadFile)}`
                                                    )
                                                }>
                                                <img className='news-default-downldimg' src={down_def} />
                                                <img className='news-hover-downldimg' src={down_hov} />
                                            </div>
                                        </div>
                                        <h3>{item.title}</h3>
                                        <p>Published on: {item.source}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="no-data">No news found</p>
                        )}
                    </div>
                </div>
            </section>


            {/* changing tab sections  */}

            <section className='bottomgap100 topgap100'>
                <div className="cust-container">
                    <div className="news-tabs">
                        <button
                            className={activeTab === "press" ? "active" : ""}
                            onClick={() => setActiveTab("press")}
                        >
                            Press Releases
                        </button>

                        <button
                            className={activeTab === "articles" ? "active" : ""}
                            onClick={() => setActiveTab("articles")}
                        >
                            Articles
                        </button>
                    </div>

                    <div className="pantonews-grid">
                        {activeTab === "press" &&
                            pressReleases.map(item => (
                                <div className="press-card" key={item.id}>
                                    <span className="press-date">{item.date}</span>
                                    <p className='press-release-card-title'>{item.title}</p>
                                    <p className='publishedby'>Published by: {item.source}</p>
                                    <a className='learn-more press-rel-learnmor' href="#">Read More
                                        <img src={readmor_def} className='press-rel-read-def' />
                                        <img src={readmor_hov} className='press-rel-read-hov' />
                                    </a>
                                </div>
                            ))}

                        {activeTab === "articles" &&
                            articles.map(item => (
                                <div className="pantonews-card" key={item.id}>
                                    <div className="pantonews-card-img">
                                        <img src={item.image} alt={item.title} />
                                    </div>

                                    <div className="pantonews-card-content">
                                        <div className="news-date-down">
                                            <div>
                                                Article <span className="news-date">{item.date}</span>
                                            </div>
                                        </div>

                                        <h3>{item.title}</h3>
                                        <p>Published on: {item.source}</p>
                                    </div>
                                </div>
                            ))}
                    </div>


                </div>
            </section>

        </>
    )
}

export default Pantonews
