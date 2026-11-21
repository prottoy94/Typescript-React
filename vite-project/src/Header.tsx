type HeaderProps = {
  title: string
  links: string[]
}

function Header({ title, links }: HeaderProps) {
  return (
    <header>
      <h1>{title}</h1>
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link}>{link}</li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
