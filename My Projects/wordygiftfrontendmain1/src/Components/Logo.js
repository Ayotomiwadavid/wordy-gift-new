import React from 'react'
import BotLogo from '../Assets/Images/lN0AeE-unscreen.gif'

const Logo = () => {
    return (
        <div className='bg-[#919D9B] rounded-full w-[250px] h-[250px] flex items-center justify-center shadow-md'>
            <img src={BotLogo} alt='chatbot dp' className='w-[250px] h-[250px] rounded-full'/>
        </div>
    )
}

export default Logo
