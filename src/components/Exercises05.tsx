import { Component } from "react";
import "./style.css"
class Exercises05 extends Component {
  render() {
    return (
      <div className="border-[20px] border-sky-100 rounded-[15px] w-90 h-60 m-auto">
        <div className="relative bg-sky-200 p-6 w-80 h-50">
          <p className="text-sky-800 font-medium">Relative parent</p>
          <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-3 py-2 rounded-lg shadow-md">
            Absolute child
          </div>
        </div>
      </div>
    );
  }
}

export default Exercises05;
