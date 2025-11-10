// Write your code here
import './index.css'
import {Component} from 'react'

class RandomNumberGenerator extends Component {
  state = {isOn: 0}

  randomNumber = () => Math.ceil(Math.random() * 100)

  onRandom = () => {
    const randomNo = this.randomNumber()

    this.setState({isOn: randomNo})
  }

  render() {
    const {isOn} = this.state

    const displayNumber = isOn
    return (
      <div className="con">
        <div className="con1">
          <h1 className="head">Random Number</h1>
          <p className="para">
            Generate a random number in the range of 0 to 100
          </p>
          <button type="button" className="but" onClick={this.onRandom}>
            Generate
          </button>
          <p className="para1">{displayNumber}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
