import React, { Component } from "react";
import axios from "axios";

import Input from "./Input";
import ListTodo from "./ListTodo";

class Todo extends Component {
  state = {
    todos: [],
    loading: true,
    busy: false,
    error: ""
  };

  componentDidMount() {
    this.getTodos();
  }

  getErrorMessage = (error) => {
    return (
      error.response?.data?.error ||
      error.message ||
      "Something went wrong."
    );
  };

  getTodos = async () => {
    this.setState({
      loading: true,
      error: ""
    });

    try {
      const response = await axios.get("/api/todos");

      this.setState({
        todos: response.data,
        loading: false
      });
    } catch (error) {
      this.setState({
        error: this.getErrorMessage(error),
        loading: false
      });
    }
  };

  addTodo = async (action) => {
    this.setState({ busy: true, error: "" });

    try {
      const response = await axios.post("/api/todos", {
        action
      });

      this.setState((previous) => ({
        todos: [...previous.todos, response.data]
      }));
    } catch (error) {
      const message = this.getErrorMessage(error);
      this.setState({ error: message });
      throw new Error(message);
    } finally {
      this.setState({ busy: false });
    }
  };

  updateTodo = async (id, action) => {
    this.setState({ busy: true, error: "" });

    try {
      const response = await axios.put(
        `/api/todos/${id}`,
        { action }
      );

      this.setState((previous) => ({
        todos: previous.todos.map((todo) =>
          todo._id === id ? response.data : todo
        )
      }));
    } catch (error) {
      const message = this.getErrorMessage(error);
      this.setState({ error: message });
      throw new Error(message);
    } finally {
      this.setState({ busy: false });
    }
  };

  deleteTodo = async (id) => {
    this.setState({ busy: true, error: "" });

    try {
      await axios.delete(`/api/todos/${id}`);

      this.setState((previous) => ({
        todos: previous.todos.filter(
          (todo) => todo._id !== id
        )
      }));
    } catch (error) {
      this.setState({
        error: this.getErrorMessage(error)
      });
    } finally {
      this.setState({ busy: false });
    }
  };

  render() {
    const { todos, loading, busy, error } = this.state;

    return (
      <div>
        <h1>My Todo(s)</h1>

        <Input
          addTodo={this.addTodo}
          busy={busy}
        />

        {error && (
          <p role="alert">{error}</p>
        )}

        {loading ? (
          <p role="status">Loading Todos...</p>
        ) : (
          <ListTodo
            todos={todos}
            deleteTodo={this.deleteTodo}
            updateTodo={this.updateTodo}
            busy={busy}
          />
        )}

        {busy && (
          <p role="status">Processing request...</p>
        )}
      </div>
    );
  }
}

export default Todo;
