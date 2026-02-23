import Title from "../components/Title/Title";
import Button from "../components/Button/Button";

export default function Ticket({ticketNumber,handleResult})
{
    const style = {color : "yellow",backgroundColor : "red",borderRadius : "10px"};
    const style1={color:"green"}
    const style2={color:"blue"}

    return (
        <div>
            <Title content={`Your ticket number is ${ticketNumber}`} subContent="Now lets check the results" style1={style} style2={style2}/>
            <Button onClick={handleResult} style={style} content="See result"/>
        </div>
    );
};