import { ContactForm } from "@/Api/ContactForm";
import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { toast } from "react-toastify";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

 

  const validate = () => {
    let newErrors = {};
    if (formData.firstName.trim().length < 4) {
      toast.warning("First name must be at least 4 letters");
      return false;
    }

    if (!/^(?=.*[a-zA-Z])[a-zA-Z\s'-]+$/.test(formData.firstName.trim())) {
      newErrors.firstName = "Cannot be only numbers or special characters";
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

  const handleSubmit = async () => {

    if (validate()) {
      try {
        const res = await ContactForm(formData);

      } catch (error) {
        console.log("Error at ContactForm", error);


      }
      toast.success("Form submitted successfully!");
      setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  };



  return (
    <>
      <Head>
        <title>Landing Page</title>
        <meta name="description" content="A responsive landing page" />
      </Head>
      <div className="landing-page  text-white ">
        <div className="relative">
          <div className="bg-blue-950 bg-no-repeat ">
            <div className="max-w-screen-xl mx-auto py-16 px-6 relative z-10">
              <div className="flex flex-wrap justify-between items-center">
                {/* Left Section */}
                <div className="w-full lg:w-1/2 text-left mb-8 lg:mb-0">
                  <h1 className="text-4xl font-extrabold mb-4">
                    Get in Touch with Us
                  </h1>
                  <p className="text-lg  mb-8 max-w-md">
                    For any questions, support, or inquiries about our products, feel free to reach out to us. Our team is here to assist you with orders, shipping, returns, or any other concerns
                  </p>

                </div>

                {/* Right Section */}
                <div className="w-full lg:w-1/2 bg-white p-8 rounded-md ">
                  <h2 className="text-2xl font-bold mb-4 text-black text-center">CONTACT US</h2>
                  <p className="text-gray-400 mb-6">
                    We will get back to you in 24 hours
                  </p>
                  <div className="grid grid-cols-1 gap-4  ">
                    <input
                      name='firstName'
                      onChange={handleChange}
                      type="text"
                      value={formData.firstName}
                      placeholder="First Name"
                      className="w-full p-3 bg-gray-200 text-black rounded-md outline-none"
                    />

                    <input
                      onChange={handleChange}
                      name="lastName"
                      value={formData.lastName}
                      type="text"
                      placeholder="Last Name"
                      className="w-full p-3 bg-gray-200 text-black rounded-md outline-none"
                    />
                    <input
                      onChange={handleChange}
                      name="email"
                      value={formData.email}
                      type="email"
                      placeholder="Email"
                      className="w-full p-3 bg-gray-200 text-black rounded-md outline-none"
                    />
                    <input
                      onChange={handleChange}
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      placeholder="Phone Number"
                      className="w-full p-3 bg-gray-200 text-black rounded-md outline-none"
                    />

                    <textarea
                      onChange={handleChange}
                      name="message"
                      value={formData.message}
                      placeholder="Type message here"
                      className="w-full p-3 h-32 bg-gray-200 text-black rounded-md outline-none"
                    ></textarea>


                    <button
                      onClick={handleSubmit}
                      className="w-full py-3 bg-orange-400 hover:bg-gray-300 text-black font-bold rounded-md"
                    >
                      SUBMIT
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
