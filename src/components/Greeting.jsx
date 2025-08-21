import { useState } from "react";

function Greeting() {
    const [name, setName] = useState("");
    const [greet, setGreet] = useState("");

    return (
        <div className="greeting-box">
            <input
                type="text"
                placeholder="Введите имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={() => setGreet(name)}>Поздороваться</button>
            <p>{greet && `Привет, ${greet}!`}</p>
        </div>
    );
}

export default Greeting;
