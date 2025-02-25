import React from 'react'
import Layout from '../Components/Layout'
import {Link} from "react-router-dom"
const Home = () => {
  return (
    <Layout>
      <div className="home">
      
        <div className="headerContainer">
          <h1>Food Website</h1>
          <p>Best Food In India</p>
          <Link to="/menu">
          <button>
            ORDER NOW
          </button>
          </Link>
       
        </div>
      </div>
    </Layout>
  )
}

export default Home
