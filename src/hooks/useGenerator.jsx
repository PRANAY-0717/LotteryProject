import { generateTicket } from "../utils/generateTicket";
import {useState} from 'react';

export default function useGenerator()
{
    //we have defined a state variable that will store the ticket number
    const [ticketNumber,setTicketNumber] = useState(0);

    // console.log("GENERATED");
    //let us define a fucntion which will be send to the button to onClick and which when executed the number will be assigned 
    const handleGenerate=()=>setTicketNumber(generateTicket());

    //let us also add a reset button
    const handleResetTicket = ()=>setTicketNumber(0);

    //now we will return the feature for UI
    return {ticketNumber,handleGenerate,handleResetTicket};
}