import logo from "../assets/cheficon.png"

export default function Header(){
    return (
        <header>
        <img src={logo}/>
        <h1>Chef Claude</h1>
        </header>
    )
}