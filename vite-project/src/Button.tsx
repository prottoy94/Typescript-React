function Button() {

  const handleClick = () => console.log("Button clicked!")

  const handleClick2 = (name: string) => console.log("Button clicked!", name)

  return <button className="button" onClick={() => handleClick2("Prottoy")}>Click me</button>
}

export default Button
