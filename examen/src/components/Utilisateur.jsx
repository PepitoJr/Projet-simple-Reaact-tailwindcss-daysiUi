import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Utilisateur()
{
    const [email,setEmail]=useState('');
    const [currentPassword, setCurrentPassword]=useState('');
    const [newPassword, setNewPassword]=useState('');
    const [delPassword, setDelPassword]=useState('');

    const [loading,setLoading]=useState(false);
    const navigate=useNavigate();
      const token=  localStorage.getItem('authLogin')
    const handleDelete= async(e)=>{
        e.preventDefault();
        const pwd={password:delPassword}

        try
        {
            const reponse=await fetch('http://localhost:3010/auth/deleteAccount',{
                method: "DELETE",
                headers: {
                    Authorization:`Bearer ${token}`,
                    "Content-Type": "application/json" },
                body: JSON.stringify(pwd),
            });
            console.log(token);
            const data= await reponse.json();
            console.log(reponse);
            if(!reponse.ok)
            {
                throw new Error(data.message || "Erreur lors de la suppression");
            }
            
            if(reponse.ok)
                {
                  setTimeout(()=>{
                      localStorage.clear();
                      setLoading(false);
                      navigate('/inscription')
                    },4000);
                }

        }
        catch(err)
        {
            console.log(err.message);
        }
    }
    const handleSubmit= async(e)=>{
        e.preventDefault();
        const update={
            email:email,
            currentPassword:currentPassword,
            newPassword:newPassword
        };
       try{
        setLoading(true);
        const reponse= await fetch('http://localhost:3010/auth/updatePassword', {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(update),
          });
            const data= await reponse.json();
            
            if(!reponse.ok)
            {
                throw new Error(data.message || "Erreur lors de la modification");
            }
            if(reponse.ok)
                {
                    localStorage.setItem('authLogin',data.token);
                  setTimeout(()=>{
                      setLoading(false);
                      alert('Mise a jour Reussie');
                    },4000);
                }
       }catch(err)
       {
           console.log(err.message);
       }
    }
    return (
        <div className="rounded-md shadow-md max-w-[650px] min-w-[320px] flex items-center mx-auto my-[50px] flex-col ">
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" defaultChecked />
                <div className="collapse-title font-semibold text-lg">Modifier son mot de passe?</div>
                    <div className="collapse-content text-sm">
                    <form className="inline"  onSubmit={handleSubmit}>
                                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4 mx-auto shadow-lg">
                                    <legend className="fieldset-legend text-lg md:text-2xl">Login</legend>
            
                                    <label className="label text-xl">Email</label>
                                    <input required onChange={(e)=>{setEmail(e.target.value)}} value={email} type="email" className="input w-full" placeholder="Email" />
            
                                    <label   className="label text-xl">Current Password</label>
                                    <input required onChange={(e)=>{setCurrentPassword(e.target.value)}} value={currentPassword} type="password" className="input w-full" placeholder="Password" />

                                    <label   className="label text-xl">New Password</label>
                                    <input required onChange={(e)=>{setNewPassword(e.target.value)}} value={newPassword} type="password" className="input w-full" placeholder="Password" />

                                    <button className="btn btn-primary text-lg mt-4">{loading?<p className="opacity-50">Patientez...</p>:'Modifiez'}</button>
                                </fieldset>
                    </form>
                    </div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold text-lg">Supprimer son compte?</div>
                <div className="collapse-content text-sm">
                   <form onSubmit={handleDelete}> 
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4 mx-auto shadow-lg flex gap-3 items-center">
                                <label className="label text-xl">Mot de passe</label>
                                <input required onChange={(e)=>{setDelPassword(e.target.value)}} value={delPassword} type="password" className="input w-full" placeholder="Password" />
                            <button className="btn bg-red-500">{loading?<p className="opacity-50">Patientez...</p>:'Comfirmez la suppression'}</button>
                        </fieldset>
                    </form>
                </div>
            </div>
            
        </div>
    );
}