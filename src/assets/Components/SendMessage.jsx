import { useForm, ValidationError } from "@formspree/react";
import React, { useState } from "react";

const SendMessage = () => {
  const [state, handleSubmit] = useForm("mrpqvwge");
 
  return (
    <div className="shadow-xl px-4 py-5">
      <div>
        <div className="flex flex-col gap-1 py-5">
          <h1 className="text-2xl font-bold">Send us a message</h1>
          <p>Have questions or need support we'er here to help you</p>
        </div>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-bold">NAME</label>
          <input className="border border-gray-200 indent-2 py-2 rounded-2xl outline-blue-200" type="text" name="name" id="name" placeholder="Your name" required  />
          <ValidationError prefix="Name" field="name" errors={state.errors} />
          </div>
          <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-bold">EMAIL</label>
          <input
          className="border border-gray-200 indent-2 py-2 rounded-2xl outline-blue-200"
            type="email"
            name="email"
            id="email"
            placeholder="youremail.example.com"
            required
            
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>
          <div className="flex flex-col gap-1">
          <label htmlFor="massage" className="text-sm font-bold">MESSAGE</label>
          <textarea
            name="massage"
            id="massage"
            placeholder="How can we help you?"
            rows={5}
            required
            className="border border-gray-200 indent-2 py-2 rounded-2xl outline-blue-200"
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />
          </div>
          <button
            className="bg-blue-600 hover:bg-blue-700 py-2 text-white font-bold rounded-md transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed"
            type="submit"
            disabled={state.submitting}
          >
           {state.submitting ? "Sending..." : "Send Message" } 
          </button>
        </form>
        {state.succeeded && <p className="text-blue-600 font-light text-sm text-center pt-2">Message sent!</p> }
         {state.errors && <p className="text-red-600 font-light text-sm text-center pt-2">Failed to send message try again</p> }
      </div>
    </div>
  );
};

export default SendMessage;
