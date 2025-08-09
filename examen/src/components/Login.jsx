import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function Login(){
    const [email,setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [loading,setLoading]=useState(false);
    const navigate=useNavigate();

    const handleSubmit= async(e)=>{
        e.preventDefault();
        if(email==='' || password==='')
        {
            alert('Entrez un mot de passe ou l\'email');
        }
        const login={
            email:email,
            password:password
        };
       try{
        setLoading(true);
        const reponse= await fetch('http://localhost:3010/auth/login', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(login),
          });
            const data= await reponse.json();
            console.log('yo'+data.token);
            
            if(!reponse.ok)
            {
                throw new Error(data.message || "Erreur lors de l'inscription");
            }
            if(reponse.ok)
                {
                    localStorage.setItem('authLogin',data.token);
                  setTimeout(()=>{
                      setLoading(false);
                       navigate('/home');
                    },3000);
                }
       }catch(err)
       {
           console.log(err.message);
       }
    }
    return (
        <div className="my-[60px]">
            {
                loading?<div className="flex justify-center items-center">
                <span className="loading loading-bars loading-xl  mx-auto "></span>
            </div>:<form className="inline"  onSubmit={handleSubmit}>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4 mx-auto shadow-lg">
                        <legend className="fieldset-legend text-lg md:text-2xl">Login</legend>

                        <label className="label text-xl">Email</label>
                        <input required onChange={(e)=>{setEmail(e.target.value)}} value={email} type="email" className="input w-full" placeholder="Email" />

                        <label   className="label text-xl">Password</label>
                        <input required onChange={(e)=>{setPassword(e.target.value)}} value={password} type="password" className="input w-full" placeholder="Password" />

                        <button className="btn btn-primary text-lg mt-4">Login</button>
                        <span className='text-center  text-sm text-gray-500 my-2'>Inscrivez vous si ce n'est pas encore le cas? <Link to='/inscription' className='text-center  text-sm text-red-500'>incription</Link></span>
                    </fieldset>
                </form>

            }
        </div>
    );
}