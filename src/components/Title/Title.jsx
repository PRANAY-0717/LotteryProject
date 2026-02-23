export default function Title({content,style1,subContent,style2})
{
    return(
        <>
        <h2 style={style1}>{content}</h2>
        <h4 style={style2}>{subContent}</h4>
        </>
    );
};