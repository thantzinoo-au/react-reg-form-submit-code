import { useState, useRef } from "react";

function SubmitData() {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState([]);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const hobbyRef = useRef([]);

  const hobbiesOptions = [
    { label: "Music", value: "Music" },
    { label: "Movies", value: "Movies" },
    { label: "Plastic Model", value: "Plastic Model" },
  ];

  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (!isChecked) {
      setHobbies((prev) => {
        return prev.filter((item) => {
          if (item == targetValue) return false;
          else return true;
        });
      });
    } else {
      setHobbies((prev) => {
        return [...prev, targetValue];
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  function handleBack() {
    setIsSubmitted(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      {!isSubmitted ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label>
              Username:
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              First Name:
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Last Name:
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>Gender:</label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === "male"}
              onChange={(e) => setGender(e.target.value)}
            />{" "}
            Male
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === "female"}
              onChange={(e) => setGender(e.target.value)}
            />{" "}
            Female
            <input
              type="radio"
              name="gender"
              value="other"
              checked={gender === "other"}
              onChange={(e) => setGender(e.target.value)}
            />{" "}
            Other
          </div>
          <div>
            <label>Hobbies</label>
            {hobbiesOptions.map((item, index) => (
              <label key={item.value} style={{ marginRight: "10px" }}>
                <input
                  type="checkbox"
                  name="hobby"
                  value={item.value}
                  checked={hobbies.includes(item.value)}
                  onChange={(e) => onHobbiesToggle(e)}
                  ref={(el) => (hobbyRef.current[index] = el)}
                />
                {item.label}
              </label>
            ))}
          </div>
          <div>
            <label>Role:</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="" disabled>
                Select role
              </option>
              <option value="General staff ">General staff </option>
              <option value="Developer">Developer</option>
              <option value="System Analyst ">System Analyst </option>
            </select>
          </div>

          {/* Submit Button placed just below the form inputs */}
          <div style={{ marginTop: "20px", marginBottom: "20px" }}>
            <button type="submit">Submit</button>
          </div>

          <hr />
          <div>
            <h3>Preview:</h3>
            <p>Username: {username}</p>
            <p>First Name: {firstName}</p>
            <p>Last Name: {lastName}</p>
            <p>Gender: {gender}</p>
            <p>Hobbies: {hobbies.join(", ")}</p>
            <p>Role: {role}</p>
          </div>
        </form>
      ) : (
        <div>
          <h2>Submission Data</h2>
          <p>
            <strong>Username:</strong> {username}
          </p>
          <p>
            <strong>First Name:</strong> {firstName}
          </p>
          <p>
            <strong>Last Name:</strong> {lastName}
          </p>
          <p>
            <strong>Gender:</strong> {gender}
          </p>
          <p>
            <strong>Hobbies:</strong> {hobbies.join(", ")}
          </p>
          <p>
            <strong>Role:</strong> {role}
          </p>
          <button onClick={handleBack}>Back to Form</button>
        </div>
      )}
    </div>
  );
}

export default SubmitData;
