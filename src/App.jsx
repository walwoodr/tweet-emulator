import { useEffect, useMemo, useState } from "react";
import "./App.css";
import dayjs from "dayjs";
import csvtoJson from "csvtojson";

const dateVar = ["PM"];
const fromVar = ["web", "mobile", "im", "text", "twitterific"];

const userAvatars = {
  ilya_rozanov: "https://img.wattpad.com/cover/405712067-256-k667771.jpg",
  ottawaGirl:
    "https://images.unsplash.com/photo-1607821367633-57b0c6a038ec?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  luvCanadaHockey:
    "https://upload.wikimedia.org/wikipedia/en/thumb/5/5f/Hockey_Canada.svg/500px-Hockey_Canada.svg.png",
};

const featuresByDate = {
  "01-01-2007": {
    atMentions: false,
    retweets: false,
    hashtags: false,
    photos: false,
  },
  "05-12-2008": {
    atMentions: true,
    bottomBorder: "1px solid #bbb",
    retweets: false,
    hashtags: false,
    photos: false,
  },
  "10-01-2008": {
    atMentions: true,
    bottomBorder: "1px dashed #d2dada",
    retweets: false,
    hashtags: false,
    photos: false,
  },
};

const randomNumberInRange = () => {
  // 👇️ Get the number between min (inclusive) and max (inclusive)
  return Math.random() < 0.5 ? 0 : 1;
};
const randomNumber = (digits) => {
  // 👇️ Get the number between min (inclusive) and max (inclusive)
  return Math.random() * Math.pow(10, digits);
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
    date: "04-06-2008",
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

const interpretText = (text, date) => {
  if (!text) {
    return "";
  } else if (!date) {
    return text;
  } else {
    const featureObjectKey = Object.keys(featuresByDate).find((key) =>
      dayjs(date).isAfter(dayjs(key)),
    );
    if (!featureObjectKey) return text;
    const featureObject = featuresByDate[featureObjectKey];
    const substrings = text.split(" ");
    return substrings
      .map((substring) => {
        if (substring.startsWith("@") && featureObject.atMentions) {
          return "<a>{substring}</a>";
        }
        if (substring.startsWith("#") && featureObject.hashtags) {
          return "<a>{substring}</a>;";
        }
        return substring;
      })
      .join(" ");
  }
};

const getTweets = async (csv) => {
  return csv
    ? csvtoJson()
        .fromString(
          `username, text, date, image,source, inReplyTo
              ${csv}`,
        )
        .then((jsonObj) => {
          return jsonObj;
        })
    : {};
};

function App() {
  const [csv, setCsv] = useState(null);
  const [tweetsJson, setTweetsJson] = useState(tweetsData);

  useEffect(() => {
    const fetchTweets = async () => {
      const tweets = csv ? await getTweets(csv) : tweetsData;
      setTweetsJson(tweets);
    };
    fetchTweets();
  }, [csv]);
  console.log(tweetsJson);

  return (
    <div>
      <p>put csv below</p>
      <textarea value={csv} onChange={(e) => setCsv(e.target.value)} />

      <p>tweet examples</p>
      <div className="twitter-2007-body">
        <div className="twitter-2000s-container">
          <table class="tweets-2000s">
            <tbody>
              {tweetsJson?.map((tweet, index) => (
                <Tweet2007Era
                  key={index}
                  username={tweet.username}
                  text={interpretText(tweet.text, tweet.date)}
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
                {tweetsJson?.map((tweet, index) => (
                  <Tweet2008Era
                    key={index}
                    username={tweet.username}
                    text={interpretText(tweet.text, tweet.date)}
                    date={tweet.date}
                    source={tweet.source}
                    image={tweet.image}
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
  // const [num] = useState(randomNumberInRange());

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
            ▯▯:▯▯ {"PM "}
            {dayjs(date, "DD-MM-YYYY").format("MMM D, YYYY")}
          </a>
          {` `}
          from {source} {inReplyTo && <a>in reply to {inReplyTo}</a>}
        </span>
      </td>
    </tr>
  );
};
const Tweet2008Era = ({
  text,
  username,
  date,
  inReplyTo,
  image,
  source = "web",
}) => {
  const [num] = useState(randomNumber(4));

  return (
    <tr class="tweet-2008">
      <td class="thumb vcard author">
        <a>
          <img
            width="48px"
            height="48px"
            class="photo fn"
            id="profile-image"
            src={
              userAvatars[username] ||
              "https://web.archive.org/web/20071025200505im_/http://s3.amazonaws.com/twitter_production/profile_images/14630262/aaron_g_normal.jpg"
            }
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
        {image && (
          <>
            <a className="imageLink-2008">
              {"bit.ly/" + Math.floor(num)}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10px"
                height="10px"
                viewBox="0 0 24 24"
                fill="none"
              >
                <g id="Interface / External_Link">
                  <path
                    id="Vector"
                    d="M10.0002 5H8.2002C7.08009 5 6.51962 5 6.0918 5.21799C5.71547 5.40973 5.40973 5.71547 5.21799 6.0918C5 6.51962 5 7.08009 5 8.2002V15.8002C5 16.9203 5 17.4801 5.21799 17.9079C5.40973 18.2842 5.71547 18.5905 6.0918 18.7822C6.5192 19 7.07899 19 8.19691 19H15.8031C16.921 19 17.48 19 17.9074 18.7822C18.2837 18.5905 18.5905 18.2839 18.7822 17.9076C19 17.4802 19 16.921 19 15.8031V14M20 9V4M20 4H15M20 4L13 11"
                    stroke="#555"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
              </svg>
            </a>
          </>
        )}
        {` `}

        <span class="meta-2008">
          <a>
            ▯▯:▯▯ {"PM "}
            {dayjs(date, "DD-MM-YYYY").format("MMM D, YYYY")}
          </a>
          {` `}
          from {source} {inReplyTo && <a>in reply to {inReplyTo}</a>}
        </span>
      </td>

      {image && (
        <div class="image-2008">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            stroke-width="3"
            fill="none"
            viewBox="0 0 64 64"
            height="20px"
            width="20px"
            stroke="#999"
          >
            <path
              d="M39.75,19l-4.92-3.68,4.79-2.84L35.38,7.74H52.16V43.4L40.21,56.26H14.55V7.74H26.68l3.7,4-3.27,3.91,4.54,4-3.84,9.25a.1.1,0,0,0,.14.13Z"
              stroke-linecap="round"
            />
            <polyline points="40.19 56.26 40.21 43.4 52.16 43.4" />
          </svg>
          <p>{image}</p>
        </div>
      )}
    </tr>
  );
};

export default App;
