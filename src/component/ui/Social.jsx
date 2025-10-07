import React from 'react';
import { FiGithub, FiLinkedin, FiGlobe} from 'react-icons/fi';

const socials = [
    { icon: <FiGithub />, link: 'https://github.com/yourprofile' },
    { icon: <FiLinkedin />, link: 'https://linkedin.com/in/yourprofile' },
    { icon: <FiGlobe />,  link: 'https://www.naukri.com/mnjuser/profile' },
];

export const Social = ({ containerStyle, iconStyle }) => {
  return (
    <div className={containerStyle}>
      {socials.map((item, index) => (
        <a href={item.link} key={index} className={iconStyle} target="_blank" rel="noopener noreferrer">
          {item.icon}
        </a>
      ))}
    </div>
  );
};
