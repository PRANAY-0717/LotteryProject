export default function Button({content,onClick,style})
{
    return(
        <>
        <button style={style} onClick={onClick}>{content}</button>
        </>
    );
};