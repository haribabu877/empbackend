import React, { Component } from "react";
import "./login.css";

class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fullName: "",
      email: "",
      msg: "",
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email } = this.state;

    if (!fullName || !email) {
      this.setState({ msg: "Please fill both fields" });
      return;
    }

    this.setState({ msg: `User Logged In: ${fullName} — ${email}` });
    this.setState({ fullName: "", email: "" });
  };

  render() {
    const { fullName, email, msg } = this.state;

    return (
      <div className="login-page">
        <h2>Login</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={fullName}
            onChange={this.handleChange}
            required
          />
          <br />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            required
          />
          <br />
          <button type="submit">Login</button>
        </form>
        {msg && <p>{msg}</p>}
      </div>
    );
  }
}

export default LoginForm;
