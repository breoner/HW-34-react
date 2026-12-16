import { useDispatch, useSelector } from 'react-redux';
import { deleteContact } from 'redux/operations';
import {
  selectError,
  selectFilteredContacts,
  selectIsLoading,
} from 'redux/selectors';
import styles from './ContactList.module.css';

export const ContactList = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectFilteredContacts);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  if (!isLoading && !error && contacts.length === 0) {
    return <p className={styles.empty}>No contacts found</p>;
  }

  return (
    <ul className={styles.list}>
      {contacts.map(({ id, name, phone, number }) => (
        <li className={styles.item} key={id}>
          <span className={styles.text}>
            {name}: {phone || number}
          </span>
          <button
            className={styles.button}
            type="button"
            onClick={() => dispatch(deleteContact(id))}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
