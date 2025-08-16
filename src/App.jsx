
import './App.css'
import Notification from './components/notification'
import useNotification from './hooks/use-notification';

function App() {
// custom hook - useNotification(position)

  const { NotificationComponent, triggerNotification } = useNotification("top-right");

  return (
<div>Subscribe to anand chawla 
  <button 
  onClick={() => triggerNotification({ type: 'success', message: 'Subscription successful!', duration: 3000 })}
  >
    Trigger Success
  </button>

  <button 
  onClick={() => triggerNotification({ type: 'error', message: 'Subscription successful!', duration: 3000 })}
  >
    Trigger Success
  </button>
  {NotificationComponent}
</div>


  )
}

export default App
