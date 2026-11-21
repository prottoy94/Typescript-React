// props = the information a parent component sends to a child component.
//         Like giving a form to someone to fill in: the parent decides the values,
//         and the child just shows them. Here, App sends name, age and isStudent.

// In the JavaScript video this is done with propTypes (e.g. age: PropTypes.number).
// In TypeScript a type does the same job, and it is checked while you write the code.
//propTypes are checked at runtime, while TypeScript types are checked at compile time. (So far not needed for the Typescript)

// The ? makes a prop optional: App may leave it out.
type StudentProps = {
  name?: string
  age?: number
  isStudent?: boolean
}

// Default values: used only when App does not send that prop.
function Student({ name = 'Unknown', age = 0, isStudent = false }: StudentProps) { //Normally I just write StudentProps, but here I also set default values for the props. If App does not send a prop, the default value is used instead.
  return (
    <div className="student">
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Student: {isStudent ? 'Yes' : 'No'}</p>
    </div>
  )
}

export default Student
