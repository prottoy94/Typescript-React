type UserGreetingProps = {
  isLoggedIn: boolean
  username: string
}





function UserGreeting({ isLoggedIn, username="Guest" }: UserGreetingProps)
{
    if(isLoggedIn)
    {
        return <h2>Welcome back, {username}!</h2>
    }
    return <h2 style={{ color: 'red' }}>Please log in.</h2>
}
export default UserGreeting
