import Button from "../components/Button/Button";
import Title from "../components/Title/Title";

export default function Generate({handleGenerate})
{
    let styleButton = {color : "blue",backgroundColor : "white",borderRadius : "10px"};
    let styleTitle = {color : "lime"};

    //now let us render the component 
    return (
        <div>
            <Title content="Generate Ticket" subContent="get your ticket now by click of a button" style1={styleTitle} style2={styleTitle}/>
            <Button content="Generate Now" onClick={handleGenerate} style={styleButton}/>
        </div>
    );
};