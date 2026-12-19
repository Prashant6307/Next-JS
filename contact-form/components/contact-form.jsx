"use client"
import Form from "next/form"

export default function ContactForm({ action }) {
    return (
        <Form action={action} className="space-y-4 flex flex-col">
            <input type="text" name="name" placeholder="Name" className="border p-2 bg-white"/>
            <input type="email" name="email" placeholder="Email" className="border p-2 bg-white"/>
            <textarea type="text" name="message" placeholder="Message" className="border p-2 bg-white"/>
            <button type="submit" className="">Submit</button>
        </Form>
    )
}
