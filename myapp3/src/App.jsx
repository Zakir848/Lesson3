import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import {
  InputGroup,
  InputGroupText,
  Input,
  Container,
  Row,
  Col,
} from "reactstrap";

function App() {
  const input = document.querySelectorAll(
    "input[type='text'],input[type='number']",
  );

  const [selectNumber, setSelectNumber] = useState(55);
  const [selectEmail, setSelectEmail] = useState("@gmail.com");
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [age, setAge] = useState(16);
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [students, setNewStudent] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [isSubmited, setSubmited] = useState(false);

  const handleFirstName = (e) => {
    setFirstName(e.target.value);
  };

  const handleLastName = (e) => {
    setLastName(e.target.value);
  };

  const handleAge = (e) => {
    setAge(e.target.value);
  };

  const handleSelectNumber = (e) => {
    setSelectNumber(e.target.value);
  };

  const handleNumber = (e) => {
    setNumber(e.target.value);
  };

  const handleSelectEmail = (e) => {
    setSelectEmail(e.target.value);
  };

  const handleEmailAddress = (e) => {
    setEmail(e.target.value);
  };

  const handleLanguages = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setLanguages([...languages, value]);
    } else {
      setLanguages(languages.filter((lang) => lang !== value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    input.forEach((input) => {
      if (input.value.trim() === "") {
        input.style.boxShadow = "1px 1px 10px 2px rgba(255, 68, 0, 0.6)";
      }
    });

    if (
      firstname === "" ||
      lastname === "" ||
      age === "" ||
      email === "" ||
      email == "@gmail.com" ||
      number === ""
    ) {
      alert("Zehmet olmasa Tum xanalari doldurun.");
      return;
    }
    if (number.length < 7) {
      alert("Nomreni tam daxil edin (7 xana)");
      return;
    }

    if(age > 65 && age < 14){
      alert("Yash araligi 14-65 dir!");
      return;
    }


    const newStudent = {
      id: Date.now(),
      fullname: `${firstname} ${lastname}`,
      age: `${age}`,
      fullnumber: `+994 (${selectNumber}) ${number.slice(0, 3)}-${number.slice(3, 5)}-${number.slice(5, 7)}`,
      fullemail: `${email}${selectEmail}`,
      languages: languages.join(", "),
    };

    setNewStudent([...students, newStudent]);

    setFirstName("");
    setLastName("");
    setAge("");
    setEmail("");
    setNumber("");
    setLanguages([]);

    e.target.reset();
  };

  return (
    <>
      <Container className="py-5 ">
        <Row className="container">
          <Col lg="6" md="12" sm="12">
            <div className="form">
              <h2 className=" mb-3 text-center text-primary fw--bold">
                TƏLƏBƏ QEYDİYYATI
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="inputContent">
                  <InputGroup>
                    <Input
                      className="input mb-2"
                      placeholder="First Name"
                      onChange={handleFirstName}
                      value={firstname}
                      invalid={isSubmited && firstname.trim() === ""}
                    />
                  </InputGroup>
                  <InputGroup>
                    <Input
                      className="input mb-2"
                      placeholder="Last Name"
                      onChange={handleLastName}
                      value={lastname}
                    />
                  </InputGroup>
                  <InputGroup>
                    <Input
                      className="input mb-2"
                      placeholder="Email"
                      onChange={handleEmailAddress}
                      value={email}
                    />
                    <InputGroupText className="mb-2">@</InputGroupText>
                    <select
                      className="p-1 border mb-2 rounded"
                      onChange={handleSelectEmail}
                      value={selectEmail}
                    >
                      <option value="@gmail.com">gmail.com</option>
                      <option value="@mail.ru">mail.ru</option>
                    </select>
                  </InputGroup>
                  <InputGroup>
                    <InputGroupText className="mb-2">+994</InputGroupText>
                    <select
                      className="p-1 border mb-2"
                      onChange={handleSelectNumber}
                      value={selectNumber}
                    >
                      <option value="55">55</option>
                      <option value="50">50</option>
                      <option value="77">77</option>
                      <option value="70">70</option>
                    </select>
                    <Input
                      className="input mb-2"
                      type="number"
                      placeholder="Number"
                      value={number}
                      onChange={handleNumber}
                      onInput={(e) => {
                        if (e.target.value.length > 7) {
                          e.target.value = e.target.value.slice(0, 7);
                        }
                      }}
                    />
                  </InputGroup>
                  <InputGroup>
                    <Input
                      className="input mb-2"
                      type="number"
                      placeholder="Age"
                      value={age}
                      onChange={handleAge}
                      min={14}
                      max={65}
                      onInput={(e) => {
                        if (e.target.value.length > 2) {
                          e.target.value = e.target.value.slice(0, 1);
                        }
                      }}
                    />
                  </InputGroup>
                </div>

                <div className="checkbox_Basecontent">
                  <div className="checkbox_content">
                    <input
                      type="checkbox"
                      value="Alman dili"
                      onChange={handleLanguages}
                    />
                    <label>Alman dili</label>
                  </div>
                  <div className="checkbox_content">
                    <input
                      type="checkbox"
                      value="Rus dili"
                      onChange={handleLanguages}
                    />
                    <label>Rus dili</label>
                  </div>
                  <div className="checkbox_content">
                    <input
                      type="checkbox"
                      value="Ingilis dili"
                      onChange={handleLanguages}
                    />
                    <label>Ingilis dili</label>
                  </div>
                </div>
                <button type="submit" className="rounded border m-3 p-2">
                  Submit
                </button>
              </form>
            </div>
          </Col>
          <Col lg="6" md="12" className="register-student">
            <h2 className="mb-4 mt-4 text-center text-primary">
              Qeydiyyatdan Keçən Tələbələr
            </h2>
            <div>
              {students.length === 0 ? (
                <div className="text-center text-muted bg-light p-5 rounded border fw-bold">
                  Qeydiyyatda Olan Tələbə Yoxdur!
                </div>
              ) : (
                students.map((student) => (
                  <div key={student.id} className="student-card">
                    <p>
                      <strong>Id:</strong> {student.id}
                    </p>
                    <p>
                      <strong>Ad,Soyad:</strong> {student.fullname}
                    </p>
                    <p>
                      <strong>Yaş:</strong> {student.age}
                    </p>
                    <p>
                      <strong>Email:</strong> {student.fullemail}
                    </p>
                    <p>
                      <strong>Əlaqə Nömrəsi:</strong> {student.fullnumber}
                    </p>
                    <p>
                      <strong>Dil bilikləri:</strong>{" "}
                      {student.languages || "Seçilməyib"}
                    </p>
                  </div>
                ))
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default App;
