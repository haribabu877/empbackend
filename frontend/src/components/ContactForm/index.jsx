import React, { Component } from "react";
import axios from "axios";
import "./index.css";

class ContactForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fullName: "",
      orgName: "",
      email: "",
      employees: "",
      phone: "",
      phoneError: "",
      msg: "",
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");
      let phoneError = "";

      if (numericValue.length > 10) phoneError = "Phone number cannot exceed 10 digits.";
      else if (numericValue.length < 10 && numericValue.length > 0)
        phoneError = "Phone number must be 10 digits long.";

      this.setState({ phone: numericValue, phoneError });
      return;
    }

    this.setState({ [name]: value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();

    if (this.state.phone.length !== 10) {
      this.setState({ phoneError: "Phone number must be exactly 10 digits." });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        fullName: this.state.fullName,
        organization: this.state.orgName,
        email: this.state.email,
        mobilenumber: this.state.phone,
        totalEmployees: this.state.employees,
      });

      this.setState({ msg: res.data.message });

      // Clear form after successful submission
      this.setState({
        fullName: "",
        orgName: "",
        email: "",
        employees: "",
        phone: "",
        phoneError: "",
      });
    } catch (err) {
      this.setState({ msg: err.response?.data?.message || "Error submitting form" });
    }
  };

  render() {
    return (
      <div className="form-container">
        <form className="contact-form" onSubmit={this.handleSubmit}>
          <h3>Register</h3>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={this.state.fullName}
            onChange={this.handleChange}
            required
          />

          <input
            type="text"
            name="orgName"
            placeholder="Organization Name"
            value={this.state.orgName}
            onChange={this.handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Work Email"
            value={this.state.email}
            onChange={this.handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="10-digit Mobile Number"
            value={this.state.phone}
            onChange={this.handleChange}
            required
          />
          {this.state.phoneError && <p className="error-message">{this.state.phoneError}</p>}

          <select
            name="employees"
            value={this.state.employees}
            onChange={this.handleChange}
            required
          >
            <option value="">Select Total Employees</option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="51-200">51-200</option>
            <option value="201-500">201-500</option>
            <option value="501-1000">501-1000</option>
            <option value="1001-5000">1001-5000</option>
            <option value="5001-10000">5001-10000</option>
            <option value="10000+">10000+</option>
          </select>

          <button type="submit">Submit</button>

          {this.state.msg && <p className="success-message">{this.state.msg}</p>}
        </form>
      </div>
    );
  }
}

export default ContactForm;
