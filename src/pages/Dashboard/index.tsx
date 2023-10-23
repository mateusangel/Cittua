import { requestLogout } from "../../services/authAPI";

function Dashboard() {
  const onClickLogout = () => {
    requestLogout()
  }

  return(
    <div>
      <p>Dashboard</p>
      <button onClick={onClickLogout}>Logout</button>
    </div>
  )
}

export default Dashboard