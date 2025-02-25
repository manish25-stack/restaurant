import React from 'react'
import Layout from '../Components/Layout'
import { Box, Typography } from '@mui/material'

const About = () => {
  return (
    <Layout>
      <Box sx={{my:15,textAlign:'center', p:2,"& h4":{fontWeight:'bold',my:2,fontSize:'2rem'}, "& p":{},"@media(max-width:600px)":{mt:0,"& h4":{fontSize:'1.5rem'}}}}>
        <Typography sx={{varient:"h4"}} fontWeight={"bold"}>
          Wellcome To My Resturant
        </Typography>
        <p>
          The beginning of our resturant is in 2014-15 with new and impressive desgin of seating aera with 
          family,personnal,couple,open roof top ,lodge etc. In our resturant so many chiefs are avaiable for many varitey  of food for customers .
          Our resturant has massive 4 outlates in Chhattisgrah state .
          Raipur,Bilaspur,Bhilai,Korba this places have good feedback around this places.
        </p>
        <br/>
        <p>
        Our resturant has Good varity of foods from north to south and from east to west for our customers 
        and apart from this we have so many Variety of deserts,Breakfast Varietys.Our resturant has a small kido garden for the childrens where small rides are place always waiting for childerns.Our resturant offers good experiences for cleaning and maintaing good hygiene during making of dish and also during the time of serving to the customers.
        Our chiefs have good knowledge of how to maintain cleaning and good hygiene food for customers so does not required for customers to thinks much about cleanens. 
        Our resturant has one big public swimming pool also which is generally used for the pininc for the big family groups or used by the school and collage pinics .
        with good parking and enjoyment facility our  resturant comes in top 4 in raipur ,top 6 in bhilai,top 2 in korba. Currently our resturant is tryng to provide more faciity to our customers
        </p>
      </Box>
    </Layout>
  )
}

export default About
