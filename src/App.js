import React, { Component } from "react";
import "./App.css";

// ---------- Child 1: UserProfile ----------
class UserProfile extends Component {
  render() {
    const { name, age, role } = this.props;
    return (
      <div className="profile">
        <h2>{name}</h2>
        <p>Age: {age + 1}</p>
        <p>Role: {role}</p>
      </div>
    );
  }
}

// ---------- Child 2: Counter ----------
class Counter extends Component {
  state = { count: 0 };

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 })); // ✅ FIX #2
  };

  render() {
    return (
      <div className="counter">
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+1</button>
      </div>
    );
  }
}

// ---------- Child 3: TaskList ----------
class TaskList extends Component {
  render() {
    const { tasks } = this.props;
    return (
      <ul>
        {tasks.map((task) => (
          <li key={task}>{task}</li> // ✅ FIX #3
        ))}
      </ul>
    );
  }
}

// ---------- Parent: App ----------
class App extends Component {
  state = {
    user: { name: "Alice", age: 28, role: "Developer" }, // ✅ FIX #4: number
    tasks: ["Learn React", "Debug with DevTools", "Push to GitHub"],
    shows: false,
  };

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { user, tasks, shows } = this.state;
    return (
      <div className="App">
        <h1>Checkpoint Debugging React</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide" : "Show"} Profile
        </button>

        {shows && (
          <UserProfile
            name={user.name} // ✅ FIX #1
            age={user.age}
            role={user.role}
          />
        )}

        <Counter />
        <TaskList tasks={tasks} />
      </div>
    );
  }
}

export default App;