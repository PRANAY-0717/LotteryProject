import { checkTicket } from "../utils/checkTicket";
import {useState} from 'react';

export default function useTicket(ticketNum)
{
    //let us make a state variable to store whether they have won the lottery or not 
    const [resultTicket,setResultTicket] = useState(null);

    //let us also make a function which checks the state 
    const handleResult = ()=>setResultTicket(checkTicket(ticketNum));

    //let us also add a function to reset the value 
    const handleResetResult =()=>setResultTicket(null);

    //let us return what we have to send to the UI element
    return {resultTicket,handleResult,handleResetResult};
}