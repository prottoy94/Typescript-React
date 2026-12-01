import Header from './Header.tsx'
import Footer from './Footer.tsx'
import Food from './Food.tsx'
import Card from './Card.tsx'
import Button from './Button.tsx'
import Student from './Student.tsx'
import UserGreeting from './UserGreeting.tsx'
import List from './List.tsx'
import ProfilePicture from './ProfilePic.tsx'
import MyComponent from './MyComponent.tsx'
import MyComponent2 from './MyComponent2.tsx'
import Counter from './Counter.tsx'
import FormApp from './Form/App.tsx'


function App() {
  const isRegistrationPage = window.location.pathname === '/register'

  const fruits = [{id: 1, name: "apple", calories: 95},
                    {id: 2, name: "orange", calories: 45},
                    {id: 3, name: "banana", calories: 105},
                    {id: 4, name: "coconut", calories: 159},
                    {id: 5, name: "pineapple", calories: 37}];

  const vegetables = [{id: 6, name: "potatoes", calories: 110},
                        {id: 7, name: "celery", calories: 15},
                        {id: 8, name: "carrots", calories: 25},
                        {id: 9, name: "corn", calories: 63},
                        {id: 10, name: "broccoli", calories: 50}];

  return (
    <>
      <Header title="My website" links={['Home', 'About', 'Contact', 'Blog']} />

      {isRegistrationPage ? (
        <main>
          <p><a href="/">Back to home</a></p>
          <FormApp />
        </main>
      ) : (
        <main>
          <p><a href="/register">Open the registration form</a></p>
          <Food />
          <Card />
          <Button />
          <Student name="Spongebob" age={30} isStudent={true} />
          <Student name="Patrick" age={42} isStudent={false} />
          <UserGreeting isLoggedIn={true} username="Alice" />
          <List items={fruits} category="Fruits"/>
          <List items={vegetables} category="Vegetables"/>
          <ProfilePicture />
          <MyComponent />
          <MyComponent2 />
          <Counter />
          {/* Start building your page here */}
        </main>
      )}

      <Footer text="© 2026 My website" links={['Privacy', 'Terms']} />
    </>
  )
}

export default App
