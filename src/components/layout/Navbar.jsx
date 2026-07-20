import { useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="navbar bg-primary shadow-sm text-white">
      <div className="flex-1 text-xl font-semibold">
          ReadySetHire - AI-powered Interview Platform
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li><a onClick={() => navigate('/')}>Home</a></li>
          <li><a onClick={() => navigate('/')}>Interviews</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar;
