export function checkTicket(ticketNumber)
{
    let sum=0;
    while(ticketNumber>0)
    {
        sum+=ticketNumber%10;
        ticketNumber=Math.floor(ticketNumber/10);
    }
    return sum==15;
}