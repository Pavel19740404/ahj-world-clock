import React from 'react';
import Clock from './Clock';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      clocks: [
        { id: 1, name: 'Moscow', offset: 3 },
        { id: 2, name: 'London', offset: 1 },
      ],
      name: '',
      offset: '',
    };

    this.handleNameChange = this.handleNameChange.bind(this);
    this.handleOffsetChange = this.handleOffsetChange.bind(this);
    this.handleAdd = this.handleAdd.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  handleNameChange(e) {
    this.setState({ name: e.target.value });
  }

  handleOffsetChange(e) {
    this.setState({ offset: e.target.value });
  }

  handleAdd(e) {
    e.preventDefault();
    const { name, offset, clocks } = this.state;
    if (!name.trim() || offset === '') return;

    const newClock = {
      id: Date.now(),
      name: name.trim(),
      offset: parseFloat(offset),
    };

    this.setState({
      clocks: [...clocks, newClock],
      name: '',
      offset: '',
    });
  }

  handleDelete(id) {
    this.setState((prev) => ({
      clocks: prev.clocks.filter((c) => c.id !== id),
    }));
  }

  render() {
    const { clocks, name, offset } = this.state;

    return (
      <div className="app">
        <h1>Мировые часы</h1>

        <form className="form" onSubmit={this.handleAdd}>
          <div className="form-group">
            <label>Название</label>
            <input
              type="text"
              value={name}
              onChange={this.handleNameChange}
              placeholder="New York"
            />
          </div>
          <div className="form-group">
            <label>Временная зона</label>
            <input
              type="number"
              value={offset}
              onChange={this.handleOffsetChange}
              placeholder="+3"
              step="0.5"
            />
          </div>
          <button type="submit" className="btn-add">Добавить</button>
        </form>

        <div className="clocks-list">
          {clocks.map((clock) => (
            <Clock
              key={clock.id}
              name={clock.name}
              offset={clock.offset}
              onDelete={() => this.handleDelete(clock.id)}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default App;
