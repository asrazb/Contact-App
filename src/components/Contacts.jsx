import React, { useState } from 'react'
import ContactsList from './ContactsList';
import inputs from '../constants/inputs';
import styles from "./Contacts.module.css"

function Contacts() {

    const [contact, setContact] = useState({ id: "", name: "", lastName: "", email: "", phone: ""}); // obj
    const [contacts, setContacts] = useState([]); // array
    const [alert, setAlert] = useState("");

    const changeHandler = (event) => {

        const name = event.target.name;
        const value = event.target.value;

        setContact(contact => ({ ...contact, [name]: value }));
    }

    const addHandler = () => {
        if (!contact.name || !contact.lastName || !contact.email || !contact.phone) {
            setAlert("please enter valid date");
            return;
        }

        const newContact = {...contact, id: Math.random()}
        setAlert("");
        setContacts((contacts) => [...contacts, newContact]);
        setContact({
            name: "",
            lastName: "",
            email: "",
            phone: ""
        });
    }

    const deleteHandler = (id) => {
        const newContacts = contacts.filter((contacts) => contacts.id !== id);
        setContacts(newContacts);
    }

    return (
        <div className={styles.container}>
            <div className={styles.form}>
                {/* <input type='text' placeholder='Name' value={contact.name} onChange={changeHandler} name='name'></input>
                <input type='text' placeholder='Last Name' value={contact.lastName} onChange={changeHandler} name='lastName'></input>
                <input type='text' placeholder='Email' value={contact.email} onChange={changeHandler} name='email'></input>
                <input type='number' placeholder='Phone' value={contact.phone} onChange={changeHandler} name='phone'></input> */}

                {inputs.map((inputs, index) => (
                    <input
                        key={index}
                        type={inputs.type}
                        placeholder={inputs.placeholder}
                        name={inputs.name}
                        onChange={changeHandler}
                        value={contact[inputs.name]}>
                    </input>))}

                <button onClick={addHandler}>Add Contact</button>
            </div>
            <div className={styles.alert}> {alert && <p>{alert}</p>} </div>
            <ContactsList contacts={contacts} deleteHandler = {deleteHandler}/>
        </div>
    )
}

export default Contacts