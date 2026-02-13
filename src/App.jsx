import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const list = [
  {
    title: "react",
    url: "https://react.js.org/",
    author: "Jordan",
    num_comments: 3,
    points: 4,
    object_ID: 0,
  },
  {
    title: "redux",
    url: "https://redux.js.org/",
    author: "Dan",
    num_comments: 2,
    points: 5,
    object_ID: 1,
  },
];

function App() {
  return (
    <div>
      <h1>My Hacker stories</h1>

      <label htmlFor="search">Search:</label>
      <input id="search" type="text" />

      <hr />

      <ul>
        {list.map(function (item) {
          return (
            <li key={item.object_ID}>
              <span>
                <a href={item.url}>{item.title}</a>
              </span>
              <span> {item.author} </span>
              <span> {item.num_comments} </span>
              <span> {item.points} </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
