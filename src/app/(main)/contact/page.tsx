import { SupportForm } from "@/components/SupportForm";

const ContactPage = () => {
  return (
    <main className="container px-6 py-8">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg mb-4">Have questions or feedback? We'd love to hear from you!</p>
      <div className="my-6">
        <p className="text-lg">Other ways to reach us:</p>
        <a href="https://github.com/AlexSobral01/Pokedex" className="text-amber-300 duration-500 ease-in-out hover:text-amber-500">GitHub Repository</a>
      </div>
      <SupportForm />
    </main>
  );
};

export default ContactPage;