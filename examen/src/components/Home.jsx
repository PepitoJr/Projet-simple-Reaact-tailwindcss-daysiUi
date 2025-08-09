import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UseFetch from "../hooks/UseFetch";
export default function Home()
{
    const [title,setTitle]=useState('');
    const [description,setDescription]=useState('');
    const [url,setUrl]=useState('');
    const [videoId,setVideoId]=useState('');
    const [loading,setLoading]=useState(false);
    const {data,loadingListe,refecht}=UseFetch('http://localhost:3010/videoRouter/videos');
   const token=localStorage.getItem('authLogin');
    const handleSubmit=async (e)=>{
        setLoading(true);
        e.preventDefault();
        const tab=[...data];
        console.log(data.length+'le nouveau'+tab.length);
        try
        {
            const video={
                title:title,
                description:description,
                url:url
            }
            const reponse= await fetch('http://localhost:3010/videoRouter/add',{
                method: "POST",
                headers: {
                    "Content-Type": "application/json" },
                body: JSON.stringify(video),
            })
    
            const data= await reponse.json();
    
            
            if(!reponse.ok)
            {
                throw new Error(data.message || "Erreur lors de la suppression");
            }
            if(reponse.ok)
                {
                  setTimeout(()=>{
                      setLoading(false);
                      alert('video ajoute avec success!!');
                    },4000);
                }
     await refecht();
        }
        catch(err)
        {
            console.log(err.message);
        }
    }
    const handleDelete = async (videoId) => {
        setLoading(true);
        try {
          const reponse = await fetch(`http://localhost:3010/videoRouter/videos/${videoId}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
      
          if (!reponse.ok) {
            throw new Error("Erreur lors de la suppression");
          }
      
          setTimeout(() => setLoading(false), 3000);
          await refecht();
        } catch (err) {
          console.log(err.message);
        }
      };
    return(
        <div>
           {token&& <div>
                <button className="btn btn-primary m-5  animate-pulse hover:animate-none " onClick={()=>document.getElementById('my_modal_1').showModal()}>Ajouter une video</button>
                <dialog id="my_modal_1" className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Ajouter une video</h3>
                    <p className="py-4">Press ESC key or click the button below to close</p>
                    <div className="modal-action block">
                        <form  onSubmit={handleSubmit}>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-md border p-4 mx-auto shadow-lg  gap-3 ">
                                        <label className="label text-xl">Titre</label>
                                        <input required onChange={(e)=>{setTitle(e.target.value)}} value={title}  className="input w-full" placeholder="Titre de la video" />

                                        <label className="label text-xl">Description</label>
                                        <textarea required onChange={(e)=>{setDescription(e.target.value)}} value={description}  className="textarea w-full" placeholder="Description de la video" ></textarea>

                                        <label className="label text-xl">Url</label>
                                        <input required  onChange={(e)=>{setUrl(e.target.value)}} value={url}  className="input w-full" placeholder="Url de la video" ></input>
                                    <button className="btn bg-primary">{loading?<p className="opacity-50 text-lg ">Patientez...</p>:'Ajouter'}</button>
                            </fieldset>
                        </form>
                    <form method="dialog" className="flex justify-end ">
                        <button className="btn my-2 bg-neutral-100 ">Close</button>
                    </form>
                    </div>
                </div>
                </dialog>
            </div>}
            <div>
                <h2 className=" text-2xl  text-center underline my-5 font-bold font-serif md:3xl">Liste des videos:</h2>
                <div className="flex flex-col items-center gap-4 p-5 max-w-[750px] mx-auto  border-2 rounded-md border-gray-200 shadow-md  max-h-[675px]          overflow-y-scroll    ">
                {
                    
                    data?data.map((video)=>{
                        let embedUrl = video.url;

                        // Si c'est un lien youtu.be
                        if (embedUrl.includes("youtu.be")) {
                            embedUrl = embedUrl.replace("youtu.be/", "www.youtube.com/embed/");
                        }

                        // Si c'est un lien watch?v=
                        if (embedUrl.includes("watch?v=")) {
                            embedUrl = embedUrl.replace("watch?v=", "embed/");
                        }
                       return(<div className="border rounded-md shadow-md border-gray-100 p-3" key={video.id}> 
                        <iframe
                        className="min-w-[320px]"
                         width="560"
                         height="315"
                         src={embedUrl}
                         title="YouTube video player"
                         frameBorder="0"
                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                         allowFullScreen
                         ></iframe>
                         <div className="flex flex-col space-y-4 my-2">
                         <p className="line-clamp-1">
                         Description: {video.description}</p>
                         {token?
                            <button onClick={()=>{
                                console.log(video._id)
                            handleDelete(video._id)}} className="btn btn-warning btn-md text-white text-lg">{loading?<p className="opacity-50  ">Patiente...</p>:"Supprimer"}</button>:null}
                         </div>
                   </div>) 
                      })  :<p>Aucune Video n'a ete ajoute</p>
                }
                </div>
            </div>
        </div>
    );
}