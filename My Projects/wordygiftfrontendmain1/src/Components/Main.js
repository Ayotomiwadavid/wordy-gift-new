import React, { useContext, useEffect } from 'react'
import Logo from './Logo'
import Header from './Header'
import Form from './Form'

import { motion } from "framer-motion";
import { BsBalloonHeart } from "react-icons/bs";
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import DataContext from './Controller';

const Main = () => {
    const [searchParams] = useSearchParams();
    const payment = searchParams.get("payment");

    const { saveMemberToDb } = useContext(DataContext);

    useEffect(() => {
        const initializeUserStorage = async () => {
            try {
                if (payment === "true") {
                    const saveUser = await saveMemberToDb();
                    console.log(saveUser);
                } else if (payment === "false") {
                    toast.error("Payment was not successful", {
                        position: "top-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "light",
                        style: {
                            backgroundColor: "#BFDBFE",
                            color: "#14B8A6",
                        },
                        progressStyle: {
                            background: "#4CAF50",
                        },
                    });
                }
            } catch (error) {
                console.error("Error handling payment:", error);
            }
        };
    
        initializeUserStorage();
    }, [payment, saveMemberToDb]);
    


    return (
        <main className='w-[80%] flex flex-col items-center justify-center rounded-xl bg-[#ABACA7] shadow-[0_03px_05px_rgba(0,0,0,0.7)] px-[05vw] py-5'>
            <div className='flex w-full gap-4 justify-between'>
                <Logo />
                <Header />
            </div>
            <div className='absolute w-[75%] top-[25%]'>
                <motion.div
                    initial={{ y: 10 }}
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-3 right-3"
                >
                    <BsBalloonHeart className="text-pink-500 text-3xl" />
                </motion.div>
            </div>
            <Form />
        </main>
    )
}

export default Main
