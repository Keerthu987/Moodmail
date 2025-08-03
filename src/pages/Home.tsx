import MoodInput from '@/components/ui/MoodInput'
import MoodOutput from '@/components/ui/MoodOutput'
import React, { useState } from 'react'

const Home = () => {
    const [mood,setMood]=useState("")
    const [subject,setSubject]=useState("")
    const [footer,setFooter]=useState("")
    const [generated,setGenerated]=useState(false)
const handleGenerate=()=>{
    const lowerMood=mood.toLowerCase();
    if(lowerMood.includes("happy")){
setSubject("Feeling Great Today!")
setFooter("Stay Awesome")
    }
    else if(lowerMood.includes("sad")){
setSubject("Just another Tough Day...")
setFooter("Sending hugs")
    }
    else if(lowerMood.includes("angry")){
setSubject("Need to cool of ...")
setFooter("Deep breaths")
    }
    else{
        setSubject("Mood Update")
        setFooter("Catch you Later")
    }
setGenerated(true)
}

const handleReset=()=>{
    setMood("")
    setSubject("")
    setFooter("")
    setGenerated(false)
}

  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
      <h2 className='text-2xl font-bold text-gray-900'>FeelMail Generator</h2> 
      {!generated ? <MoodInput mood={mood} setMood={setMood} onGenerate={handleGenerate} disabled={generated}/> :
        <MoodOutput subject={subject} footer={footer} onReset={handleReset}/>}
    </div>
  )
}

export default Home
