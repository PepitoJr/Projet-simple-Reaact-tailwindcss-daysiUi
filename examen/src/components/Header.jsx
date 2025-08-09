import { Link,Routes,Router,Route,BrowserRouter } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function Header({logo}){
    const token=localStorage.getItem('authLogin');
    const navigate=useNavigate();
    return (
        <header className="sm:flex  flex-wrap  md: navbar w-full bg-gray-800 flex justify-around p-3 gap-4">
            <h2 className="ps-5 text-white text-center text-2xl font-bold p-2">{logo}</h2>
            <div className="max-w-[650px] mx-auto flex justify-around gap-4 ">
                <Onglet nom={'Home'}/>
                {
                    token?<Onglet nom={'Utilisateur'}/>:null
                }
            </div>
            {
                token?<button onClick={()=>{
                    localStorage.clear();
                    navigate('/login');
                }} className="btn bg-red-500 glass   ">Logout</button>:<div className="flex gap-2"><Link to='/inscription'className="btn btn-neutral glass underline rounded-md text-lg text-white hover:shadow-sm shadow-white   focus:ring-2 ring-sky-400">Inscription</Link>
            <Link to='/login'className="btn btn-neutral glass skeleton    text-white underline rounded-md text-lg hover:shadow-sm shadow-white hover:skeleton-none  focus:ring-2 ring-sky-400">login</Link></div>
            }

        </header>
    );
}
function Onglet({nom})
{
    return(
        <Link to={`/${nom}`} className="btn btn-primary text-white hover:shadow-sm shadow-sky-400  focus:ring-2 ring-sky-400">{nom}</Link>
    );
}