import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function Inscription(){
    const [email,setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [loading,setLoading]=useState(false);
    const navigate=useNavigate();
    const handleSubmit= async(e)=>{
        e.preventDefault();
        const newuser={
            email:email,
            password:password
        }
        try
        {
            setLoading(true);
            const reponse= await fetch("http://localhost:3010/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newuser),
              });

              const data= await reponse.json();
              if(!reponse.ok)
              {
                throw new Error(data.message || "Erreur lors de l'inscription");
              }
              if(reponse.ok)
              {
                setTimeout(()=>{
                    setLoading(false);
                    navigate('/login')
                    }
                    ,3000);
              }
        }
        catch(err)
        {
            console.log(err.massage);
        }
    }
    return (
        <div className="my-[60px]">
            {loading?<div className="flex justify-center items-center">
                    <span className="loading loading-bars loading-xl  mx-auto "></span>
                </div>:<form className="inline"
            onSubmit={handleSubmit}
        >
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4 mx-auto shadow-lg">
                <legend className="fieldset-legend text-lg md:text-2xl">Inscription</legend>

                <label className="label text-xl">Email</label>
                <input required onChange={(e)=>{setEmail(e.target.value)}} value={email} type="email" className="input w-full" placeholder="Email" />

                <label className="label text-xl">Password</label>
                <input required onChange={(e)=>{setPassword(e.target.value)}} value={password}  type="password" className="input w-full" placeholder="Password" />

                <button className="btn btn-primary text-lg mt-4">Enregistrer</button>

                <span className='text-center  text-sm text-gray-500 my-2'>Connectez-vous? <Link to='/login' className='text-center  text-sm text-red-500'> Login </Link></span>
            </fieldset>
        </form>}

</div>
    );
}