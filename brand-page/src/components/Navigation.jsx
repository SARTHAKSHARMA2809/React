const Navigation = () => {
    return (
    <nav>
      <div className="logo">
        <img src="/images/brand_logo.png" alt="Brand Logo" />
      </div>  
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Location</a></li>
        <li><a href="#">Menu</a></li>
        <li><a href="#">About</a></li>
      </ul>
      <button className="login-btn">Login</button>
            
    </nav>
    );
};
export default Navigation;