import { useState } from "react";
import "./App.css";
import dayjs from "dayjs";

const dateVar = ["AM", "PM"];
const fromVar = ["web", "mobile", "im", "text"];

const randomNumberInRange = () => {
  // 👇️ Get the number between min (inclusive) and max (inclusive)
  return Math.random() < 0.5 ? 0 : 1;
};

function App() {
  const [csv, setCsv] = useState(null);

  return (
    <div>
      <p>put csv below</p>
      <textarea value={csv} onChange={(e) => setCsv(e.target.value)} />

      <p>tweet examples</p>
      <div className="twitter-2007-body">
        <div className="twitter-2007-container">
          <table class="tweets-2007">
            <tbody>
              <Tweet2007Era
                username="i heart quotes"
                text={
                  '"You know of course that the Tasmanians, who never committed adultery, are now extinct." (Somerset Maugham)'
                }
                date="01-06-2007"
                source="web"
              />
              <Tweet2007Era
                username="Terrie"
                text="wondering where we should go to see comet mcnaught tonite"
                date="04-06-2007"
                source="web"
                inReplyTo="Biz Stone"
              />
              <Tweet2007Era
                username="Biz Stone"
                text={
                  '"Google invades San Francisco, grabs Gap office space -SF Business Times"'
                }
                date="09-06-2007"
                source="web"
              />
              <Tweet2007Era
                username="Jeremy"
                text="Just spilled some for my homies. Oh Shit! On the bosses computer!"
                date="12-06-2007"
                source="mobile"
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const Tweet2007Era = ({ text, username, date, inReplyTo, source = "web" }) => {
  const [num] = useState(randomNumberInRange());

  return (
    <tr>
      <td>
        <bold class="username-2007">
          <a>{username}</a>
        </bold>
        {` `}
        {text}
        {` `}
        <span class="meta-2007">
          <a>
            ▯▯:▯▯ {dateVar[num]}{" "}
            {dayjs(date, "DD-MM-YYYY").format("MMM D, YYYY")}
          </a>
          {` `}
          from {source} {inReplyTo && <a>in reply to {inReplyTo}</a>}
        </span>
      </td>
    </tr>
  );
};

export default App;
