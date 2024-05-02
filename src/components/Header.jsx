import React from 'react'
import styles from "./Header.module.css"

function Header() {
  return (
    <div className= {styles.container}>
      <h1>Contact App</h1>
      <a href='https://botostart.ir'>Botostart</a> | React.js Full Course
    </div>
  )
}

export default Header