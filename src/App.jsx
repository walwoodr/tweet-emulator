import { useEffect, useState } from "react";
import "./App.css";
import dayjs from "dayjs";
import csvtoJson from "csvtojson";
import { Era2007 } from "./Era2007.jsx";
import { Era2008 } from "./Era2008.jsx";
import { Era2009Tweets } from "./Era2009.jsx";

// const dateToTweet = {
//   "10-1-2008": Tweet2009Era,
//   "01-12-2008": Tweet2008Era,
//   "01-01-2005": Tweet2007Era,
// };

const fromVar = ["web", "mobile", "im", "text", "twitterific", "computer"];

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
const accountInfoData = {
  2007: {
    avatar: "https://img.wattpad.com/cover/405712067-256-k667771.jpg",
    username: "ilya_rozanov",
    name: "Ilya Rozanov",
    location: "Moscow",
    bio: "play hockey",
    favorites: 2,
    friends: "0",
    followers: 2,
    updates: 1,
  },
  2008: {
    avatar: "https://img.wattpad.com/cover/405712067-256-k667771.jpg",
    name: "Ilya Rozanov",
    username: "ilya_rozanov",
    location: "Moscow",
    bio: "play hockey",
    following: 12,
    followers: 24,
    favorites: 2,
    updates: 190,
  },
  2009: {
    avatar: "https://img.wattpad.com/cover/405712067-256-k667771.jpg",
    name: "Ilya Rozanov",
    username: "ilya_rozanov",
    location: "Moscow",
    bio: "play hockey",
    following: 38,
    followers: 149,
    updates: 4900,
  },
};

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
  const [csv, setCsv] = useState(localStorage.getItem("csv") || null);
  const [accountInfo, setAccountInfo] = useState(
    localStorage.getItem("accountInfo") || null,
  );
  const [hideTable, setHideTable] = useState(false);
  const [tweetsJson, setTweetsJson] = useState(tweetsData);
  const [account, setAccount] = useState(accountInfoData);

  useEffect(() => {
    const fetchTweets = async () => {
      const tweets = csv ? await getTweets(csv) : tweetsData;
      setTweetsJson(tweets);
    };
    fetchTweets();
  }, [csv]);
  useEffect(() => {
    const fetchAccount = async () => {
      const accountJson = accountInfo
        ? await getTweets(accountInfo)
        : accountInfoData;
      setAccount(accountJson);
    };
    fetchAccount();
  }, [accountInfo]);

  const [firstTweet, ...restTweets] = tweetsJson;

  return (
    <div>
      <p>put csv below</p>
      <textarea
        width="100%"
        value={csv}
        onChange={(e) => {
          setCsv(e.target.value); // is this necessary?
          localStorage.setItem("csv", e.target.value);
        }}
        style={{ width: "100%", height: "200px" }}
      />
      <p>put account info below</p>
      <textarea
        width="100%"
        value={accountInfo}
        onChange={(e) => {
          setAccountInfo(e.target.value); // is this necessary?
          localStorage.setItem("account", e.target.value);
        }}
        style={{ width: "100%", height: "200px" }}
      />

      <p>parsed tweets (and errors)</p>
      <button onClick={() => setHideTable(!hideTable)}>
        {hideTable ? "Show Table" : "Hide Table"}
      </button>
      {!hideTable && (
        <table>
          <thead>
            <tr>
              <td>username</td>
              <td>text</td>
              <td>date</td>
              <td>image</td>
              <td>source</td>
              <td>inReplyTo</td>
            </tr>
          </thead>
          <tbody>
            {restTweets?.map((tweet, index) => {
              if (tweet.text === "") {
                return (
                  <tr key={index}>
                    <td style={{ backgroundColor: "#ddd" }}>break</td>
                  </tr>
                );
              } else if (
                tweet.text === undefined &&
                tweet.username !== undefined
              ) {
                return (
                  <tr key={index}>
                    <td>interaction note</td>
                    <td style={{ backgroundColor: "#aaa" }}>
                      {tweet.username}
                    </td>
                  </tr>
                );
              } else {
                return (
                  <tr key={index}>
                    <td>{tweet.username}</td>
                    <td
                      style={{
                        backgroundColor:
                          tweet.text?.length > 140 ? "red" : "transparent",
                      }}
                    >
                      {tweet.text}
                    </td>
                    <td>{tweet.date}</td>
                    <td>{tweet.image}</td>
                    <td
                      style={{
                        backgroundColor: !fromVar.includes(tweet.source)
                          ? "red"
                          : "transparent",
                      }}
                    >
                      {tweet.source}
                    </td>
                    <td>{tweet.inReplyTo}</td>
                  </tr>
                );
              }
            })}
          </tbody>
        </table>
      )}

      <p>tweet examples</p>
      <Era2007
        firstTweet={firstTweet}
        restTweets={restTweets}
        account={account}
        interpretText={interpretText}
      />
      <Era2008
        firstTweet={firstTweet}
        restTweets={restTweets}
        account={account}
        interpretText={interpretText}
      />
      <Era2009Tweets
        firstTweet={firstTweet}
        restTweets={restTweets}
        account={account}
        interpretText={interpretText}
        version={1}
      />
      <Era2009Tweets // this commences in May 2009
        version={2}
        firstTweet={firstTweet}
        restTweets={restTweets}
        account={account}
        interpretText={interpretText}
      />
    </div>
  );
}

export default App;
