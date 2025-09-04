import { Component } from 'react'
import "./style.css"
export default class Exercises03 extends Component {
  render() {
    return (
      <div className='flex justify-center items-center gap-[50px] h-dvh'>
        <div className="h-[200px] w-[200px] bg-blue-500 rounded-[50%]"></div>
        <div className="h-[200px] w-[200px] bg-red-500 rounded-[50%]"></div>
        <div className="h-[200px] w-[200px] bg-green-500 rounded-[50%]"></div>
      </div>
    );
  }
}
