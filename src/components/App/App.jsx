import { useEffect } from "react";
import { useDispatch } from "react-redux";
import ContactForm from "../ContactForm/ContactForm.jsx";
import ContactList from "../ContactList/ContactList.jsx";
import SearchBox from "../SearchBox/SearchBox.jsx";
import { fetchContacts } from "../../redux/contactsOps.js";
import css from "./App.module.css";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContacts());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className={css.container}>
      <section className={css.panel}>
        <div className={css.header}>
          <p className={css.eyebrow}>Async Redux</p>
          <h1 className={css.title}>Phonebook</h1>
        </div>
        <ContactForm />
        <SearchBox />
        <ContactList />
      </section>
    </main>
  );
}

export default App;
