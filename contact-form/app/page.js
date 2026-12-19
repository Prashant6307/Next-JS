import { createContact } from "@/actions/contact";
import ContactForm from "@/components/contact-form";


export default function Home() {
  return (
    <div className="">
      <ContactForm action={createContact}></ContactForm>
    </div>
  );
}
