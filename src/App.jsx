import { useEffect, useState } from "react";
import "./App.css";
import dayjs from "dayjs";
import csvtoJson from "csvtojson";
import { Tweet2007Era, Tweet2008Era, Tweet2009Era } from "./Tweets.jsx";

const dateToTweet = {
  "10-1-2008": Tweet2009Era,
  "01-12-2008": Tweet2008Era,
  "01-01-2005": Tweet2007Era,
};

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
  },
};

const DefaultProfileImage = () => {
  return (
    <img
      alt="o_-"
      style={{
        padding: "0 3px 2px 1px",
      }}
      height="24"
      src="https://web.archive.org/web/20070218223636im_/http://twitter.com/images/default_profile_image_mini.gif?1171576425"
      width="24"
    />
  );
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
      <div className="twitter-2007-body">
        <div className="twitter-2000s-container">
          <img
            style={{
              display: "flex",
              alignItems: "flex-start",
              paddingTop: 15,
            }}
            src="https://web.archive.org/web/20070218223636im_/http://twitter.com/images/twitter.png?1171576425"
          />
          <div>
            <div
              style={{
                display: "flex",
                gap: "20px",
                flexDirection: "row",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <h2
                  style={{
                    fontSize: "3em",
                    fontWeight: "normal",
                    margin: 0,
                    marginTop: 15,
                  }}
                >
                  <img
                    src={account[2007].avatar}
                    alt="avatar"
                    style={{
                      margin: "0 0 6px 0",
                      width: "54px",
                      height: "54px",
                      verticalAlign: "middle",
                      border: "1px solid #999",
                    }}
                  />{" "}
                  {account[2007].username}
                </h2>
                <div
                  className="user-2007-desc"
                  style={{ backgroundColor: "#fff" }}
                >
                  <div className="notch" />
                  <p
                    className="user-desc-text"
                    style={{
                      margin: 0,
                      marginTop: "-10px",
                      display: "block",
                      background: "#fff",
                      fontSize: "2.12em",
                      lineHeight: "1.2em",
                      padding: "7px",
                      fontWeight: "bold",
                    }}
                  >
                    {firstTweet.text}
                  </p>
                  <p
                    class="meta"
                    style={{
                      margin: 0,
                      fontSize: ".98em",
                      textAlign: "right",
                      padding: "2px 7px",
                      fontWeight: "normal",
                    }}
                  >
                    <a>
                      {dayjs(firstTweet.date, "DD-MM-YYYY").format(
                        "MMM D, YYYY",
                      )}{" "}
                      from {firstTweet.source}
                    </a>
                  </p>
                </div>
                <div>
                  <ul class="tabMenu" style={{ textAlign: "right" }}>
                    <li>
                      <a
                        style={{
                          color: "blue",
                          textDecoration: "underline",
                          border: "none",
                          backgroundColor: "#eee",
                        }}
                      >
                        With Friends (24h)
                      </a>
                    </li>
                    <li class="active" style={{ marginLeft: 4 }}>
                      <a style={{ border: "none" }}>Previous</a>
                    </li>
                  </ul>
                  <table class="tweets-2000s">
                    <tbody>
                      {restTweets?.map((tweet, index) => (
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
              <div id="side">
                {/* TODO: needs more styling, see
               https://web.archive.org/web/20070218223636/http://twitter.com/stevej */}
                <div class="msg">
                  About{" "}
                  <strong style={{ fontSize: "16.8px" }}>
                    {account[2007].username}
                  </strong>
                </div>
                <ul class="list-2007">
                  <li>Name: {account[2007].name}</li>
                  <li>
                    Bio: <olb>{account[2007].bio}</olb>
                  </li>
                  <li>Location: {account[2007].location}</li>
                  {account[2007].web && (
                    <li>
                      Web: <a>{account[2007].web}</a>
                    </li>
                  )}
                </ul>
                <ul className="list-2007">
                  <li>
                    <a>{account[2007].favorites || "▯"} Favorites</a>
                  </li>
                  <li>{account[2007].friends || "▯"} Friends</li>
                  <li>{account[2007].followers || "▯"} Followers</li>
                  <li>{account[2007].updates || "▯"} Updates</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="twitter-2008-body">
        <div className="twitter-2000s-container">
          <img
            style={{
              display: "flex",
              alignItems: "flex-start",
              paddingTop: 15,
            }}
            src="https://web.archive.org/web/20070218223636im_/http://twitter.com/images/twitter.png?1171576425"
          />
          <div style={{ display: "flex", gap: "20px", flexDirection: "row" }}>
            <div className="twitter-2008-container">
              <div className="notch" />
              <div>
                <h2
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    fontSize: "33.6px",
                    fontWeight: "700",
                    margin: 0,
                    marginTop: 15,
                    gap: "20px",
                  }}
                >
                  <img
                    src={account[2007].avatar}
                    alt="avatar"
                    style={{
                      margin: "0 0 6px 0",
                      width: "73px",
                      height: "73px",
                      verticalAlign: "middle",
                      border: "1px solid #999",
                    }}
                  />{" "}
                  <span style={{ marginTop: "-10px" }}>
                    {account[2007].username}
                  </span>
                </h2>
                <div
                  className="user-2007-desc"
                  style={{ backgroundColor: "#fff" }}
                >
                  <div className="notch" />
                  <p
                    style={{
                      margin: 0,
                      marginTop: "-10px",
                      display: "block",
                      background: "#fff",
                      fontSize: "25.44px",
                      lineHeight: "1.2em",
                      padding: "7px 0",
                      fontWeight: "400",
                    }}
                  >
                    {firstTweet.text}
                  </p>
                  <p
                    class="meta"
                    style={{
                      margin: 0,
                      fontSize: ".98em",
                      padding: "2px 0",
                      fontWeight: "normal",
                    }}
                  >
                    <a>
                      {dayjs(firstTweet.date, "DD-MM-YYYY").format(
                        "MMM D, YYYY",
                      )}{" "}
                    </a>
                    <span> from {firstTweet.source}</span>
                  </p>
                </div>
                <ul class="tabMenu" style={{ marginTop: "20px" }}>
                  <li>
                    <a>With Others</a>
                  </li>
                  <li class="active">
                    <a>Previous</a>
                  </li>
                </ul>
                <table class="tweets-2000s">
                  <tbody class="tweets-2008">
                    {restTweets?.map((tweet, index) => (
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
            <div>
              <div
                class="section-2008"
                style={{
                  backgroundColor: "#e0ff92",
                  border: "1px solid #87bc44",
                  marginTop: "25px",
                  padding: "12px",
                  width: "162px",
                }}
              >
                <div className="section">
                  <div className="section-header-2008">
                    <h1>About</h1>
                  </div>

                  <ul class="bio">
                    <li>
                      <span class="label">Name</span>{" "}
                      <span class="fn">{account[2008].username}</span>
                    </li>
                    <li>
                      <span class="label">Location</span>{" "}
                      <span class="adr">{account[2008].location}</span>
                    </li>
                    <li>
                      <span class="label">Bio</span>{" "}
                      <span class="adr">{account[2008].bio}</span>
                    </li>
                    {account[2008].web && (
                      <li>
                        <span class="label">Web</span>{" "}
                        <a class="url">{account[2008].web}</a>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="section">
                  <div className="section-header-2008">
                    <h1>Stats</h1>
                  </div>
                  <ul className="stats">
                    <li>
                      <a className="label">Following</a>
                      <span className="numeric">
                        {account[2008].following || "▯"}
                      </span>
                    </li>
                    <li>
                      <span className="label">Followers</span>
                      <span className="numeric">
                        {account[2008].followers || "▯"}
                      </span>
                    </li>
                    <li>
                      <a className="label">Favorites</a>
                      <span className="numeric">
                        {account[2008].favorites || "▯"}
                      </span>
                    </li>
                    <li>
                      <a className="label">Updates</a>
                      <span className="numeric">
                        {account[2008].updates || "▯"}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="section">
                  <div class="section-header-2008">
                    <h1>Following</h1>
                  </div>
                  <div>
                    {new Array(account[2008].following || 200)
                      .fill("")
                      .map(() => (
                        <DefaultProfileImage />
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
