import React from "react";

export default function Form() {
  const [username, setUserName] = useState("");
  const addUserName = (e) => {
    e.preventDefault();

    if (username.trim() === "") {
      alert("Xanalari doldurun");
    }

    const a = setUserName(e.target.value);
    console.log(username);
  };

  return <div></div>;
}
