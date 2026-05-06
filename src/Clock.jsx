import React from 'react';

class Clock extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      time: this.getCurrentTime(),
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: this.getCurrentTime() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  getCurrentTime() {
    const offset = parseFloat(this.props.offset) || 0;
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const local = new Date(utc + offset * 3600000);

    const h = String(local.getHours()).padStart(2, '0');
    const m = String(local.getMinutes()).padStart(2, '0');
    const s = String(local.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  render() {
    const { name, onDelete } = this.props;
    const { time } = this.state;

    return (
      <div className="clock">
        <button className="clock-delete" onClick={onDelete} title="Удалить">✕</button>
        <div className="clock-face">
          <div className="clock-time">{time}</div>
        </div>
        <div className="clock-name">{name}</div>
      </div>
    );
  }
}

export default Clock;
