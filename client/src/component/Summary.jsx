import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion';
import { ArrowRight, UserSearch } from 'lucide-react';
import axios from "axios"
import '../styles/SummaryStyle.css'
import { useNavigate } from 'react-router-dom';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};


export default function Summary({user}) {
    const [summaries, setSummaries] = useState([]);
    const [loading, setLoading] = useState()
    const [error, setError] = useState("")

    useEffect(()=>{
        const fetchSummaries = async ()=>{
            try{
                
                const res = await axios.get(`http://localhost:5000/api/Upload/Profile/${user._id}`);
                setSummaries(res.data.summaries);
                               
            }catch(err){
                console.error(err);
               

            }finally{
                setLoading(false);
            }
        }
        fetchSummaries();
    }, [user]);

  return (
    <motion.section
      className="Summaries-section"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <div className="Summaries-container">
        <motion.h2
          className="Summaries-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🚧 Summaries:
        </motion.h2>

        <div className="Summaries-grid">
          {summaries.map((summary, index) => (
            <motion.div
              key={index}
              className="Summaries-card"
              variants={item}
            >
              
              <h3 className="Summaries-title">{index}</h3>
              <p className="Summaries-description">{summary}</p>
              
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
