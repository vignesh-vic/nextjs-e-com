import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { IoMdClose } from "react-icons/io";
import { useSelector } from 'react-redux';
import { enquiryForm } from '@/Api/Enquiry';

const Enquiry = ({ onClose, singleProduct }) => {
    const { user } = useSelector((state) => state?.userState);
    const [loading,setLoading]=useState(false)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });


    const validate = () => {
        let newErrors = {};
        if (formData.name.trim().length < 4) {
            toast.warning("First name must be at least 4 letters");
            return false;
        }

        if (!/^(?=.*[a-zA-Z])[a-zA-Z\s'-]+$/.test(formData.name.trim())) {
            newErrors.name = "Cannot be only numbers or special characters";
            toast.warning("Cannot be only numbers or special characters");
            return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
            toast.warning("Enter a valid email address");
            return false;
        }

        if (!/^\d{10}$/.test(formData.phone) || isNaN(formData.phone)) {
            newErrors.phone = "number must be a valid 10-digit";
            toast.warning("number must be a valid 10-digit");
            return false;
        }

        if (formData.message.trim().length === 0 || /^[^a-zA-Z0-9]+$/.test(formData.message.trim())) {
            newErrors.message = "Message cannot be empty or only special characters";
            toast.warning("Message cannot be empty or only special characters");
            return false;
        }

        return true;
    };


    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    };

    const handleSubmit = async () => {
        if (validate()) {
            setLoading(true)
            try {
                const payload = { vendorId: singleProduct?.vendorId, stockId: singleProduct?.id, userId: user.id, name: formData.name, email: formData.email, phone: formData.phone, message: formData.message }
                if (user) {
                    const res = await enquiryForm(payload)
                }
            } catch (error) {
                console.log('error at enquiry form', error);

            }finally{
                setLoading(false)
            }
            toast.success("Form submitted successfully!");
            setFormData({ name: "", email: "", phone: "", message: "" });
            onClose()
        }
    };



    return (
        <div className="w-full  bg-white px-5   rounded-sm ">
            <div className="grid grid-cols-1 gap-4  ">
                <div className='flex items-center justify-between  py-4'>
                    <h2 className="text-2xl font-semibold  text-black text-center">Enquiry us</h2>
                    <button className='' onClick={onClose}>
                        <IoMdClose size={25} />
                    </button>

                </div>
                <input
                    name='name'
                    onChange={handleChange}
                    type="text"
                    value={formData.name}
                    placeholder="Name"
                    className="w-full p-2  text-black rounded-md outline-none border border-slate-400"
                />
                <input
                    onChange={handleChange}
                    name="email"
                    value={formData.email}
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 border border-slate-400 text-black rounded-md outline-none"
                />
                <input
                    onChange={handleChange}
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    placeholder="Phone Number"
                    className="w-full p-2 border border-slate-400 text-black rounded-md outline-none"
                />

                <textarea
                    onChange={handleChange}
                    name="message"
                    value={formData.message}
                    placeholder="Type message here"
                    className="w-full p-2 h-32 border border-slate-400 text-black rounded-md outline-none"
                ></textarea>


                {/* <button
                    onClick={handleSubmit}
                    className="w-full py-3 bg-orange-400  text-white font-bold rounded-md"
                >
                    SUBMIT
                </button> */}

                <div className='py-6 w-full'>
                    <button className='bg-orange-500 w-full text-xs text-white font-semibold px-5  flex justify-center items-center rounded-sm h-9' onClick={handleSubmit}>{loading ?
                        (
                            <div className="w-4 h-4 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            "Submit"
                        )}</button>

                </div>
            </div>

        </div>

    )
}

export default Enquiry
