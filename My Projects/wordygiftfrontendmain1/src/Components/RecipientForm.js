import React, { useContext } from 'react'
import DataContext from './Controller';

const Form = () => {

    const { formData, handleChange, handleSubmit } = useContext(DataContext);


    return (
        <form
            className="w-[50%] flex flex-col items-center justify-between py-4 gap-3 mt-5 shadow-xl px-3 rounded-lg"
            onSubmit={handleSubmit}
        >

            <input
                type="text"
                name="name"
                placeholder="Payee Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg shadow-lg"
                required
            />

            <input
                type="text"
                name="payee email"
                placeholder="Payee Email"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg shadow-lg"
                required
            />
        </form>
    )
}

export default Form
