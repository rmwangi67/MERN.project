import React, { Component } from "react";

class Input extends Component {
  state = {
    action: "",
    error: ""
  };

  handleChange = (e) => {
    this.setState({
      action: e.target.value,
      error: ""
    });
  };

  addTodo = async (e) => {
    e.preventDefault();

    const action = this.state.action.trim();

    if (!action || action.length > 200) {
      this.setState({
        error: "Todo must contain 1 to 200 characters."
      });
      return;
    }

    try {
      await this.props.addTodo(action);

      this.setState({
        action: "",
        error: ""
      });
    } catch (error) {
      this.setState({
        error: error.message || "Unable to add Todo."
      });
    }
  };

  render() {
    return (
      <form onSubmit={this.addTodo}>
        <input
          type="text"
          aria-label="New Todo"
          placeholder="Enter a Todo"
          value={this.state.action}
          onChange={this.handleChange}
          maxLength={200}
          disabled={this.props.busy}
        />

        <button type="submit" disabled={this.props.busy}>
          Add Todo
        </button>

        {this.state.error && (
          <p role="alert">{this.state.error}</p>
        )}
      </form>
    );
  }
}

export default Input;
