import React from 'react'
import CountUp, { useCountUp } from 'react-countup';
const stats = [
   
    {
        num: 5,
        text: "Projects Completed"
    },
    {
        num: 4,
        text: "tools and technologies profeciency"

    },
    {
        num: 9,
        text: "certifications"
    },
    {
        num: 30,
        text: "code commits"
    },

]
export const Stats = () => {
  return (
    <section >
        <div>
        <div className='grid  grid-cols-2 justify-between  md:flex md:flex-wrap  gap-4 md:gap-8 md:justify-between  md:py-8 '> 
            {stats.map((item, index) => (
                <div className="  flex  gap-4 items-center md:pl-0 md:justify-around">
                    <CountUp end={item.num} 
                    duration = {2}
                    delay = {2}
                    className='text-4xl md:text-6xl font-extrabold'
                    />
                    <p className={`${item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"  }`}>{item.text}</p>

                
                {/* <div key={index} className='flex flex-col items-center gap-2'>
                    <span className='text-4xl text-emerald-400'>{item.num}</span>
                    <span className='text-white/80'>{item.text}</span>
                </div> */}
                </div>
            ))}
        </div>
        </div>
    </section>
  )
}
