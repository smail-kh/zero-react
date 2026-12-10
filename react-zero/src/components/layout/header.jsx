import './style/header.css'

function Header(){

    return (
        <header className="header">
            <div className="header__logo">
                
                <img src="/alertmanager.svg" alt="Logo"  /><h1>Welcome to SmailoDev</h1>
            </div>
            <div className="header__actions">
                <input className="header__search" type="text" placeholder="Search..." />
            <nav className="header__nav">
                <ul>    
                    <li><a href="/">Home</a></li>  
                    <li><a href="/about">About</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>   
            </nav>
            </div>
        </header>
    );
}

export default Header;