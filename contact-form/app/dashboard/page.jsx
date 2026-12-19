import { connectDb } from "@/lib/db"
import Contact from "@/lib/model/Contact"

const Dashboard = async () => {

    await connectDb()
    const contacts = await Contact.find()
    return (
        <div>
            <h1>Contacts</h1>
            {
                contacts.map((contact)=>(
                    <div key={contact._id} className="border mb-4 p-4">
                        <h3>{contact.name}</h3>
                        <p>{contact.email}</p>
                        <p>{contact.message}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default Dashboard
