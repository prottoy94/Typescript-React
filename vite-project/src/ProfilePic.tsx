import type { MouseEvent } from 'react';
import imageUrl1 from './assets/anime.png';

function ProfilePicture() {
  const handleClick = (e: MouseEvent<HTMLImageElement>) => e.currentTarget.style.display = 'none';

  return <img onClick={(e) => handleClick(e)} src={imageUrl1} />;
}

export default ProfilePicture;