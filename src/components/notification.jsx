import React from 'react'
import {AiOutlineCheckCircle, AiOutlineCloseCircle, AiOutlineInfoCircle, AiOutlineWarning} from 'react-icons/ai'
import './notification.css';

const iconsStyle = {marginRight: '10px'};
const icons = {
    success : <AiOutlineCheckCircle style={iconsStyle} />,
    error: <AiOutlineCloseCircle style={iconsStyle} />,
    info: <AiOutlineInfoCircle style={iconsStyle} />,
    warning: <AiOutlineWarning style={iconsStyle} />,
}

const Notification = ({type='info', message, onClose}) => {
  
  
  return (
    <div className={`notification ${type}`}>
        {icons[type]}
        {message}
        <AiOutlineCloseCircle color='white' className='closeBtn' onClick={() => onClose()} style={{cursor: 'pointer'}} />
    </div>
  )
}

export default Notification;