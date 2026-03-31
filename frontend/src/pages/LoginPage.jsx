
import { useState } from "react";

export default function LoginPage() {

  const [isRegister, setIsRegister] = useState(false);

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const url = isRegister
      ? "http://localhost:4000/api/auth/register"
      : "http://localhost:4000/api/auth/login";

    const body = isRegister
      ? { email, username, password }
      : { email, password };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Erreur");
      return;
    }

    if (!isRegister) {
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      window.location.href = "/";
    } else {
      alert("Compte créé, vous pouvez vous connecter");
      setIsRegister(false);
    }

  } catch (err) {
    console.error(err);
    alert("Impossible de contacter le serveur.");
  }
};

  return (
<div className="min-h-screen flex items-center justify-center bg-mainDark">

  <div className="flex-col gap-4 w-full max-w-md bg-midGray p-8 rounded-xl shadow-lg p-4 border-t-4 border-mainBlue">

    <h1 className="text-2xl font-bold text-center mb-8">
      {isRegister ? "Créer un compte" : "Connexion"}
    </h1>

    <form onSubmit={handleSubmit} className="space-y-6">

      {isRegister && (
        <div>
        <label htmlFor="" className="font-Roboto">Nom d'utilisateur</label>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          className="w-full bg-lightGray border-b-2 border-mainBlue test-white border
    border-transparent
    border-b-mainBlue
    bg-lightGray

    focus:border-mainBlue
    focus:rounded-t-md
    focus:outline-none
            p-2
          "
        />
        </div>

      )}

    <div>
      <label htmlFor="" className="font-Roboto">Nom d'utilisateur</label>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="    w-full
    bg-lightGray
    text-white
    placeholder-gray-400
    p-2

    border
    border-transparent
    border-b-mainBlue
    bg-lightGray

    focus:border-mainBlue
    focus:rounded-t-md
    focus:outline-none
    transition ease-in-out"/>
    </div>

    <div>
      <label htmlFor="" className="font-Roboto">Nom d'utilisateur</label>
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className="
        w-full
    bg-lightGray
    text-white
    placeholder-gray-400
    p-2

    border
    border-transparent
    border-b-mainBlue

    focus:border-mainBlue
    focus:rounded-t-md
    focus:outline-none
    transition ease-in-out
        "
      />
    </div>

      <button className="w-full bg-mainBlue hover:bg-DarkBlue text-white py-2 rounded-lg transition">
        {isRegister ? "Créer le compte" : "Se connecter"}
      </button>

    </form>

    <button
      onClick={()=>setIsRegister(!isRegister)}
      className="mt-6 text-blue-600 block mx-auto"
    >
      {isRegister
        ? <div className="flex justify-arround-2">
        <p className="text-white px-2">Déjà un compte ?</p> 
        <p className="text-mainBlue px-2 hover:underline">Se connecter</p> 
        </div>
        : <p className="text-mainBlue hover:underline">Créer un compte</p> }
    </button>

  </div>

</div>
  );
}