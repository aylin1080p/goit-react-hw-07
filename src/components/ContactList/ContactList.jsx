import { useSelector } from "react-redux";
import {
  selectError,
  selectFilteredContacts,
  selectLoading,
} from "../../redux/contactsSlice.js";
import Contact from "../Contact/Contact.jsx";
import css from "./ContactList.module.css";

function ContactList() {
  const contacts = useSelector(selectFilteredContacts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  if (loading && contacts.length === 0) {
    return <p className={css.message}>Loading contacts...</p>;
  }

  if (error) {
    return <p className={css.error}>Something went wrong: {error}</p>;
  }

  if (contacts.length === 0) {
    return <p className={css.message}>No contacts found.</p>;
  }

  return (
    <ul className={css.list}>
      {contacts.map((contact) => (
        <li className={css.item} key={contact.id}>
          <Contact contact={contact} />
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
