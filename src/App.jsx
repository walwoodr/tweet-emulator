import { useState } from "react";
import "./App.css";
import dayjs from "dayjs";

const dateVar = ["AM", "PM"];
const fromVar = ["web", "mobile", "im", "text"];

const randomNumberInRange = () => {
  // 👇️ Get the number between min (inclusive) and max (inclusive)
  return Math.random() < 0.5 ? 0 : 1;
};

const tweetsData = [
  {
    username: "i heart quotes",
    text: '"You know of course that the Tasmanians, who never committed adultery, are now extinct." (Somerset Maugham)',
    date: "01-06-2007",
    source: "web",
  },
  {
    username: "Terrie",
    text: "wondering where we should go to see comet mcnaught tonite",
    date: "04-06-2007",
    source: "web",
    inReplyTo: "Biz Stone",
  },
  {
    username: "Biz Stone",
    text: '"Google invades San Francisco, grabs Gap office space -SF Business Times"',
    date: "09-06-2007",
    source: "web",
  },
  {
    username: "Jeremy",
    text: "Just spilled some for my homies. Oh Shit! On the bosses computer!",
    date: "12-06-2007",
    source: "mobile",
  },
];

function App() {
  const [csv, setCsv] = useState(null);

  return (
    <div>
      <p>put csv below</p>
      <textarea value={csv} onChange={(e) => setCsv(e.target.value)} />

      <p>tweet examples</p>
      <div className="twitter-2007-body">
        <div className="twitter-2000s-container">
          <table class="tweets-2000s">
            <tbody>
              {tweetsData.map((tweet, index) => (
                <Tweet2007Era
                  key={index}
                  username={tweet.username}
                  text={tweet.text}
                  date={tweet.date}
                  source={tweet.source}
                  inReplyTo={tweet.inReplyTo}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="twitter-2008-body">
        <div className="twitter-2000s-container">
          <div className="twitter-2008-container">
            <ul class="tabMenu">
              <li>
                <a>With Others</a>
              </li>
              <li class="active">
                <a>Previous</a>
              </li>
            </ul>
            <table class="tweets-2000s">
              <tbody class="tweets-2008">
                {tweetsData.map((tweet, index) => (
                  <Tweet2008Era
                    key={index}
                    username={tweet.username}
                    text={tweet.text}
                    date={tweet.date}
                    source={tweet.source}
                    inReplyTo={tweet.inReplyTo}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

const Tweet2007Era = ({ text, username, date, inReplyTo, source = "web" }) => {
  const [num] = useState(randomNumberInRange());

  return (
    <tr class="tweet-2007">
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
const Tweet2008Era = ({ text, username, date, inReplyTo, source = "web" }) => {
  const [num] = useState(randomNumberInRange());

  return (
    <tr class="tweet-2008">
      <td class="thumb vcard author">
        <a>
          <img
            alt="Aaron Gustafson"
            class="photo fn"
            id="profile-image"
            src="https://web.archive.org/web/20071025200505im_/http://s3.amazonaws.com/twitter_production/profile_images/14630262/aaron_g_normal.jpg"
          />
        </a>
      </td>
      <td>
        <bold class="username-2008">
          <a>{username}</a>
        </bold>
        {` `}
        {text}
        {` `}
        <span class="meta-2008">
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
