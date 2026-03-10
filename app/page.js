"use client"

import { useState, useEffect } from "react"

export default function Home(){

const [candidats,setCandidats] = useState([])

const [nom,setNom] = useState("")
const [prenom,setPrenom] = useState("")
const [adresse,setAdresse] = useState("")
const [age,setAge] = useState("")
const [niveau,setNiveau] = useState("")

// récupérer les candidats

const chargerCandidats = async ()=>{

const res = await fetch("/api/candidats")
const data = await res.json()

setCandidats(data)

}

useEffect(()=>{
chargerCandidats()
},[])


// ajouter candidat

const ajouter = async ()=>{

await fetch("/api/candidats",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
nom,
prenom,
adresse,
age,
niveau
})
})

setNom("")
setPrenom("")
setAdresse("")
setAge("")
setNiveau("")

chargerCandidats()

}


// supprimer candidat

const supprimer = async (id)=>{

await fetch("/api/candidats/"+id,{
method:"DELETE"
})

chargerCandidats()

}

return(

<div className="container">

<h1 className="title">Gestion des Candidats</h1>

<div className="form">

<input
placeholder="Nom"
value={nom}
onChange={(e)=>setNom(e.target.value)}
/>

<input
placeholder="Prénom"
value={prenom}
onChange={(e)=>setPrenom(e.target.value)}
/>

<input
placeholder="Adresse"
value={adresse}
onChange={(e)=>setAdresse(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<input
placeholder="Niveau"
value={niveau}
onChange={(e)=>setNiveau(e.target.value)}
/>

<button className="btn" onClick={ajouter}>
Ajouter
</button>

</div>

<table>

<thead>

<tr>
<th>Nom</th>
<th>Prénom</th>
<th>Adresse</th>
<th>Age</th>
<th>Niveau</th>
<th>Actions</th>
</tr>

</thead>

<tbody>

{candidats.map((c)=>(
<tr key={c._id}>

<td>{c.nom}</td>
<td>{c.prenom}</td>
<td>{c.adresse}</td>
<td>{c.age}</td>
<td>{c.niveau}</td>

<td>

<button className="edit">
Modifier
</button>

<button
className="delete"
onClick={()=>supprimer(c._id)}
>
Supprimer
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

)

}