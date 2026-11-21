import Header from './Header.tsx'
import Footer from './Footer.tsx'
import Food from './Food.tsx'
import Card from './Card.tsx'
import Button from './Button.tsx'
import Student from './Student.tsx'
import UserGreeting from './UserGreeting.tsx'

function App() {
  return (
    <>
      <Header title="My website" links={['Home', 'About', 'Contact', 'Blog']} />
     
      <main>
         <Food />
        <Card />
        <Button />
        <Student name="Spongebob" age={30} isStudent={true} />
        <Student name="Patrick" age={42} isStudent={false} />
        <UserGreeting isLoggedIn={true} username="Alice" />
        {/* Start building your page here */}
      </main>

      <Footer text="© 2026 My website" links={['Privacy', 'Terms']} />
    </>
  )
}

export default App
