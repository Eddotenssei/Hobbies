import "./App.css";
import { useState } from "react";
import HobbyList from "./components/HobbyList";
import FavoriteHobbies from "./components/FavoriteHobbies";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [favoriteHobbies, setFavoriteHobbies] = useState([]);
  const [allHobbies, setAllHobbies] = useState([]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleFavoriteHobbyClick = (that) => {
    if (!favoriteHobbies.includes(that)) {
      setFavoriteHobbies([...favoriteHobbies, that]);
    }
  };

  const handleSaveClick = () => {
    setAllHobbies([...allHobbies, inputValue]);
    setInputValue("");
  };

  return (
    <div className="app">
      <h1>My Hobbies</h1>
      <div className="hobby-form">
        <input
          type="text"
          placeholder="Enter a new hobby..."
          className="hobby-input"
          value={inputValue}
          onChange={handleInputChange}
        />
        <button className="save-button" onClick={handleSaveClick}>
          Save
        </button>
      </div>

      <div className="container">
        <HobbyList
          hobby={allHobbies}
          handleFavoriteHobbyClick={handleFavoriteHobbyClick}
        />
      </div>
      <FavoriteHobbies hobby={favoriteHobbies} />
    </div>
  );
}

export default App;
