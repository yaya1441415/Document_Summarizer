import React, { useEffect, useState } from 'react'
import axios from "axios"
import "../styles/Dashboard.css"
import Navbar from './Navbar';


function SummaryPopup({summary, onSave, onClose}){
    return(
        <div className='modal-overlay' onClick={onClose}>
            <div className='modal-content' onClick={e => e.stopPropagation()}>
                <h2>Summary</h2>
                <p>{summary}</p>
                <button className='save-btn' onClick={onSave}>Save</button>
                <button className='close-btn' onClick={onClose}>Close</button>
            </div>
        </div>
    )
}



function Dashboard({user}) {

    const [file, setFile] = useState(null);
    const [dragActive, setDragActive] = useState(false)
    const [summary, setSummary] = useState("");
    const [showPopup, setShowPopup] = useState(false)
    
    console.log(user)

   

    
    const handleSave = async () =>{
        if(!summary){
            return alert("No Summmary!")
        }
        
        const response = await axios.post("http://localhost:5000/api/Upload/Profile",{
            _id:user._id,
            text: summary
        })

        alert(response.data.message)
        setShowPopup(false)
    }

    const handleChange = (e) => {
        
        const File = e.target.files[0];

        if(File && File.name.endsWith(".docx") ){
            
            setFile(File);
            console.log("File neame: " , File.name)

        }else{
            alert("File is not uploaded.")
        }
    };

    const handleUpload = async () =>{
        if(!file) return alert("Please Select a file.");

        const form = new FormData();
        form.append("doc", file)

        try{
            const res = await axios.post("http://localhost:5000/api/Upload/Summary", form, {
                headers: {
                    'Content-Type' : 'multipart/form-data',
                },
            });
            setSummary(res.data.summary);
            console.log("Response from server:", res.data);

            setShowPopup(true)
            alert("upload Succesasful")
            
        }catch(err){
            alert("upload failed")
            console.log(err);
        }

    }
    
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if(e.type === 'dragenter' || e.type === "dragover"){
            setDragActive(true);
        }else if(e.type === 'dragleave'){
            setDragActive(true);
        }
    }


    const hasndleDrop = (e) => {
        
        e.preventDefault();
        e.stopPropagation();

        setDragActive(false);

        if(e.dataTransfer.files && e.dataTransfer.files[0]){
            const file = e.dataTransfer.files[0];
            handleChange({target: {files:[file]}});
        }
    };

    

  return (
    <>
    <div className= 'welcom'>{`Welcome ${user.username}`}</div>
    <div className='page-container'>
        

        
        
         

        
        <div
            className={`drag-drop-area ${dragActive ? 'active' : ''}`}
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={hasndleDrop}
        >
            <p className='instruction'><strong>Drag & drop your .docx file here or click to upload</strong></p>
            <input
                className='input'
                type='file'
                accept='.docx'
                onChange={handleChange}
                style={{display: 'none'}}
                id='upload-input'
            />

            <label htmlFor="upload-input" className="button_input">Choose File:</label>
            <p>{file ? file.name : 'no File Selected'}</p>
            <button className='button_input' onClick={handleUpload}>Upload</button>
        </div>
        {showPopup && (
            <>
            {console.log("summary state:", summary)}
            <SummaryPopup
                summary={summary}
                onSave = {handleSave}
                onClose={()=>setShowPopup(false)}
            />
            </>
        )}
        
       
    </div>
    </>
  )
}

export default Dashboard
