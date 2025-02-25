import React from 'react'
import Layout from '../Components/Layout'
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import CallIcon from '@mui/icons-material/Call';
import AttachEmailIcon from '@mui/icons-material/AttachEmail';

import SupportAgentIcon from '@mui/icons-material/SupportAgent';
const Contact = () => {
  return (
    <Layout>
    <Box sx={{my:10,ml:10,"& h2 ":{fontWeight:'bold',mb:2}}}>
      <Typography sx={{varient:"h2"}}>
        Contact My Resturant
      </Typography>
      
    <p>
      You can contact or if you need any help and also you clear all yuor doubts regarding our Resturant
    </p>
    </Box>
    <Box sx={{m:3, width:"600px",ml:"10","@media(max-width:600px)":{width:"300px"}}}>
      <TableContainer component={Paper}>
        <Table aria-label="contact table">
          <TableHead>
            <TableRow>
              <TableCell sx={{bgcolor:"black",color:"white"}} align="center">Contact Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>
              <SupportAgentIcon sx={{color:"red" ,pt:1}}/>1800-00-0000
              </TableCell>
              </TableRow>
              <TableRow>
              <TableCell>
              <AttachEmailIcon sx={{color:"skyblue" ,pt:1}}/> help@myrest.com
              </TableCell>
              </TableRow>
              <TableRow>
              <TableCell>
              <CallIcon sx={{color:"green" ,pt:1}}/>1234567890
              </TableCell>
              </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
    </Layout>
  )
}

export default Contact
