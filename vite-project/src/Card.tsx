import Profile from './assets/anime.png'

function Card() {
  return (
    <div className="card">
      <img className="card-image" src={Profile} alt="profile picture" />
      <h2 className="card-title">Bro Code</h2>
      <p>I make Youtube videos and play video games</p>
    </div>
  )
}

export default Card
  