"use server"

import { connectDb } from "@/lib/db"
import Contact from "@/lib/model/Contact"
import { redirect } from "next/navigation"

export async function createContact(formData) {
    try {
        await connectDb()

        const name = formData.get("name")
        const email = formData.get("email")
        const message = formData.get("message")

        await Contact.create({
            name,
            email,
            message
        })

        redirect("/dashboard")
    }
    catch (error) {
        throw new Error("error in saving message: ", error)
    }
}