import React, { Component } from 'react';

class CounterClass extends Component {
  constructor(props) {
    super(props);
    // State must be an object in Class components
    this.state = {
      count: 0,
      lastUpdated: new Date().toLocaleTimeString()
    };
  }

  // Method to update state using this.setState
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
      lastUpdated: new Date().toLocaleTimeString()
    }));
  }

  render() {
    return (
      <div className="class-container" style={{ 
        border: '1px solid #646cff', 
        borderRadius: '8px', 
        padding: '20px',
        marginTop: '20px' 
      }}>
        <h3>{this.props.title}</h3>
        <p>Last increment at: {this.state.lastUpdated}</p>
        <button onClick={this.handleIncrement}>
          Class Count is {this.state.count}
        </button>
      </div>
    );
  }
}

export default CounterClass;