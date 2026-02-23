import Title from "../components/Title/Title";
import Button from "../components/Button/Button";

export default function Result({resultTicket,handleResetResult,handleResetTicket})
{
    let style = {backgroundColor : resultTicket ?"green" : "grey",color:"black",borderRadius:"10px"};
    let style1={color:"green"};
    
    return(
        <>
        <Title style1={style1} content={resultTicket?"Congrats!!": "Better Luck next time"}/>
        <Button style={style} content="Play Again" onClick={()=>
            {
                handleResetResult();
                handleResetTicket();
            }}/>
        </>
    );
};