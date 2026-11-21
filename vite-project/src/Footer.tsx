type FooterProps = {
  text: string
  links: string[]
}

function Footer({ text, links }: FooterProps) {
  return (
    <footer>
      <p>{text}</p>
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link}>{link} {new Date().getFullYear()}</li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}

export default Footer
