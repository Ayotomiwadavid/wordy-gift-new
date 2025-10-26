import React, {useContext} from 'react'
import DataContext from './Controller'

const Header = () => {

  const {handleSubChange, subscriptionPrice} = useContext(DataContext);

  return (
    <div className='flex flex-col gap-2'>
      <h1 className='text-[#3D4449] text-5xl font-serif font-extrabold capitalize'>Get Storted</h1>
      <p className='break-words max-w-[450px] text-xl font-serif'>AI-powered 12-month service sends inspirational messages personalized and inspirational.</p>
      <section className='flex flex-col items-start justify-center'>
        <div className='flex w-full gap-3'>
          <select className='outline-none p-3 bg-[#F7EDE3] rounded-lg shadow-[0_03px_05px_rgba(0,0,0,0.7)]' onChange={(e) => handleSubChange(e)}>
            <option value='oneMessage' className='text-base text-[#3D4449]'>One Message every month for 1 year - 12 months</option>
            <option value='moreMessages' className='text-base text-[#3D4449]'>More Messages every month for 1 year - 12 months</option>
          </select>

          <input disabled type='text' value={`$ ${subscriptionPrice}`} className='w-[100px] text-center text-[#3D4449] bg-[#F7EDE3] rounded-lg text-xl shadow-[0_03px_05px_rgba(0,0,0,0.7)]' />
        </div>
      </section>
    </div>
  )
}

export default Header
