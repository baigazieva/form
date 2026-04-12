
"use client" 
import '../globals.css'; // Update this to the correct path for your CSS file
import React, {useState, useEffect} from 'react';

interface InputForm {
  name: string;
  email: string;
  topic: string;
  message: string;
}


interface Errors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}
const inputValues = {
  name: "",
  email: "",
  topic: "",
  message: ""

}

function ContactPage() {

 

const [inputForm, setInputForm] = useState<InputForm>(inputValues)
const [errors, setError] = useState<Errors>({})
const [topics, setTopics] = useState<string[]>([])

const [submissions, setSubmission] = useState<InputForm[]>([])

useEffect(() => {
  async function fetchTopics() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
      const data = await res.json();
      console.log(data)
      setTopics(data.map((item: {title: string}) => item.title));
    } catch(err){
      console.error("fetch failed")
    }
  
  } 

  fetchTopics()
}, []);

const handleChange = (e:  React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>{
    const {name, value} = e.target
    setInputForm((prev )=> ({...prev, [name]: value}))
}

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const validateErrors = validate()
  setError(validateErrors)

  if(Object.keys(validateErrors).length > 0) return

  // send to API route!
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inputForm)
  })

  const result = await res.json()
  console.log("API response:", result)

  // update submissions list
  setSubmission(prev => [...prev, inputForm])
  setInputForm(inputValues)
  setError({})
}

const  validate = () =>{
  const error: Errors = {}
  const { name, email, topic, message } = inputForm;
  if(!name.trim() )  error.name = "name required"
    if(!email.trim() )  error.email = "email required"
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputForm.email))
    error.email = "enter a valid email"
     if(!topic.trim() )  error.topic = "topic required"
      if(!message.trim() || message.length < 10 )  error.message = "message at least 10 chars"

      return error
}
const isDisabled =
  !inputForm.name.trim() ||
  !inputForm.email.trim() ||
  !inputForm.topic.trim() ||
  !inputForm.message.trim()


  return (
    <div className="container">
      <h2>Contact Form </h2>
     <form onSubmit={handleSubmit}> 
  <div>
    <label>Your Name</label>
    <input  name="name" type="text" placeholder="Enter your name" value={inputForm.name} onChange={handleChange} aria-describedby="nameError"/>
    <div style={{ color: "red" }}> {errors.name} </div>
  </div>

  <div>
    <label >Your Email</label>
    <input name="email" type="email" placeholder="Enter your email" value={inputForm.email} onChange={handleChange}/>
    <div style={{ color: "red" }}> {errors.email} </div>
  </div>

  <div>
    <label>Select topic</label>

    <select  name="topic" value={inputForm.topic} onChange={handleChange}>
    <option value="">Select a topic</option>

    {topics.map((title, index) =>(
      <option key={index} >{title}</option>

       
    ))}
    </select>
     <div style={{ color: "red" }}>{errors.topic}</div>
  </div>

  <div>
    <label>Message</label>
    <textarea
      name="message"
      placeholder="Enter your message"
      value={inputForm.message}
      onChange={handleChange}
      />
    
        <div style={{ color: "red" }}> {errors.message} </div>
      
    
  </div>
  <button type="submit" disabled={isDisabled}>Submit</button>
 
</form>
<ul>
          {submissions.map((lists, index) => (
            <li key={index} style={{ 
              whiteSpace: "nowrap",  
              overflow: "hidden",    
              textOverflow: "ellipsis" 
              }}>
              {lists.name}  {lists.email}  {lists.topic} {lists.message}
            </li>
          ))}
          </ul>

      </div>
  ) 
};

export default ContactPage;
