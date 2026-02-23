//now this will be our kind of page that will merge things 
import Generate from "../../Generator/Generator";
import useGenerator from "../../hooks/useGenerator";
import useTicket from "../../hooks/useTicket";
import Result from "../../Result/Result";
import Ticket from "../../Ticket/Ticket";

//now we will put all the things together but with the help of conditional rendering 
export default function LotteryTicket()
{
    const {ticketNumber,handleGenerate,handleResetTicket} = useGenerator();
    const {resultTicket,handleResult,handleResetResult} = useTicket(ticketNumber);

    return(
        <div>
    {ticketNumber==0 && <Generate handleGenerate={handleGenerate}/>}
    {ticketNumber!=0 && resultTicket==null && <Ticket ticketNumber={ticketNumber} handleResult={handleResult}/>}
    {ticketNumber!=0 && resultTicket!=null && <Result resultTicket={resultTicket} handleResetResult={handleResetResult} handleResetTicket={handleResetTicket} />}</div>
    )
};